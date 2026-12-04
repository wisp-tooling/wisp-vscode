import { describe, expect, test } from 'vitest'
import { dispatchKey } from '../src/core/commands.js'
import { normalizeState } from '../src/core/selection.js'
import type { EditorState, Selection } from '../src/core/types.js'

function run(text: string, selections: Selection[], keys: string[], extra: Partial<EditorState> = {}): EditorState {
  let state = normalizeState({ text, selections, primary: 0, mode: 'normal', ...extra })
  for (const key of keys) state = dispatchKey(state, key)
  return state
}

describe('case keys (~ ` alt-`)', () => {
  test('~ switches case, keeps the selection and exits select mode', () => {
    const got = run('aBc d\n', [{ anchor: 0, head: 3 }], ['~'], { mode: 'select' })
    expect(got.text).toBe('AbC d\n')
    expect(got.selections).toEqual([{ anchor: 0, head: 3 }])
    expect(got.mode).toBe('normal')
  })

  test('a cursor changes only the char under it', () => {
    const got = run('abc\n', [{ anchor: 1, head: 1 }], ['~'])
    expect(got.text).toBe('aBc\n')
    expect(got.selections).toEqual([{ anchor: 1, head: 1 }])
  })

  test('` lowercases and keeps a backward selection backward', () => {
    const got = run('AbC\n', [{ anchor: 3, head: 0 }], ['`'])
    expect(got.text).toBe('abc\n')
    expect(got.selections).toEqual([{ anchor: 3, head: 0 }])
  })

  test('alt-` uppercases every selection and shifts later ones when length changes', () => {
    const got = run('ß x\n', [{ anchor: 0, head: 1 }, { anchor: 2, head: 3 }], ['alt-`'])
    expect(got.text).toBe('SS X\n')
    expect(got.selections).toEqual([{ anchor: 0, head: 2 }, { anchor: 3, head: 4 }])
  })
})

describe('alt-d / alt-c', () => {
  test('delete without touching the register', () => {
    const got = run('abc def\n', [{ anchor: 0, head: 4 }], ['alt-d'], { yanked: ['keep'] })
    expect(got.text).toBe('def\n')
    expect(got.mode).toBe('normal')
    expect(got.yanked).toEqual(['keep'])
    expect(run('abc def\n', [{ anchor: 0, head: 4 }], ['d'], { yanked: ['keep'] }).yanked).toEqual(['abc '])
  })

  test('alt-c enters insert mode without yanking', () => {
    const got = run('abc def\n', [{ anchor: 0, head: 4 }], ['alt-c'], { yanked: ['keep'] })
    expect(got.text).toBe('def\n')
    expect(got.mode).toBe('insert')
    expect(got.yanked).toEqual(['keep'])
  })
})

describe('C / alt-C copy selection to next / previous line', () => {
  const text = 'abcd\nab\nabcd\nabcd\n'

  test('skips lines too short for the column; the copy becomes primary', () => {
    const got = run(text, [{ anchor: 3, head: 3 }], ['C'])
    expect(got.selections).toEqual([{ anchor: 3, head: 3 }, { anchor: 11, head: 11 }])
    expect(got.primary).toBe(1)
  })

  test('count makes that many copies', () => {
    const got = run(text, [{ anchor: 3, head: 3 }], ['2', 'C'])
    expect(got.selections).toEqual([{ anchor: 3, head: 3 }, { anchor: 11, head: 11 }, { anchor: 16, head: 16 }])
    expect(got.primary).toBe(2)
  })

  test('copies a range and a multi-line range by its height', () => {
    expect(run(text, [{ anchor: 0, head: 2 }], ['C']).selections).toEqual([{ anchor: 0, head: 2 }, { anchor: 5, head: 7 }])
    expect(run(text, [{ anchor: 0, head: 7 }], ['C']).selections).toEqual([{ anchor: 0, head: 7 }, { anchor: 8, head: 15 }])
  })

  test('alt-C copies upwards', () => {
    const got = run(text, [{ anchor: 11, head: 11 }], ['alt-C'])
    expect(got.selections).toEqual([{ anchor: 3, head: 3 }, { anchor: 11, head: 11 }])
    expect(got.primary).toBe(0)
  })

  test('a copy landing on an existing cursor merges with it', () => {
    const got = run('ab\nab\n', [{ anchor: 0, head: 0 }, { anchor: 3, head: 3 }], ['C'])
    expect(got.selections).toEqual([{ anchor: 0, head: 0 }, { anchor: 3, head: 3 }, { anchor: 6, head: 6 }])
    expect(got.primary).toBe(1)
  })
})

describe('X / alt-x line bounds', () => {
  const text = 'ab\ncd\nef\n'

  test('X extends to whole lines, keeping direction; full lines stay put', () => {
    expect(run(text, [{ anchor: 4, head: 4 }], ['X']).selections).toEqual([{ anchor: 3, head: 6 }])
    expect(run(text, [{ anchor: 7, head: 1 }], ['X']).selections).toEqual([{ anchor: 9, head: 0 }])
    expect(run(text, [{ anchor: 0, head: 3 }], ['X']).selections).toEqual([{ anchor: 0, head: 3 }])
  })

  test('alt-x shrinks to fully covered lines; single-line selections stay put', () => {
    expect(run(text, [{ anchor: 1, head: 7 }], ['alt-x']).selections).toEqual([{ anchor: 3, head: 6 }])
    expect(run(text, [{ anchor: 7, head: 1 }], ['alt-x']).selections).toEqual([{ anchor: 6, head: 3 }])
    expect(run(text, [{ anchor: 0, head: 6 }], ['alt-x']).selections).toEqual([{ anchor: 0, head: 6 }])
    expect(run(text, [{ anchor: 1, head: 2 }], ['alt-x']).selections).toEqual([{ anchor: 1, head: 2 }])
  })
})

describe('alt-s split on newlines', () => {
  test('one selection per line without line endings; primary resets to the first', () => {
    const got = run('ab\ncd\nef\nz', [{ anchor: 0, head: 5 }, { anchor: 9, head: 9 }], ['alt-s'], { primary: 1 })
    expect(got.selections).toEqual([{ anchor: 0, head: 2 }, { anchor: 3, head: 5 }, { anchor: 9, head: 9 }])
    expect(got.primary).toBe(0)
  })

  test('blank lines become cursors and CRLF is excluded', () => {
    expect(run('a\n\nb\n', [{ anchor: 0, head: 5 }], ['alt-s']).selections).toEqual([{ anchor: 0, head: 1 }, { anchor: 2, head: 2 }, { anchor: 3, head: 4 }])
    expect(run('ab\r\ncd', [{ anchor: 0, head: 6 }], ['alt-s']).selections).toEqual([{ anchor: 0, head: 2 }, { anchor: 4, head: 6 }])
  })
})

describe('_ trim selections', () => {
  test('trims whitespace from both ends, keeping direction', () => {
    expect(run('  ab  \n cd \n', [{ anchor: 0, head: 6 }, { anchor: 7, head: 11 }], ['_']).selections).toEqual([{ anchor: 2, head: 4 }, { anchor: 8, head: 10 }])
    expect(run('  ab  \n', [{ anchor: 6, head: 0 }], ['_']).selections).toEqual([{ anchor: 4, head: 2 }])
  })

  test('drops whitespace-only selections; a dropped primary falls to the last', () => {
    const got = run('ab   cd\n', [{ anchor: 0, head: 2 }, { anchor: 2, head: 5 }, { anchor: 5, head: 7 }], ['_'], { primary: 1 })
    expect(got.selections).toEqual([{ anchor: 0, head: 2 }, { anchor: 5, head: 7 }])
    expect(got.primary).toBe(1)
  })

  test('all whitespace collapses to the primary head', () => {
    expect(run('a   b\n', [{ anchor: 1, head: 2 }, { anchor: 2, head: 4 }], ['_']).selections).toEqual([{ anchor: 2, head: 2 }])
  })
})

describe('selection direction and primary keys', () => {
  const text = 'abc def ghi\n'
  const three = [{ anchor: 0, head: 3 }, { anchor: 4, head: 7 }, { anchor: 8, head: 11 }]

  test('alt-; flips and alt-: makes every selection forward', () => {
    expect(run(text, [{ anchor: 0, head: 3 }], ['alt-;']).selections).toEqual([{ anchor: 3, head: 0 }])
    expect(run(text, [{ anchor: 3, head: 0 }, { anchor: 4, head: 7 }], ['alt-:']).selections).toEqual([{ anchor: 0, head: 3 }, { anchor: 4, head: 7 }])
  })

  test('alt-, removes the primary; the next one (or previous if last) takes over', () => {
    const middle = run(text, three, ['alt-,'], { primary: 1 })
    expect(middle.selections).toEqual([three[0], three[2]])
    expect(middle.primary).toBe(1)
    expect(run(text, three, ['alt-,'], { primary: 2 }).primary).toBe(1)
    expect(run(text, [three[0]!], ['alt-,']).selections).toEqual([three[0]])
  })

  test(') and ( rotate the primary by count, wrapping', () => {
    expect(run(text, three, [')']).primary).toBe(1)
    expect(run(text, three, ['(']).primary).toBe(2)
    expect(run(text, three, ['2', ')']).primary).toBe(2)
    // Helix saturates len - count, so a backward count above the selection count does nothing.
    expect(run(text, three, ['5', '('], { primary: 1 }).primary).toBe(1)
  })

  test('alt-minus merges into one range, backward only when both ends were', () => {
    expect(run(text, [three[0]!, three[2]!], ['alt-minus']).selections).toEqual([{ anchor: 0, head: 11 }])
    expect(run(text, [{ anchor: 3, head: 0 }, { anchor: 11, head: 8 }], ['alt-minus']).selections).toEqual([{ anchor: 11, head: 0 }])
    expect(run(text, [{ anchor: 3, head: 0 }, { anchor: 8, head: 11 }], ['alt-minus']).selections).toEqual([{ anchor: 0, head: 11 }])
  })
})

describe('[ space / ] space add blank lines', () => {
  const text = 'ab\ncd\n'
  const edit = (input: string, selections: Selection[], keys: string[]) => {
    const got = run(input, selections, keys)
    return { text: got.text, selections: got.selections }
  }

  test('below keeps the cursor; above shifts it down with its line', () => {
    expect(edit(text, [{ anchor: 1, head: 1 }], [']', 'space'])).toEqual({ text: 'ab\n\ncd\n', selections: [{ anchor: 1, head: 1 }] })
    expect(edit(text, [{ anchor: 4, head: 4 }], ['[', 'space'])).toEqual({ text: 'ab\n\ncd\n', selections: [{ anchor: 5, head: 5 }] })
  })

  test('count inserts that many lines', () => {
    expect(edit(text, [{ anchor: 0, head: 0 }], ['2', '[', 'space'])).toEqual({ text: '\n\nab\ncd\n', selections: [{ anchor: 2, head: 2 }] })
  })

  test('selections on one line insert once; a line selection keeps its end', () => {
    expect(edit(text, [{ anchor: 0, head: 0 }, { anchor: 1, head: 1 }], [']', 'space'])).toEqual({ text: 'ab\n\ncd\n', selections: [{ anchor: 0, head: 0 }, { anchor: 1, head: 1 }] })
    expect(edit(text, [{ anchor: 0, head: 3 }], [']', 'space'])).toEqual({ text: 'ab\n\ncd\n', selections: [{ anchor: 0, head: 3 }] })
    expect(run('ab', [{ anchor: 0, head: 0 }], [']', 'space']).text).toBe('ab\n')
  })
})

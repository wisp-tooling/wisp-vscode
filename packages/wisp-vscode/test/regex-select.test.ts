import { describe, expect, test } from 'vitest'
import { normalizeState } from '../src/core/selection.js'
import { alignSelections, helixRegex, keepOrRemoveMatches, nextSearchMatch, regexMatches, selectionSearchPattern, splitOnMatches } from '../src/core/transforms.js'
import type { EditorState, Selection } from '../src/core/types.js'

function state(text: string, selections: Selection[], extra: Partial<EditorState> = {}): EditorState {
  return normalizeState({ text, selections, primary: 0, mode: 'normal', ...extra })
}

function regex(input: string): RegExp {
  const compiled = helixRegex(input)
  if (!compiled) throw new Error(`bad regex ${input}`)
  return compiled
}

describe('helixRegex', () => {
  test('is smart-case and multi-line', () => {
    expect(regex('foo').test('FOO')).toBe(true)
    expect(regex('Foo').test('FOO')).toBe(false)
    expect(regex('^b').test('a\nb')).toBe(true)
  })

  test('rejects invalid input', () => {
    expect(helixRegex('(')).toBeUndefined()
  })
})

describe('search helpers', () => {
  test('regexMatches skips empty matches', () => {
    expect(regexMatches('ab ab', regex('b|x*'))).toEqual([{ start: 1, end: 2 }, { start: 4, end: 5 }])
  })

  test('n searches past a cursor char and wraps, N searches before the selection and wraps', () => {
    const matches = [{ start: 0, end: 2 }, { start: 4, end: 6 }]
    expect(nextSearchMatch(matches, { start: 0, end: 0 }, 1)).toEqual({ match: { start: 4, end: 6 }, wrapped: false })
    expect(nextSearchMatch(matches, { start: 4, end: 6 }, 1)).toEqual({ match: { start: 0, end: 2 }, wrapped: true })
    expect(nextSearchMatch(matches, { start: 4, end: 6 }, -1)).toEqual({ match: { start: 0, end: 2 }, wrapped: false })
    expect(nextSearchMatch(matches, { start: 1, end: 1 }, -1)).toEqual({ match: { start: 4, end: 6 }, wrapped: true })
    expect(nextSearchMatch([], { start: 0, end: 0 }, 1)).toBeUndefined()
  })

  test('* escapes selections, adds word boundaries and drops duplicates', () => {
    const text = 'foo.bar foo a+b'
    expect(selectionSearchPattern(text, [{ start: 0, end: 3 }, { start: 8, end: 11 }])).toBe('\\bfoo\\b')
    expect(selectionSearchPattern(text, [{ start: 3, end: 5 }])).toBe('\\.b')
    expect(selectionSearchPattern(text, [{ start: 1, end: 3 }, { start: 12, end: 15 }])).toBe('oo\\b|\\ba\\+b')
  })
})

describe('S split selections on regex', () => {
  test('matches the Helix split_on_matches vector', () => {
    const result = splitOnMatches(state(' abcd efg wrs   xyz 123 456', [{ anchor: 0, head: 9 }, { anchor: 11, head: 20 }], { primary: 1 }), regex('\\s+'))
    expect(result.selections).toEqual([
      { anchor: 0, head: 0 },
      { anchor: 1, head: 5 },
      { anchor: 6, head: 9 },
      { anchor: 11, head: 13 },
      { anchor: 16, head: 19 },
    ])
    expect(result.primary).toBe(0)
  })

  test('makes backward selections forward and leaves cursors alone', () => {
    const result = splitOnMatches(state('a,b c', [{ anchor: 3, head: 0 }, { anchor: 4, head: 4 }]), regex(','))
    expect(result.selections).toEqual([
      { anchor: 0, head: 1 },
      { anchor: 2, head: 3 },
      { anchor: 4, head: 4 },
    ])
  })

  test('keeps select mode', () => {
    expect(splitOnMatches(state('a b', [{ anchor: 0, head: 3 }], { mode: 'select' }), regex(' ')).mode).toBe('select')
  })
})

describe('K / alt-K keep or remove selections on regex', () => {
  const words = (): EditorState =>
    state('foo bar baz', [{ anchor: 0, head: 3 }, { anchor: 4, head: 7 }, { anchor: 8, head: 11 }], { primary: 2 })

  test('keeps matching selections and makes the first primary', () => {
    const result = keepOrRemoveMatches(words(), regex('ba'), false)
    expect(result?.selections).toEqual([{ anchor: 4, head: 7 }, { anchor: 8, head: 11 }])
    expect(result?.primary).toBe(0)
  })

  test('removes matching selections', () => {
    expect(keepOrRemoveMatches(words(), regex('ba'), true)?.selections).toEqual([{ anchor: 0, head: 3 }])
  })

  test('matches a cursor against its char', () => {
    const cursors = state('ab', [{ anchor: 0, head: 0 }, { anchor: 1, head: 1 }])
    expect(keepOrRemoveMatches(cursors, regex('b'), false)?.selections).toEqual([{ anchor: 1, head: 1 }])
  })

  test('gives undefined when nothing remains', () => {
    expect(keepOrRemoveMatches(words(), regex('x'), false)).toBeUndefined()
    expect(keepOrRemoveMatches(words(), regex('\\w'), true)).toBeUndefined()
  })
})

describe('& align selections', () => {
  test('pads cursors into one column and shifts them with their text', () => {
    const result = alignSelections(state('a = 1\nbcd = 2\n', [{ anchor: 2, head: 2 }, { anchor: 10, head: 10 }]), 4)
    expect(result?.text).toBe('a   = 1\nbcd = 2\n')
    expect(result?.selections).toEqual([{ anchor: 4, head: 4 }, { anchor: 12, head: 12 }])
  })

  test('aligns several columns per line', () => {
    const text = 'a,b,c\nlong,x,y\n'
    const result = alignSelections(state(text, [1, 3, 10, 12].map((at) => ({ anchor: at, head: at }))), 4)
    expect(result?.text).toBe('a   ,b,c\nlong,x,y\n')
  })

  test('uses head columns of ranges and expands tabs', () => {
    const result = alignSelections(state('\tab = 1\nc = 2\n', [{ anchor: 1, head: 3 }, { anchor: 8, head: 9 }]), 4)
    expect(result?.text).toBe('\tab = 1\n     c = 2\n')
    expect(result?.selections).toEqual([{ anchor: 1, head: 3 }, { anchor: 13, head: 14 }])
  })

  test('exits select mode', () => {
    expect(alignSelections(state('a\nbb\n', [{ anchor: 0, head: 0 }, { anchor: 2, head: 2 }], { mode: 'select' }), 4)?.mode).toBe('normal')
  })

  test('refuses multi-line selections', () => {
    expect(alignSelections(state('a\nb\n', [{ anchor: 0, head: 3 }]), 4)).toBeUndefined()
  })
})

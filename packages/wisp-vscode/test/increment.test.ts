import { describe, expect, test } from 'vitest'
import { dispatchKey } from '../src/core/commands.js'
import { incrementDateTime, incrementInteger } from '../src/core/increment.js'
import { normalizeState } from '../src/core/selection.js'
import type { EditorState, Selection } from '../src/core/types.js'

function run(text: string, selections: Selection[], keys: string[], extra: Partial<EditorState> = {}): EditorState {
  let state = normalizeState({ text, selections, primary: 0, mode: 'normal', ...extra })
  for (const key of keys) state = dispatchKey(state, key)
  return state
}

// Cases from Helix's helix-core/src/increment tests.
describe('incrementInteger', () => {
  const cases: Array<[string, number, string]> = [
    ['100', 1, '101'],
    ['100', -1, '99'],
    ['99', 1, '100'],
    ['100', -1000, '-900'],
    ['-1', 1, '0'],
    ['1', -2, '-1'],
    ['007', 1, '008'],
    ['0x0100', -1, '0x00ff'],
    ['0x0000', -1, '0x0000'],
    ['0xABCDEF1234567890', 1, '0xABCDEF1234567891'],
    ['0xffffffffffffffff', 1, '0x10000000000000000'],
    ['0o7777', 1, '0o10000'],
    ['0o1000', -1, '0o0777'],
    ['0b00111111', 10, '0b01001001'],
    ['0b11111111', 1, '0b100000000'],
    ['999_999', 1, '1_000_000'],
    ['-999_999', -1, '-1_000_000'],
    ['0x0000_0000_0001', 0x1_ffff_0000, '0x0001_ffff_0001'],
    ['0b11111111_11111111', 1, '0b1_00000000_00000000'],
  ]
  test('matches Helix results', () => {
    for (const [text, amount, expected] of cases) expect(incrementInteger(text, amount)).toBe(expected)
  })

  test('rejects non-numbers and edge separators', () => {
    for (const text of ['9_', '_9', 'a1', '1.5', '0xg', '-', '']) expect(incrementInteger(text, 1)).toBeUndefined()
  })
})

describe('incrementDateTime', () => {
  const cases: Array<[string, number, string]> = [
    ['2020-02-28', 1, '2020-02-29'],
    ['2021-02-28', 1, '2021-03-01'],
    ['2021-01-01', -1, '2020-12-31'],
    ['1980/12/21', 1000, '1983/09/17'],
    ['1980/12/21', -1000, '1978/03/27'],
    ['2021-11-24 07:12:23', 1, '2021-11-24 07:13:23'],
    ['2021-12-31 23:59', 1, '2022-01-01 00:00'],
    ['Wed Nov 24 2021', 1, 'Thu Nov 25 2021'],
    ['24-Nov-2021', 1, '25-Nov-2021'],
    ['2021 Nov 24', 1, '2021 Nov 25'],
    ['Nov 24, 2021', 1, 'Nov 25, 2021'],
    ['7:21:53 am', 1, '7:22:53 am'],
    ['11:59 AM', 1, '12:00 PM'],
    ['12:00 am', -1, '11:59 pm'],
    ['23:59:30', 1, '00:00:30'],
    ['00:00', -1, '23:59'],
  ]
  test('matches Helix results', () => {
    for (const [text, amount, expected] of cases) expect(incrementDateTime(text, amount)).toBe(expected)
  })

  test('rejects impossible dates and times', () => {
    for (const text of ['2021-02-30', '2021-13-01', 'Thu Nov 24 2021', '24:00', '0:30 am', '2021-11-24x']) {
      expect(incrementDateTime(text, 1)).toBeUndefined()
    }
  })
})

describe('ctrl-a / ctrl-x', () => {
  test('a cursor changes only the digit under it', () => {
    const got = run('x = 15\n', [{ anchor: 5, head: 5 }], ['ctrl-a'])
    expect(got.text).toBe('x = 16\n')
    expect(got.selections).toEqual([{ anchor: 5, head: 5 }])
  })

  test('the count is the amount and a longer result is selected', () => {
    const got = run('n 5\n', [{ anchor: 2, head: 2 }], ['7', 'ctrl-a'])
    expect(got.text).toBe('n 12\n')
    expect(got.selections).toEqual([{ anchor: 2, head: 4 }])
    expect(got.count).toBeUndefined()
  })

  test('ctrl-x decrements selections, shifts later ones and leaves select mode', () => {
    const got = run('10 2021-03-01 x\n', [{ anchor: 0, head: 2 }, { anchor: 13, head: 3 }, { anchor: 14, head: 15 }], ['ctrl-x'], { mode: 'select' })
    expect(got.text).toBe('9 2021-02-28 x\n')
    expect(got.selections).toEqual([{ anchor: 0, head: 1 }, { anchor: 2, head: 12 }, { anchor: 13, head: 14 }])
    expect(got.mode).toBe('normal')
  })

  test('nothing changes and select mode stays when no selection is a number', () => {
    const got = run('ab 12\n', [{ anchor: 3, head: 0 }], ['ctrl-a'], { mode: 'select' })
    expect(got.text).toBe('ab 12\n')
    expect(got.selections).toEqual([{ anchor: 3, head: 0 }])
    expect(got.mode).toBe('select')
  })
})

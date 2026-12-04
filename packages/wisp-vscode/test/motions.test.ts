import { describe, expect, test } from 'vitest'
import { moveVertical, windowLine } from '../src/core/motions.js'
import type { EditorState } from '../src/core/types.js'

const text = 'ab\ncd\nef\ngh\n'

describe('moveVertical by many lines (half page)', () => {
  test('moves every cursor, keeping its column and clamping at the file edges', () => {
    const state: EditorState = { text, mode: 'normal', primary: 0, selections: [{ anchor: 1, head: 1 }, { anchor: 4, head: 4 }] }
    expect(moveVertical(state, 3).selections).toEqual([{ anchor: 10, head: 10 }, { anchor: 12, head: 12 }])
    expect(moveVertical(state, -5).selections).toEqual([{ anchor: 1, head: 1 }, { anchor: 1, head: 1 }])
  })

  test('extends selections in select mode', () => {
    const state: EditorState = { text, mode: 'select', primary: 0, selections: [{ anchor: 0, head: 1 }] }
    expect(moveVertical(state, 3).selections).toEqual([{ anchor: 0, head: 10 }])
  })
})

describe('windowLine (Helix goto_window)', () => {
  test('top, center and bottom keep scrolloff from the edges', () => {
    expect(windowLine(10, 40, 5, 1, 'top')).toBe(15)
    expect(windowLine(10, 40, 5, 1, 'center')).toBe(25)
    expect(windowLine(10, 40, 5, 1, 'bottom')).toBe(35)
  })

  test('count offsets from the edge, center ignores it, result stays inside the scrolloff band', () => {
    expect(windowLine(10, 40, 5, 3, 'top')).toBe(17)
    expect(windowLine(10, 40, 5, 3, 'bottom')).toBe(33)
    expect(windowLine(10, 40, 5, 3, 'center')).toBe(25)
    expect(windowLine(10, 40, 5, 100, 'top')).toBe(35)
    expect(windowLine(10, 40, 5, 100, 'bottom')).toBe(15)
  })

  test('scrolloff is capped at half the window height', () => {
    expect(windowLine(0, 4, 10, 1, 'top')).toBe(2)
    expect(windowLine(0, 4, 10, 1, 'bottom')).toBe(2)
    expect(windowLine(0, 9, 0, 1, 'top')).toBe(0)
    expect(windowLine(0, 9, 0, 1, 'bottom')).toBe(9)
  })
})

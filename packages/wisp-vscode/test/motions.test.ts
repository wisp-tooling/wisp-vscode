import { describe, expect, test } from 'vitest'
import { moveVertical } from '../src/core/motions.js'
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

import { clamp, lineColToOffset, lineRangeAt, lineStarts, offsetToLineCol } from './buffer.js'
import { cursor, endOf, replaceSelections, startOf } from './selection.js'
import type { EditorState, Selection } from './types.js'

function isWord(ch: string | undefined): boolean {
  return ch !== undefined && /[A-Za-z0-9_]/.test(ch)
}

function isLongWord(ch: string | undefined): boolean {
  return ch !== undefined && !/\s/.test(ch)
}

function wordAt(text: string, pos: number): Selection {
  if (text.length === 0) return cursor(0)
  let i = Math.max(0, Math.min(pos, text.length - 1))
  while (i < text.length && !isWord(text[i])) i++
  if (i >= text.length) return cursor(text.length)
  let start = i
  while (start > 0 && isWord(text[start - 1])) start--
  let end = i
  while (end < text.length && isWord(text[end])) end++
  return { anchor: start, head: end }
}

export function moveLeft(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const pos = Math.max(0, sel.head - 1)
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : cursor(pos)
  })
}

export function moveRight(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const pos = Math.min(state.text.length, sel.head + 1)
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : cursor(pos)
  })
}

export function moveVertical(state: EditorState, delta: number): EditorState {
  const preferred = state.preferredColumns ? [...state.preferredColumns] : []
  const selections = state.selections.map((sel, i) => {
    const lc = offsetToLineCol(state.text, sel.head)
    const col = preferred[i] ?? lc.col
    preferred[i] = col
    const target = lineColToOffset(state.text, { line: lc.line + delta, col })
    return state.mode === 'select' ? { anchor: sel.anchor, head: target } : cursor(target)
  })
  return { ...state, selections, preferredColumns: preferred }
}

export function moveWordNext(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const from = state.mode === 'select' ? sel.head : endOf(sel)
    let pos = from
    let anchor = from
    if (state.text[pos] === '\n') {
      pos++
      while (pos < state.text.length && state.text[pos] !== '\n' && !isWord(state.text[pos])) pos++
      anchor = pos
    }
    while (pos < state.text.length && isWord(state.text[pos])) pos++
    while (pos < state.text.length && state.text[pos] !== '\n' && !isWord(state.text[pos])) pos++
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : { anchor, head: pos }
  })
}

export function moveWordPrev(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const from = state.mode === 'select' ? sel.head : startOf(sel)
    let pos = from - 1
    let anchor = from
    if (state.text[pos] === '\n') {
      pos--
      while (pos > 0 && state.text[pos] !== '\n' && !isWord(state.text[pos])) pos--
      anchor = pos + 1
    } else {
      while (pos > 0 && !isWord(state.text[pos])) pos--
    }
    while (pos > 0 && isWord(state.text[pos - 1])) pos--
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : { anchor, head: pos }
  })
}

export function moveWordEnd(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const from = state.mode === 'select' ? sel.head : endOf(sel)
    let pos = from
    let anchor = from
    if (state.text[pos] === '\n') {
      pos++
      while (pos < state.text.length && state.text[pos] !== '\n' && !isWord(state.text[pos])) pos++
      anchor = pos
    } else {
      while (pos < state.text.length && !isWord(state.text[pos])) pos++
    }
    while (pos < state.text.length && isWord(state.text[pos])) pos++
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : { anchor, head: pos }
  })
}

export function moveLongWordNext(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const from = state.mode === 'select' ? sel.head : endOf(sel)
    let pos = from
    let anchor = from
    if (state.text[pos] === '\n') {
      pos++
      while (pos < state.text.length && state.text[pos] !== '\n' && !isLongWord(state.text[pos])) pos++
      anchor = pos
    }
    while (pos < state.text.length && isLongWord(state.text[pos])) pos++
    while (pos < state.text.length && state.text[pos] !== '\n' && !isLongWord(state.text[pos])) pos++
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : { anchor, head: pos }
  })
}

export function moveLongWordPrev(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const from = state.mode === 'select' ? sel.head : startOf(sel)
    let pos = from - 1
    let anchor = from
    if (state.text[pos] === '\n') {
      pos--
      while (pos > 0 && state.text[pos] !== '\n' && !isLongWord(state.text[pos])) pos--
      anchor = pos + 1
    } else {
      while (pos > 0 && !isLongWord(state.text[pos])) pos--
    }
    while (pos > 0 && isLongWord(state.text[pos - 1])) pos--
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : { anchor, head: pos }
  })
}

export function moveLongWordEnd(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const from = state.mode === 'select' ? sel.head : endOf(sel)
    let pos = from
    let anchor = from
    if (state.text[pos] === '\n') {
      pos++
      while (pos < state.text.length && state.text[pos] !== '\n' && !isLongWord(state.text[pos])) pos++
      anchor = pos
    } else {
      while (pos < state.text.length && !isLongWord(state.text[pos])) pos++
    }
    while (pos < state.text.length && isLongWord(state.text[pos])) pos++
    return state.mode === 'select' ? { anchor: sel.anchor, head: pos } : { anchor, head: pos }
  })
}

// Helix extend_line_below (x): select every line the selection touches plus count - 1 more,
// or count more when those lines are already fully selected.
export function selectLine(state: EditorState, count = 1): EditorState {
  const starts = lineStarts(state.text)
  const lineStart = (line: number) => (line < starts.length ? starts[line]! : state.text.length)
  const lineOf = (offset: number) => offsetToLineCol(state.text, offset).line
  return replaceSelections(state, (sel) => {
    const from = startOf(sel)
    const to = endOf(sel)
    const startLine = lineOf(from)
    const endLine = lineOf(Math.max(from, to - 1))
    const start = lineStart(startLine)
    const end = lineStart(endLine + 1)
    const extra = from === start && to === end && to > from ? count : count - 1
    return { anchor: start, head: lineStart(endLine + 1 + extra) }
  })
}

export function selectFile(state: EditorState): EditorState {
  return { ...state, selections: [{ anchor: 0, head: state.text.length }], primary: 0, preferredColumns: undefined }
}

function gotoTarget(state: EditorState, sel: Selection, target: number): Selection {
  return state.mode === 'select' ? { anchor: sel.anchor, head: target } : cursor(target)
}

export function gotoFileStart(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => gotoTarget(state, sel, 0))
}

// Helix goto_last_line (ge): start of the last line, skipping the empty line after a trailing newline.
export function gotoFileEnd(state: EditorState): EditorState {
  return gotoLine(state, Number.MAX_SAFE_INTEGER)
}

// Helix goto_line: 1-based line, clamped to the last line, skipping the empty line after a trailing newline.
export function gotoLine(state: EditorState, line: number): EditorState {
  const starts = lineStarts(state.text)
  const last = starts.length > 1 && starts[starts.length - 1] === state.text.length ? starts.length - 2 : starts.length - 1
  const target = starts[clamp(line - 1, 0, last)]!
  return replaceSelections(state, (sel) => gotoTarget(state, sel, target))
}

// Helix goto_window_*: 0-based target line within the visible lines [top, bottom], kept `scrolloff`
// lines from the edges. Count counts from the top or bottom edge; center ignores it.
export function windowLine(top: number, bottom: number, scrolloff: number, count: number, align: 'top' | 'center' | 'bottom'): number {
  const off = Math.min(scrolloff, Math.floor((bottom - top) / 2))
  const line = align === 'top' ? top + off + count - 1 : align === 'center' ? top + Math.floor((bottom - top) / 2) : bottom - off - (count - 1)
  return clamp(line, top + off, bottom - off)
}

export function gotoLineStart(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => gotoTarget(state, sel, lineRangeAt(state.text, sel.head).start))
}

export function gotoLineEnd(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => gotoTarget(state, sel, lineRangeAt(state.text, sel.head).endNoNewline))
}

export function gotoFirstNonWhitespace(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => {
    const r = lineRangeAt(state.text, sel.head)
    let pos = r.start
    while (pos < r.endNoNewline && /\s/.test(state.text[pos]!)) pos++
    return gotoTarget(state, sel, pos)
  })
}

export function insertAtLineStart(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => cursor(lineRangeAt(state.text, sel.head).start))
}

export function insertAtLineEnd(state: EditorState): EditorState {
  return replaceSelections(state, (sel) => cursor(lineRangeAt(state.text, sel.head).endNoNewline))
}

// Helix find_char with a count goes to the nth match and stays put when there are fewer.
export function findChar(state: EditorState, char: string, direction: -1 | 1, till: boolean, count = 1): EditorState {
  return replaceSelections(state, (sel) => {
    const line = lineRangeAt(state.text, sel.head)
    let pos = sel.head + direction
    let remaining = count
    const limit = direction > 0 ? line.endNoNewline : line.start - 1
    while (direction > 0 ? pos < limit : pos > limit) {
      if (state.text[pos] === char && --remaining === 0) {
        const target = till ? pos - direction : pos
        return state.mode === 'select' ? { anchor: sel.anchor, head: target } : cursor(target)
      }
      pos += direction
    }
    return sel
  })
}

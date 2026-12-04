import { lineStarts } from './buffer.js'
import { incrementDateTime, incrementInteger } from './increment.js'
import { cursor, endOf, normalizeState, startOf } from './selection.js'
import type { EditorState, Selection } from './types.js'

// Helix keys that reshape selections or change case. A collapsed cursor stands for Helix's
// 1-wide block cursor: it covers the char at head.

function isCollapsed(sel: Selection): boolean {
  return sel.anchor === sel.head
}

function isBackward(sel: Selection): boolean {
  return sel.head < sel.anchor
}

function directed(start: number, end: number, backward: boolean): Selection {
  return backward ? { anchor: end, head: start } : { anchor: start, head: end }
}

function isWhitespace(ch: string | undefined): boolean {
  return ch !== undefined && /\s/.test(ch)
}

function lineIndex(starts: number[], offset: number): number {
  let lo = 0
  let hi = starts.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (starts[mid]! <= offset) lo = mid
    else hi = mid - 1
  }
  return lo
}

function lineStartOrEnd(starts: number[], textLength: number, line: number): number {
  return line < starts.length ? starts[line]! : textLength
}

// Helix Range::line_range: first and last line the selection touches.
function lineRange(starts: number[], sel: Selection): [number, number] {
  const from = startOf(sel)
  const to = endOf(sel)
  return [lineIndex(starts, from), lineIndex(starts, to > from ? to - 1 : from)]
}

function withSelections(state: EditorState, selections: Selection[], primary: number): EditorState {
  return normalizeState({ ...state, selections, primary, count: undefined, pending: undefined, preferredColumns: undefined })
}

export function switchCase(text: string): string {
  return [...text].map((ch) => (ch !== ch.toUpperCase() ? ch.toUpperCase() : ch !== ch.toLowerCase() ? ch.toLowerCase() : ch)).join('')
}

// Helix switch_case / switch_to_lowercase / switch_to_uppercase: selections keep their shape,
// then select mode exits.
export function changeCase(state: EditorState, change: (text: string) => string): EditorState {
  const edits = state.selections
    .map((sel, index) => {
      const start = startOf(sel)
      const end = isCollapsed(sel) ? Math.min(state.text.length, start + 1) : endOf(sel)
      return { index, start, end, text: change(state.text.slice(start, end)) }
    })
    .sort((a, b) => a.start - b.start)
  let text = ''
  let last = 0
  let delta = 0
  const selections = state.selections.map((sel) => ({ ...sel }))
  for (const edit of edits) {
    text += state.text.slice(last, edit.start) + edit.text
    last = edit.end
    const sel = state.selections[edit.index]!
    const start = edit.start + delta
    selections[edit.index] = isCollapsed(sel) ? cursor(start) : directed(start, start + edit.text.length, isBackward(sel))
    delta += edit.text.length - (edit.end - edit.start)
  }
  text += state.text.slice(last)
  return { ...withSelections({ ...state, text }, selections, state.primary), mode: 'normal' }
}

// Helix extend_to_line_bounds (X).
export function extendToLineBounds(state: EditorState): EditorState {
  const starts = lineStarts(state.text)
  const selections = state.selections.map((sel) => {
    const [first, last] = lineRange(starts, sel)
    return directed(starts[first]!, lineStartOrEnd(starts, state.text.length, last + 1), isBackward(sel))
  })
  return withSelections(state, selections, state.primary)
}

// Helix shrink_to_line_bounds (alt-x): drop partial first/last lines; single-line selections stay.
export function shrinkToLineBounds(state: EditorState): EditorState {
  const starts = lineStarts(state.text)
  const selections = state.selections.map((sel) => {
    const [first, last] = lineRange(starts, sel)
    if (first === last) return sel
    let start = starts[first]!
    let end = lineStartOrEnd(starts, state.text.length, last + 1)
    if (start !== startOf(sel)) start = lineStartOrEnd(starts, state.text.length, first + 1)
    if (end !== endOf(sel)) end = starts[last]!
    return directed(start, end, isBackward(sel))
  })
  return withSelections(state, selections, state.primary)
}

// Helix split_selection_on_newline (alt-s): one forward selection per line, line endings excluded.
export function splitOnNewline(state: EditorState): EditorState {
  const selections: Selection[] = []
  for (const sel of state.selections) {
    if (isCollapsed(sel)) {
      selections.push(sel)
      continue
    }
    const to = endOf(sel)
    let start = startOf(sel)
    for (let newline = state.text.indexOf('\n', start); newline !== -1 && newline < to; newline = state.text.indexOf('\n', start)) {
      const end = newline > start && state.text[newline - 1] === '\r' ? newline - 1 : newline
      selections.push({ anchor: start, head: end })
      start = newline + 1
    }
    if (start < to) selections.push({ anchor: start, head: to })
  }
  return withSelections(state, selections, 0)
}

// Helix trim_selections (_): drop whitespace-only selections, trim the rest.
export function trimSelections(state: EditorState): EditorState {
  const kept: Array<{ selection: Selection; primary: boolean }> = []
  state.selections.forEach((sel, index) => {
    const primary = index === state.primary
    if (isCollapsed(sel)) {
      const ch = state.text[sel.head]
      if (ch !== undefined && !isWhitespace(ch)) kept.push({ selection: sel, primary })
      return
    }
    let start = startOf(sel)
    let end = endOf(sel)
    while (start < end && isWhitespace(state.text[start])) start++
    while (end > start && isWhitespace(state.text[end - 1])) end--
    if (start < end) kept.push({ selection: directed(start, end, isBackward(sel)), primary })
  })
  if (kept.length === 0) {
    const primary = state.selections[state.primary] ?? state.selections[0]!
    return withSelections(state, [cursor(primary.head)], 0)
  }
  const primary = kept.findIndex((item) => item.primary)
  return withSelections(state, kept.map((item) => item.selection), primary === -1 ? kept.length - 1 : primary)
}

// Helix flip_selections (alt-;).
export function flipSelections(state: EditorState): EditorState {
  return withSelections(state, state.selections.map((sel) => ({ anchor: sel.head, head: sel.anchor })), state.primary)
}

// Helix ensure_selections_forward (alt-:).
export function ensureForward(state: EditorState): EditorState {
  return withSelections(state, state.selections.map((sel) => ({ anchor: startOf(sel), head: endOf(sel) })), state.primary)
}

// Helix remove_primary_selection (alt-,): the next selection becomes primary, or the previous if it was last.
export function removePrimary(state: EditorState): EditorState {
  if (state.selections.length < 2) return withSelections(state, state.selections, state.primary)
  const selections = state.selections.filter((_, index) => index !== state.primary)
  return withSelections(state, selections, Math.min(state.primary, selections.length - 1))
}

// Helix rotate_selections_forward / backward ( ) and ( ( ).
export function rotatePrimary(state: EditorState, direction: 1 | -1, count: number): EditorState {
  const len = state.selections.length
  // Helix saturates len - count, so a backward count above the selection count is a no-op.
  const primary = direction === 1 ? (state.primary + count) % len : (state.primary + (Math.max(0, len - count) % len)) % len
  return withSelections(state, state.selections, primary)
}

// Helix merge_selections (alt-minus): one selection from the first start to the last end.
export function mergeSelections(state: EditorState): EditorState {
  const first = state.selections[0]!
  const last = state.selections[state.selections.length - 1]!
  const merged = isBackward(first) && isBackward(last)
    ? { anchor: Math.max(first.anchor, last.anchor), head: Math.min(first.head, last.head) }
    : { anchor: Math.min(startOf(first), startOf(last)), head: Math.max(endOf(first), endOf(last)) }
  return withSelections(state, [merged], 0)
}

// Helix copy_selection_on_next_line / prev_line (C / alt-C). Columns count chars, not tab stops.
export function copySelectionOnLine(state: EditorState, direction: 1 | -1, count: number): EditorState {
  const starts = lineStarts(state.text)
  const lines = starts.length
  const lineEnd = (row: number): number => (row + 1 < lines ? starts[row + 1]! - 1 : state.text.length)
  const coords = (offset: number) => {
    const row = lineIndex(starts, offset)
    return { row, col: offset - starts[row]! }
  }
  const at = (row: number, col: number): number => Math.min(starts[row]! + col, lineEnd(row))

  const selections: Selection[] = [...state.selections]
  let primary = state.primary
  state.selections.forEach((sel, index) => {
    const collapsed = isCollapsed(sel)
    const backward = isBackward(sel)
    const head = coords(backward || collapsed ? sel.head : sel.head - 1)
    const anchor = coords(backward ? sel.anchor - 1 : sel.anchor)
    const height = Math.abs(head.row - anchor.row) + 1
    for (let copies = 0, step = 1; copies < count; step++) {
      const offset = step * height
      const anchorRow = direction === 1 ? anchor.row + offset : Math.max(0, anchor.row - offset)
      const headRow = direction === 1 ? head.row + offset : Math.max(0, head.row - offset)
      if (anchorRow >= lines || headRow >= lines) break
      const anchorAt = at(anchorRow, anchor.col)
      const headAt = at(headRow, head.col)
      if (anchorAt - starts[anchorRow]! === anchor.col && headAt - starts[headRow]! === head.col) {
        if (index === state.primary) primary = selections.length
        selections.push(collapsed ? cursor(headAt) : headAt < anchorAt ? { anchor: anchorAt + 1, head: headAt } : { anchor: anchorAt, head: headAt + 1 })
        copies++
      }
      if (anchorRow === 0 && headRow === 0) break
    }
  })
  return withSelections(state, selections, primary)
}

// Helix add_newline_above / below ([ space / ] space): insert count blank lines, selections stay put.
// Selections sharing a line insert once (Helix inserts once per selection).
export function addNewlines(state: EditorState, where: 'above' | 'below', count: number): EditorState {
  const starts = lineStarts(state.text)
  const positions = [
    ...new Set(
      state.selections.map((sel) => {
        const [first, last] = lineRange(starts, sel)
        return where === 'above' ? starts[first]! : lineStartOrEnd(starts, state.text.length, last + 1)
      }),
    ),
  ].sort((a, b) => a - b)
  const inserted = '\n'.repeat(count)
  let text = ''
  let last = 0
  for (const pos of positions) {
    text += state.text.slice(last, pos) + inserted
    last = pos
  }
  text += state.text.slice(last)
  // Starts move when text is inserted at them; ends only when it's inserted before them.
  const shift = (offset: number, atStart: boolean): number =>
    offset + positions.filter((pos) => (atStart ? offset >= pos : offset > pos)).length * count
  const selections = state.selections.map((sel) => {
    if (isCollapsed(sel)) return cursor(shift(sel.head, true))
    return directed(shift(startOf(sel), true), shift(endOf(sel), false), isBackward(sel))
  })
  return withSelections({ ...state, text }, selections, state.primary)
}

// Helix increment/decrement (ctrl-a / ctrl-x): each selection's whole text (a cursor: its char)
// changes by amount if it is an integer or date/time. Helix makes every selection forward and
// exits select mode, but only when something changed.
export function incrementSelections(state: EditorState, amount: number): EditorState {
  const order = state.selections.map((sel, index) => ({ sel, index })).sort((a, b) => startOf(a.sel) - startOf(b.sel))
  const selections = state.selections.map((sel) => ({ ...sel }))
  let text = ''
  let last = 0
  let delta = 0
  let changed = false
  for (const { sel, index } of order) {
    const start = startOf(sel)
    const end = isCollapsed(sel) ? Math.min(state.text.length, start + 1) : endOf(sel)
    const fragment = state.text.slice(start, end)
    const next = incrementInteger(fragment, amount) ?? incrementDateTime(fragment, amount)
    const newStart = start + delta
    const length = next === undefined ? end - start : next.length
    selections[index] = isCollapsed(sel) && length <= 1 ? cursor(newStart) : { anchor: newStart, head: newStart + length }
    if (next === undefined) continue
    changed = true
    text += state.text.slice(last, start) + next
    last = end
    delta += next.length - fragment.length
  }
  if (!changed) return { ...state, count: undefined, pending: undefined }
  text += state.text.slice(last)
  return { ...withSelections({ ...state, text }, selections, state.primary), mode: 'normal' }
}

// Helix regex_prompt: input is always a regex, multi-line, and smart-case (case-insensitive
// unless it has an uppercase char). Invalid input gives undefined.
export function helixRegex(input: string): RegExp | undefined {
  try {
    return new RegExp(input, /\p{Uppercase}/u.test(input) ? 'gmu' : 'gimu')
  } catch {
    return undefined
  }
}

export type Match = { start: number; end: number }

// Non-empty, non-overlapping matches of a global regex.
export function regexMatches(text: string, regex: RegExp): Match[] {
  const matches: Match[] = []
  for (const match of text.matchAll(withFlags(regex, true))) {
    const start = match.index ?? 0
    if (match[0].length > 0) matches.push({ start, end: start + match[0].length })
  }
  return matches
}

// Helix search_impl: forward takes the first match from the end of the primary selection (a cursor
// covers its char), backward the last match ending before its start; both wrap around.
export function nextSearchMatch(matches: Match[], primary: Match, direction: -1 | 1): { match: Match; wrapped: boolean } | undefined {
  if (direction > 0) {
    const from = primary.end > primary.start ? primary.end : primary.start + 1
    const match = matches.find((candidate) => candidate.start >= from)
    if (match) return { match, wrapped: false }
    return matches[0] && { match: matches[0], wrapped: true }
  }
  const before = matches.filter((candidate) => candidate.end <= primary.start)
  const match = before[before.length - 1]
  if (match) return { match, wrapped: false }
  const last = matches[matches.length - 1]
  return last && { match: last, wrapped: true }
}

const isSearchWordChar = (ch: string | undefined) => ch !== undefined && /[\p{L}\p{N}_]/u.test(ch)

// Helix search_selection_detect_word_boundaries (*): escape each selection's text, add \b where it
// starts or ends on a word boundary, drop duplicates and join with |.
export function selectionSearchPattern(text: string, ranges: Match[]): string {
  const patterns = ranges.map(({ start, end }) => {
    const prefix = start < text.length && isSearchWordChar(text[start]) && !isSearchWordChar(text[start - 1]) ? '\\b' : ''
    const suffix = end > 0 && end < text.length && isSearchWordChar(text[end - 1]) && !isSearchWordChar(text[end]) ? '\\b' : ''
    return prefix + text.slice(start, end).replace(/[\\^$.*+?()[\]{}|]/g, '\\$&') + suffix
  })
  return [...new Set(patterns)].join('|')
}

function withFlags(regex: RegExp, global: boolean): RegExp {
  const flags = regex.flags.replace(/[gy]/g, '')
  return new RegExp(regex.source, global ? `${flags}g` : flags)
}

// Helix split_selection (S): split each selection on the regex matches, dropping the matched
// text. Results are forward and the first becomes primary; cursors are left alone.
export function splitOnMatches(state: EditorState, regex: RegExp): EditorState {
  const global = withFlags(regex, true)
  const selections: Selection[] = []
  for (const sel of state.selections) {
    if (isCollapsed(sel)) {
      selections.push(sel)
      continue
    }
    const from = startOf(sel)
    const to = endOf(sel)
    let start = from
    for (const match of state.text.slice(from, to).matchAll(global)) {
      const matchStart = from + (match.index ?? 0)
      selections.push({ anchor: start, head: matchStart })
      start = matchStart + match[0].length
    }
    if (start < to) selections.push({ anchor: start, head: to })
  }
  return withSelections(state, selections, 0)
}

// Helix keep_selections / remove_selections (K / alt-K): keep the selections whose text (a
// cursor: its char) matches, or doesn't when removing. The first kept becomes primary; nothing
// kept gives undefined so the caller can report "no selections remaining".
export function keepOrRemoveMatches(state: EditorState, regex: RegExp, remove: boolean): EditorState | undefined {
  const test = withFlags(regex, false)
  const kept = state.selections.filter((sel) => {
    const start = startOf(sel)
    const end = isCollapsed(sel) ? Math.min(state.text.length, start + 1) : endOf(sel)
    return test.test(state.text.slice(start, end)) !== remove
  })
  return kept.length === 0 ? undefined : withSelections(state, kept, 0)
}

// Helix align_selections (&): insert spaces before each selection so the selection heads on each
// line line up in columns. Tabs expand to tabWidth. Multi-line selections give undefined.
export function alignSelections(state: EditorState, tabWidth: number): EditorState | undefined {
  const starts = lineStarts(state.text)
  const coords = (offset: number) => {
    const row = lineIndex(starts, offset)
    let col = 0
    for (const ch of state.text.slice(starts[row]!, offset)) col = ch === '\t' ? col + tabWidth - (col % tabWidth) : col + 1
    return { row, col }
  }
  const order = state.selections.map((sel, index) => ({ sel, index })).sort((a, b) => startOf(a.sel) - startOf(b.sel))

  const widths: number[] = []
  const heads: Array<{ row: number; col: number }> = []
  let previousRow = -1
  let column = 0
  let running = 0
  for (const { sel } of order) {
    // A cursor is Helix's 1-wide range, whose head is the next char.
    const head = coords(isCollapsed(sel) ? Math.min(state.text.length, sel.head + 1) : sel.head)
    if (head.row !== coords(sel.anchor).row) return undefined
    if (head.row !== previousRow) {
      column = 0
      running = 0
      previousRow = head.row
    }
    const width = head.col - running
    widths[column] = Math.max(widths[column] ?? 0, width)
    heads.push(head)
    running += width
    column++
  }
  const positions = widths.map((_, i) => widths.slice(0, i + 1).reduce((sum, width) => sum + width, 0))

  const inserts: Array<{ pos: number; length: number }> = []
  previousRow = -1
  order.forEach(({ sel }, i) => {
    const head = heads[i]!
    if (head.row !== previousRow) {
      column = 0
      running = 0
      previousRow = head.row
    }
    const length = Math.max(0, positions[column]! - head.col - running)
    inserts.push({ pos: startOf(sel), length })
    column++
    running += length
  })

  let text = ''
  let last = 0
  for (const { pos, length } of inserts) {
    text += state.text.slice(last, pos) + ' '.repeat(length)
    last = pos
  }
  text += state.text.slice(last)
  // Starts move past text inserted at them; ends only past text inserted before them.
  const shift = (offset: number, atStart: boolean): number =>
    offset + inserts.reduce((sum, { pos, length }) => sum + ((atStart ? pos <= offset : pos < offset) ? length : 0), 0)
  const selections = state.selections.map((sel) =>
    isCollapsed(sel) ? cursor(shift(sel.head, true)) : directed(shift(startOf(sel), true), shift(endOf(sel), false), isBackward(sel)),
  )
  return { ...withSelections({ ...state, text }, selections, state.primary), mode: 'normal' }
}

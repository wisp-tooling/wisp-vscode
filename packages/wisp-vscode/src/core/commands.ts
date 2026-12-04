import { moveLeft, moveRight, moveVertical, moveWordNext, moveWordPrev, moveWordEnd, moveLongWordNext, moveLongWordPrev, moveLongWordEnd, selectLine, selectFile, gotoFileStart, gotoFileEnd, gotoLine, gotoLineStart, gotoLineEnd, gotoFirstNonWhitespace, insertAtLineStart, insertAtLineEnd, findChar } from './motions.js'
import { lineRangeAt } from './buffer.js'
import { cursor, endOf, normalizeState, replaceSelections, startOf } from './selection.js'
import { deleteSurround, gotoMatchingBracket, replaceSurround, selectSurround, selectTextObject, surroundSelections } from './surround.js'
import { addNewlines, changeCase, copySelectionOnLine, ensureForward, extendToLineBounds, flipSelections, incrementSelections, mergeSelections, removePrimary, rotatePrimary, shrinkToLineBounds, splitOnNewline, switchCase, trimSelections } from './transforms.js'
import type { DelegateCommand, DispatchResult, EditorState, Selection } from './types.js'

function withMode(state: EditorState, mode: EditorState['mode']): EditorState {
  return { ...state, mode, pending: undefined, count: undefined }
}

function withCountCleared(state: EditorState): EditorState {
  return state.count === undefined ? state : { ...state, count: undefined }
}

function repeatMotion(state: EditorState, times: number, motion: (s: EditorState) => EditorState): EditorState {
  let next = state
  for (let i = 0; i < times; i++) next = motion(next)
  return next
}

function selectedTexts(state: EditorState): string[] {
  return state.selections.map((sel) => state.text.slice(startOf(sel), endOf(sel)))
}

function yankSelections(state: EditorState): EditorState {
  return { ...withCountCleared(state), yanked: selectedTexts(state), pending: undefined }
}

function yankJoinedSelections(state: EditorState): EditorState {
  return { ...withCountCleared(state), yanked: [selectedTexts(state).join('\n')], pending: undefined }
}

function pastePoint(sel: Selection, where: 'after' | 'before', textLength: number): number {
  if (startOf(sel) !== endOf(sel)) return where === 'after' ? endOf(sel) : startOf(sel)
  return where === 'after' ? Math.min(textLength, sel.head + 1) : sel.head
}

function insertNewLines(state: EditorState, where: 'above' | 'below'): EditorState {
  const ordered = state.selections
    .map((sel, index) => {
      const range = lineRangeAt(state.text, sel.head)
      const at = where === 'above' ? range.start : range.end
      return { at, index, primary: index === state.primary }
    })
    .filter((item, index, all) => all.findIndex((other) => other.at === item.at) === index)
    .sort((a, b) => b.at - a.at)
  let text = state.text
  const cursors: Array<{ offset: number; primary: boolean }> = []
  for (const item of ordered) {
    text = text.slice(0, item.at) + '\n' + text.slice(item.at)
    cursors.push({ offset: item.at, primary: item.primary })
  }
  for (const item of cursors) {
    const insertedBefore = ordered.filter((edit) => edit.at < item.offset).length
    item.offset += insertedBefore
  }
  cursors.reverse()
  const primary = Math.max(0, cursors.findIndex((item) => item.primary))
  return normalizeState({ ...withCountCleared(state), text, selections: cursors.map((item) => cursor(item.offset)), primary, pending: undefined })
}

function replaceSelectionsWithTexts(state: EditorState, replacements: string[]): EditorState {
  const primarySelection = state.selections[state.primary] ?? state.selections[0]!
  const ordered = state.selections
    .map((sel, index) => ({ start: startOf(sel), end: endOf(sel), index, text: replacements[index] ?? replacements[state.primary] ?? replacements[0] ?? '', primary: sel === primarySelection }))
    .sort((a, b) => b.start - a.start)
  let text = state.text
  const nextSelections: Array<{ selection: Selection; primary: boolean }> = []
  for (const item of ordered) {
    const end = item.start === item.end ? Math.min(text.length, item.end + 1) : item.end
    text = text.slice(0, item.start) + item.text + text.slice(end)
    nextSelections.push({ selection: { anchor: item.start, head: item.start + item.text.length }, primary: item.primary })
  }
  nextSelections.reverse()
  const primary = Math.max(0, nextSelections.findIndex((item) => item.primary))
  return normalizeState({ ...withCountCleared(state), text, selections: nextSelections.map((item) => item.selection), primary, pending: undefined })
}

function replaceSelectionsWithChar(state: EditorState, char: string): EditorState {
  return replaceSelectionsWithTexts(state, state.selections.map((sel) => char.repeat(Math.max(1, endOf(sel) - startOf(sel)))))
}

// Helix replace_with_yanked (R) and paste (p/P) repeat the register value count times.
function replaceSelectionsWithYanked(state: EditorState, count = 1): EditorState {
  const yanked = state.yanked && state.yanked.length > 0 ? state.yanked : ['']
  return replaceSelectionsWithTexts(state, yanked.map((text) => text.repeat(count)))
}

function pasteSelections(state: EditorState, where: 'after' | 'before', count = 1): EditorState {
  const yanked = state.yanked && state.yanked.length > 0 ? state.yanked : ['']
  if (yanked.every((text) => text.length === 0)) return { ...withCountCleared(state), pending: undefined }
  const ordered = state.selections
    .map((sel, index) => ({ sel, index, at: pastePoint(sel, where, state.text.length), text: (yanked[index] ?? yanked[state.primary] ?? yanked[0]!).repeat(count) }))
    .sort((a, b) => b.at - a.at)
  let text = state.text
  const nextSelections = state.selections.map((selection) => ({ ...selection }))
  for (const item of ordered) {
    text = text.slice(0, item.at) + item.text + text.slice(item.at)
    nextSelections[item.index] = { anchor: item.at, head: item.at + item.text.length }
    for (let i = 0; i < nextSelections.length; i++) {
      if (i === item.index) continue
      if (startOf(nextSelections[i]!) >= item.at) {
        nextSelections[i]!.anchor += item.text.length
        nextSelections[i]!.head += item.text.length
      }
    }
  }
  return normalizeState({ ...withCountCleared(state), text, selections: nextSelections, pending: undefined })
}

function deleteSelections(state: EditorState): EditorState {
  const yanked = selectedTexts(state)
  const primarySelection = state.selections[state.primary] ?? state.selections[0]!
  const primaryStart = startOf(primarySelection)
  const ordered = [...state.selections]
    .map((sel) => ({ start: startOf(sel), end: endOf(sel), primary: sel === primarySelection }))
    .sort((a, b) => b.start - a.start)
  let text = state.text
  const deletedRanges: Array<{ start: number; end: number }> = []
  const cursors: Array<{ offset: number; primary: boolean }> = []
  for (const r of ordered) {
    const end = r.start === r.end ? Math.min(text.length, r.end + 1) : r.end
    text = text.slice(0, r.start) + text.slice(end)
    deletedRanges.push({ start: r.start, end })
    cursors.push({ offset: r.start, primary: r.primary })
  }
  for (const item of cursors) {
    const removedBefore = deletedRanges
      .filter((range) => range.start < item.offset)
      .reduce((sum, range) => sum + range.end - range.start, 0)
    item.offset -= removedBefore
  }
  cursors.reverse()
  const primary = Math.max(0, cursors.findIndex((item) => item.primary))
  return normalizeState({ ...state, text, selections: cursors.map((item) => cursor(item.offset)), primary, pending: undefined, yanked })
}

const delegates: Record<string, DelegateCommand> = {
  u: 'undo',
  U: 'redo',
  '/': 'find.open',
  '?': 'find.prevOpen',
  n: 'find.next',
  N: 'find.prev',
  '*': 'search.selection',
  s: 'search.selectInSelections',
  S: 'selection.split',
  K: 'selection.keep',
  'alt-K': 'selection.remove',
  '&': 'selection.align',
  'space y': 'clipboard.yank',
  'space p': 'clipboard.pasteAfter',
  'space P': 'clipboard.pasteBefore',
  'g d': 'lsp.definition',
  'g r': 'lsp.references',
  'space /': 'search.workspace',
  'space f': 'file.quickOpen',
  'space b': 'buffer.quickOpen',
  'space ?': 'command.palette',
  'space c': 'comment.toggle',
  'space r': 'lsp.rename',
  'space a': 'lsp.codeActions',
  'space k': 'lsp.hover',
  'space h': 'lsp.selectReferences',
  'space s': 'symbol.document',
  'space d': 'diagnostic.picker',
  ': w': 'file.save',
  ': w!': 'file.save',
  ': write': 'file.save',
  ': wa': 'file.saveAll',
  ': wa!': 'file.saveAll',
  ': write-all': 'file.saveAll',
  ': q': 'file.close',
  ': q!': 'file.forceClose',
  ': quit': 'file.close',
  ': qa': 'file.closeAll',
  ': qa!': 'file.forceCloseAll',
  ': quit-all': 'file.closeAll',
  ': wq': 'file.saveAndClose',
  ': wq!': 'file.saveAndForceClose',
  ': write-quit': 'file.saveAndClose',
  ': wqa': 'file.saveAllAndCloseAll',
  ': wqa!': 'file.saveAllAndCloseAll',
  '] d': 'diagnostic.next',
  '[ d': 'diagnostic.prev',
  '] D': 'diagnostic.last',
  '[ D': 'diagnostic.first',
  'z f': 'fold.close',
  'z o': 'fold.open',
  'ctrl-u': 'page.halfUp',
  'ctrl-d': 'page.halfDown',
  '>': 'edit.indent',
  '<': 'edit.unindent',
  '=': 'edit.format',
  J: 'edit.joinLines',
  'alt-o': 'selection.expand',
  'alt-up': 'selection.expand',
  'alt-i': 'selection.shrink',
  'alt-down': 'selection.shrink',
  'ctrl-o': 'jump.back',
  'ctrl-i': 'jump.forward',
  'ctrl-c': 'comment.toggle',
  'g y': 'lsp.typeDefinition',
  'g i': 'lsp.implementation',
  'g n': 'buffer.next',
  'g p': 'buffer.prev',
  'g a': 'buffer.lastAccessed',
  'g .': 'edit.lastModification',
  'g t': 'window.top',
  'g c': 'window.center',
  'g b': 'window.bottom',
  'z z': 'view.center',
  'z c': 'view.center',
  'z t': 'view.top',
  'z b': 'view.bottom',
  'z j': 'view.scrollDown',
  'z k': 'view.scrollUp',
  '] g': 'change.next',
  '[ g': 'change.prev',
  'space F': 'file.quickOpen',
  'space S': 'symbol.workspace',
  'space D': 'diagnostic.workspace',
  'space g': 'scm.changedFiles',
  'space C': 'comment.block',
  'space w w': 'group.next',
  'space w s': 'group.splitDown',
  'space w v': 'group.splitRight',
  'space w t': 'group.transpose',
  'space w q': 'group.close',
  'space w o': 'group.only',
  'space w h': 'group.focusLeft',
  'space w j': 'group.focusDown',
  'space w k': 'group.focusUp',
  'space w l': 'group.focusRight',
  'space w H': 'group.moveLeft',
  'space w J': 'group.moveDown',
  'space w K': 'group.moveUp',
  'space w L': 'group.moveRight',
}

// A count applies to the next command only; keep it while it is being typed or a prefix is pending.
export function dispatch(input: EditorState, key: string): DispatchResult {
  const result = dispatchCommand(input, key)
  const typingCount = (input.pending ?? []).length === 0 && /^[0-9]$/.test(key)
  if (typingCount || result.state.pending !== undefined || result.state.count === undefined) return result
  return { ...result, state: { ...result.state, count: undefined } }
}

function dispatchCommand(input: EditorState, key: string): DispatchResult {
  let state = normalizeState(input)

  if (key === 'escape' || key === 'ctrl-[') return { kind: 'state', state: withMode(state, 'normal') }

  if (state.mode === 'insert') return { kind: 'state', state }

  const pending = state.pending ?? []
  const seq = [...pending, key].join(' ')
  const commandState = pending.length > 0 ? { ...state, pending: undefined } : state
  const count = commandState.count ?? 1

  if (pending.length === 0 && /^[0-9]$/.test(key)) {
    if (key === '0' && commandState.count === undefined) return { kind: 'state', state: withCountCleared(commandState) }
    const nextCount = (commandState.count ?? 0) * 10 + Number(key)
    return { kind: 'state', state: { ...commandState, count: nextCount } }
  }

  switch (seq) {
    case 'i':
      return { kind: 'state', state: withMode(commandState, 'insert') }
    case 'a':
      return { kind: 'state', state: withMode(moveRight(commandState), 'insert') }
    case 'I':
      return { kind: 'state', state: withMode(insertAtLineStart(commandState), 'insert') }
    case 'A':
      return { kind: 'state', state: withMode(insertAtLineEnd(commandState), 'insert') }
    case 'o':
      return { kind: 'state', state: withMode(insertNewLines(commandState, 'below'), 'insert') }
    case 'O':
      return { kind: 'state', state: withMode(insertNewLines(commandState, 'above'), 'insert') }
    case 'v':
      return { kind: 'state', state: withMode(commandState, 'select') }
    case 'h':
    case 'left':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveLeft)) }
    case 'l':
    case 'right':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveRight)) }
    case 'j':
    case 'down':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, (s) => moveVertical(s, 1))) }
    case 'k':
    case 'up':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, (s) => moveVertical(s, -1))) }
    case 'w':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveWordNext)) }
    case 'W':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveLongWordNext)) }
    case 'b':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveWordPrev)) }
    case 'B':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveLongWordPrev)) }
    case 'e':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveWordEnd)) }
    case 'E':
      return { kind: 'state', state: withCountCleared(repeatMotion(commandState, count, moveLongWordEnd)) }
    case 'x':
      return { kind: 'state', state: selectLine(commandState, count) }
    case '%':
      return { kind: 'state', state: selectFile(commandState) }
    case ',':
      return { kind: 'state', state: { ...withCountCleared(commandState), selections: [commandState.selections[commandState.primary]!], primary: 0 } }
    case ';':
      return { kind: 'state', state: replaceSelections(withCountCleared(commandState), (sel) => cursor(sel.head)) }
    case 'y':
      return { kind: 'state', state: yankSelections(commandState) }
    case 'Y':
      return { kind: 'state', state: yankJoinedSelections(commandState) }
    case 'R':
      return { kind: 'state', state: replaceSelectionsWithYanked(commandState, count) }
    case 'p':
      return { kind: 'state', state: pasteSelections(commandState, 'after', count) }
    case 'P':
      return { kind: 'state', state: pasteSelections(commandState, 'before', count) }
    case 'd':
      return { kind: 'state', state: withMode(deleteSelections(commandState), 'normal') }
    case 'c':
      return { kind: 'state', state: withMode(deleteSelections(commandState), 'insert') }
    case 'alt-d':
      return { kind: 'state', state: withMode({ ...deleteSelections(commandState), yanked: commandState.yanked }, 'normal') }
    case 'alt-c':
      return { kind: 'state', state: withMode({ ...deleteSelections(commandState), yanked: commandState.yanked }, 'insert') }
    case '~':
      return { kind: 'state', state: changeCase(commandState, switchCase) }
    case '`':
      return { kind: 'state', state: changeCase(commandState, (text) => text.toLowerCase()) }
    case 'alt-`':
      return { kind: 'state', state: changeCase(commandState, (text) => text.toUpperCase()) }
    case 'C':
      return { kind: 'state', state: copySelectionOnLine(commandState, 1, count) }
    case 'alt-C':
      return { kind: 'state', state: copySelectionOnLine(commandState, -1, count) }
    case 'X':
      return { kind: 'state', state: extendToLineBounds(commandState) }
    case 'alt-x':
      return { kind: 'state', state: shrinkToLineBounds(commandState) }
    case 'alt-s':
      return { kind: 'state', state: splitOnNewline(commandState) }
    case '_':
      return { kind: 'state', state: trimSelections(commandState) }
    case 'alt-;':
      return { kind: 'state', state: flipSelections(commandState) }
    case 'alt-:':
      return { kind: 'state', state: ensureForward(commandState) }
    case 'alt-,':
      return { kind: 'state', state: removePrimary(commandState) }
    case '(':
      return { kind: 'state', state: rotatePrimary(commandState, -1, count) }
    case ')':
      return { kind: 'state', state: rotatePrimary(commandState, 1, count) }
    case 'alt-minus':
      return { kind: 'state', state: mergeSelections(commandState) }
    case '[ space':
      return { kind: 'state', state: addNewlines(commandState, 'above', count) }
    case '] space':
      return { kind: 'state', state: addNewlines(commandState, 'below', count) }
    case 'ctrl-a':
      return { kind: 'state', state: incrementSelections(commandState, count) }
    case 'ctrl-x':
      return { kind: 'state', state: incrementSelections(commandState, -count) }
    case 'G': {
      const cleared = withCountCleared(commandState)
      return { kind: 'state', state: commandState.count === undefined ? gotoFileEnd(cleared) : gotoLine(cleared, commandState.count) }
    }
    case 'g g': {
      const cleared = withCountCleared(commandState)
      return { kind: 'state', state: commandState.count === undefined ? gotoFileStart(cleared) : gotoLine(cleared, commandState.count) }
    }
    case 'g e':
      return { kind: 'state', state: gotoFileEnd(commandState) }
    case 'g h':
      return { kind: 'state', state: gotoLineStart(commandState) }
    case 'g l':
      return { kind: 'state', state: gotoLineEnd(commandState) }
    case 'g s':
      return { kind: 'state', state: gotoFirstNonWhitespace(commandState) }
    case 'm m':
      return { kind: 'state', state: gotoMatchingBracket(commandState) }
  }

  if (pending.length === 1 && pending[0] === 'r') {
    return { kind: 'state', state: replaceSelectionsWithChar(commandState, key) }
  }

  if (pending.length === 1 && ['f', 'F', 't', 'T'].includes(pending[0]!)) {
    const direction = pending[0] === 'f' || pending[0] === 't' ? 1 : -1
    const till = pending[0] === 't' || pending[0] === 'T'
    return { kind: 'state', state: findChar(commandState, key, direction, till, count) }
  }

  if (pending.length === 2 && pending[0] === 'm' && pending[1] === 's') {
    return { kind: 'state', state: surroundSelections(commandState, key) }
  }
  if (pending.length === 2 && pending[0] === 'm' && pending[1] === 'i') {
    const state = ['w', 'W', 'p', 'P'].includes(key) ? selectTextObject(commandState, key, false) : selectSurround(commandState, key, false)
    return { kind: 'state', state }
  }
  if (pending.length === 2 && pending[0] === 'm' && pending[1] === 'a') {
    const state = ['w', 'W', 'p', 'P'].includes(key) ? selectTextObject(commandState, key, true) : selectSurround(commandState, key, true)
    return { kind: 'state', state }
  }
  if (pending.length === 2 && pending[0] === 'm' && pending[1] === 'd') {
    return { kind: 'state', state: deleteSurround(commandState, key) }
  }
  if (pending.length === 3 && pending[0] === 'm' && pending[1] === 'r') {
    return { kind: 'state', state: replaceSurround(commandState, pending[2]!, key) }
  }

  if (pending[0] === ':') {
    if (key === 'enter') {
      const delegate = delegates[`: ${pending.slice(1).join('')}`]
      return delegate
        ? { kind: 'delegate', state: withCountCleared(commandState), command: delegate }
        : { kind: 'state', state: { ...withCountCleared(commandState), pending: undefined } }
    }
    if (key === 'escape' || key === 'ctrl-[') return { kind: 'state', state: withMode(commandState, 'normal') }
    return { kind: 'state', state: { ...state, pending: [...pending, key] } }
  }

  const delegate = delegates[seq]
  if (delegate) {
    return { kind: 'delegate', state: withCountCleared(commandState), command: delegate }
  }

  if (['g', 'space', '[', ']', 'z', 'm', ':', 'r', 'f', 'F', 't', 'T'].includes(seq)) {
    return { kind: 'state', state: { ...state, pending: [key] } }
  }

  if (seq === 'm s' || seq === 'm i' || seq === 'm a' || seq === 'm d') {
    return { kind: 'state', state: { ...state, pending: ['m', key] } }
  }

  if (seq === 'space w') {
    return { kind: 'state', state: { ...state, pending: ['space', 'w'] } }
  }

  if (seq === 'm r') {
    return { kind: 'state', state: { ...state, pending: ['m', 'r'] } }
  }

  if (pending.length === 2 && pending[0] === 'm' && pending[1] === 'r') {
    return { kind: 'state', state: { ...state, pending: ['m', 'r', key] } }
  }

  return { kind: 'state', state: { ...withCountCleared(state), pending: undefined } }
}

export function dispatchKey(input: EditorState, key: string): EditorState {
  return dispatch(input, key).state
}

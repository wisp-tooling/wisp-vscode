import * as vscode from 'vscode'
import { dispatch } from '../core/commands.js'
import { changedSpan } from '../core/diff.js'
import { gotoLine, moveVertical, windowLine } from '../core/motions.js'
import { prefixHints } from '../core/prefixes.js'
import { alignSelections, helixRegex, keepOrRemoveMatches, splitOnMatches } from '../core/transforms.js'
import type { EditorState, Mode, Selection } from '../core/types.js'
import { delegateCommands } from './delegates.js'
import { cancelJump, handleJumpInput, jumpActive, startJump } from './jumpController.js'

let mode: Mode = 'normal'
let pending: string[] | undefined
let count: number | undefined
let status: vscode.StatusBarItem | undefined
let prefixPicker: vscode.QuickPick<PrefixPickItem> | undefined
let lastSearchQuery: string | undefined
let searchDirection: -1 | 1 = 1
let yanked: string[] | undefined
let activeUri: vscode.Uri | undefined
let lastAccessedUri: vscode.Uri | undefined

type PrefixPickItem = vscode.QuickPickItem & { key: string }


export function activate(context: vscode.ExtensionContext): void {
  status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100)
  context.subscriptions.push(status)

  context.subscriptions.push(vscode.commands.registerCommand('wisp-vscode.key', (key: string) => handleKey(key)))
  context.subscriptions.push(vscode.commands.registerCommand('wisp-vscode.enterNormal', () => handleKey('escape')))
  context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(() => cancelJump()))
  context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(trackAccess))
  context.subscriptions.push(vscode.workspace.onDidChangeTextDocument(() => cancelJump(vscode.window.activeTextEditor)))
  context.subscriptions.push(vscode.window.onDidChangeTextEditorVisibleRanges((event) => cancelJump(event.textEditor)))

  trackAccess(vscode.window.activeTextEditor)
  void setMode('normal')
}

export function deactivate(): void {
  prefixPicker?.dispose()
  prefixPicker = undefined
  status?.dispose()
  status = undefined
}

async function handleKey(key: string): Promise<void> {
  const editor = vscode.window.activeTextEditor
  if (!editor) return

  if (key === 'escape' || key === 'ctrl-[') {
    cancelJump(editor)
    prefixPicker?.hide()
  }

  if (jumpActive()) {
    await handleJumpInput(editor, key)
    return
  }

  const state = editorToState(editor)
  if (state.pending?.length === 1 && state.pending[0] === 'g' && key === 'w') {
    pending = undefined
    await setMode(mode, undefined)
    prefixPicker?.hide()
    startJump(editor, mode === 'select')
    return
  }

  const result = dispatch(state, key)
  mode = result.state.mode
  pending = result.state.pending
  count = result.state.count
  yanked = result.state.yanked

  await applyState(editor, state, result.state)
  await setMode(result.state.mode, result.state.pending)
  showPrefixPicker(result.state.pending)

  if (result.kind === 'delegate') {
    if (result.command === 'diagnostic.first' || result.command === 'diagnostic.last') {
      await navigateDiagnosticExtreme(editor, result.command === 'diagnostic.first' ? 'first' : 'last')
      return
    }
    if (result.command === 'find.open' || result.command === 'find.prevOpen') {
      await promptSearch(editor, result.command === 'find.prevOpen' ? -1 : 1)
      return
    }
    if (result.command === 'find.next' || result.command === 'find.prev') {
      await repeatSearch(editor, result.command === 'find.prev' ? -1 : 1)
      return
    }
    if (result.command === 'search.selection') {
      await searchSelection(editor)
      return
    }
    if (result.command === 'search.workspace') {
      await workspaceSearchPicker(editor)
      return
    }
    if (result.command === 'clipboard.yank') {
      await yankToClipboard(editor)
      return
    }
    if (result.command === 'clipboard.pasteAfter' || result.command === 'clipboard.pasteBefore') {
      await pasteFromClipboard(editor, result.command === 'clipboard.pasteAfter' ? 'after' : 'before')
      return
    }
    if (result.command === 'diagnostic.picker') {
      await showDiagnosticPicker(editor)
      return
    }
    if (result.command === 'file.saveAndClose' || result.command === 'file.saveAndForceClose') {
      await vscode.commands.executeCommand(delegateCommands['file.save'])
      await vscode.commands.executeCommand(result.command === 'file.saveAndForceClose' ? delegateCommands['file.forceClose'] : delegateCommands['file.close'])
      return
    }
    if (result.command === 'file.forceCloseAll') {
      await forceCloseAllEditors()
      return
    }
    if (result.command === 'file.saveAllAndCloseAll') {
      await vscode.commands.executeCommand(delegateCommands['file.saveAll'])
      await vscode.commands.executeCommand(delegateCommands['file.closeAll'])
      return
    }
    if (result.command === 'search.selectInSelections') {
      await selectMatchesInSelections(editor)
      return
    }
    if (result.command === 'selection.split' || result.command === 'selection.keep' || result.command === 'selection.remove') {
      await reshapeByRegex(editor, result.command === 'selection.split' ? 'split' : result.command === 'selection.keep' ? 'keep' : 'remove')
      return
    }
    if (result.command === 'selection.align') {
      await alignInEditor(editor, result.state)
      return
    }
    if (result.command === 'page.halfUp' || result.command === 'page.halfDown') {
      await scrollHalfPage(editor, result.state, result.command === 'page.halfDown' ? 1 : -1)
      return
    }
    if (result.command === 'window.top' || result.command === 'window.center' || result.command === 'window.bottom') {
      await gotoWindow(editor, result.state, state.count ?? 1, result.command === 'window.top' ? 'top' : result.command === 'window.center' ? 'center' : 'bottom')
      return
    }
    if (result.command === 'view.top' || result.command === 'view.center' || result.command === 'view.bottom') {
      const at = result.command === 'view.top' ? 'top' : result.command === 'view.center' ? 'center' : 'bottom'
      await vscode.commands.executeCommand(delegateCommands[result.command], { lineNumber: editor.selection.active.line, at })
      return
    }
    if (result.command === 'view.scrollUp' || result.command === 'view.scrollDown') {
      // revealCursor keeps the cursor in view like Helix, but VS Code then drops secondary cursors.
      await vscode.commands.executeCommand(delegateCommands[result.command], {
        to: result.command === 'view.scrollDown' ? 'down' : 'up',
        by: 'line',
        value: state.count ?? 1,
        revealCursor: editor.selections.length === 1,
        select: state.mode === 'select',
      })
      return
    }
    if (result.command === 'buffer.lastAccessed') {
      if (lastAccessedUri) await vscode.commands.executeCommand(delegateCommands[result.command], lastAccessedUri)
      return
    }
    await vscode.commands.executeCommand(delegateCommands[result.command])
  }
}

// Helix goto_window_*: move every cursor to the start of a visible line, kept `editor.cursorSurroundingLines`
// (VS Code's scrolloff) from the edges; extends in select mode.
async function gotoWindow(editor: vscode.TextEditor, state: EditorState, count: number, align: 'top' | 'center' | 'bottom'): Promise<void> {
  const ranges = editor.visibleRanges
  if (ranges.length === 0) return
  const scrolloff = vscode.workspace.getConfiguration('editor', editor.document.uri).get<number>('cursorSurroundingLines', 0)
  const line = windowLine(ranges[0]!.start.line, ranges[ranges.length - 1]!.end.line, scrolloff, count, align)
  await applyState(editor, state, gotoLine(state, line + 1))
}

// Helix goto_last_accessed_file toggles between the two most recent files, so track them here:
// VS Code's openPreviousRecentlyUsedEditor walks further back on each press.
function trackAccess(editor: vscode.TextEditor | undefined): void {
  if (!editor || !['file', 'untitled', 'vscode-remote', 'vscode-userdata'].includes(editor.document.uri.scheme)) return
  const uri = editor.document.uri
  if (activeUri && activeUri.toString() !== uri.toString()) lastAccessedUri = activeUri
  activeUri = uri
}

// Helix page_cursor_half_*: scroll the view half a page and move every selection by the same lines.
async function scrollHalfPage(editor: vscode.TextEditor, state: EditorState, direction: 1 | -1): Promise<void> {
  const visible = editor.visibleRanges.reduce((lines, range) => lines + range.end.line - range.start.line + 1, 0)
  const lines = Math.max(1, Math.floor(visible / 2))
  await vscode.commands.executeCommand(delegateCommands['page.halfDown'], { to: direction === 1 ? 'down' : 'up', by: 'line', value: lines })
  await applyState(editor, state, moveVertical(state, direction * lines))
}

// VS Code has no revert-all command: revert and close the active editor until none remain or one
// refuses to close, then close the rest normally (which still prompts for anything unsaved).
async function forceCloseAllEditors(): Promise<void> {
  const openTabs = (): number => vscode.window.tabGroups.all.reduce((count, group) => count + group.tabs.length, 0)
  for (let remaining = openTabs(); remaining > 0; remaining--) {
    const before = openTabs()
    await vscode.commands.executeCommand(delegateCommands['file.forceCloseAll'])
    if (openTabs() >= before) break
  }
  await vscode.commands.executeCommand(delegateCommands['file.closeAll'])
}

function editorToState(editor: vscode.TextEditor): EditorState {
  const document = editor.document
  return {
    text: document.getText(),
    selections: editor.selections.map((selection) => selectionToCore(document, selection)),
    primary: Math.max(0, editor.selections.findIndex((selection) => selection.isEqual(editor.selection))),
    mode,
    pending,
    count,
    yanked,
  }
}

function selectionToCore(document: vscode.TextDocument, selection: vscode.Selection): Selection {
  return {
    anchor: document.offsetAt(selection.anchor),
    head: document.offsetAt(selection.active),
  }
}

async function applyState(editor: vscode.TextEditor, previous: EditorState, next: EditorState): Promise<void> {
  const change = changedSpan(previous.text, next.text)
  if (change) {
    const document = editor.document
    const range = new vscode.Range(document.positionAt(change.start), document.positionAt(change.end))
    await editor.edit((edit) => edit.replace(range, change.text))
  }

  editor.selections = next.selections.map((selection) => coreToSelection(editor.document, selection))
  editor.revealRange(editor.selection, vscode.TextEditorRevealType.InCenterIfOutsideViewport)
}

function coreToSelection(document: vscode.TextDocument, selection: Selection): vscode.Selection {
  return new vscode.Selection(document.positionAt(selection.anchor), document.positionAt(selection.head))
}

async function setMode(nextMode: Mode, pending?: string[]): Promise<void> {
  mode = nextMode
  await vscode.commands.executeCommand('setContext', 'wisp.mode', nextMode)
  updateCursorStyle(nextMode)
  if (status) {
    const prefix = pending && pending.length > 0 ? `  ${pending.join(' ')} …` : ''
    status.text = `WISP ${nextMode.toUpperCase()}${prefix}`
    status.show()
  }
}

function showPrefixPicker(nextPending: string[] | undefined): void {
  prefixPicker?.dispose()
  prefixPicker = undefined

  const hints = prefixHints(nextPending)
  if (!nextPending || hints.length === 0) return

  const picker = vscode.window.createQuickPick<PrefixPickItem>()
  let dispatched = false
  prefixPicker = picker
  const isCommandMode = nextPending[0] === ':'
  const commandText = isCommandMode ? nextPending.slice(1).join('') : ''
  const prefix = isCommandMode ? `:${commandText}` : nextPending.join(' ')
  picker.title = `Wisp ${prefix} …`
  picker.placeholder = isCommandMode
    ? 'Type a command, then press Enter. Examples: w, wa, q, qa, wq, wqa!'
    : `Type one of: ${hints.map((hint) => hint.key).join('  ')}  •  arrows + Enter also work`
  picker.matchOnDescription = true
  picker.matchOnDetail = true
  picker.ignoreFocusOut = false
  picker.value = commandText
  picker.items = hints.map((hint) => ({
    label: `$(keyboard) ${hint.key}`,
    description: hint.label,
    detail: isCommandMode ? `:${hint.key}` : `${prefix} ${hint.key}`,
    alwaysShow: true,
    key: hint.key,
  }))
  picker.onDidChangeValue((value) => {
    if (isCommandMode) return
    // A typed space would trim to nothing, so it maps to the `space` hint (`[ space`, `] space`).
    const typed = value === ' ' ? 'space' : value.trim()
    const matched = picker.items.find((item) => item.key === typed)
    if (!matched) return
    dispatched = true
    picker.hide()
    void handleKey(matched.key)
  })
  picker.onDidAccept(() => {
    const picked = picker.selectedItems[0]
    dispatched = true
    picker.hide()
    if (isCommandMode) {
      void submitCommandText(picker.value.trim() || picked?.key || '')
    } else if (picked) {
      void handleKey(picked.key)
    }
  })
  picker.onDidHide(() => {
    picker.dispose()
    if (prefixPicker === picker) prefixPicker = undefined
    if (!dispatched && pending) void clearPendingPrefix()
  })
  picker.show()
}

async function submitCommandText(text: string): Promise<void> {
  pending = [':']
  for (const char of text) await handleKey(char)
  await handleKey('enter')
}

async function clearPendingPrefix(): Promise<void> {
  pending = undefined
  count = undefined
  await setMode(mode, undefined)
}

function updateCursorStyle(nextMode: Mode): void {
  const cursorStyle = nextMode === 'insert' ? vscode.TextEditorCursorStyle.Line : vscode.TextEditorCursorStyle.Block
  for (const editor of vscode.window.visibleTextEditors) {
    editor.options = { ...editor.options, cursorStyle }
  }
}

async function navigateDiagnosticExtreme(editor: vscode.TextEditor, which: 'first' | 'last'): Promise<void> {
  const diagnostics = sortedDiagnostics(editor)
  if (diagnostics.length === 0) return
  const target = which === 'first' ? diagnostics[0]! : diagnostics[diagnostics.length - 1]!
  selectDiagnostic(editor, target)
}

async function showDiagnosticPicker(editor: vscode.TextEditor): Promise<void> {
  const diagnostics = sortedDiagnostics(editor)
  if (diagnostics.length === 0) {
    void vscode.window.setStatusBarMessage('No diagnostics in current document', 1500)
    return
  }

  const picked = await vscode.window.showQuickPick(
    diagnostics.map((diagnostic) => ({
      label: `${diagnostic.range.start.line + 1}:${diagnostic.range.start.character + 1} ${diagnostic.message}`,
      description: vscode.DiagnosticSeverity[diagnostic.severity],
      diagnostic,
    })),
    { placeHolder: 'Document diagnostics' },
  )
  if (picked) selectDiagnostic(editor, picked.diagnostic)
}

function sortedDiagnostics(editor: vscode.TextEditor): vscode.Diagnostic[] {
  return vscode.languages
    .getDiagnostics(editor.document.uri)
    .slice()
    .sort((a, b) => editor.document.offsetAt(a.range.start) - editor.document.offsetAt(b.range.start))
}

function selectDiagnostic(editor: vscode.TextEditor, diagnostic: vscode.Diagnostic): void {
  editor.selection = new vscode.Selection(diagnostic.range.start, diagnostic.range.end)
  editor.selections = [editor.selection]
  editor.revealRange(diagnostic.range, vscode.TextEditorRevealType.InCenterIfOutsideViewport)
}

type SearchPickItem = vscode.QuickPickItem & { uri?: vscode.Uri; range?: vscode.Range }

async function workspaceSearchPicker(editor: vscode.TextEditor): Promise<void> {
  const picker = vscode.window.createQuickPick<SearchPickItem>()
  picker.title = 'Workspace search'
  picker.placeholder = 'Type a literal pattern or /regex/; matches appear below grouped by file'
  picker.matchOnDescription = true
  picker.matchOnDetail = true
  picker.ignoreFocusOut = false
  picker.value = lastSearchQuery ?? ''
  picker.busy = false

  let request = 0
  const refresh = async (query: string): Promise<void> => {
    const current = ++request
    if (!query) {
      picker.items = []
      picker.title = 'Workspace search'
      return
    }
    picker.busy = true
    const { items, total, files } = await workspaceSearchItems(query)
    if (current !== request) return
    picker.items = items
    picker.title = `/${query}/  ${total}${total === 1 ? ' match' : ' matches'} in ${files}${files === 1 ? ' file' : ' files'}`
    picker.busy = false
  }

  picker.onDidChangeValue((value) => { void refresh(value.trim()) })
  picker.onDidAccept(() => {
    const picked = picker.selectedItems[0]
    if (!picked?.uri || !picked.range) return
    lastSearchQuery = picker.value.trim()
    searchDirection = 1
    picker.hide()
    void vscode.window.showTextDocument(picked.uri).then((target) => {
      target.selection = new vscode.Selection(picked.range!.start, picked.range!.end)
      target.selections = [target.selection]
      target.revealRange(picked.range!, vscode.TextEditorRevealType.InCenterIfOutsideViewport)
    })
  })
  picker.onDidHide(() => picker.dispose())
  picker.show()
  if (picker.value) void refresh(picker.value.trim())
}

async function workspaceSearchItems(query: string): Promise<{ items: SearchPickItem[]; total: number; files: number }> {
  const matcher = createMatcher(query)
  const uris = await workspaceSearchUris()
  const groups: Array<{ uri: vscode.Uri; path: string; matches: Array<{ range: vscode.Range; line: string }> }> = []
  let total = 0
  for (const uri of uris) {
    if (total >= 250) break
    const document = await vscode.workspace.openTextDocument(uri)
    const matches: Array<{ range: vscode.Range; line: string }> = []
    for (const match of findMatches(document.getText(), matcher)) {
      if (total >= 250) break
      const start = document.positionAt(match.start)
      const end = document.positionAt(match.end)
      matches.push({ range: new vscode.Range(start, end), line: document.lineAt(start.line).text.trim() })
      total++
    }
    if (matches.length > 0) groups.push({ uri, path: vscode.workspace.asRelativePath(uri), matches })
  }

  const items: SearchPickItem[] = groups.flatMap((group) => [
    { label: group.path, kind: vscode.QuickPickItemKind.Separator },
    ...group.matches.map((match) => ({
      label: `$(chevron-right) ${match.range.start.line + 1}:${match.range.start.character + 1}`,
      description: group.path,
      detail: match.line,
      alwaysShow: true,
      uri: group.uri,
      range: match.range,
    })),
  ])
  return { items, total, files: groups.length }
}

async function workspaceSearchUris(): Promise<vscode.Uri[]> {
  const workspaceFolders = vscode.workspace.workspaceFolders
  if (workspaceFolders && workspaceFolders.length > 0) {
    return vscode.workspace.findFiles('**/*', '{**/node_modules/**,**/.git/**,**/dist/**}', 1000)
  }

  const openUris = vscode.workspace.textDocuments
    .filter((document) => document.uri.scheme === 'file')
    .map((document) => document.uri)
  const active = vscode.window.activeTextEditor?.document.uri
  const uris = active && active.scheme === 'file' ? [active, ...openUris] : openUris
  return uris.filter((uri, index, all) => all.findIndex((other) => other.toString() === uri.toString()) === index)
}

async function yankToClipboard(editor: vscode.TextEditor): Promise<void> {
  await vscode.env.clipboard.writeText(editor.selections.map((selection) => editor.document.getText(selection)).join('\n'))
}

async function pasteFromClipboard(editor: vscode.TextEditor, where: 'after' | 'before'): Promise<void> {
  const text = await vscode.env.clipboard.readText()
  if (text.length === 0) return
  const ordered = editor.selections
    .map((selection, index) => ({ selection, index, position: pastePosition(editor.document, selection, where) }))
    .sort((a, b) => editor.document.offsetAt(b.position) - editor.document.offsetAt(a.position))
  const inserted = editor.selections.map((selection) => {
    const startOffset = editor.document.offsetAt(pastePosition(editor.document, selection, where))
    return { startOffset, endOffset: startOffset + text.length }
  })
  await editor.edit((edit) => {
    for (const item of ordered) edit.insert(item.position, text)
  })
  editor.selections = inserted.map((range) => new vscode.Selection(editor.document.positionAt(range.startOffset), editor.document.positionAt(range.endOffset)))
}

function pastePosition(document: vscode.TextDocument, selection: vscode.Selection, where: 'after' | 'before'): vscode.Position {
  if (!selection.isEmpty) return where === 'after' ? selection.end : selection.start
  return where === 'after' ? document.positionAt(Math.min(document.getText().length, document.offsetAt(selection.active) + 1)) : selection.active
}

async function promptSearch(editor: vscode.TextEditor, direction: -1 | 1): Promise<void> {
  const options: vscode.InputBoxOptions = { prompt: direction > 0 ? 'Search forward' : 'Search backward' }
  if (lastSearchQuery !== undefined) options.value = lastSearchQuery
  const query = await vscode.window.showInputBox(options)
  if (!query) return
  lastSearchQuery = query
  searchDirection = direction
  selectSearchMatch(editor, query, direction)
}

async function repeatSearch(editor: vscode.TextEditor, direction: -1 | 1): Promise<void> {
  const effectiveDirection = direction * searchDirection as -1 | 1
  if (!lastSearchQuery) {
    await vscode.commands.executeCommand(effectiveDirection > 0 ? delegateCommands['find.next'] : delegateCommands['find.prev'])
    return
  }
  selectSearchMatch(editor, lastSearchQuery, effectiveDirection)
}

async function searchSelection(editor: vscode.TextEditor): Promise<void> {
  const originalSelections = editor.selections
  let selected = editor.document.getText(editor.selection)
  if (selected.length === 0) {
    const range = editor.document.getWordRangeAtPosition(editor.selection.active, /[A-Za-z0-9_]+/)
    if (!range) return
    selected = editor.document.getText(range)
  }
  if (selected.length === 0) return
  lastSearchQuery = selected
  searchDirection = 1
  editor.selections = originalSelections
}

async function selectMatchesInSelections(editor: vscode.TextEditor): Promise<void> {
  const options: vscode.InputBoxOptions = { prompt: 'Select matches inside current selections', placeHolder: 'literal text or /regex/' }
  if (lastSearchQuery !== undefined) options.value = lastSearchQuery
  const query = await vscode.window.showInputBox(options)
  if (!query) return
  lastSearchQuery = query
  const matcher = createMatcher(query)
  const next: vscode.Selection[] = []

  for (const selection of editor.selections) {
    const text = editor.document.getText(selection)
    const base = editor.document.offsetAt(selection.start)
    for (const match of findMatches(text, matcher)) {
      const start = editor.document.positionAt(base + match.start)
      const end = editor.document.positionAt(base + match.end)
      next.push(new vscode.Selection(start, end))
    }
  }

  if (next.length === 0) {
    void vscode.window.setStatusBarMessage(`No matches: ${query}`, 1500)
    return
  }
  editor.selections = next
  editor.revealRange(next[0]!, vscode.TextEditorRevealType.InCenterIfOutsideViewport)
}

type Matcher = { kind: 'literal'; value: string } | { kind: 'regex'; value: RegExp }

// Helix split_selection / keep_selections / remove_selections (S / K / alt-K). Like Helix, the
// input is a regex and is remembered for n / N.
async function reshapeByRegex(editor: vscode.TextEditor, action: 'split' | 'keep' | 'remove'): Promise<void> {
  const input = await vscode.window.showInputBox({
    prompt: `${action}:`,
    placeHolder: 'regex',
    validateInput: (value) => (value === '' || helixRegex(value) ? undefined : 'Invalid regex'),
  })
  const regex = input ? helixRegex(input) : undefined
  if (!input || !regex) return
  lastSearchQuery = `/${input}/`
  const state = editorToState(editor)
  const next = action === 'split' ? splitOnMatches(state, regex) : keepOrRemoveMatches(state, regex, action === 'remove')
  if (!next) {
    void vscode.window.setStatusBarMessage('no selections remaining', 1500)
    return
  }
  await applyState(editor, state, next)
}

// Helix align_selections (&), with VS Code's tab size for tab stops.
async function alignInEditor(editor: vscode.TextEditor, state: EditorState): Promise<void> {
  const tabSize = typeof editor.options.tabSize === 'number' ? editor.options.tabSize : 4
  const next = alignSelections(state, tabSize)
  if (!next) {
    void vscode.window.setStatusBarMessage('align cannot work with multi line selections', 1500)
    return
  }
  await applyState(editor, state, next)
  await setMode(next.mode, undefined)
}

function createMatcher(query: string): Matcher {
  if (query.length > 2 && query.startsWith('/') && query.endsWith('/')) {
    return { kind: 'regex', value: new RegExp(query.slice(1, -1), 'gu') }
  }
  return { kind: 'literal', value: query }
}

function selectSearchMatch(editor: vscode.TextEditor, query: string, direction: -1 | 1, explicitStart?: number): void {
  const text = editor.document.getText()
  const matcher = createMatcher(query)
  const matches = findMatches(text, matcher)
  if (matches.length === 0) {
    void vscode.window.setStatusBarMessage(`No matches: ${query}`, 1500)
    return
  }

  const active = explicitStart ?? editor.document.offsetAt(editor.selection.active)
  const found = direction > 0
    ? (matches.find((match) => match.start > active) ?? matches[0]!)
    : (findLastMatchBefore(matches, active) ?? matches[matches.length - 1]!)
  const start = editor.document.positionAt(found.start)
  const end = editor.document.positionAt(found.end)
  editor.selection = new vscode.Selection(start, end)
  editor.selections = [editor.selection]
  editor.revealRange(editor.selection, vscode.TextEditorRevealType.InCenterIfOutsideViewport)
}

function findLastMatchBefore(matches: Array<{ start: number; end: number }>, offset: number): { start: number; end: number } | undefined {
  for (let i = matches.length - 1; i >= 0; i--) {
    const match = matches[i]!
    if (match.end < offset) return match
  }
  return undefined
}

function findMatches(text: string, matcher: Matcher): Array<{ start: number; end: number }> {
  if (matcher.kind === 'literal') {
    const matches: Array<{ start: number; end: number }> = []
    let index = 0
    while (matcher.value.length > 0) {
      const found = text.indexOf(matcher.value, index)
      if (found < 0) break
      matches.push({ start: found, end: found + matcher.value.length })
      index = found + Math.max(1, matcher.value.length)
    }
    return matches
  }

  const matches: Array<{ start: number; end: number }> = []
  matcher.value.lastIndex = 0
  for (const match of text.matchAll(matcher.value)) {
    const start = match.index ?? 0
    const value = match[0]
    if (value.length === 0) continue
    matches.push({ start, end: start + value.length })
  }
  return matches
}

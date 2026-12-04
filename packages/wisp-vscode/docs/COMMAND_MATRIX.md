# Command Matrix

Priority table for the VS Code extension.

## Legend

- Core: implement in pure TS core.
- Delegate: call VS Code command/API.
- Later: defer.
- **Wisp extra**: not a Helix default key; kept on purpose.
- **Deviation**: behaves differently from Helix; see [Deviations from Helix](#deviations-from-helix).

| Key | Command | Type | Priority | Notes |
| --- | --- | --- | --- | --- |
| `escape` | mode.normal/cancel | Core | P0 | Always reliable. |
| `i` | mode.insert | Core | P0 | Let VS Code type normally after mode switch. |
| `a` | mode.append | Core | P0 | Move right then insert. |
| `I` | mode.insert.lineStart | Core | P0 | Enter insert at line start. |
| `A` | mode.insert.lineEnd | Core | P0 | Enter insert at line end. |
| `o` | open.below | Core | P0 | Open line below and enter insert. |
| `O` | open.above | Core | P0 | Open line above and enter insert. |
| `v` | mode.select | Core | P1 | Select mode extension semantics. |
| `h` | move.left | Core | P0 | Also arrow left. |
| `j` | move.down | Core | P0 | Also arrow down. |
| `k` | move.up | Core | P0 | Also arrow up. |
| `l` | move.right | Core | P0 | Also arrow right. |
| `w` | move.word.next | Core | P0 | Selection-first. |
| `b` | move.word.prev | Core | P0 | Selection-first. |
| `e` | move.word.end | Core | P1 | Selection-first. |
| `f<char>` | find.nextChar | Core | P0 | Find next char on current line; count finds the nth. **Deviation** |
| `F<char>` | find.prevChar | Core | P0 | Find previous char on current line; count finds the nth. **Deviation** |
| `t<char>` | find.tillNextChar | Core | P0 | Move before next char on current line; count uses the nth. **Deviation** |
| `T<char>` | find.tillPrevChar | Core | P0 | Move after previous char on current line; count uses the nth. **Deviation** |
| `W` | move.WORD.next | Core | P1 | Non-whitespace WORD semantics. |
| `B` | move.WORD.prev | Core | P1 | Non-whitespace WORD semantics. |
| `E` | move.WORD.end | Core | P1 | Non-whitespace WORD semantics. |
| `x` | select.line | Core | P0 | Select the lines the selection touches; extend if already line-selected. Count selects n lines. |
| `%` | select.file | Core | P0 | Whole file. |
| `,` | selection.keepPrimary | Core | P0 | Keep only the primary selection. |
| `;` | selection.collapse | Core | P0 | Collapse every selection to a cursor at its head. |
| `d` | edit.delete | Core | P0 | Delete selections. |
| `c` | edit.change | Core | P0 | Delete then insert. |
| `alt-d` / `alt-c` | edit.delete/change.noYank | Core | P1 | Like `d` / `c` but keep the yank register. |
| `~` | case.switch | Core | P1 | Switch case of each selection (a cursor: the char under it); exits select mode. |
| `` ` `` / `` alt-` `` | case.lower / case.upper | Core | P1 | Lower / upper case each selection; exits select mode. |
| `C` / `alt-C` | selection.copyNextLine / copyPrevLine | Core | P1 | Copy each selection to the next / previous line that is long enough; `<n>` copies n times. |
| `X` | selection.extendToLineBounds | Core | P1 | Extend each selection to whole lines. |
| `alt-x` | selection.shrinkToLineBounds | Core | P1 | Shrink multi-line selections to the lines they fully cover. |
| `alt-s` | selection.splitOnNewline | Core | P1 | One selection per line, line endings excluded. |
| `_` | selection.trim | Core | P1 | Trim whitespace from both ends; drop whitespace-only selections. |
| `alt-;` / `alt-:` | selection.flip / ensureForward | Core | P1 | Swap anchor and head / make every selection forward. |
| `alt-,` | selection.removePrimary | Core | P1 | Drop the primary selection. |
| `(` / `)` | selection.rotatePrimary | Core | P1 | Make the previous / next selection primary; `<n>` steps n. |
| `alt-minus` | selection.merge | Core | P1 | Merge all selections into one, first start to last end. |
| `S` | selection.split | Adapter | P1 | Prompt `split:` for a regex; split each selection on its matches. |
| `K` / `alt-K` | selection.keep / remove | Adapter | P1 | Prompt `keep:` / `remove:` for a regex; keep / drop selections whose text matches (a cursor: its char). |
| `&` | selection.align | Adapter | P1 | Pad with spaces so selection heads on each line line up in columns; single-line selections only; exits select mode. |
| `ctrl-a` / `ctrl-x` | number.increment / decrement | Core | P1 | Add / subtract `<n>` to each selection that is exactly an integer (`0b`/`0o`/`0x`, `_` separators) or a date/time (days, or minutes when it has a time); a cursor uses its char. Replaces VS Code select all / cut in normal and select mode. |
| `u` | undo | Delegate | P0 | `undo`. |
| `U` | redo | Delegate | P1 | `redo`. |
| `g g` | goto.file.start | Core | P0 | `<n>gg` goes to the start of line n. |
| `G` | goto.line | Core | P0 | `<n>G` goes to the start of line n. **Deviation:** plain `G` goes to the start of the last line, like `g e`. |
| `g e` | goto.lastLine | Core | P0 | Start of the last line, skipping a blank last line. |
| `g h` | goto.line.start | Core | P0 | |
| `g l` | goto.line.end | Core | P0 | Before newline. |
| `g s` | goto.line.firstNonWhitespace | Core | P0 | |
| `g w` | jump.visibleWord | Adapter/Core helpers | P1 | Decoration-based visible word jump. |
| `g d` | lsp.definition | Delegate | P0 | `editor.action.revealDefinition`. |
| `g y` | lsp.typeDefinition | Delegate | P1 | `editor.action.goToTypeDefinition`. |
| `g r` | lsp.references | Delegate | P1 | VS Code references command. |
| `g i` | lsp.implementation | Delegate | P1 | `editor.action.goToImplementation`. |
| `g t` | window.top | Adapter/Core | P1 | First visible line plus `editor.cursorSurroundingLines` (scrolloff); `<n>gt` goes n-1 lines lower. Extends in select mode. |
| `g c` | window.center | Adapter/Core | P1 | Middle visible line. Extends in select mode. |
| `g b` | window.bottom | Adapter/Core | P1 | Last visible line minus scrolloff; `<n>gb` goes n-1 lines higher. Extends in select mode. |
| `g a` | buffer.lastAccessed | Adapter | P1 | Toggle between the two most recently active files (`vscode.open`). |
| `g n` | buffer.next | Delegate | P1 | `workbench.action.nextEditor`. |
| `g p` | buffer.prev | Delegate | P1 | `workbench.action.previousEditor`. |
| `g .` | edit.lastModification | Delegate | P1 | `workbench.action.navigateToLastEditLocation`. |
| `>` | edit.indent | Delegate | P1 | `editor.action.indentLines`. |
| `<` | edit.unindent | Delegate | P1 | `editor.action.outdentLines`. |
| `=` | edit.format | Delegate | P1 | `editor.action.formatSelection`. |
| `J` | edit.joinLines | Delegate | P1 | `editor.action.joinLines`. |
| `alt-o` | selection.expand | Delegate | P1 | `editor.action.smartSelect.expand`. |
| `alt-i` | selection.shrink | Delegate | P1 | `editor.action.smartSelect.shrink`. |
| `ctrl-o` | jump.back | Delegate | P1 | `workbench.action.navigateBack`. |
| `ctrl-i` | jump.forward | Delegate | P1 | `workbench.action.navigateForward`. |
| `ctrl-c` | comment.toggle | Delegate | P1 | `editor.action.commentLine`. Replaces VS Code copy in normal and select mode. |
| `/` | search.forward | Adapter | P0 | Prompt `search:` for a smart-case regex; select the next match, wrapping. |
| `?` | search.backward | Adapter | P1 | Prompt `rsearch:` for a regex; select the previous match, wrapping. |
| `*` | search.selection | Adapter | P1 | Set the search to the selections' text, escaped, with `\b` at word edges; no jump. An empty selection uses the word under the cursor. |
| `s` | search.selectInSelections | Adapter | P1 | Prompt `select:` for a regex; select its matches inside selections. |
| `r <char>` | replace.char | Core | P0 | Replace each selected character/range with char. |
| `R` | replace.yanked | Core | P0 | Replace selections with extension yank register, count times. |
| `y` | yank | Core | P0 | Yank selections to extension register. |
| `Y` | yank.joined | Core | P1 | **Wisp extra.** Yank selections into one newline-joined extension register. |
| `p` | paste.after | Core | P0 | Paste extension register after selections/cursors, count times. |
| `P` | paste.before | Core | P0 | Paste extension register before selections/cursors, count times. |
| `space y` | clipboard.yank | Adapter | P0 | Yank selections to system clipboard. |
| `space p` | clipboard.pasteAfter | Adapter | P1 | Paste system clipboard after selections/cursors. |
| `space P` | clipboard.pasteBefore | Adapter | P1 | Paste system clipboard before selections. |
| `n` | search.next | Adapter | P1 | Next match of the last search, always forward. |
| `N` | search.prev | Adapter | P1 | Previous match of the last search, always backward. |
| `space /` | search.workspace | Adapter | P1 | Live grouped QuickPick workspace regex search showing query, file groups, line/column, and line preview. |
| `space f` | file.quickOpen | Delegate | P0 | `workbench.action.quickOpen`. |
| `space F` | file.quickOpen | Delegate | P1 | Same as `space f`: VS Code quick open always searches the workspace. |
| `space b` | buffer.quickOpen | Delegate | P1 | `workbench.action.showAllEditors`. |
| `space ?` | command.palette | Delegate | P0 | `workbench.action.showCommands`. |
| `space c` | comment.toggle | Delegate | P0 | `editor.action.commentLine`. |
| `space C` | comment.block | Delegate | P1 | `editor.action.blockComment`. |
| `space i` | chat.inline | Delegate | P1 | Wisp extra (free in Helix): `inlineChat.start`, since Helix's `ctrl-i` jump forward takes VS Code's inline chat key. |
| `space r` | lsp.rename | Delegate | P1 | `editor.action.rename`. |
| `space a` | lsp.codeActions | Delegate | P1 | `editor.action.quickFix`. |
| `space k` | lsp.hover | Delegate | P1 | `editor.action.showHover`. |
| `space h` | lsp.selectReferences | Delegate | P1 | `editor.action.changeAll`; selects every occurrence of the symbol under the cursor. |
| `space s` | symbol.document | Delegate | P1 | `workbench.action.gotoSymbol`. |
| `space S` | symbol.workspace | Delegate | P1 | `workbench.action.showAllSymbols`. |
| `space d` | diagnostic.picker | Adapter/API | P1 | Current document diagnostic QuickPick. |
| `space D` | diagnostic.workspace | Delegate | P1 | `workbench.actions.view.problems` (Problems panel). |
| `space g` | scm.changedFiles | Delegate | P1 | `workbench.view.scm` (Source Control view). |
| `space w w` | group.next | Delegate | P1 | `workbench.action.focusNextGroup`. |
| `space w s` / `space w v` | group.splitDown / group.splitRight | Delegate | P1 | `workbench.action.splitEditorDown` / `splitEditorRight` (Helix hsplit / vsplit). |
| `space w t` | group.transpose | Delegate | P2 | `workbench.action.toggleEditorGroupLayout`. |
| `space w q` | group.close | Delegate | P1 | `workbench.action.closeGroup`. |
| `space w o` | group.only | Delegate | P1 | `workbench.action.joinAllGroups`; keeps every editor open, like Helix keeps buffers. |
| `space w h/j/k/l` | group.focusLeft/Down/Up/Right | Delegate | P1 | `workbench.action.focusLeftGroup` / `focusBelowGroup` / `focusAboveGroup` / `focusRightGroup`. |
| `space w H/J/K/L` | group.moveLeft/Down/Up/Right | Delegate | P2 | `workbench.action.moveActiveEditorGroupLeft` / `Down` / `Up` / `Right`. |
| `:` `w` / `w!` / `write` | file.save | Delegate | P1 | Helix-style write/save current file. Force is equivalent for now. |
| `:` `wa` / `wa!` / `write-all` | file.saveAll | Delegate | P2 | Helix-style write all/save all files. Force is equivalent for now. |
| `:` `q` / `quit` | file.close | Delegate | P1 | Helix-style quit/close active editor. |
| `:` `q!` | file.forceClose | Delegate | P1 | Revert and close active editor. |
| `:` `qa` / `quit-all` | file.closeAll | Delegate | P2 | Close all editors; the window, chat and terminal stay (Helix quits itself, not tmux). |
| `:` `qa!` | file.forceCloseAll | Adapter | P2 | Revert and close the active editor until none remain (VS Code has no revert-all). |
| `:` `wq` / `write-quit` | file.saveAndClose | Adapter | P1 | Helix-style write then quit. |
| `:` `wq!` | file.saveAndForceClose | Adapter | P1 | Save then force close active editor. |
| `:` `wqa` / `wqa!` | file.saveAllAndCloseAll | Adapter | P2 | Save all, then close all editors. |
| `] d` | diagnostic.next | Delegate | P1 | VS Code marker nav. |
| `[ d` | diagnostic.prev | Delegate | P1 | VS Code marker nav. |
| `] D` | diagnostic.last | Delegate/API | P1 | Uses VS Code diagnostics API. |
| `[ D` | diagnostic.first | Delegate/API | P1 | Uses VS Code diagnostics API. |
| `] g` | change.next | Delegate | P1 | `workbench.action.editor.nextChange`. |
| `[ g` | change.prev | Delegate | P1 | `workbench.action.editor.previousChange`. |
| `] space` / `[ space` | edit.newlineBelow / Above | Core | P1 | Add `<n>` blank lines below / above each selection's lines; selections stay put. In the prefix popup, type a space. |
| `m m` | match.bracket | Core | P1 | Jump to matching bracket. |
| `m s <char>` | surround.add | Core | P1 | Surround selection with pair/quote. |
| `m i <char>` | surround.selectInside | Core | P1 | Select inside nearest surrounding pair. |
| `m a <char>` | surround.selectAround | Core | P1 | Select around nearest surrounding pair. |
| `m d <char>` | surround.delete | Core | P1 | Delete nearest surrounding pair. |
| `m r <from><to>` | surround.replace | Core | P1 | Replace nearest surrounding pair. |
| `m i w` / `m a w` | textobject.word | Core | P1 | Select inside/around word. |
| `m i W` / `m a W` | textobject.WORD | Core | P1 | Select inside/around WORD. |
| `m i p` / `m a p` | textobject.paragraph | Core | P1 | Select inside/around paragraph. |
| `z f` | fold.close | Delegate | P2 | **Wisp extra** (Helix has no folding). VS Code fold command. |
| `z o` | fold.open | Delegate | P2 | **Wisp extra.** VS Code unfold command. |
| `z z` / `z c` | view.center | Adapter | P1 | `revealLine` at center for the primary cursor. |
| `z t` | view.top | Adapter | P1 | `revealLine` at top for the primary cursor. |
| `z b` | view.bottom | Adapter | P1 | `revealLine` at bottom for the primary cursor. |
| `z j` | view.scrollDown | Adapter | P1 | `editorScroll` down `<n>` lines, keeping the cursor in view. |
| `z k` | view.scrollUp | Adapter | P1 | `editorScroll` up `<n>` lines, keeping the cursor in view. |
| `ctrl-u` | page.halfUp | Adapter | P1 | Scroll the view half a page up and move every cursor by the same lines; extends in select mode. |
| `ctrl-d` | page.halfDown | Adapter | P1 | Scroll the view half a page down and move every cursor by the same lines; extends in select mode. |
| `ctrl-n` | snippet.next/completion.next | Delegate | P2 | Context dependent. |
| `ctrl-p` | snippet.prev/completion.prev | Delegate | P2 | Context dependent. |

## Deviations from Helix

Checked against the [Helix keymap](https://docs.helix-editor.com/keymap.html) and `helix-term/src/keymap/default.rs`.

- `G` without a count goes to the last line. Helix's `G` (`goto_line`) does nothing without a count.
- Half-page moves (`ctrl-u`/`ctrl-d`) count logical lines; Helix counts visual (wrapped) lines.
- Delegated keys ignore counts, except `z j`/`z k` and `g t`/`g b`. Helix repeats `g n`/`g p`, `>`/`<`, `J`, `alt-o`/`alt-i` and `ctrl-o`/`ctrl-i` by the count.
- `alt-o`/`alt-i` use VS Code smart select, which follows language-server ranges rather than Helix's tree-sitter nodes.
- `z j`/`z k` with several cursors keep them all but may leave them off-screen: VS Code's keep-cursor-in-view drops secondary cursors, so it only applies to one cursor.
- `space F` is the same as `space f`; `space D` opens the Problems panel and `space g` the Source Control view instead of pickers.
- `Z` (Helix's sticky view mode) is not bound; press `z` before each view command.
- `space w` has no `ctrl-` or arrow aliases (the prefix popup can't capture them) and skips `f`/`F` (open file under cursor in a split) and `n` (new scratch split).
- `C`/`alt-C` measure columns in characters; Helix uses visual columns, so they differ on lines with tabs.
- `] space`/`[ space` add lines once per line when several selections share it; Helix adds them once per selection.
- `ctrl-a`/`ctrl-x` have no `#` register form (Helix's `"#` adds 1 more per selection); Wisp has no registers.
- `S`/`K`/`alt-K` use JavaScript regex syntax (Helix uses Rust's) and only search each selection's text, so `^`/`$` also match at selection edges. The prompt has no live preview or history.
- `/`, `?`, `s` and `space /` also use JavaScript regex syntax. A search match replaces every selection; Helix replaces only the primary, or adds the match as a new selection in select mode. `n`/`N` ignore counts, and `alt-*` (search without word boundaries) is not bound. JavaScript's `\b` (used by `*`) only treats ASCII letters, digits and `_` as word characters.
- `&` counts each character as one column (tabs expand to the tab size); Helix counts wide characters as two.
- `f`/`t`/`F`/`T` search only the current line and move the cursor in normal mode. Helix searches past the line and selects from the cursor to the target.
- These Helix keys stay with VS Code (or Wisp PDE) because they are core VS Code shortcuts:
  - `ctrl-b` / `ctrl-f` (Helix page up/down): `ctrl-b` is the Wisp PDE prefix; `ctrl-f` is find.
  - `ctrl-s` (Helix save selection to jumplist): save.
  - `ctrl-w` (Helix window mode): close editor. Use `space w`.
  - `tab` (Helix jump forward): indent and snippets. Use `ctrl-i`.
  - `alt-up` / `alt-down` (Helix expand/shrink selection): move line up/down. Use `alt-o` / `alt-i`.

## Prefix popup

Implement a lightweight which-key popup after prefix keys:

- `space`
- `g`
- `:`
- `z`
- `m`
- `[`
- `]`

VS Code implementation options:

1. status bar text for simple MVP,
2. quick pick with matching commands,
3. webview/decorations later.

Current MVP uses a concise status bar prefix indicator plus a VS Code QuickPick prefix popup populated from the pure core prefix table. Typing an exact key match while the popup is open dispatches immediately for normal prefixes; arrow-key navigation and Enter remain available for discovery. `:` command mode is different: typed text is shown in the picker and commands only execute after Enter, so longer commands like `:wqa!` are possible without `:w` short-circuiting. Nested prefix hints are supported for match/surround flows such as `m s` and `m r (`. Dismissing the popup clears pending prefix state. A custom Wisp-style webview/decorated picker remains deferred.

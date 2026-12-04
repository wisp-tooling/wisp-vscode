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
| `f<char>` | find.nextChar | Core | P0 | Find next char on current line. |
| `F<char>` | find.prevChar | Core | P0 | Find previous char on current line. |
| `t<char>` | find.tillNextChar | Core | P0 | Move before next char on current line. |
| `T<char>` | find.tillPrevChar | Core | P0 | Move after previous char on current line. |
| `W` | move.WORD.next | Core | P1 | Non-whitespace WORD semantics. |
| `B` | move.WORD.prev | Core | P1 | Non-whitespace WORD semantics. |
| `E` | move.WORD.end | Core | P1 | Non-whitespace WORD semantics. |
| `x` | select.line | Core | P0 | Include newline if possible. |
| `%` | select.file | Core | P0 | Whole file. |
| `,` | selection.keepPrimary | Core | P0 | Keep only the primary selection. |
| `;` | selection.collapse | Core | P0 | Collapse every selection to a cursor at its head. |
| `d` | edit.delete | Core | P0 | Delete selections. |
| `c` | edit.change | Core | P0 | Delete then insert. |
| `u` | undo | Delegate | P0 | `undo`. |
| `U` | redo | Delegate | P1 | `redo`. |
| `g g` | goto.file.start | Core | P0 | `<n>gg` goes to the start of line n. |
| `G` | goto.line | Core | P0 | `<n>G` goes to the start of line n. **Deviation:** plain `G` goes to the start of the last line. |
| `g e` | goto.file.end | Core | P0 | End of file. |
| `g h` | goto.line.start | Core | P0 | |
| `g l` | goto.line.end | Core | P0 | Before newline. |
| `g s` | goto.line.firstNonWhitespace | Core | P0 | |
| `g w` | jump.visibleWord | Adapter/Core helpers | P1 | Decoration-based visible word jump. |
| `g d` | lsp.definition | Delegate | P0 | `editor.action.revealDefinition`. |
| `g r` | lsp.references | Delegate | P1 | VS Code references command. |
| `/` | search.forward | Adapter | P0 | Prompt and store last query. |
| `?` | search.backward | Adapter | P1 | Prompt and search backward. |
| `*` | search.selection | Adapter | P1 | Search current selection/word. |
| `s` | search.selectInSelections | Adapter | P1 | Select matches inside selections. |
| `r <char>` | replace.char | Core | P0 | Replace each selected character/range with char. |
| `R` | replace.yanked | Core | P0 | Replace selections with extension yank register. |
| `y` | yank | Core | P0 | Yank selections to extension register. |
| `Y` | yank.joined | Core | P1 | **Wisp extra.** Yank selections into one newline-joined extension register. |
| `p` | paste.after | Core | P0 | Paste extension register after selections/cursors. |
| `P` | paste.before | Core | P0 | Paste extension register before selections/cursors. |
| `space y` | clipboard.yank | Adapter | P0 | Yank selections to system clipboard. |
| `space p` | clipboard.pasteAfter | Adapter | P1 | Paste system clipboard after selections/cursors. |
| `space P` | clipboard.pasteBefore | Adapter | P1 | Paste system clipboard before selections. |
| `n` | search.next | Adapter | P1 | Next extension search match. |
| `N` | search.prev | Adapter | P1 | Previous extension search match. |
| `space /` | search.workspace | Adapter | P1 | Live grouped QuickPick workspace search showing query, file groups, line/column, and line preview. |
| `space f` | file.quickOpen | Delegate | P0 | `workbench.action.quickOpen`. |
| `space b` | buffer.quickOpen | Delegate | P1 | `workbench.action.showAllEditors`. |
| `space ?` | command.palette | Delegate | P0 | `workbench.action.showCommands`. |
| `space c` | comment.toggle | Delegate | P0 | `editor.action.commentLine`. |
| `space r` | lsp.rename | Delegate | P1 | `editor.action.rename`. |
| `space a` | lsp.codeActions | Delegate | P1 | `editor.action.quickFix`. |
| `space k` | lsp.hover | Delegate | P1 | `editor.action.showHover`. |
| `space h` | lsp.selectReferences | Delegate | P1 | `editor.action.changeAll`; selects every occurrence of the symbol under the cursor. |
| `space s` | symbol.document | Delegate | P1 | `workbench.action.gotoSymbol`. |
| `space d` | diagnostic.picker | Adapter/API | P1 | Current document diagnostic QuickPick. |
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
| `ctrl-u` | page.halfUp | Adapter | P1 | Scroll the view half a page up and move every cursor by the same lines; extends in select mode. |
| `ctrl-d` | page.halfDown | Adapter | P1 | Scroll the view half a page down and move every cursor by the same lines; extends in select mode. |
| `ctrl-n` | snippet.next/completion.next | Delegate | P2 | Context dependent. |
| `ctrl-p` | snippet.prev/completion.prev | Delegate | P2 | Context dependent. |

## Deviations from Helix

Checked against the [Helix keymap](https://docs.helix-editor.com/keymap.html) and `helix-term/src/keymap/default.rs`.

- `G` without a count goes to the last line. Helix's `G` (`goto_line`) does nothing without a count.
- Half-page moves (`ctrl-u`/`ctrl-d`) count logical lines; Helix counts visual (wrapped) lines.
- These Helix keys stay with VS Code (or Wisp PDE) because they are core VS Code shortcuts:
  - `ctrl-b` / `ctrl-f` (Helix page up/down): `ctrl-b` is the Wisp PDE prefix; `ctrl-f` is find.
  - `ctrl-s` (Helix save selection to jumplist): save.
  - `ctrl-w` (Helix window mode): close editor.
  - `tab` (Helix jump forward): indent and snippets.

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

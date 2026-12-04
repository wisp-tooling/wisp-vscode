# VS Code Adapter Notes

The core should be pure TypeScript. The extension adapter maps VS Code state to core state and back.

## State mapping

### VS Code -> core

- `TextDocument.getText()` -> `EditorState.text`
- `TextEditor.selections` -> `EditorState.selections`
- active selection index -> `primary`
- extension global/current mode -> `mode`

VS Code positions use line + UTF-16 character. Convert to absolute UTF-16 offset with document offsets.

### core -> VS Code

- If text changed, replace only the changed span: `changedSpan` (`src/core/diff.ts`) trims the
  common prefix and suffix, never splitting `\r\n` or a surrogate pair. Multi-cursor edits become
  one span from the first change to the last.
- Then set `editor.selections` from core selections.

Untouched text keeps its markers, breakpoints, folds and other views' cursors, and language servers
receive a small incremental change.

## Insert mode

In insert mode, avoid intercepting normal printable typing. Let VS Code handle text input.

Intercept only:

- `escape`
- extension-specific control keys if needed

## Normal/select mode key handling

Use VS Code keybindings in `package.json` with `when` clauses based on extension context:

```json
{
  "key": "h",
  "command": "wisp-vscode.key",
  "args": "h",
  "when": "editorTextFocus && wisp.mode != insert"
}
```

Set context when mode changes:

```ts
await vscode.commands.executeCommand('setContext', 'wisp.mode', mode)
```

## Commands to delegate

Examples:

```ts
await vscode.commands.executeCommand('workbench.action.quickOpen')
await vscode.commands.executeCommand('workbench.action.showCommands')
await vscode.commands.executeCommand('editor.action.commentLine')
await vscode.commands.executeCommand('editor.action.revealDefinition')
await vscode.commands.executeCommand('editor.action.referenceSearch.trigger')
await vscode.commands.executeCommand('editor.action.rename')
await vscode.commands.executeCommand('editor.action.quickFix')
await vscode.commands.executeCommand('editor.action.showHover')
```

Verify command IDs in current VS Code docs; command names can vary.

## Diagnostics

Use VS Code APIs where direct commands are insufficient:

```ts
const diagnostics = vscode.languages.getDiagnostics(document.uri)
```

Implement diagnostic navigation by sorting diagnostics by range start and selecting the next/previous range.

## Undo/redo

Delegate:

```ts
await vscode.commands.executeCommand('undo')
await vscode.commands.executeCommand('redo')
```

For core edits applied via `TextEditor.edit`, VS Code should create undo stops. Tune later.

Prefix-pending state should be preserved across VS Code keypress dispatches so multi-key sequences like `g g`, `g s`, and `space ?` resolve reliably.

After cursor-jump motions (`gg`, `G`, `ge`, etc.), reveal the active selection in the viewport.

## Status bar

Show mode clearly:

```text
WISP NORMAL
WISP INSERT
WISP SELECT
```

Optional: show pending prefix:

```text
WISP NORMAL  space …
```

## Risks

- VS Code keybinding conflicts.
- Some keys cannot be captured reliably on all platforms.
- Multi-cursor behavior may differ from Wisp.
- Multi-cursor edits far apart still replace the whole span between them.
- VS Code extensions use UTF-16 positions, not bytes.

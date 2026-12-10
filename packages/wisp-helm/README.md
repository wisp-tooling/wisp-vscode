# Wisp Helm

Experimental, declarative leader-key navigation for the **VS Code Agents Window**. A session is an agent conversation; its working directory may be an isolated Git worktree rather than the original checkout. Helm delegates navigation to VS Code and runs no extension code. It installs no other extensions and changes no settings.

## Start here

Requires VS Code **1.148.0 or newer**; command handlers were inspected in 1.148.0, commit `661626d0e72f97806550790a98fb87116c9db825`. Compatibility with later builds needs checking.

Press `Ctrl+B`, release it, then the second key. `Ctrl+B`, then `Shift+/` (`?` on a US keyboard), opens Keyboard Shortcuts filtered to Helm. The [manifest](package.json) is the source of truth for bindings and eligibility. Your own keybindings take precedence. The normal editor window is outside Helm's scope.

Use `Ctrl+B S` to choose a session. `Ctrl+B P` toggles the bottom panel without selecting a different panel. `Ctrl+B T` toggles the session's terminal. Session stepping and the former `Ctrl+B Shift+O` terminal binding are no longer assigned by Helm.

The working loop is: choose a session, explore or find a file, inspect changes or reveal its terminal, then focus the conversation's composer. File finding first opens the native Files tab, then its **session-scoped** empty-prefix file picker. It does not invoke generic Ctrl+P, which can include editor history and other providers. Explorer explicitly focuses the native Files tree.

Use Helm alongside the updated [Wisp PDE](../wisp-pde/README.md). PDE's overlapping bindings (including reserved search and terminal-creation chords) are excluded from Agents Windows, preventing generic editor or terminal fallbacks when Helm is ineligible. Other PDE bindings are unchanged. Wisp Editor continues to own modal editing; Helm does not capture unmodified letters or its space leader.

## Boundaries and remaining gaps

- **`Ctrl+B /` is reserved, not shipped.** Both `workbench.action.agentSessions.newSearchTab` and `search.action.openEditor` use the generic Search Editor handler. The latter's "Search in Files" label in Empty Changes actions does not imply session scoping. Workspace roots update asynchronously after a chat switch, with no validated readiness guard; searching could target the previous worktree. Waiting is not a routing guarantee. A selected-folder search exists natively, but is not equivalent to searching the active chat's whole repository.
- **Profile-specific terminal creation is deferred.** Native profile-specific terminal creation can choose `Git Bash`, but lacks the session-aware explicit cwd/host routing used by the terminal icon. The session terminal service supplies the cwd but exposes no per-command Bash profile choice. No generic new-terminal fallback is installed.
- **Terminal reveal is not Bash selection.** Existing terminals keep their processes and state. Showing an empty terminal panel may create the native default shell. VS Code exposes `terminal.integrated.agentHostProfile.windows` for a separate Agent Host shell preference, but it is host-wide, can affect agent tools, and is not configured by Helm. Remote and virtual sessions cannot be assumed to use local Git Bash.
- **Main-window navigation only.** Files, changes, session switching and terminal reveal require `!isAuxiliaryWindow`; the detached chat-window constructor sets this context on its scoped body. The native `chatWindow` handler branch is a host kind, not a context key: its action precondition combines `isSessionsWindow`, `chatIsEnabled` and `layoutMode`. Composer focus and shortcut help remain eligible in detached Agents chat windows. Side-by-side sessions have native picker support (Alt acceptance opens to the side), but focused-chat routing still needs live validation; no split chord is added.
- **Scoped file finding, mounted Explorer.** The native Files input captures the chat workspace and feeds its working directories to a file-search delegate; reused Files inputs are updated by VS Code's managed-editor reconciliation. The Explorer tree uses asynchronously mounted workspace roots. Immediate-switch file-picker reuse and Explorer readiness still need live validation; static handler inspection cannot establish timing behavior.
- **Native help, not a focus-restoring overlay.** Dismiss Keyboard Shortcuts using its native close behavior; automatic return to the originating control is unverified. Composer focus does not send or replace the draft.
- Registrations and handler paths are static evidence, **not live dispatch tests**. The user observed Ctrl+R session switching and the terminal icon following project cwd; neither observation validates these new chords.

## Development and installation

No dependencies or compilation are needed:

```sh
cd packages/wisp-helm
npm test
npx --yes @vscode/vsce@4.1.1 package --no-dependencies -o wisp-helm.vsix
```

CI tests and packages Helm. Marketplace pre-releases are published from `main` when this package changes. In VS Code, find **Wisp Helm** in the Marketplace, install it, then choose **Switch to Pre-Release Version** to receive pre-releases. No separate local installation is recommended.

Open the Agents Window after installation. To test coexistence with PDE, install PDE separately from its Marketplace listing. In Keyboard Shortcuts, confirm Helm is enabled for the Agents Window and inspect the effective `when` conditions.

Use two chats in different worktrees with distinguishable files. From the composer, Files tree, file editor, diff and terminal: switch sessions, find a filename, inspect changes, and return to the correct composer with the draft intact. Confirm terminal reveal preserves an existing process and its cwd. Repeat immediately after switching and with a workspace-less chat; disabled and reserved bindings must not fall through to PDE. In side-by-side mode, repeat after focusing each chat. Check the regular editor still uses PDE. Do not mark these checks passed based on manifest tests.

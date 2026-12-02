# Wisp PDE

An opinionated personal development environment for VS Code, packaged as a single install:

- **Wisp modal editing:** pulls in [Wisp: Helix Emulator](https://marketplace.visualstudio.com/items?itemName=WispTooling.wisp-vscode).
- **Minimal UI:** no tabs, activity bar, minimap, breadcrumbs, scrollbars or menu bar.
- **Catppuccin Mocha:** the colour and icon themes, with Cascadia Code.
- **tmux-style layout keys:** a `ctrl+b` leader for splits, groups, panels and the terminal.

It is declarative only: settings defaults, keybindings and an extension pack. It runs no code.

## Install

Install **Wisp PDE** from the Marketplace. VS Code installs the bundled extensions too.

Everything here is a *default*. Your own `settings.json` and `keybindings.json` still win.

## Keys

Leader: `ctrl+b`, then the key.

| Key | Action | tmux analogue |
| --- | --- | --- |
| `left` `down` `up` `right` | Focus the editor group, side bar, panel or chat in that direction | select-pane |
| `h` `j` `k` `l` | Move editor to group in that direction | |
| `shift+h` / `shift+l` | Previous / next editor | previous / next window |
| `%` or `'` | Split right | `%` |
| `"` | Split down | `"` |
| `c` | New untitled file (new chat when in chat) | new-window |
| `x` | Close editor | kill-pane |
| `&` | Kill terminal | kill-window |
| `ctrl+arrow` | Resize group | resize-pane |
| `z` | Toggle zen mode (maximize the secondary side bar when it has focus) | zoom |
| `shift+z` | Toggle centred layout | |
| `1`–`8`, `9` | Focus group N, last group | select-window |
| `b` / `e` / `p` | Toggle sidebar / explorer / toggle panel | |
| `shift+b` | Toggle secondary side bar (chat) | |
| `a` | Focus chat | |
| `t` | New terminal | |
| `o` / `;` | From the editor (or a webview tab), focus chat; from anywhere else, focus the editor | next pane / last pane |
| `shift+o` | Focus terminal (opens the panel if hidden) | |
| `,` / `.` / `/` | Command palette / quick open / find in files | |

In chat, lowercase opens a picker and `shift` cycles or varies:

| Key | Action |
| --- | --- |
| `a` / `shift+a` | Agent picker / next agent |
| `m` / `shift+m` | Model picker / next model |
| `s` | Pick a chat session (tmux choose-session) |
| `c` | New chat |
| `shift+p` | Start a `/plan ` prompt |
| `z` | Maximize the secondary side bar when chat lives there (zoom) |

`ctrl+b o` goes back to the editor.

Without the leader:

| Key | Action |
| --- | --- |
| `ctrl+escape` | Focus editor |
| `ctrl+[` | Close the open quick open, panel or notifications (Escape parity; Wisp handles editor widgets) |
| `alt+left` / `alt+right` | Line start / end in text inputs |
| `ctrl+shift+enter` | Run active file in terminal |

## Keybinding decisions

Conflicts are resolved preferring tmux, then Helix, then VS Code defaults.

| Binding | Decision | Why |
| --- | --- | --- |
| `ctrl+b` leader | Replaces the default sidebar toggle (now `ctrl+b b`) | tmux prefix |
| `ctrl+b` in the terminal | Captured by VS Code, not sent to the shell | Lets `ctrl+b o` leave the terminal. Nested tmux needs a different prefix |
| `ctrl+arrow` | Not bound; VS Code's word jumps stay | `ctrl+b` arrows already cross every part, so a leaderless copy only cost word motion in text inputs |
| `ctrl+[` in the editor | Owned by Wisp, including closing find, suggest, hints and peek | A terminal sends Escape for `ctrl+[`, so whoever owns Escape owns it; Helix owns the editor |
| `ctrl+[` in the terminal | Not bound | Shells and terminal editors need Escape |
| `ctrl+[` clearing selections | Not bound | Helix selection semantics belong to Wisp |
| `ctrl+,` / `ctrl+.` indent | Not bound | Use Wisp `<` / `>`; `ctrl+,` stays Settings |
| `ctrl+b shift+h` / `shift+l` | Shifted, not capital letters | VS Code keys ignore case, so capitals clash with `h` / `l` |
| `ctrl+b shift+o` for the terminal | Replaces `ctrl+b enter` toggle | Pairs with `ctrl+b o` (editor); `ctrl+b p` hides the panel |
| `ctrl+b o` / `ctrl+b ;` | Toggle editor ↔ chat, keyed on which part has focus; the terminal is not in the cycle | tmux next / last pane. Webview tabs (extension pages, settings) have no `editorFocus`, so routing on part focus is what makes `o` work there. Cycling into the terminal would open a hidden panel; `ctrl+b shift+o` does that on purpose |
| Chat keys under `ctrl+b` | Scoped to `inChat`; `a` and `c` do something else outside chat | One leader everywhere instead of the default `ctrl+.` / `ctrl+alt+.` pickers |
| `ctrl+b shift+p` | Prefills `/plan ` and replaces any draft in the input | The Plan mode chip has no working command yet ([microsoft/vscode#339472](https://github.com/microsoft/vscode/issues/339472)) |
| `ctrl+b z` in the secondary side bar | Maximizes the side bar instead of zen mode | tmux zoom for the chat pane |

## Settings an extension cannot set

VS Code does not let extensions default application-scoped settings. Add these to your user `settings.json` if you want them:

```jsonc
{
  "window.titleBarStyle": "custom",
  "window.restoreWindows": "none"
}
```

## Opting out

- **A setting:** set it in your user `settings.json`.
- **A key:** add `{ "key": "<key>", "command": "-<command>" }` to your `keybindings.json`.
- **Everything:** uninstall Wisp PDE. The bundled extensions stay installed until you remove them.

## Taste

This is one person's setup, published so it installs anywhere. Fork it rather than filing issues about taste. Bugs are welcome.

## License

MIT

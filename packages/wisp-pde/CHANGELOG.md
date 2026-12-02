# Changelog

## Unreleased

- `ctrl+b shift+o` focuses the terminal, pairing with `ctrl+b o` for the editor. Replaces `ctrl+b enter` (toggle terminal); `ctrl+b p` still hides the panel.
- Chat keys: `ctrl+b a` focuses chat. In chat, `ctrl+b a` / `shift+a` pick / cycle the agent, `ctrl+b m` / `shift+m` pick / cycle the model, `ctrl+b c` starts a new chat and `ctrl+b shift+p` prefills `/plan `.
- `ctrl+b shift+b` toggles the secondary side bar. `ctrl+b z` maximizes it when it has focus; zen mode elsewhere.
- `ctrl+b s` in chat picks a chat session.
- `ctrl+b o` toggles between the editor and chat; from the terminal or side bar it still focuses the editor.
- `ctrl+arrow` no longer steals word jumps in the chat input.
- `ctrl+[` closing find, suggest, hints and peek moved to Wisp, which owns the editor.
- `ctrl+b` arrows move focus across every part (editor groups, side bar, panel, chat), not just editor groups.
- `ctrl+b o` routes on part focus, so it reaches chat from webview tabs such as extension pages. `ctrl+b ;` (tmux last pane) does the same.
- Removed bare `ctrl+arrow` focus keys; VS Code's word jumps work everywhere again. Use `ctrl+b` arrows.

## 0.0.1

- Initial preset: minimal UI and editor defaults, Catppuccin Mocha, tmux-style `ctrl+b` layout keys, `ctrl+[` Escape parity, and an extension pack with Wisp and Catppuccin.

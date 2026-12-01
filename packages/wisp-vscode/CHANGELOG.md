# Changelog

All notable changes to this extension will be documented here.

This project has not published a public release yet.

## Unreleased

- Fixed Escape and `ctrl+[` overriding VS Code's close for suggest, parameter hints, find and peek. The first press closes the widget; the next enters normal mode.
- Fixed `ctrl+[` in insert mode outdenting instead of entering normal mode.
- Fixed the `,` keybinding key, which had a stray trailing space (`", "`).

- Built dependency-light TypeScript modal editing foundation.
- Added VS Code adapter for normal/insert/select modes.
- Added core motions, edits, surround/match commands, visible word jump, search motions, diagnostics, and space-prefix delegates.
- Added publishing readiness checklist.

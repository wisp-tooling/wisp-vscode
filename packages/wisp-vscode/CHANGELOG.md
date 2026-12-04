# Changelog

All notable changes to this extension will be documented here.

## Unreleased

- `ctrl-u`/`ctrl-d` move half a page, scrolling the view with every cursor, like Helix. They moved a full page.
- `;` collapses every selection to a cursor, like Helix. It used to keep only the primary selection, the same as `,`.
- `<n>G` and `<n>gg` go to line n, like Helix. Plain `G` still goes to the last line (Helix's `G` needs a count).
- Fixed a count before `G` or `gg` carrying over to the next key.
- Edits (`d`, `c`, `p`, `r`, surround, …) replace only the changed text instead of the whole document, so breakpoints, folds, markers and other views keep their place and large files stay fast.
- New icon, replacing the draft.
- `space k` shows hover and `space h` selects references to the symbol, matching Helix. `space h` previously showed hover.
- `:qa`, `:qa!` and `:wqa` close all editors instead of quitting VS Code, so chat and the terminal stay open. `:qa!` discards unsaved changes first.
- `ctrl+[` closes find, suggest, parameter hints and peek like Escape. Moved here from Wisp PDE: `ctrl+[` is Escape to a terminal, so the editor's owner handles it.
- Fixed Escape and `ctrl+[` overriding VS Code's close for suggest, parameter hints, find and peek. The first press closes the widget; the next enters normal mode.
- Fixed `ctrl+[` in insert mode outdenting instead of entering normal mode.
- Fixed the `,` keybinding key, which had a stray trailing space (`", "`).

- Built dependency-light TypeScript modal editing foundation.
- Added VS Code adapter for normal/insert/select modes.
- Added core motions, edits, surround/match commands, visible word jump, search motions, diagnostics, and space-prefix delegates.
- Added publishing readiness checklist.

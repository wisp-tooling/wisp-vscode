# Changelog

All notable changes to this extension will be documented here.

## Unreleased

- Helix keys delegated to VS Code: `>` `<` indent, `=` format, `J` join lines, `alt-o`/`alt-i` expand/shrink selection, `ctrl-o`/`ctrl-i` jump back/forward, `ctrl-c` toggle comment.
- `g` gains `y` type definition, `i` implementation, `t`/`c`/`b` window top/center/bottom (with scrolloff and count), `a` last accessed file, `n`/`p` next/previous buffer, `.` last modification.
- `z` gains `z`/`c`/`t`/`b` align view and `j`/`k` scroll; `]g`/`[g` go to next/previous change.
- `space` gains `F` quick open, `S` workspace symbols, `D` Problems panel, `g` Source Control, `C` block comment, and `i` inline chat (`ctrl-i` is Helix jump forward in normal mode).
- `space w` window mode, like Helix: `w` next, `s`/`v` split below/right, `t` transpose, `q` close, `o` only, `h`/`j`/`k`/`l` focus, `H`/`J`/`K`/`L` move.
- Helix selection and case keys: `~` switch case, `` ` ``/`` alt-` `` lower/upper case, `alt-d`/`alt-c` delete/change without yanking, `C`/`alt-C` copy selection to next/previous line, `X`/`alt-x` extend/shrink to line bounds, `alt-s` split on newlines, `_` trim, `alt-;` flip, `alt-:` make forward, `alt-,` remove primary, `(`/`)` rotate primary, `alt-minus` merge, `] space`/`[ space` add blank line below/above.
- Overlapping cursors that start at the same place merge into one, like Helix.
- `ctrl-a`/`ctrl-x` increment/decrement integers (binary, octal, hex, `_` separators) and dates/times in each selection by the count, like Helix. In normal and select mode they replace VS Code select all (use `%`) and cut.
- `S` split, `K` keep and `alt-K` remove selections by regex (smart-case, remembered for `n`/`N`), and `&` align selections, like Helix.
- `/`, `?`, `s` and `space /` take a smart-case regex, like Helix. Plain text was matched literally and regexes needed `/…/`. `*` searches every selection and adds `\b` at word edges, `n` always searches forward and `N` backward (`?` used to flip them), and search reports `Wrapped around document`.
- No printable key types text in normal and select mode any more: keys without a Helix command yet (`.`, `-`, `H`, `L`, `M`, `V`, `Z`, `@`, `#`, `$`, `^`, `+`, `\`, `|`, `"`) do nothing. `-` was bound under an invalid key name.
- `ctrl-u`/`ctrl-d` move half a page, scrolling the view with every cursor, like Helix. They moved a full page.
- `;` collapses every selection to a cursor, like Helix. It used to keep only the primary selection, the same as `,`.
- `g e` goes to the start of the last line (skipping a blank last line), like Helix. It went to the end of the file. Plain `G` skips the blank last line too.
- `<n>G` and `<n>gg` go to line n, like Helix. Plain `G` still goes to the last line (Helix's `G` needs a count).
- Counts for `x` (select n lines), `f`/`t`/`F`/`T` (nth match) and `p`/`P`/`R` (paste n times), like Helix. `x` now selects every line a selection touches, not just the cursor's line.
- Fixed a count carrying over to the next key after commands that don't use it (`%`, `y`, `r`, `g h`, `m m`, …), e.g. `2y` then `j` moved 2 lines.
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

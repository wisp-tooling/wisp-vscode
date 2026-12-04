# Adapter Smoke Checklist

Run in VS Code Extension Development Host after `npm run compile`.

## Mode and status

- [ ] On activation, status bar shows `WISP NORMAL`.
- [ ] Press `i`: status changes to `WISP INSERT`.
- [ ] In insert mode, normal typing is not intercepted.
- [ ] Press `escape`: returns to `WISP NORMAL`.
- [ ] In normal mode, `-`, `H`, `V`, `$`, `|`, `"`, `shift+space` type nothing.
- [ ] Press `i`, then `ctrl+[`: returns to `WISP NORMAL` (no outdent).
- [ ] In insert mode with the suggest list open, `escape` closes the list and stays in `WISP INSERT`; a second `escape` returns to `WISP NORMAL`.
- [ ] Press `v`: status changes to `WISP SELECT`.

## Prefix handling

- [ ] Press `g` and confirm concise pending indicator appears in status bar and richer QuickPick opens.
- [ ] `g g` moves to file start without requiring Enter in the QuickPick.
- [ ] `g e` moves to the start of the last line (not the blank line after a trailing newline).
- [ ] `g h` / `g l` / `g s` execute correctly without requiring Enter.
- [ ] `g w` shows visible word jump labels.
- [ ] Typing a valid two-character `g w` label selects the target word.
- [ ] `g w` in select mode extends the primary selection.
- [ ] `escape` cancels active `g w` jump labels.
- [ ] Prefix clears after completed command.
- [ ] Dismissing the prefix QuickPick clears pending prefix state.

## Core motion behavior spot-check

- [ ] `w`, `b`, `e` behave correctly across line boundaries.
- [ ] `h`/`l` and left/right arrows move from selection head without skipping active selections.
- [ ] repeated `x` extends by full lines.
- [ ] `%` selects full file.
- [ ] `ctrl-u` / `ctrl-d` move half a page in normal mode.

## Selection and case keys

- [ ] `~`, `` ` ``, `` alt-` `` switch/lower/upper case of the selection (a cursor: one char) and leave select mode.
- [ ] `alt-d` / `alt-c` delete/change without replacing what `p` pastes.
- [ ] `C` / `alt-C` add a cursor on the next/previous line at the same column, skipping short lines; `3C` adds three.
- [ ] `X` selects whole lines; `alt-x` drops partial first/last lines; `alt-s` splits a multi-line selection per line.
- [ ] `_` trims whitespace; `alt-;` flips, `alt-:` makes selections forward; `alt-,` drops the primary; `(` / `)` cycle the primary; `alt-minus` merges.
- [ ] `] space` / `[ space` (type a space in the popup) add a blank line below/above without moving the cursor.
- [ ] `alt-s`, `alt-x`, `alt-c`, `alt-d` aren't swallowed by the menu bar (`window.enableMenuBarMnemonics`).
- [ ] `%` then `S` with `, ` splits on commas; `K` with `foo` keeps only selections containing `foo` (any case); `alt-K` with `Foo` drops ones containing `Foo` (case-sensitive); an invalid regex shows an error in the prompt; `n` then repeats the regex.
- [ ] `K` / `alt-K` that would drop every selection keeps them and shows "no selections remaining".
- [ ] `&` with cursors on `a = 1` / `long = 2` (on the `=`) pads so the `=` signs line up; with a multi-line selection it shows "align cannot work with multi line selections".
- [ ] `ctrl-a` / `ctrl-x` on the `5` of `15` give `16` / `14`; `miw` then `10 ctrl-a` on `15` gives `25`; on a selected `2021-03-01`, `ctrl-x` gives `2021-02-28`. In insert mode they still select all / cut.

## Match/surround

- [ ] `m m` jumps between matching brackets.
- [ ] `m s (` surrounds the current selection with parentheses.
- [ ] `m i (` selects inside nearest parentheses.
- [ ] `m a (` selects around nearest parentheses.
- [ ] `m d (` deletes nearest surrounding parentheses.
- [ ] `m r (` `[` replaces nearest parentheses with square brackets.
- [ ] `m i w` / `m a w` select inside/around word.
- [ ] `m i W` / `m a W` select inside/around WORD.
- [ ] `m i p` / `m a P` select paragraph textobjects.

## Delegate commands

- [ ] `space ?` opens command palette.
- [ ] `space /` opens live grouped workspace search QuickPick; typing a query updates file path separators, line/column, and preview; accepting a match opens/selects it.
- [ ] `space /` works with an opened folder and falls back to open file documents when no workspace folder is open.
- [ ] `space d` opens document diagnostics picker.
- [ ] `space s` opens document symbols picker.
- [ ] `space c` toggles comment.
- [ ] `>` / `<` indent/outdent, `=` formats the selection, `J` joins lines.
- [ ] `alt-o` / `alt-i` expand/shrink the selection; `alt-up` / `alt-down` still move lines; `ctrl-o` / `ctrl-i` jump back/forward; `ctrl-c` toggles comment.
- [ ] `gy` / `gi` go to type definition / implementation; `gn` / `gp` cycle editors; `ga` twice returns to the starting file; `g.` goes to the last edit.
- [ ] `gt` / `gc` / `gb` put the cursor on the top/middle/bottom visible line (respecting `editor.cursorSurroundingLines`); `3gt` lands 2 lines below `gt`; in select mode they extend.
- [ ] `zz` / `zc`, `zt`, `zb` align the view on the cursor; `zj` / `zk` scroll by a line (`3zj` by three) and keep a single cursor in view.
- [ ] `]g` / `[g` jump to the next/previous changed hunk.
- [ ] `space F`, `space S`, `space D`, `space g`, `space C` open quick open, workspace symbols, Problems, Source Control, and toggle block comment.
- [ ] `space i` opens inline chat at the cursor.
- [ ] `space w v` / `space w s` split right/below; `space w h/j/k/l` focus groups; `space w H/J/K/L` move the group; `space w w` cycles; `space w t` flips the layout; `space w q` closes the group; `space w o` merges all groups into one.
- [ ] `r<char>` replaces selections with a repeated character.
- [ ] `R` replaces selections with the extension-local yank register.
- [ ] `y`, `Y`, `p`, and `P` use the extension-local yank register.
- [ ] `p` pastes after collapsed cursors; `P` pastes at/before collapsed cursors.
- [ ] `space y`, `space p`, and `space P` use the system clipboard.
- [ ] `:` opens command picker, shows typed command text, and does not run `w` until Enter.
- [ ] `:` then `w` / `w!` then Enter saves current file.
- [ ] `:` then `wa` / `wa!` then Enter saves all files.
- [ ] `:` then `q` then Enter closes active editor.
- [ ] `:` then `q!` then Enter force-closes/reverts active editor.
- [ ] `:` then `qa` / `qa!` then Enter quits all / quits VS Code.
- [ ] `:` then `wq` / `wq!` then Enter saves and closes active editor.
- [ ] `:` then `wqa` / `wqa!` then Enter saves all and quits.
- [ ] `;` collapses every selection to a cursor.
- [ ] `u` invokes undo delegate.
- [ ] `/`, `?`, `*`, `s`, `n`, `N` share extension search state.
- [ ] `/` with `fo+` selects the next `foo`; `Foo` only matches capitalised text; `(` shows `Invalid regex`.
- [ ] `*` stores current selection/word without jumping until `n` or `N`; on `foo` it skips `foobar`.
- [ ] After `?`, `n` still moves forward and `N` backward; passing the end shows `Wrapped around document`.
- [ ] `s` selects regex matches inside current selections and defaults to previous query.
- [ ] `g d` delegates to definition command.

## Viewport reveal

- [ ] `gg`, `G`, `ge` keep cursor visible (viewport follows).

## Safety/regression

- [ ] `g w` labels using keys without normal motions, e.g. `sf`, are fully captured as jump input.
- [ ] No unexpected mode drop during prefix sequences.
- [ ] No text edits for pure motions.
- [ ] No crashes when no active editor.

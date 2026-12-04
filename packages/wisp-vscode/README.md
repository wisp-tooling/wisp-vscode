# Wisp VS Code Extension Seed

Purpose: starter resources for building a pure TypeScript VS Code extension that emulates Wisp/Helix-style modal editing without depending on the `wi` executable.

This directory is intended to be copied into a new repository.

## Features

- Helix/Wisp-style normal, insert, and select modes.
- Word, WORD, line, file, goto, search, surround, match, diagnostic, and visible word jump motions.
- Shared search state for `/`, `?`, `*`, `s`, `n`, and `N`.
- Command-mode write/quit combinations such as `:w`, `:wa`, `:q`, `:wq`, and `:wqa!`. Quitting closes editors, never the VS Code window: Wisp is the editor in one pane, not the whole workbench.
- Native VS Code integration with zero runtime dependencies.

> Screenshot/GIF TODO: add a short Marketplace-friendly demo before public release.

## Scope

Wisp is Helix inside one editor pane. [Wisp PDE](https://marketplace.visualstudio.com/items?itemName=WispTooling.wisp-pde) is the tmux around it.

- Wisp owns everything inside a text editor: modes, motions, `space` mode, `:` commands, and editor overlays (find, suggest, parameter hints, peek).
- Wisp binds on editor focus and `wisp.mode`. It never changes the layout or closes the window; `:qa` closes editors only.
- `space` is the Helix leader: editor-scoped, normal mode only, with Helix's meaning for Helix's keys. Extras are allowed only where Helix has no `space` binding.
- `ctrl+[` is Escape. Wisp owns both inside the editor.
- Moving between panes, the side bar, the panel and chat belongs to the workbench leader (`ctrl+b` in Wisp PDE).

## Goals

- Implement a useful Helix/Wisp motion emulator for VS Code.
- Keep the modal editing core testable without VS Code APIs.
- Use VS Code only as an adapter for document text, selections, edits, diagnostics, commands, and UI.
- Prefer correctness for core motions over broad feature coverage.
- Keep the implementation dependency-light, auditable, performant, and secure.

## Recommended architecture

```text
src/core/        Pure TypeScript editor model, motions, commands, replay tests.
src/vscode/      VS Code extension adapter. Not included in this seed yet.
fixtures/        JSON replay cases shared by tests and future integration harnesses.
docs/            Specs and implementation guidance.
```

Core rule:

```text
VS Code APIs must not leak into src/core.
```

The VS Code adapter should:

1. read document text and selections from VS Code,
2. convert them into `EditorState`,
3. dispatch a core command/key,
4. apply returned edits/selections back to VS Code.

## Suggested setup

```sh
npm install
npm test
npm run typecheck
npm audit
```

The current project has no runtime dependencies. Development dependencies are limited to TypeScript, Node type definitions, and Vitest for fixture-backed tests.

## Current core status

The pure TypeScript core currently includes:

- normal, insert, and select modes
- `h`, `j`, `k`, `l`, arrow-equivalent movement, and Helix half-page `ctrl-u` / `ctrl-d` (view and cursors move together)
- `w`, `b`, `e` word motions and `W`, `B`, `E` WORD motions with line-boundary behavior
- count prefixes for core motions, `x`, `f`/`t`, `p`/`P`/`R`, including multi-digit counts and `<n>G` / `<n>gg` to go to line n
- `x`, `%`, `gg`, `G`, `ge`, `gh`, `gl`, `gs`, `gw` line/file/jump motions, and `gt` / `gc` / `gb` window top/center/bottom with scrolloff
- `,` keep primary selection and `;` collapse selections
- Helix selection and case keys: `~`, `` ` ``, `` alt-` ``, `C`/`alt-C`, `X`/`alt-x`, `alt-s`, `_`, `alt-;`, `alt-:`, `alt-,`, `(`/`)`, `alt-minus`, `]`/`[` `space`
- `ctrl-a` / `ctrl-x` increment/decrement of integers and dates/times, ported from Helix
- `S` / `K` / `alt-K` split, keep and remove selections by regex; `&` align selections
- `d` delete and `c` change edits, plus `alt-d` / `alt-c` without yanking
- match/surround foundation: `mm`, `ms<char>`, `mi<char>`, `ma<char>`, `md<char>`, `mr<from><to>`
- textobjects for `miw`/`maw`, `miW`/`maW`, and `mip`/`maP`
- search foundation for `/`, `?`, `*`, `s`, `n`, `N` with shared query state
- prefix tracking for command sequences such as `g g` / `space ?` across keypresses in the VS Code adapter
- selection normalization with clamping, sorting, and overlap merging
- replay fixtures and invariant tests for edge cases
- extension prototype with status bar/QuickPick prefix hints, keybindings, command delegation, diagnostics navigation, viewport reveal on cursor jumps
- Helix keys delegated to VS Code: indent/format/join, smart select, jumplist, buffers, view alignment (`z`), changes (`[g`/`]g`) and `space` pickers (see `docs/COMMAND_MATRIX.md`)
- visible word jump labels for `gw` using VS Code decorations

## Important docs

- `docs/ENGINEER_HANDOFF.md`: start here.
- `docs/SELECTION_MODEL.md`: selection semantics.
- `docs/MOTION_SPEC.md`: motion behavior.
- `docs/COMMAND_MATRIX.md`: key/command priority table.
- `docs/VSCODE_ADAPTER.md`: extension integration notes.
- `docs/ADAPTER_SMOKE_CHECKLIST.md`: manual extension smoke checks.
- `docs/PUBLISHING_CHECKLIST.md`: release/readiness checklist.
- `CHANGELOG.md`: unreleased change log.
- `SECURITY.md`: security policy placeholder.

## MVP scope

Implement first:

- modes: normal, insert, select
- motions: `h`, `j`, `k`, `l`, arrows, `w`, `b`, `e`, `W`, `B`, `E`, `x`, `%`, `gg`, `G`, `ge`, `gh`, `gl`, `gs`, `gw`
- edits: `d`, `c`
- prefixes: `g`, `space`, `[`, `]`
- delegates: diagnostics, definition, references, rename, code actions, comment toggle

Defer:

- exact Wisp picker UI
- configurable Opinionated Wisp Mode vs standard Helix mode toggle
- full snippet anchors
- tree-sitter
- external `wi` process integration

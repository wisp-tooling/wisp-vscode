# Ideas and research: where to take Wisp next

Working notes from a research pass (2026-12). Nothing here is decided unless marked. Pick up from
[Open decisions](#open-decisions) and [Next steps](#next-steps).

## Guiding model

- **wisp-vscode** is Helix inside a tmux pane: editing only.
- **wisp-pde** is tmux/emacs: how the workbench is laid out, navigated and switched.
- **Agents/chat** are like running pi in a tmux pane: a third concern, owned by neither.
- Goal: open VS Code and do ~90% of the job from there, the way wezterm + tmux worked before.

## Summary

| Avenue | Daily value | Churn risk | Effort | Status |
| --- | --- | --- | --- | --- |
| 1. Agent workflows (Plan/Build) | Medium | High | Low to try, high to maintain | Try as user agents |
| 2. Helix layer | High (every edit) | Low | Small to medium | Next dev sprint |
| 3. tmux-feel: project switcher | High (`cdi` gap) | Low | Medium | Blocked on code decision |
| 4. Jira/Confluence | High for work | Low | Config only | Owner to trial |
| 5. Floating panes (zellij) | Medium-high | Low to medium | Small | Blocked on code decision |

## 1. Agent and chat workflows

**opencode:** each agent bundles a prompt and permissions. Rules are allow/ask/deny per tool and
per path or command pattern. Plan denies edits except plan files; Build is fully enabled.

**VS Code:** three separate pieces, which is why it feels different.

- **Agent:** `.agent.md` with a prompt, `tools` list, preferred model and `handoffs` (buttons that
  switch agent with a pre-filled prompt).
- **Permission level:** per session, not per agent. Names differ by harness (Manual/Assisted/Allow
  all vs Default/Bypass Approvals/Autopilot). Docs say this is still changing.
- **Terminal allow/deny lists:** global settings such as `chat.tools.terminal.autoApprove`.

**Closest Plan/Build equivalent:** a Plan agent limited to read/search tools (the tools list is the
real boundary; a "don't edit" instruction is not), with a handoff button to a Build agent. No way
found to tie a permission level or per-path edit rule to a single agent.

**Where it would live**, cheapest first:

1. User-profile agent files, alongside existing user skills.
2. A third package, `wisp-agents`. Extensions can contribute custom agents (`.agent.md`),
   instructions and skills through `package.json` contribution points, so it reuses CI and
   Marketplace auto-update. Check exact contribution-point names before building.
3. An agent plugin (`plugin.json`, Agent Plugins 1.0). Only skills and MCP config are portable
   across tools; agent files are not.

**Verdict:** try option 1. Package only if it sticks.

References:
[custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents),
[approvals](https://code.visualstudio.com/docs/agents/run/approvals),
[agent plugins](https://code.visualstudio.com/docs/agents/reference/agent-plugin-reference),
[opencode permissions](https://opencode.ai/docs/permissions).

## 2. Helix layer (wisp-vscode)

**Biggest issue: every edit rewrites the whole document.** Each `d`/`c`/`p`/`r` replaces the full
text (`packages/wisp-vscode/src/vscode/extension.ts`, the `fullRange` edit). Costs: lag on large
files, full language-server re-parse, and breakpoints/markers/other split views' cursors can jump.
Already flagged in `packages/wisp-vscode/docs/VSCODE_ADAPTER.md`.
Fix: compute common prefix and suffix, replace only the changed span. Pure function, easy tests,
no dependencies.

**Cheap delegate keys** (hand off to existing VS Code commands; none in the command matrix yet):

| Key | Helix meaning | VS Code command |
| --- | --- | --- |
| `>` / `<` | indent / outdent | `editor.action.indentLines` / `outdentLines` |
| `J` | join lines | `editor.action.joinLines` |
| `` ` `` / `` alt-` `` | lowercase / uppercase | `editor.action.transformToLowercase` / `Uppercase` |
| `~` | swap case | No VS Code command; needs core code |
| `alt-o` / `alt-i` | expand / shrink selection | `editor.action.smartSelect.expand` / `shrink` |
| `ctrl-o` / `ctrl-i` | jump back / forward | `workbench.action.navigateBack` / `Forward` |
| `g y` / `g i` | type definition / implementation | `editor.action.goToTypeDefinition` / `goToImplementation` |
| `g n` / `g p` | next / previous buffer | `workbench.action.nextEditor` / `previousEditor` |

Note: `<`, `>`, `` ` ``, `q`, `Q` are already bound in `package.json`, but only as inputs to other
commands (surround characters, prefixes).

**Core work, larger:**

- `C` / `alt-C`: copy selection to next/previous line (central to Helix multi-cursor style).
- `.`: repeat last insert.
- Backlog selection keys: `S`, `K`, `alt-K`, `&`, `_`, `alt-;`.
- Later: named registers, macros (`q`/`Q` have no handler yet), full command-mode parser.

## 3. Feeling like wezterm + tmux (wisp-pde)

| Before | Now | Gap |
| --- | --- | --- |
| One entry point for 90% of work | One VS Code window | Fine |
| `cdi`: zoxide frecency list of projects | `ctrl+b s` (Open Recent) | Recency only; only folders already opened; no project roots |
| nushell scripts as glue | Nothing | Scripts blocked by stripped-down permissions |
| Persistent tmux sessions | VS Code persists terminal sessions | Mostly fine |

**Project switcher (zoxide-style):**

- Scan configured roots (for example `~\Training`) for git repos.
- Rank by frecency, stored in extension `globalState`.
- `enter` opens in the same window (tmux session switch); `ctrl+enter` opens a new window.
- Bind to `ctrl+b s`, replacing Open Recent outside chat.
- No dependencies; stable APIs only (QuickPick, `vscode.openFolder`).

**nushell scripts:** VS Code tasks (user `tasks.json`, bound to `ctrl+b` keys) still launch a shell,
so if nushell itself is blocked they won't help. The way around it is rebuilding the most-used
scripts as extension commands, which run inside VS Code. Needs an inventory first.

## 4. Jira and Confluence

**Atlassian Rovo MCP server** fits both goals (agent access to docs, and publishing).

- Official, cloud-hosted, generally available since Feb 2026. URL `https://mcp.atlassian.com/v2/mcp`
  (per Atlassian's getting-started guide; older guides show `v1`).
- OAuth with your own account, so it has your permissions. Read and write for Jira and
  Confluence, including creating and updating pages.
- Install: Extensions view, search `@mcp Atlassian`, Install.
- Limits: Atlassian Cloud only; the org admin controls access; Copilot org policy must allow MCP
  servers (they appear to, since `.vscode/mcp.json` already works).

**Atlassian for VS Code** (`Atlassian.atlascode`): the human side. Browse issues, start work on an
issue, create PRs.

**Wisp's role:** at most an agent skill ("publish this markdown as a Confluence page", "turn this
ticket into a plan"), which belongs to the agent layer. Keep the Atlassian connection in user
config, not in a published package, because it's work-specific.

References:
[Rovo MCP getting started](https://developer.atlassian.com/cloud/rovo-mcp/guides/getting-started/),
[Atlassian for VS Code](https://marketplace.visualstudio.com/items?itemName=Atlassian.atlascode).

## 5. Floating panes (zellij-style)

Desired workflow: pop a scratch terminal for git/CLI tools, then have it disappear when returning to
the main session.

**Not possible natively:** VS Code has no in-window overlay, and extensions can't draw over the
workbench; they only fill fixed slots (editor area, panel, sidebars).

**Option A: toggle a full-screen terminal panel** (closest to tmux `display-popup`).

- One key, two behaviours by focus:
  - not in the terminal: open the panel maximised and focus it;
  - in the terminal: close the panel and return to the editor, layout unchanged.
- Trade-off: covers the editors instead of floating over them.
- The basic version could be declarative but needs a test: open/close must stay in sync with
  VS Code's maximise toggle, and it would also affect other panel views such as Problems.
- A dedicated "scratch" terminal, separate from main terminals, needs a little code (VS Code can't
  find a terminal by name declaratively).

**Option B: a real floating OS window.** `workbench.action.terminal.moveIntoNewWindow` plus
always-on-top. Truly floats, but nothing hides it on toggle; you minimise or switch away.

**Where:** wisp-pde (multiplexer feature). **Key:** `ctrl+b shift+f` is free; zellij's `alt+f`
would break the `ctrl+b` leader convention.

## Open decisions

1. **May wisp-pde contain code?** `AGENT.md` currently says wisp-pde is declarative only. The
   project switcher and the scratch terminal both need small, dependency-free code.
   - Option: allow it for tmux-equivalent features. Leaning this way: wisp-pde is the tmux layer,
     and the no-code rule exists to keep it auditable, which small dependency-free code preserves.
   - Option: a separate package for code-backed workbench features.
2. **Agents packaging:** user profile only, or a `wisp-agents` package later.
3. **Floating pane shape:** Option A (panel toggle) vs Option B (OS window), after a quick trial.

## Next steps

1. **Owner:** install `@mcp Atlassian`, check it can read a ticket and draft a Confluence page.
   Confirms the site is on Atlassian Cloud and that the admin allows it.
2. **Owner:** list the three most-missed nushell scripts and what happens when running them now.
3. **Dev sprint:** fix the whole-document edit, then add the cheap delegate keys.
4. **After decision 1:** project switcher, then scratch terminal.
5. **Any time:** Plan/Build user agents with a handoff; decide on packaging later.

## Backlog carried over

- `ctrl+b shift+p` to the chat mode picker, waiting on microsoft/vscode#339472.
- Compress the 256 px icon (pngquant/oxipng) to clear the vsce "large" warning.
- Helix `ctrl-w` window mode.

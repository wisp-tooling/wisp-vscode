# Wisp Helm: local discovery

Date: **2026-12-07, Pacific/Auckland**. Local acquisition anchor: **2026-12-07T04:11:06.2733395Z**.
Scope: discovery and documentation only for the user-approved Wisp Helm investigation.
This discovery worker was explicitly delegated. No implementation, settings changes, extension installation/enablement, key dispatch, or commits were performed.

## Decision and next five minutes

**Go: measure the unmodified native baseline now. Conditional go: a small Agents-only keybindings pack after dispatch/collision checks. No-go: promise custom queue or caret-safe interruption restoration without a demonstrated native gap and supported APIs.**

| Rank | Approach | Value / risk | Go/no-go |
| --- | --- | --- | --- |
| 1 | Native picker, history, Changes, and existing layout; Inbox/drafts evaluated separately | Highest immediate value, lowest intervention risk; no package needed | Go for unchanged-baseline walkthrough |
| 2 | Separate keybindings-only Helm pack scoped to isSessionsWindow and native focus gates | Convenience and Wisp consistency; predicted collision/maintenance friction, not measured | Conditional go after exact handler/context/winner evidence; do not enable globally |
| 3 | Runtime queue or cross-session input/caret bookmark layer | Potential interruption value; highest API/churn/privacy risk and unproven restoration | No-go for implementation now; first establish a reproducible gap |

**Five-minute walkthrough, no settings or extension changes:**

1. **Minute 1 — baseline:** in an existing test chat A, note focus/grouping/visible panes. Enter harmless synthetic unsent text, put the caret in the middle, and select a word. Do not send it. Record text, caret, and selection separately.
2. **Minute 2 — workspace search:** press Ctrl+R, search a synthetic workspace/folder label, and open test chat B. Record the actual picker groups, resolver command, and target; a shortcut label is not dispatch proof.
3. **Minute 3 — return:** press Alt+Left to return to A. Check the same chat, unsent text, exact caret/selection, viewport, and focus. Any lost field is a measured gap, not something drafts or a future Helm pack can be assumed to repair.
4. **Minute 4 — review:** open the native Changes surface on an available test session using its UI/current command. Inspect file/diff selection and return to A; do not Keep/Undo, stage, sync, publish, or commit. If no changes exist, mark this check unavailable.
5. **Minute 5 — cold start:** press Ctrl+N to inspect New Session and its visible workspace/harness controls, without submitting a prompt. If offered, check Ctrl+K Ctrl+F workspace focus, then return to A and recheck the interrupted state. This tests entering New Session, not a reload/restart persistence guarantee.

Inbox/draft feature configuration and reload/restart remain separate later tests. All usability/friction assessments here are **predictions unless a live result is explicitly recorded**; no timings, collision rate, or interruption loss was measured by this worker.

## Read this first

- Native Agents Window functionality already covers searchable session picking, attention-aware picker groups, visible-list stepping, grid selection/arrangement, nested chat groups, Inbox triage, New Session drafts, and Changes review.
- A proposed **Wisp Helm keymap** would provide scoped Wisp/tmux-style access to native commands, not implement those features.
- “Installed,” “eligible,” “enabled,” “registered,” “context matches,” and “key dispatched successfully” are different claims. Only the first and static evidence for some of the others were acquired locally.
- Existing PDE is not a pure static keybindings-only manifest: it also contributes `configurationDefaults`. That **does not prove rejection**: the installed 1.148 management fallback has a registered default of true.
- Existing Wisp editor has runtime code. Neither broad extension enablement nor global support overrides are recommended.
- Draft text retention is not proof of restoring an existing chat's caret, selection, scroll position, attachments, or focus after interruption.
- Start with native alternatives and manual evidence. Preserve the regular editor's modal editing and PDE workbench conventions.

Companions:

- [Command atlas](WISP_HELM_COMMAND_ATLAS_2026-12-07.md): 187 native registration rows, three reference-only IDs, all 77 PDE bindings, all 127 editor bindings, and the editor delegate matrix.
- [Evidence snapshot](WISP_HELM_EVIDENCE_2026-12-07.json): structured, sanitized manifests, conditions, declarations, versions, hashes, and source locators.
- [Manual validation](WISP_HELM_MANUAL_VALIDATION_2026-12-07.md): unexecuted scenarios, interruption matrix, feasibility gates, and acceptance criteria.

## Evidence vocabulary

| Label | What it proves | What it does not prove |
| --- | --- | --- |
| L-file | Worker read a local file or directory metadata on the stated date | Active window state, extension activation, effective settings |
| S-registration | An action/command/keybinding registration or its helper was inspected in the installed bundle | Handler executes in this window, current contexts match, shortcut wins |
| S-reference | ID occurs as a literal, help reference, menu reference, or target | Executable registration, availability, keybinding |
| O-version | Official release notes retrieved for an explicit version | Every feature enabled locally; later documentation unchanged |
| O-current | Official unversioned documentation retrieved on the discovery date | Exact local-build behavior |
| U-live | Main chat inspected the live tree via readSessionsList; user supplied the screenshot | Worker replay, keyboard dispatch, behaviors not present in the observation |
| P-proposal | Suggested mapping, scenario, or extension capability | Existing feature, approved implementation detail, completed validation |

“Verified” in this report means the stated evidence tier is verified, **not** that every listed shortcut is live-tested.

## Instructions and repository scope

The supplied main-chat/worker agreement authorizes the delegated worker to execute directly. Applicable repository guidance was read in [AGENT.md](../AGENT.md), with working agreement/context in [PLAN.md](../PLAN.md) and [README.md](../README.md). No applicable `AGENTS.md` files were found at the inspected ancestor locations or recursively in this repository.

Relevant boundaries from repository guidance:

- Dependency-light, direct, auditable implementation; pure editor core has no VS Code API imports.
- [Wisp editor](../packages/wisp-vscode/) owns modal editing.
- [Wisp PDE](../packages/wisp-pde/) remains declarative: configuration defaults, keybindings, extension pack only; no code, dependencies, or machine/work-specific values.
- No shelling out for core editing; no external `wi` dependency.
- The existing [ideas document](IDEAS.md) is research, not an approved Helm implementation specification. Its whole-document-edit/cheap-delegates discussion is stale relative to current source and completed plan items; it was not used as implementation truth.
- No separate Helm plan/package was found in the inspected root documentation and package tree. The user's task and supplied evidence define this discovery scope; candidate bindings below are not represented as already approved implementation choices.

The immediate parent directory was checked by directory names and Git-root markers only. It contains this repository and two non-Wisp directories; no separate sibling Wisp PDE/editor repository was identified. Both requested packages live in this monorepo. A narrowly filtered home-directory and configuration-directory listing found no separately named Wisp/PDE checkout; no unrelated sibling contents, history, or personal documents were opened. This is a bounded local check, not an exhaustive disk search.

Initial Git state was clean. Source revision: `443fcc1b67a8a47ea76c21eda9dca0177080d824`.

## Build pin and source acquisition

| Item | Local evidence |
| --- | --- |
| Product | Visual Studio Code, stable |
| Version | **1.148.0** |
| Product commit | `661626d0e72f97806550790a98fb87116c9db825` |
| Product date, verbatim | `2026-11-24T11:26:34+01:00` |
| App-root locator | `%ProgramFiles%/Microsoft VS Code/661626d0e7/resources/app` |
| Primary Agents bundle | `%VSCODE_APP%/out/vs/sessions/sessions.desktop.main.js` |
| Bundle size | 25,786,731 bytes |
| Bundle SHA-256 | `63B23BE3B68D009C65F8105AC8352E5D4C27210551B3527D0B18D993C10A02CD` |
| Also present | Separate regular-workbench bundle, Agents HTML/bootstrap, Agents CSS, built-in NLS messages |
| Source locators | Zero-based UTF-16 character offsets from ReadAllText; not bytes, source-map lines, or upstream source locations |

The installed bundle is minified compiled product evidence. No GitHub source checkout/source maps were acquired. Locators identify registration anchors; loop/helper rows may share an anchor. Minified variable names are scope-sensitive and not stable across builds. Selected reused aliases were resolved against the foundational command-declaration block instead of treating a global regex map as authoritative.

All six supplied official pages were fetched successfully (HTTP 200) on 2026-12-07:

1. [VS Code 1.124 release notes](https://code.visualstudio.com/updates/v1_124/).
2. [Agents Window configuration](https://code.visualstudio.com/docs/agents/run/agents-window-configuration).
3. [Keyboard shortcuts and troubleshooting](https://code.visualstudio.com/docs/configure/keybindings).
4. [Review code edits](https://code.visualstudio.com/docs/agents/run/review-code-edits).
5. [VS Code 1.147 release notes](https://code.visualstudio.com/updates/v1_147).
6. [VS Code 1.148 release notes](https://code.visualstudio.com/updates/v1_148).

These pages are linked, not frozen HTML copies. Versioned release notes are version-specific baselines, while current documentation can move ahead of the local build. This report records only relevant extracted claims, not account information or personalized page content.

## Profile, keybindings, and installed Wisp evidence

| Evidence | Finding | Limit |
| --- | --- | --- |
| Root user keybindings | Two entries: Ctrl+Enter invokes PowerShell.RunSelection in a PowerShell editor; F8 removes that same scoped binding | Not a runtime-resolved keymap |
| Root keybinding comment | Says leader, Escape parity, input line motion, and run-active-file bindings come from PDE | User intent, not extension execution proof |
| Profile tree | One profile directory; no root files, profile keybindings, profile settings, or profile extension registry found in it | Current profile identity not established |
| Installed extension registry | wisptooling.wisp-pde 0.1.5 and wisptooling.wisp-vscode 0.1.8 listed | Installation registry does not prove enabled/active in Agents Window |
| Additional editor directory | 0.1.7 also exists on disk | Not evidence that 0.1.7 is selected |
| Repository manifest versions | PDE 0.0.1; editor 0.0.5 | Source versions differ from installed release versions |
| Contributions comparison | Repository PDE contributions equal installed PDE 0.1.5; repository editor contributions equal installed editor 0.1.8, by serialized parsed JSON comparison | Does not compare installed runtime code or all package metadata |
| Root user settings scan | No textual occurrence of supportAgentsWindow, management flag, Inbox enabled/autoAdvance, drafts enabled, showChatTabs, applyToAllProfiles | Not proof of effective defaults: experiments, application/workspace/profile overrides and migrations may apply |

The settings scan was limited to allowlisted feature-key presence; unrelated values were not copied into the report. No workspace storage, global state database, chat content, credentials, language-model account configuration, session titles, private paths, or personal history was inspected. No active-profile name was inferred from storage.

Current official documentation says the Agents Window shares the default profile and settings with the main VS Code window. That is O-current architectural evidence; it does not substitute for local active-profile/extension enablement inspection.

## Extension eligibility: the important 1.148 nuance

The local manifest-properties service around offset **4826440** defines a conservative static-contribution allow-list:

`themes, iconThemes, productIconThemes, colors, keybindings, jsonValidation, jsonValidationRegistry, localizations, grammars, languages`.

**configurationDefaults is not on this list.** A category label such as Keymaps is not a substitute for passing the contribution predicate.

The inspected desktop fallback decision sequence is:

1. A configured per-extension `extensions.supportAgentsWindow` result, if present.
2. The product's `sessionsWindowAllowedExtensions` allow-list.
3. Manifest `capabilities.agentsWindow.supported`, if declared.
4. A separate development-mode branch with contribution exclusions.
5. Otherwise, a runtime `main` or `browser` fails this fallback; a runtime-free extension passes if all contributions are static-allowlisted **or** the management flag is true.

The relevant setting `extensions.experimental.agentsWindowManagement` has **registered default true** in 1.148, tagged experimental with an experiment. Root user settings contain no explicit occurrence. Thus:

| Package shape | Conservative static predicate | Ordinary fallback if management is true | What remains unknown |
| --- | --- | --- | --- |
| Keybindings-only Helm proposal, no runtime | Passes | Passes | Actual enablement, contexts, dispatch |
| Existing PDE: configurationDefaults + keybindings, no runtime | Fails strict static predicate | Can pass because management is true | Effective flag, enablement, actual setting/default behavior |
| Existing Wisp editor: runtime main + commands/keybindings | Not runtime-free | Runtime fallback does not pass | Explicit support, product/user overrides, auto-enable choices, active host |

The product allow-list has 28 entries and no Wisp ID. Root user settings contain no support override. Separate auto-enable/management logic and experiment/application values exist. Therefore **do not conclude “PDE is necessarily unsupported/rejected by default.”** Also do not conclude either package runs in the live Agents Window.

A pure, Agents-scoped keymap is still simpler: it avoids PDE appearance defaults and editor runtime, can be inspected as a tiny native-command adapter, and scopes bindings to `isSessionsWindow`. This is a design advantage, not evidence that PDE cannot be used. Do not globally enable extensions or add broad overrides as a workaround.

## Main-chat tree and user screenshot evidence

U-live, relayed during this task: **the main chat inspected the live tree via readSessionsList; the user supplied the screenshot.** The worker did not inspect either directly.

- readSessionsList confirms workspace grouping and created sorting, with recent capping.
- Four workspace sections: two collapsed and two expanded.
- Done is shown and collapsed.
- No input-needed row was present in the observed state.
- A screenshot shows **Ctrl+N**; no shortcut was dispatched.
- No general native keyboard-driver tool is available.

The main-chat tree inspection confirms the observed list presentation, not the absence of attention functionality. The user screenshot supports only the visual Ctrl+N label. The worker had no callable live-window/session inspector or keyboard driver exposed and did not reproduce either observation.

Use synthetic labels A–D in future reports. Do not paste real workspace names, session titles, conversations, or screenshots containing personal data.

## Native navigation: three separate models

| Model | Native IDs | Local behavior/evidence | Helm implication |
| --- | --- | --- | --- |
| Searchable session picker | sessions.showSessionsPicker | Ctrl+R; label/title plus workspace detail matching; supports acceptance to side/background | Bind a scoped leader alias, not a new picker |
| Visible-list order | sessionsViewPane.navigatePreviousSession / navigateNextSession | Ctrl+PageUp/PageDown or Alt+Up/Down; uses getVisibleSessions, respects current list and clamps at edges | Appropriate for workspace/created grouped list traversal |
| Visit history | sessions.goBack / goForward | Windows primary Alt+Left/Right; history availability contexts | Do not confuse with created sort or next list item |
| Grid positions | sessions.focusSessionInGrid1–9 | Ctrl+1–9; 9 means last pane; grid order, not list order | Useful for side-by-side sessions |
| List positions | sessionsViewPane.openSessionAtIndex1–9 | Alt+1–9 in Windows; 9 means last visible list session | Distinct from grid and editor groups |
| Nested chats | showChatsPicker; quickSwitchNextChat/PreviousChat; focusNextChatGroup/PreviousChatGroup | Session-local chat set and group focus, not top-level sessions | Keep separate vocabulary and keys |

1.124 notes describe a two-group recent/other picker and Ctrl+Tab visit navigation. The local 1.148 picker instead builds **needs attention, unread, recently opened, other sessions**, plus New Session, using status/read state and excluding archived sessions. Its recent-history source has a cap of **10**, which is not the same setting or cap as the live workspace-list Recent presentation.

The local picker uses `matchOnDetail=true`, where details include workspace/folder information, and preserves source ordering (`sortByLabel=false`). The historical “active session pre-selected” statement should be manually checked: current source rebuilds active items and can initially prioritize attention items.

**Ctrl+Tab is a collision-sensitive example:** local top-level goForward includes Ctrl+Tab as a Windows secondary; goBack includes Ctrl+Shift+Tab. Nested quick-switch commands use Ctrl+Tab/Ctrl+Shift+Tab at weight 251 and can supersede history weight 250 when their contexts match. Regular editor switching is another competing scope. Do not transplant 1.124's direction claim to 1.148 without dispatch evidence.

Native picker acceptance supports Enter, Ctrl/Alt-modified acceptance to the side, and acceptance in the background. The 1.124 docs explicitly describe Right Arrow background acceptance. Actual dispatch and selection/focus preservation remain manual checks.

## Native Inbox and drafts versus proposed interruption support

| Native feature | Build-specific baseline | Local static finding | Not established |
| --- | --- | --- | --- |
| Inbox | 1.147 notes: attention grouping, acknowledgement, workspace/environment filters | Inbox actions and grouping exist; inboxEnabled registered false | Live Inbox state or triage workflow |
| Acknowledge | Moves out of Inbox into Acknowledged; new activity returns it | inboxAcknowledge/inboxResume registered | Not equivalent to marking read/done, archive, close, or stopping |
| New Session drafts | 1.147: opt-in drafts save several unsent requests/configurations across reload/restart | drafts.enabled registered false, experimental; description explicitly says unsent new sessions | Existing chat caret/selection restoration |
| Reply/approval auto-advance | 1.148: auto/on/off/newSession | Registered default auto and matching NLS descriptions, including approvals | Effective live value or dispatch behavior |
| Changes review | Current docs describe reviewing Agents Window diffs | openChangesView, newChangesTab, openChanges, diff/list/tree actions found | That legacy help IDs are still executable |

Local auto-advance values:

- `auto`: next Inbox session or Inbox heading when empty, **except** stay in the current conversation with a screen reader attached.
- `on`: always advance, including screen reader use.
- `off`: stay in current session.
- `newSession`: open New Session and focus input.

The local setting description additionally mentions **approving a request**, not only replying. This is a key interruption-test variable. No setting was changed. Native Inbox may solve attention triage before Helm needs any queue.

Drafts preserve New Session text, attachments, inline references, workspace, agent, model, and configuration according to 1.147 notes. They do not promise retention of an existing committed chat's input caret or UI selection. A code-backed bookmark/return layer must not claim access to chat input state through stable public editor APIs.

## Wisp boundaries and mapping findings

PDE currently has 77 declarative bindings and no command/runtime entrypoint. Its leader is Ctrl+B. Chat routes are gated by `inChat`; non-chat routes generally use its negation. These are **existing Wisp mappings**, not Agents-specific guarantees.

Important existing pairs:

- Ctrl+B S: openRecent outside chat; chat.pickAgentSession inside chat.
- Ctrl+B C: new untitled file outside chat; chat.newChat inside chat.
- Ctrl+B A / Shift+A: open chat or agent picker; agent cycling in chat.
- Ctrl+B M / Shift+M: model picker/cycle in chat.
- Ctrl+B O or semicolon: editor↔chat routing by part focus.
- Ctrl+B X: focus-dependent close, with terminal kill in terminal.
- Ctrl+B Z: auxiliary-bar/panel maximize, otherwise zen.
- Ctrl+B D: closeWindow, not a harmless focus escape.
- Ctrl+B Shift+P: chat.open with `{query:"/plan ",isPartialQuery:true}`; can replace the draft, not a proven native mode change.

The ordinary chat picker ID is not the Agents-specific sessions.showSessionsPicker. Workbench editor groups are not Agents grid panes; a same-looking numeric shortcut can select the wrong conceptual object. Existing PDE leaders are not generally gated by `isSessionsWindow`, so overlapping same-chord contributions require resolver inspection.

All PDE command targets except `workbench.action.closeSidebar` appeared as quoted literals in the Agents bundle. That one absence is a search result, **not proof of a broken command**: it might be registered dynamically, aliased, or contributed elsewhere. Other target occurrences also do not prove execution.

Editor keymaps have 127 entries. Most route individual keys through `wisp-vscode.key` with `editorTextFocus && wisp.mode != insert`; Wisp owns editor widget Escape parity separately. The editor's Space/G/window prefixes live in the core/adapter, not VS Code chord bindings. Their command matrix and delegate source establish editor features, not chat-composer controls. Native text inputs should retain normal typing.

## Candidate Helm shape and mappings (proposal only)

A small separate package is consistent with the declarative PDE boundary and avoids conflating editing, workbench management, and agent interaction. Prefer only keybindings to existing commands, no runtime, no settings defaults, no extension pack, no account/workspace values. Scope every binding to `isSessionsWindow` plus actual feature/focus conditions.

| Candidate Wisp chord | Native target | Intended meaning | Caveat |
| --- | --- | --- | --- |
| Ctrl+B S | sessions.showSessionsPicker | Find any relevant session | Does not reimplement native matching/ranking |
| Ctrl+B C | workbench.action.sessions.newChat | New top-level session | Existing PDE chat.newChat differs; no auto-send |
| Ctrl+B N / P | sessionsViewPane.navigateNextSession / navigatePreviousSession | Visible-list next/previous | Conflicts with existing editor navigation; list focus/coverage must be defined |
| Ctrl+B 1–9 | sessions.focusSessionInGrid1–9 | Grid pane positions | 9 means last; do not label as list index |
| Ctrl+B arrows | sessions.focusSessionLeft/Right/Above/Below | Spatial session panes | Different from nested chat groups and editor groups |
| Ctrl+B O | sessions.focusActiveSession | Return to session composer | Does not guarantee old caret restoration |
| Ctrl+B B | workbench.action.agentToggleSidebarVisibility | Native Sessions sidebar | Existing PDE sidebar command may not be the same control |
| Ctrl+B Z | sessions.chatCompositeBar.toggleMaximize | Session pane zoom | Requires native multi-pane conditions; preserve panel/editor meaning elsewhere |
| Ctrl+B G | workbench.action.agentSessions.newChangesTab or openChangesView | Review resulting changes | Pick one after live behavior checks, not legacy help IDs |
| Ctrl+B A / M | native agent/model picker commands with actual contexts | Configure focused composer | Existing/new/running harness distinctions; last-focused-widget targeting |
| Unassigned initially | Inbox acknowledge/resume and safe return | Attention workflow | Native menu and Inbox first; avoid destructive keys |

These are review candidates, not changes. Avoid assigning global raw h/j/k/l to lists or chat text; use native list navigation or a scoped chord. Do not import Wisp normal/select editing into chat text or silently make a key send, approve, archive, delete, kill, sync, publish, or commit.

## Feasibility and high-value ideas

Value, effort, churn, and friction judgments below are proposed assessments, not measured usability results. Static evidence establishes available building blocks and limitations, not how frequently a user encounters a problem.

| Idea | Native alternative | Feasibility | Main gate |
| --- | --- | --- | --- |
| Search/session navigation | Ctrl+R and list/grid/history commands | High for declarative aliases | Contexts and dispatch |
| Workspace session triage | Workspace grouping; Inbox workspace filter | High native-first | Collapsed sections, Recent cap, attention rows |
| Attention-first workflow | Picker needs-attention/unread groups; Inbox acknowledgement | High native-first | Status transitions and auto-advance |
| Wisp help/cheat sheet | Existing Keyboard Shortcuts editor/palette | High as documentation; static bindings | No runtime picker needed initially |
| Native zoom/side-by-side review | Grid arrangement/maximize and Changes tabs | Medium-high declarative | Desktop/nested-group versus grid semantics |
| “Return to interrupted work” | Native history, pinned panes, Inbox off/auto | Medium native workflow; low guaranteed custom restoration | Stable API access to session/composer identity and caret |
| Session priority queue/frecency | Inbox acknowledgement/snooze; recent picker | Not established for a public extension | No verified stable session enumeration/status API |
| Workspace project discovery | PDE's native openRecent now | Separate code-backed proposal | Root inventory, persistence, public APIs, declarative PDE rule |
| Floating scratch surface | Native panes, detached chat windows, panel zoom | Native layouts usable; arbitrary overlay unsupported by known public slots | Layout restoration; avoid DOM injection |
| Harness-sensitive shortcuts | Native new/running agent-host pickers | Medium, static if contexts exposed | Provider-specific availability |
| Stable task bookmarks in files | Normal editor locations and history | Possible runtime extension via public editor APIs | Must not pretend those APIs capture chat input |
| Agent permissions/custom workflows | Native approvals/modes/customizations | Separate concern | Not part of Helm keymap or editor/PDE defaults |

A future runtime extension can use public `commands.executeCommand`, context keys, QuickPick, editor APIs, and extension storage for its own state. Merely invoking internal command IDs does not create a stable API for native session lists, status subscriptions, chat text/caret capture, or durable attention queues. No such public API was established in this pass. Bundled services such as sessionsService and sessionsManagementService are internal product code, not an extension contract.

Do not duplicate native Inbox/drafts or implement a queue until real workflow failures are recorded. No new dependencies are warranted for the discovery or first static keymap.

## Validation and caveats

Document-only validation is recorded in the companion manual-validation report and final handoff: JSON parsing/counts, Markdown relative-link targets/table structure/fences, command-ID lexical checks, UTF-16 locator bounds, prohibited personal-data scans, and Git diff whitespace/status.

No application tests/build/audit were needed for report-only changes; Node/npm are not available on PATH in this shell. PowerShell is sufficient for document validation. Ripgrep was attempted first but blocked by Windows Application Control; PowerShell enumeration and regex searches were used.

Still pending: effective settings/profile identity, per-window extension eligibility/enablement, live command availability, keybinding resolver winner/context, actual shortcut dispatch, input-needed behavior, attention-state transitions, Changes commands, draft/caret restoration, and interruption auto-advance. Refer to [manual validation](WISP_HELM_MANUAL_VALIDATION_2026-12-07.md) for precise evidence requirements.

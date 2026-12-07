# Wisp Helm manual validation and feasibility gates

Date: **2026-12-07**. Target: **VS Code 1.148.0 stable**, product commit `661626d0e72f97806550790a98fb87116c9db825`.

See [discovery](WISP_HELM_DISCOVERY_2026-12-07.md), [command atlas](WISP_HELM_COMMAND_ATLAS_2026-12-07.md), and [evidence snapshot](WISP_HELM_EVIDENCE_2026-12-07.json).

## Execution status

**The scenarios below are a manual test plan, not executed tests.** This discovery run did not dispatch keys, invoke agent/window commands, change settings, install/enable extensions, create conversations, or mutate user profiles.

The worker itself was explicitly delegated. Main chat inspected the live sessions tree; the user supplied the screenshot. Predicted friction and value/risk rankings are not measured results. Start with the [unchanged five-minute walkthrough](WISP_HELM_DISCOVERY_2026-12-07.md#decision-and-next-five-minutes).

Executed document checks are recorded in the final “Document validation results” section. Existing application tests are not a replacement for actual Agents Window dispatch and were not run for these report-only changes.

## Evidence capture rules

Use synthetic session labels A/B/C/D and workspace labels W1/W2. Keep real titles, paths, conversation text, account names, endpoints, tokens, and screenshots containing personal data out of committed reports.

For each scenario record:

| Field | Required evidence |
| --- | --- |
| Build | Version, commit, date and bundle hash; re-pin after update |
| Window | Agents versus regular editor; main versus detached/auxiliary |
| Harness | Generic harness class only; whether New Session or existing chat |
| Focus | Composer, response, list, picker, Changes diff, editor, terminal, panel |
| Presentation | Grouping, sorting, Recent/All, collapsed sections, Done visibility, grid panes, nested chats |
| Eligibility | Per-window extension support/enablement, not only installed directory |
| Settings | Effective Inbox/drafts/autoAdvance/showChatTabs and experiment state; redact unrelated values |
| Accessibility | Screen-reader optimization/attachment and keyboard layout |
| Shortcut | Physical chord, resolver command ID, matching condition, winning source |
| Result | Actual UI target, input text/caret/selection/focus before and after; no private content |
| Verdict | Pass, fail, not applicable, unavailable, or not tested; explain why |

Do not equate a tooltip/shortcut label with a successful dispatch. Read-only live inspection is useful, but it does not demonstrate a physical key reaching a handler.

## Keybinding diagnosis procedure

Official baseline: [Keyboard shortcuts troubleshooting](https://code.visualstudio.com/docs/configure/keybindings).

1. Start from the existing configuration, without installing Helm or changing settings.
2. Open Keyboard Shortcuts in the actual target window. Search exact IDs with `@command:<id>` and the desired key; use “Show Same Keybindings” to inspect collisions.
3. Inspect user/extension/default sources, every `when` expression, and the current layout. Current docs describe Configure Keybinding on UI actions; inspecting it is not authorization to save a change.
4. Use “Developer: Toggle Keyboard Shortcuts Troubleshooting” for a temporary diagnostic log in a manual validation session. Record a minimal sanitized resolver excerpt, not broad logs.
5. Press the target shortcut in each named focus state. Record the dispatched ID and resulting focus/UI operation.
6. Re-run after opening a native QuickPick, editor, terminal, detached chat, and nested group where relevant. VS Code resolution is context-sensitive; extension order alone is not the conclusion.
7. Stop diagnostic logging after the test. Do not edit keybindings or remove conflicting extensions during baseline discovery.
8. A runtime command invocation, if later used, is a separate handler test and does not validate physical shortcut dispatch.

This worker did not execute this procedure; no native keyboard-driver tool is exposed.

## Native baseline scenarios

| Test | Scenario and action | Expected evidence / acceptance |
| --- | --- | --- |
| N01 | In existing Agents composer, inspect then press Ctrl+R | sessions.showSessionsPicker dispatches; title/workspace detail search works; record actual grouping and selection |
| N02 | Search a synthetic title fragment, then workspace fragment | Both match intended items; no real titles retained in evidence |
| N03 | Picker Enter versus Ctrl+Enter versus Right Arrow | Normal open, side open, background open; record pane/focus and whether picker remains open |
| N04 | Picker Ctrl+R and Ctrl+Shift+R after opening | Picker navigateNext/Previous win over the initial opener when sessionsPickerVisible |
| N05 | Existing workspace/created/Recent list: next/previous via Ctrl+PageUp/PageDown or Alt+Up/Down | Display-order traversal uses visible sessions, clamps at edges; collapsed/capped entries do not accidentally become traversal targets |
| N06 | Expand/collapse W1/W2 and compare Recent versus All manually when separately in test scope | List-order and visibility effects documented; preserve baseline presentation after test |
| N07 | Navigate A→C→B, use Alt+Left/Right | Visit-history order, not created or updated order; availability reflects sessionsCanGoBack/Forward |
| N08 | Repeat Ctrl+Tab/Shift+Tab with one chat, multiple nested chats, editor focus, terminal focus | Record winner and direction; nested quick-switch weight 251 versus history 250 versus editor/terminal rules |
| N09 | Grid with at least two panes: Ctrl+1, Ctrl+2, Ctrl+9 | Grid position, with 9 selecting last; avoid labeling as list position |
| N10 | In the same window use Alt+1, Alt+2, Alt+9 | Visible-list position, with 9 selecting last; contrast with grid |
| N11 | Grid directional focus: Ctrl+K then Ctrl+arrow | Focus intended session pane only when native conditions match; no accidental nested chat-group operation |
| N12 | Split nested chat group and use Ctrl+K Ctrl+Left/Right | Chat group changes independently of top-level grid; document ambiguity with directional grid chords |
| N13 | Native Arrange Sessions / Maximize menu actions | Balanced grid and focused pane zoom; capture restoration and detached-window guards |
| N14 | Inspect and press Ctrl+N in existing composer, list, response, editor and detached window | Correct New Session handler where its gate matches; label alone is not pass; no request is sent |
| N15 | New Session Ctrl+K Ctrl+F / H / E / B / T | Correct visible workspace/harness/environment/branch/worktree control; gated feature differences are reported as unavailable, not bugs |
| N16 | Existing committed chat, repeat New Session picker chords | No false claim of availability; record context gate behavior and focus preservation |
| N17 | Focus active session via Ctrl+Shift+I from list, response, Changes and editor | Correct session/composer focus; separately verify old caret, selection and scroll position |
| N18 | Toggle native Sessions sidebar via Ctrl+B, then side panel via Ctrl+Alt+B | Different controls and restoration; record interaction with existing PDE leader |
| N19 | Open native Changes via current action IDs; inspect older help IDs without assuming aliases | openChangesView/newChangesTab/openChanges availability and handler effect recorded separately |
| N20 | Changes list/tree, single/multi-file diff, next/previous change, accessible diff workflow | Review resulting files; no Keep/Undo/stage/commit/sync/PR publication is exercised in this discovery |
| N21 | Native ordinary chat agent/model picker in New Session and existing/running harness | Exact command target and last-focused widget; availability/menu and permission-picker conditions recorded |
| N22 | Move eligible nested chat up/down in created order | Alt+Shift+Up/Down order change applies to nested chat, not arbitrary top-level queue priority |

N06/N12/N13 may change transient layout; they are future manual tests, not actions performed in this run. Inbox/draft variants below may require feature configuration and therefore are not part of the unchanged baseline.

## Attention/Inbox scenarios

Official version baselines: [1.147](https://code.visualstudio.com/updates/v1_147), [1.148](https://code.visualstudio.com/updates/v1_148).

| Test | Scenario | Expected evidence / acceptance |
| --- | --- | --- |
| A01 | Baseline supplied workspace/created list with four workspace sections, two collapsed, Done shown/collapsed | Reconfirm presentation without preserving private labels; no input-needed row in this sample is not a feature-absence verdict |
| A02 | An available test session becomes input-needed while its workspace is collapsed/capped | Record row/group/badge/picker behavior and keyboard path to attention; no general driver is assumed |
| A03 | Agent finishes with unread output | Native picker unread/needs-attention ordering and list presentation distinguished from visit history |
| A04 | Inbox grouping enabled in a separately configured manual test | Effective inboxEnabled, grouping and filters recorded; compare native alternative to a proposed Helm queue |
| A05 | Acknowledge an attention item, then receive new activity | Item moves to Acknowledged and returns on new activity; no equivalence to Read/Done/archive/close |
| A06 | Return to Inbox versus Hold/Snooze versus Done/archive | Distinct state transitions and reversible behavior documented; destructive/remote actions excluded |
| A07 | Workspace/environment Inbox filters hide an attention session | Show whether hidden attention is discoverable by picker/badge; no assumption that all global sessions are visible |
| A08 | Reply or approve with autoAdvance=auto, screen reader absent | Next visible Inbox conversation or Inbox heading when empty |
| A09 | Same with auto and screen reader attached | Stays in current conversation, per native baseline |
| A10 | on/off/newSession, with and without screen reader | on advances; off stays; newSession opens focused New Session; both reply and approval transitions covered |
| A11 | Input-needed session already visible in a separate grid pane | Native focus/visibility transition is recorded; avoid opening duplicates or losing interrupted composer state |
| A12 | Active session disappears from filtered/collapsed list | Native list and history fallbacks documented; no invented stable session-enumeration API |

These scenarios use available synthetic test sessions; the worker did not create requests or approval events. Native auto-advance itself can change focus after a reply/approval, independently of a Helm keybinding.

## Interruption and restoration matrix

Define an interruption as leaving target A for B, acknowledging/replying/approving there, then attempting to return to A. Native focus and input-state retention are separate outcomes.

| Interrupted origin | State to capture | Interrupt/return routes | Pass criterion |
| --- | --- | --- | --- |
| Existing chat composer | Unsent synthetic text, non-end caret, selected text, attachments, model/mode, scroll | Ctrl+R; Alt+Left/Right; focus-active-session; grid pane | Every retained field reported individually; caret loss is not hidden by text retention |
| New Session composer | Text, references, attachments, workspace/harness/model/isolation | Native navigation; draft Open Draft; reopen after reload | Draft feature scoped to New Session; accepted-send removal and failed-send retention distinguished |
| Existing nested chat | Chat identity, group, unsent input, selected pane | Nested picker/cycle versus top-level picker | Return to same nested chat/group, not merely its parent session |
| Ordinary code editor | File, cursor/selection, viewport, dirty state, Wisp mode/pending prefix | Session switch; Changes; return to editor | Public editor state remains separate from chat-composer state |
| Changes diff | File/hunk/side, expanded regions, review viewport | Attention session then Changes return | Correct native diff target; no unintended edit/commit/sync |
| Terminal | Terminal identity, prompt input, focus | Session switch/leader routing | No terminal kill, captured shell shortcut or unintended paste |
| Native picker | Query, active item, open state | Attention switch/background acceptance/cancel | Cancel does not send or overwrite composer input |
| Detached/auxiliary chat | Window identity and focus | Main-window switch, return command | No unsupported main-window-only action assumed |

Run each relevant origin with:

- Workspace/created/Recent versus Inbox grouping.
- autoAdvance auto/on/off/newSession, including screen-reader difference.
- One versus several top-level panes; one versus multiple nested chats.
- Feature-eligible New Session versus existing committed chat.
- Cancel before selecting, select then return, reply, approval, agent completion, and filtered-away target.
- Reload/restart only for retention claims that explicitly include persistence.

**New Session drafts do not establish existing-chat caret retention.** A failed caret restoration means the guarantee is unproven even if the text survives. No workaround should scrape private DOM or store chat text in extension globalState.

## Existing Wisp regression scenarios

| Test | Focus and action | Acceptance |
| --- | --- | --- |
| W01 | Regular editor normal/select/insert modes | Existing Wisp keys and prefix hints stay unchanged; no Helm routing outside isSessionsWindow |
| W02 | Editor find/suggest/parameter/peek widgets; Ctrl+[ | Existing editor widget Escape ownership preserved |
| W03 | Chat/plain text input; raw h/j/k/l and punctuation | Normal typing preserved; no editor-mode emulation in composer |
| W04 | PDE Ctrl+B S/C/A/M/O/Z in editor, chat, terminal and sidebars | Existing focus-scoped semantics preserved in regular editor; Agents overrides, if ever added, are explicit |
| W05 | PDE Ctrl+B Shift+P with an unsent synthetic draft | Existing /plan prefill/replacement behavior recorded; no claim of native mode transition or caret-safe interruption |
| W06 | PDE Ctrl+B X and D | Inspect resolver only in baseline; do not kill terminal/close window to test a hypothetical Helm mapping |
| W07 | New Helm same-chord contribution in future isolated dev host | Record both PDE and Helm conditions/winner; pure keymap does not make collisions disappear |
| W08 | Keyboard layout and terminal Ctrl+B Ctrl+B | Literal physical keys/chord behavior recorded; preserve send-prefix, avoid global terminal interference |
| W09 | Root PowerShell Ctrl+Enter and removed F8 binding | Scoped tool bindings stay unchanged; no direct conflict inferred from Ctrl+Enter in a picker |
| W10 | Eligibility with actual effective management setting | PDE can pass runtime-free fallback when true; Wisp runtime requires a different support path; no global enable workaround |

## Feasibility decision gates

| Gate | Required result | Decision |
| --- | --- | --- |
| F01: native command access | Target ID is available in actual window and performs intended action | Only then propose that alias |
| F02: context isolation | isSessionsWindow plus precise focus/feature conditions prevent editor/composer/terminal leakage | Required for a static Helm pack |
| F03: collision safety | Resolver/log proves intended winner; no destructive action on ambiguous chord | Required before installation |
| F04: native-first attention | Inbox/picker meets the triage scenario or a concrete reproducible gap exists | Avoid duplicating queue/ranking |
| F05: return guarantee | All claimed identity/input/caret/selection fields survive | Otherwise promise focus-only, not restoration |
| F06: runtime API | A supported public API can enumerate/status-track the needed native objects | Not established; internal bundled services are insufficient |
| F07: package boundary | No PDE runtime or editor-core change needed for static aliases | Separate pure keymap remains viable |
| F08: profile/default effects | Installed keymap eligibility/enablement and no unexpected settings/default side effects | Keybindings-only shape simplifies this |
| F09: evidence freshness | Local pin and release/current docs are rechecked after update | Re-run impacted scenarios, not assume compatibility |

A conservative first deliverable, after dispatch evidence, is a documented Agents-only keybinding pack to native pickers/navigation/Changes. A custom queue, cross-session text/caret bookmark, frecency scanner or overlay is a separate proposal with unproven APIs and broader implementation scope.

## Document validation results

Executed on 2026-12-07 using PowerShell, with no issues found:

- Evidence JSON parses: 187 native registration rows, 3 reference-only rows, 77 PDE bindings, 127 editor bindings.
- All 23 Markdown relative links resolve; 716 table rows have consistent columns; fences and dates pass.
- Every native ID is present as a quoted literal or belongs to an inspected dynamic registration family. This is a lexical/source check, not live availability proof.
- All UTF-16 source anchors are in bounds; the installed bundle and four pinned repository source hashes match.
- Trailing-whitespace and targeted privacy/credential scans pass; no personal user paths or chat content are included.
- Git diff whitespace checks, including no-index checks of all four new files, pass; status shows exactly the four new discovery artifacts, with no existing files modified. No-index exit 1 denotes added-file differences, not a validation failure, when the check emits no whitespace errors.

No application tests or live scenario is claimed as passed. Node/npm are unavailable on PATH; no dependency installation, build, or audit was attempted for these document-only changes.

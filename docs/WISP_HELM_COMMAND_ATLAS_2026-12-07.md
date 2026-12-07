# Wisp Helm command atlas

Date: **2026-12-07**. Build: **VS Code 1.148.0 stable**, commit `661626d0e72f97806550790a98fb87116c9db825`.

See [discovery](WISP_HELM_DISCOVERY_2026-12-07.md), [structured evidence](WISP_HELM_EVIDENCE_2026-12-07.json), and [manual validation](WISP_HELM_MANUAL_VALIDATION_2026-12-07.md).

## How to interpret this atlas

- Native rows are **static installed registration evidence**, never a claim of successful key dispatch.
- “None declared here” means this declaration has no default key. Another declaration/alias/user extension can still bind it.
- Windows keys are decoded from locally verified KeyMod bits (CtrlCmd=2048, Shift=1024, Alt=512, WinCtrl=256) and built-in KeyCode labels. Raw declarations preserve Mac/Linux overrides; Windows-only display does not claim parity.
- Conditions are verbatim compiled expressions, not directly pasteable `when` clauses. Use the glossary and live context inspection; unresolved scopes remain unresolved.
- A command precondition, keybinding `when`, menu `when`, and handler guards differ. Full metadata is retained in the JSON snapshot, including menu expressions where available.
- Locators are zero-based UTF-16 bundle character anchors, not source lines/bytes. Some loop/helper rows share an anchor. Minified alias reuse requires scoped inspection.
- Parameterized, inherited, dynamically registered and extension-contributed commands are not exhaustively enumerated. This is an extensive scoped atlas, not a complete VS Code command dump.
- Public `getCommands`/Command Palette availability and keybinding dispatch were not acquired. Live tree inspection belongs to the main chat; the screenshot was supplied by the user. Neither was directly inspected by this worker.

## Native registrations (187)

| ID | Native label | Windows default here | Precondition | Raw keybinding declaration | Bundle anchor |
| --- | --- | --- | --- | --- | --- |
| ` agentic.workbench.view.sessionsContainer ` | Focus/open Sessions container | Ctrl+Alt+I | ` Ams ` | ` {primary:2599,weight:250,when:Ams} ` | 22424023 |
| ` agentSession.markRead ` | Mark as Read (Agents list override) | Shift+I | ` None declared here ` | ` {primary:1063,weight:250,when:P.and(ci,d3e,kd)} ` | 20927000 |
| ` agentSession.markUnread ` | Mark as Unread (Agents list override) | Shift+U | ` None declared here ` | ` {primary:1075,weight:250,when:P.and(ci,d3e,kd)} ` | 20927000 |
| ` agentSession.restore ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20925772 |
| ` sessions.action.showMultipleChatTabs ` | Multiple | None declared here | ` None declared here ` | ` None declared here ` | 22186192 |
| ` sessions.action.showSingleChat ` | Single | None declared here | ` None declared here ` | ` None declared here ` | 22186459 |
| ` sessions.agentHost.newSessionApprovePicker ` | Session Approvals | None declared here | ` None declared here ` | ` None declared here ` | 21689321 |
| ` sessions.agentHost.newSessionCodexApprovalsPicker ` | Approvals | None declared here | ` None declared here ` | ` None declared here ` | 21689833 |
| ` sessions.agentHost.newSessionModePicker ` | Agent Mode | None declared here | ` None declared here ` | ` None declared here ` | 21690075 |
| ` sessions.agentHost.newSessionPermissionModePicker ` | Approvals | None declared here | ` None declared here ` | ` None declared here ` | 21689581 |
| ` sessions.agentHost.runningSessionCodexApprovalsPicker ` | Approvals | None declared here | ` None declared here ` | ` None declared here ` | 21691082 |
| ` sessions.agentHost.runningSessionConfigPicker ` | Session Approvals | None declared here | ` None declared here ` | ` None declared here ` | 21690336 |
| ` sessions.agentHost.runningSessionModePicker ` | Agent Mode | None declared here | ` None declared here ` | ` None declared here ` | 21691441 |
| ` sessions.agentHost.runningSessionPermissionModePicker ` | Approvals | None declared here | ` None declared here ` | ` None declared here ` | 21690713 |
| ` sessions.arrangeSessions ` | Arrange Sessions in a Balanced Grid | None declared here | ` aMt ` | ` None declared here ` | 22189036 |
| ` sessions.chatCompositeBar.addChat ` | New Nested Session | Ctrl+T | ` zR.negate() ` | ` {weight:WLe,when:P.and(ci,lP,XS.toNegated(),sf,P5,Zd.negate()),primary:2098} ` | 22170755 |
| ` sessions.chatCompositeBar.close ` | Close | Ctrl+F4; Ctrl+W | ` None declared here ` | ` {weight:250,when:P.and(j_.negate(),ci,lP,yhe,XS.negate()),primary:2101,win:{primary:2110,secondary:[2101]}} ` | 22188036 |
| ` sessions.chatCompositeBar.closeAllChats ` | Close All Chats | Ctrl+K W | ` M5 ` | ` {weight:WLe,when:P.and(ci,lP,XS.toNegated(),M5),primary:En(2089,53)} ` | 22173431 |
| ` sessions.chatCompositeBar.closeChat ` | Close | Ctrl+F4; Ctrl+W | ` None declared here ` | ` {weight:WLe,when:P.and(ci,lP,XS.toNegated(),bhe),primary:2101,win:{primary:2110,secondary:[2101]}} ` | 22172339 |
| ` sessions.chatCompositeBar.deleteChat ` | Delete Chat | Del | ` None declared here ` | ` {weight:WLe,when:P.and(ci,lP,yhe,XS.toNegated(),wf.toNegated(),Jze),primary:20,mac:{primary:2049,secondary:[20]}} ` | 22174000 |
| ` sessions.chatCompositeBar.navigateNextChat ` | Go to Next Chat | Ctrl+Shift+] | ` M5 ` | ` {weight:WLe,when:P.and(ci,lP,XS.toNegated(),M5),primary:3166} ` | 22171803 |
| ` sessions.chatCompositeBar.navigatePreviousChat ` | Go to Previous Chat | Ctrl+Shift+[ | ` M5 ` | ` {weight:WLe,when:P.and(ci,lP,XS.toNegated(),M5),primary:3164} ` | 22172065 |
| ` sessions.chatCompositeBar.renameChat ` | Rename... | F2 | ` None declared here ` | ` {primary:60,weight:WLe,when:P.and(ci,P.or(nlt,P.and(Iv.isEqualTo(Kb),kd,cdi)))} ` | 22166234 |
| ` sessions.chatCompositeBar.reopenLastClosedChat ` | Reopen Last Closed Chat | None declared here | ` P5 ` | ` None declared here ` | 22174600 |
| ` sessions.chatCompositeBar.toggleMaximize ` | Maximize | None declared here | ` aMt ` | ` None declared here ` | 22190908 |
| ` sessions.chatCompositeBar.togglePin ` | Pin | None declared here | ` None declared here ` | ` None declared here ` | 22186714 |
| ` sessions.chatCompositeBar.togglePinChat ` | Pin | None declared here | ` None declared here ` | ` None declared here ` | 22187178 |
| ` sessions.chatWindow.closeEditorArea ` | Close Editor Area | None declared here | ` db ` | ` None declared here ` | 21158815 |
| ` sessions.chatWindow.moveToMainWindow ` | Move to Main Window | None declared here | ` P.and(ne.enabled,Xls,abo.negate()) ` | ` None declared here ` | 21154111 |
| ` sessions.chatWindow.newSession ` | New Session | Ctrl+N | ` P.and(l2,db) ` | ` {primary:2092,weight:251,when:P.and(P.or(Poe,XS.negate()),P.not("emptyFileEditorSearchPickerFocused"))} ` | 21154825 |
| ` sessions.chatWindow.openChat ` | Open in New Window | None declared here | ` l2 ` | ` None declared here ` | 21153679 |
| ` sessions.closeAllSessions ` | Close All Sessions | Ctrl+K Ctrl+W | ` ci ` | ` {weight:250,primary:En(2089,2101),when:P.and(ci,yhe)} ` | 22165053 |
| ` sessions.closeEditorArea ` | Close Editor Area | None declared here | ` None declared here ` | ` None declared here ` | 22191354 |
| ` sessions.codeReview.run ` | Run Code Review | None declared here | ` P.or(ne.hasAgentSessionChanges,y9t) ` | ` None declared here ` | 22597542 |
| ` sessions.detachChat ` | Detach Chat into New Pane | None declared here | ` P.and(ci,lP,ne.enabled,sf,bhe) ` | ` None declared here ` | 22164344 |
| ` sessions.files.action.collapseExplorerFolders ` | Collapse Folders in Explorer | None declared here | ` None declared here ` | ` None declared here ` | 22601545 |
| ` sessions.focusActiveSession ` | Focus Active Session | Ctrl+Shift+I | ` None declared here ` | ` {weight:250,primary:3111,linux:{primary:3623}} ` | 22162573 |
| ` sessions.focusNewSessionBranchPicker ` | Focus Branch Picker | Ctrl+K Ctrl+B | ` aRn ` | ` {weight:250,when:aRn,primary:Drs} ` | 21121752 |
| ` sessions.focusNewSessionEnvironmentPicker ` | Focus Environment Picker | Ctrl+K Ctrl+E | ` mdi ` | ` {weight:250,when:mdi,primary:Rrs} ` | 21121238 |
| ` sessions.focusNewSessionHarnessPicker ` | Focus Harness Picker | Ctrl+K Ctrl+H | ` gdi ` | ` {weight:250,when:gdi,primary:Ars} ` | 21121499 |
| ` sessions.focusNewSessionWorkspacePicker ` | Focus Workspace Picker | Ctrl+K Ctrl+F | ` hdi ` | ` {weight:250,when:hdi,primary:Trs} ` | 21120981 |
| ` sessions.focusNewSessionWorktreePicker ` | Focus Worktree Picker | Ctrl+K Ctrl+T | ` cRn ` | ` {weight:250,when:cRn,primary:Prs} ` | 21122003 |
| ` sessions.focusNextChatGroup ` | Focus Next Chat Group | Ctrl+K Ctrl+Right | ` lP ` | ` {weight:250,primary:En(2089,2065),when:P.and(ci,XS.toNegated())} ` | 22163337 |
| ` sessions.focusPreviousChatGroup ` | Focus Previous Chat Group | Ctrl+K Ctrl+Left | ` lP ` | ` {weight:250,primary:En(2089,2063),when:P.and(ci,XS.toNegated())} ` | 22163070 |
| ` sessions.focusSessionAbove ` | Focus session up | Ctrl+K Ctrl+Up | ` aMt ` | ` {primary:En(2089,2064),weight:250,when:yhe} ` | 22189574 |
| ` sessions.focusSessionBelow ` | Focus session down | Ctrl+K Ctrl+Down | ` aMt ` | ` {primary:En(2089,2066),weight:250,when:yhe} ` | 22189574 |
| ` sessions.focusSessionInGrid1 ` | Focus Session 1 in Grid | Ctrl+1 | ` lP ` | ` {primary:2070,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid2 ` | Focus Session 2 in Grid | Ctrl+2 | ` lP ` | ` {primary:2071,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid3 ` | Focus Session 3 in Grid | Ctrl+3 | ` lP ` | ` {primary:2072,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid4 ` | Focus Session 4 in Grid | Ctrl+4 | ` lP ` | ` {primary:2073,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid5 ` | Focus Session 5 in Grid | Ctrl+5 | ` lP ` | ` {primary:2074,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid6 ` | Focus Session 6 in Grid | Ctrl+6 | ` lP ` | ` {primary:2075,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid7 ` | Focus Session 7 in Grid | Ctrl+7 | ` lP ` | ` {primary:2076,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid8 ` | Focus Session 8 in Grid | Ctrl+8 | ` lP ` | ` {primary:2077,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionInGrid9 ` | Focus Last Session in Grid | Ctrl+9 | ` lP ` | ` {primary:2078,weight:250,when:ci} ` | 22164669 |
| ` sessions.focusSessionLeft ` | Focus session left | Ctrl+K Ctrl+Left | ` aMt ` | ` {primary:En(2089,2063),weight:250,when:yhe} ` | 22189574 |
| ` sessions.focusSessionRight ` | Focus session right | Ctrl+K Ctrl+Right | ` aMt ` | ` {primary:En(2089,2065),weight:250,when:yhe} ` | 22189574 |
| ` sessions.focusSessionSyncAction ` | Focus Sync Action | Ctrl+K Ctrl+Y | ` lRn ` | ` {weight:250,when:lRn,primary:Mrs} ` | 21122258 |
| ` sessions.goBack ` | Go Back | Alt+Left; BrowserBack; Ctrl+Shift+Tab (Windows) | ` o4i ` | ` [{weight:250,win:{primary:527,secondary:[122,3074]},mac:{primary:344,secondary:[122,1282]},linux:{primary:2648,secondary:[527,122,3074]},when:nyo},{weight:250,mac:{primary:527},when:P.and(nyo,wf.negate(),We.textInputFocus.negate())}] ` | 22161274 |
| ` sessions.goForward ` | Go Forward | Alt+Right; BrowserForward; Ctrl+Tab (Windows) | ` n4i ` | ` [{weight:250,win:{primary:529,secondary:[123,2050]},mac:{primary:1368,secondary:[123,258]},linux:{primary:3160,secondary:[529,123,2050]},when:nyo},{weight:250,mac:{primary:529},when:P.and(nyo,wf.negate(),We.textInputFocus.negate())}] ` | 22161922 |
| ` sessions.heightenSession ` | Resize session down | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessions.list.deleteChat ` | Delete... | None declared here | ` None declared here ` | ` None declared here ` | 22170275 |
| ` sessions.list.moveChatToSession ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 22168960 |
| ` sessions.list.moveSessionIntoSession ` | Dynamic/inherited label; see metadata | None declared here | ` zR.negate() ` | ` None declared here ` | 22169623 |
| ` sessions.list.openChatToSide ` | Split View | None declared here | ` None declared here ` | ` None declared here ` | 22166980 |
| ` sessions.list.openInEditorWindow ` | Editor Window | None declared here | ` P.and(ne.enabled,zR.negate()) ` | ` None declared here ` | 22167283 |
| ` sessions.list.openParentSession ` | Open Parent Session | None declared here | ` None declared here ` | ` None declared here ` | 20941077 |
| ` sessions.list.promoteChatToSession ` | Move to New Session | None declared here | ` None declared here ` | ` None declared here ` | 22167807 |
| ` sessions.modelPicker ` | Model | None declared here | ` None declared here ` | ` None declared here ` | 21007577 |
| ` sessions.moveChatToNextGroup ` | Move Chat to Next Group | None declared here | ` lP ` | ` None declared here ` | 22164152 |
| ` sessions.moveChatToPreviousGroup ` | Move Chat to Previous Group | None declared here | ` lP ` | ` None declared here ` | 22163952 |
| ` sessions.moveSessionDown ` | Move session down | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessions.moveSessionLeft ` | Move session left | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessions.moveSessionRight ` | Move session right | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessions.moveSessionUp ` | Move session up | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessions.narrowSession ` | Resize session left | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessions.newChatComposer.sessionControls ` | Session Controls | None declared here | ` None declared here ` | ` None declared here ` | 21129226 |
| ` sessions.openActiveChatInChatWindow ` | Open Chat in New Window | None declared here | ` P.and(l2,ci,sf,eds) ` | ` None declared here ` | 21153859 |
| ` sessions.openInChatWindow ` | Open in New Window | None declared here | ` P.and(l2,zR.negate()) ` | ` None declared here ` | 21153391 |
| ` sessions.quickSwitchNextChat ` | Quick Switch to Next Chat | Ctrl+Tab | ` M5 ` | ` {weight:251,when:Ehs,primary:2050,mac:{primary:258}} ` | 22176972 |
| ` sessions.quickSwitchPreviousChat ` | Quick Switch to Previous Chat | Ctrl+Shift+Tab | ` M5 ` | ` {weight:251,when:Ehs,primary:3074,mac:{primary:1282}} ` | 22177201 |
| ` sessions.reopenLastClosedItem ` | Reopen Closed Chat or Session | Ctrl+Shift+T | ` None declared here ` | ` {weight:WLe,when:P.and(ci,ywr.negate()),primary:3122} ` | 22174954 |
| ` sessions.sendInBackground ` | Send in Background | See raw declaration | ` P.and(ci,ne.enabled,tlt,ne.inputHasSendableContent,ne.inputBlocked.negate(),ne.chatSessionOptionsValid) ` | ` [{primary:515,when:ne.inChatInput,weight:250},{primary:2051,when:P.and(ne.inChatInput,fO.isEqualTo("inbox")),weight:250}] ` | 21129443 |
| ` sessions.sessionHeader.rename ` | Rename... | F2 | ` None declared here ` | ` {primary:60,weight:251,when:P.and(ci,lP,yhe,Pz,nlt.negate())} ` | 22187580 |
| ` sessions.shortenSession ` | Resize session up | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessions.showChatsPicker ` | Go to Chat in Session | Ctrl+Shift+O | ` $ji ` | ` {weight:250,when:P.and(ci,lP,XS.toNegated(),_D.negate()),primary:3117} ` | 22176742 |
| ` sessions.showSessionDetails ` | Show Session Details | None declared here | ` P.and(ci,ne.enabled) ` | ` None declared here ` | 22403344 |
| ` sessions.showSessionsPicker ` | Show Sessions Picker | Ctrl+R | ` None declared here ` | ` {primary:2096,mac:{primary:816},weight:250,when:ci} ` | 22158479 |
| ` sessions.showSessionsPicker.navigateNext ` | Next item in Sessions picker | Ctrl+R | ` t4i ` | ` {primary:2096,weight:300,when:t4i} ` | 22160803 |
| ` sessions.showSessionsPicker.navigatePrevious ` | Previous item in Sessions picker | Ctrl+Shift+R | ` t4i ` | ` {primary:3120,weight:300,when:t4i} ` | 22160970 |
| ` sessions.splitChatGroupDown ` | Split Chat Group Down | None declared here | ` lP ` | ` None declared here ` | 22163774 |
| ` sessions.splitChatGroupRight ` | Split Chat Group Right | None declared here | ` lP ` | ` None declared here ` | 22163596 |
| ` sessions.updateSessionFoldersWithChats ` | Update Session Folders with Chats | None declared here | ` P.and(ci,ne.enabled) ` | ` None declared here ` | 22404428 |
| ` sessions.widenSession ` | Resize session right | None declared here | ` aMt ` | ` None declared here ` | 22189574 |
| ` sessionsView.deleteEmptyGroup ` | Delete Group | None declared here | ` None declared here ` | ` None declared here ` | 20935368 |
| ` sessionsView.markAllInGroupAsDone ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20920426 |
| ` sessionsView.newQuickChat ` | New Quick Chat | Ctrl+K Ctrl+N | ` ENn ` | ` {weight:250,primary:En(2089,2092),when:P.and(ENn,ci,XS.negate())} ` | 22382303 |
| ` sessionsView.newSessionInGroup ` | New Session | None declared here | ` None declared here ` | ` None declared here ` | 22382880 |
| ` sessionsView.sectionArchive ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20919325 |
| ` sessionsView.sectionNewSession ` | New Session | None declared here | ` None declared here ` | ` None declared here ` | 22381466 |
| ` sessionsViewPane.archiveChat ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20923414 |
| ` sessionsViewPane.archiveSession ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20922050 |
| ` sessionsViewPane.closeSession ` | Close Session | None declared here | ` P.and(j_.negate(),Uet.negate()) ` | ` None declared here ` | 22378610 |
| ` sessionsViewPane.collapseAllGroups ` | Collapse All Groups | None declared here | ` None declared here ` | ` None declared here ` | 20934400 |
| ` sessionsViewPane.deleteSession ` | Delete... | None declared here | ` None declared here ` | ` None declared here ` | 20942199 |
| ` sessionsViewPane.filter.allWorktrees ` | All Worktrees | None declared here | ` None declared here ` | ` None declared here ` | 20331399 |
| ` sessionsViewPane.filterArchived ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20332924 |
| ` sessionsViewPane.filterScheduled ` | Show Only Scheduled | None declared here | `` P.and(ne.enabled,P.equals(`config.${zk}`,!0)) `` | ` None declared here ` | 20328668 |
| ` sessionsViewPane.find ` | Find Session | Ctrl+Alt+F; F3 | ` None declared here ` | ` {weight:250,when:P.and(d3e,kd),primary:2596,secondary:[61]} ` | 20934952 |
| ` sessionsViewPane.groupByEnvironment ` | Environment | None declared here | ` None declared here ` | ` None declared here ` | 20933126 |
| ` sessionsViewPane.groupByRepository ` | Repository | None declared here | ` None declared here ` | ` None declared here ` | 20932552 |
| ` sessionsViewPane.groupByTime ` | Time | None declared here | ` None declared here ` | ` None declared here ` | 20932854 |
| ` sessionsViewPane.groupByWorkspace ` | Workspace | None declared here | ` None declared here ` | ` None declared here ` | 20932255 |
| ` sessionsViewPane.groupByWorktree ` | Worktree | None declared here | ` o ` | ` None declared here ` | 20943553 |
| ` sessionsViewPane.inboxAcknowledge ` | Acknowledge | None declared here | ` P.and(ne.enabled,c2) ` | ` None declared here ` | 20936663 |
| ` sessionsViewPane.inboxHold ` | Put on Hold | None declared here | ` P.and(ne.enabled,c2) ` | ` None declared here ` | 20939353 |
| ` sessionsViewPane.inboxMergePullRequest ` | Merge Pull Request | None declared here | ` P.and(ne.enabled,c2,Xli,zR.negate()) ` | ` None declared here ` | 20938726 |
| ` sessionsViewPane.inboxMode ` | Toggle Inbox | None declared here | ` P.and(P.or(ci,tss),i) ` | ` None declared here ` | 20931318 |
| ` sessionsViewPane.inboxResume ` | Return to Inbox | None declared here | ` P.and(ne.enabled,c2) ` | ` None declared here ` | 20937070 |
| ` sessionsViewPane.inboxSnooze ` | Snooze... | None declared here | ` P.and(ne.enabled,c2) ` | ` None declared here ` | 20937468 |
| ` sessionsViewPane.markAllNestedRead ` | Mark Nested Sessions as Read | None declared here | ` None declared here ` | ` None declared here ` | 20942763 |
| ` sessionsViewPane.markRead ` | Alias to agentSession.markRead | None declared here | ` None declared here ` | ` None declared here ` | 20927000 |
| ` sessionsViewPane.markUnread ` | Alias to agentSession.markUnread | None declared here | ` None declared here ` | ` None declared here ` | 20927000 |
| ` sessionsViewPane.moveChatDown ` | Move nested chat down in created order | Shift+Alt+Down | ` ne.enabled ` | ` {primary:1554,weight:250,when:P.and(d3e,kd,cdi,P.equals(OAt.key,"created"),Zli)} ` | 20924689 |
| ` sessionsViewPane.moveChatUp ` | Move nested chat up in created order | Shift+Alt+Up | ` ne.enabled ` | ` {primary:1552,weight:250,when:P.and(d3e,kd,cdi,P.equals(OAt.key,"created"),Jli)} ` | 20924689 |
| ` sessionsViewPane.navigateNextSession ` | Go to Next Session | Ctrl+PageDown; Alt+Down | ` None declared here ` | ` {weight:250,when:P.and(ci,XS.toNegated()),primary:2060,secondary:[530],mac:{primary:2577,secondary:[530]}} ` | 22380466 |
| ` sessionsViewPane.navigatePreviousSession ` | Go to Previous Session | Ctrl+PageUp; Alt+Up | ` None declared here ` | ` {weight:250,when:P.and(ci,XS.toNegated()),primary:2059,secondary:[528],mac:{primary:2575,secondary:[528]}} ` | 22380061 |
| ` sessionsViewPane.openCustomizations ` | Open Customizations | None declared here | ` P.and(ne.enabled,Wa.negate(),zR.negate()) ` | ` None declared here ` | 22383318 |
| ` sessionsViewPane.openSessionAtIndex ` | Open visible list session by zero-based index | None declared here | ` argument: number ` | ` None declared here ` | 22378813 |
| ` sessionsViewPane.openSessionAtIndex1 ` | Open visible list session 1 | Alt+1 | ` ci ` | ` {primary:534,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex2 ` | Open visible list session 2 | Alt+2 | ` ci ` | ` {primary:535,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex3 ` | Open visible list session 3 | Alt+3 | ` ci ` | ` {primary:536,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex4 ` | Open visible list session 4 | Alt+4 | ` ci ` | ` {primary:537,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex5 ` | Open visible list session 5 | Alt+5 | ` ci ` | ` {primary:538,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex6 ` | Open visible list session 6 | Alt+6 | ` ci ` | ` {primary:539,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex7 ` | Open visible list session 7 | Alt+7 | ` ci ` | ` {primary:540,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex8 ` | Open visible list session 8 | Alt+8 | ` ci ` | ` {primary:541,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openSessionAtIndex9 ` | Open last visible list session | Alt+9 | ` ci ` | ` {primary:542,weight:250,when:ci} ` | 22379582 |
| ` sessionsViewPane.openToTheSide ` | Split View | None declared here | ` None declared here ` | ` None declared here ` | 22383784 |
| ` sessionsViewPane.pinSession ` | Pin | None declared here | ` None declared here ` | ` None declared here ` | 20935792 |
| ` sessionsViewPane.refresh ` | Refresh Sessions | None declared here | ` None declared here ` | ` None declared here ` | 20934746 |
| ` sessionsViewPane.renameSession ` | Rename... | F2 | ` zR.negate() ` | ` {primary:60,weight:250,when:P.or(P.and(d3e,kd),P.and(ci,ne.inChatSession,Pz))} ` | 20941549 |
| ` sessionsViewPane.resetFilters ` | Reset Filters | None declared here | ` None declared here ` | ` None declared here ` | 20333355 |
| ` sessionsViewPane.showAllSessions ` | All | None declared here | ` None declared here ` | ` None declared here ` | 20934091 |
| ` sessionsViewPane.showRecentSessions ` | Recent | None declared here | ` None declared here ` | ` None declared here ` | 20933785 |
| ` sessionsViewPane.sortByCreated ` | Created | None declared here | ` None declared here ` | ` None declared here ` | 20931725 |
| ` sessionsViewPane.sortByUpdated ` | Updated | None declared here | ` None declared here ` | ` None declared here ` | 20931990 |
| ` sessionsViewPane.toggleCompact ` | Compact View | None declared here | ` None declared here ` | ` None declared here ` | 20933430 |
| ` sessionsViewPane.toggleExternalSessionsSection ` | Show in External Section | None declared here | ` None declared here ` | ` None declared here ` | 20929926 |
| ` sessionsViewPane.unarchiveChat ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20924194 |
| ` sessionsViewPane.unarchiveSession ` | Dynamic/inherited label; see metadata | None declared here | ` None declared here ` | ` None declared here ` | 20922772 |
| ` sessionsViewPane.unpinSession ` | Unpin | None declared here | ` None declared here ` | ` None declared here ` | 20936223 |
| ` workbench.action.agentSessions.collapseAllDiffs ` | Collapse All Diffs | None declared here | ` None declared here ` | ` None declared here ` | 22561577 |
| ` workbench.action.agentSessions.expandAllDiffs ` | Expand All Diffs | None declared here | ` None declared here ` | ` None declared here ` | 22561964 |
| ` workbench.action.agentSessions.newBrowserTab ` | Browser | Ctrl+Shift+B | ` vOn ` | ` {weight:250,when:vOn,primary:3104} ` | 22582183 |
| ` workbench.action.agentSessions.newChangesTab ` | Changes | Ctrl+Shift+G | ` Sgs ` | ` {weight:250,when:Sgs,primary:3109,mac:{primary:1317}} ` | 22583607 |
| ` workbench.action.agentSessions.newFileTab ` | Files | Ctrl+Shift+E | ` ygs ` | ` {weight:250,when:ygs,primary:3107} ` | 22581529 |
| ` workbench.action.agentSessions.newSearchTab ` | Search | Ctrl+Shift+F | ` Igs ` | ` {weight:250,when:Igs,primary:3108} ` | 22583175 |
| ` workbench.action.agentSessions.newSideChat ` | New Side Chat | None declared here | ` uPn ` | ` None declared here ` | 21149529 |
| ` workbench.action.agentSessions.openBrowser ` | Browser | None declared here | ` vOn ` | ` None declared here ` | 22582679 |
| ` workbench.action.agentSessions.openChanges ` | Open Changes | None declared here | ` None declared here ` | ` None declared here ` | 22563858 |
| ` workbench.action.agentSessions.openChangesView ` | Open/focus Changes view | None declared here | ` None declared here ` | ` None declared here ` | 22557039 |
| ` workbench.action.agentSessions.openFile ` | Open File | None declared here | ` None declared here ` | ` None declared here ` | 22564354 |
| ` workbench.action.agentSessions.openFileInEmptyEditor ` | Open File... | Ctrl+P | ` None declared here ` | ` {weight:250,when:ehi,primary:2094} ` | 22580256 |
| ` workbench.action.agentSessions.openPullRequest ` | Open Pull Request | None declared here | ` None declared here ` | ` None declared here ` | 22557738 |
| ` workbench.action.agentSessions.setChangesListViewMode ` | View as List | None declared here | ` None declared here ` | ` None declared here ` | 22560771 |
| ` workbench.action.agentSessions.setChangesTreeViewMode ` | View as Tree | None declared here | ` None declared here ` | ` None declared here ` | 22561174 |
| ` workbench.action.agentSessions.toggleDiffEditorWordWrap ` | Word Wrap | None declared here | ` None declared here ` | ` None declared here ` | 22559165 |
| ` workbench.action.agentSessions.toggleEditorWordWrap ` | Word Wrap | None declared here | ` None declared here ` | ` None declared here ` | 22558801 |
| ` workbench.action.agentSessions.toggleFloatingDetails ` | Floating Details Panel | None declared here | ` P.and(Fp,Wa.negate()) ` | ` None declared here ` | 19846073 |
| ` workbench.action.agentSessions.toggleSessionActivityBar ` | Toggle Session Activity Bar | None declared here | ` Fp ` | ` None declared here ` | 19847051 |
| ` workbench.action.agentSessions.toggleSessionActivityBarFixedColumn ` | Toggle Session Activity Bar Docked or Floating | None declared here | `` P.and(Fp,P.equals(`config.${ST}`,!0)) `` | ` None declared here ` | 19848293 |
| ` workbench.action.agentSessions.toggleSessionActivityBarLayoutActions ` | Toggle Layout Actions in Session Activity Bar | None declared here | `` P.and(Fp,P.equals(`config.${ST}`,!0)) `` | ` None declared here ` | 19847588 |
| ` workbench.action.agentToggleSidebarVisibility ` | Toggle Side Bar | Ctrl+B | ` Lu.negate() ` | ` {weight:250,primary:2080} ` | 19849574 |
| ` workbench.action.agentToggleSidePanel ` | Toggle Side Panel | Ctrl+Alt+B | ` P.or(db,P.and(P.or(MN.negate(),Fp),hO.negate())) ` | ` {weight:250,primary:2592} ` | 23329687 |
| ` workbench.action.chat.focusAgentSessionsViewer ` | Focus Agent Sessions | None declared here | ` P.and(ne.enabled,P.equals("config.chat.viewSessions.enabled",!0),ne.agentsViewActive.negate()) ` | ` None declared here ` | 13633218 |
| ` workbench.action.chat.openModelPicker ` | Open Model Picker | Ctrl+Alt+. | ` ne.enabled ` | ` {primary:2649,weight:200,when:ne.inChatInput} ` | 10416369 |
| ` workbench.action.chat.openModePicker ` | Open Agent Picker | Ctrl+. | ` ne.enabled ` | ` {when:P.and(ne.inChatInput,BXe.negate(),PJe.negate(),ne.location.isEqualTo("panel")),primary:2137,weight:100} ` | 10417627 |
| ` workbench.action.chat.openPermissionPicker ` | Open Permission Picker | None declared here | ` ne.enabled ` | ` None declared here ` | 10417038 |
| ` workbench.action.sessions.newChat ` | New Session | Ctrl+N; Ctrl+L | ` None declared here ` | ` {weight:250,when:P.or(XS.negate(),Lr.isEqualTo(_S.EDITOR_ID)),primary:2092,secondary:[2090],mac:{primary:2092,secondary:[298]}} ` | 20875067 |
| ` workbench.action.sessions.newSession.pickFolderQuickPick ` | New Session in Folder... | Ctrl+O | ` None declared here ` | ` {weight:250,when:ci,primary:2093} ` | 21017959 |
| ` workbench.action.sessions.syncChanges ` | Sync Changes | None declared here | ` None declared here ` | ` None declared here ` | 22567562 |
| ` workbench.agentSessions.action.copyPullRequestUrl ` | Copy Pull Request URL | None declared here | ` None declared here ` | ` None declared here ` | 22605360 |
| ` workbench.agentSessions.changes.collapseUnchangedRegions ` | Collapse Unchanged Regions | None declared here | ` None declared here ` | ` None declared here ` | 22551773 |
| ` workbench.agentSessions.changes.expandFullFile ` | Expand Full File | None declared here | ` None declared here ` | ` None declared here ` | 22551300 |
| ` workbench.agentSessions.changes.openFile ` | Open File | None declared here | ` None declared here ` | ` None declared here ` | 22550390 |
| ` workbench.agentSessions.newSessionFromPullRequest ` | New Session from Pull Request | None declared here | ` ne.enabled ` | ` None declared here ` | 22609766 |

## Reference-only IDs: do not promote to executable commands

| ID | Finding | Anchor | Status |
| --- | --- | --- | --- |
| ` workbench.action.agentSessions.focusChangesView ` | Legacy/help reference: focus Changes view | 20998038 | S-reference only; executable registration not established |
| ` workbench.action.agentSessions.focusChangesFileView ` | Legacy/help reference: focus Changes file list | 20998284 | S-reference only; executable registration not established |
| ` workbench.agentSessions.action.viewChanges ` | Legacy/shared Changes command reference | 19470383 | S-reference only; executable registration not established |

The inspected current action object registers `workbench.action.agentSessions.openChangesView`, while `workbench.action.agentSessions.newChangesTab` and `workbench.action.agentSessions.openChanges` have separate registrations. The older help/reference names above must not be assumed equivalent aliases.

## High-risk semantic differences

| Look-alike | Actual distinction |
| --- | --- |
| Ctrl+R picker versus PDE chat.pickAgentSession | Agents-specific picker has attention/read/history grouping; ordinary chat picker targets a different workbench UI |
| Ctrl+1–9 versus Alt+1–9 | Grid pane positions versus visible-list positions; 9 means last in each |
| Ctrl+Tab | Nested chat quick-switch weight 251 can supersede top-level history weight 250; local history direction differs from the historical 1.124 description |
| Close versus Done/archive versus Delete | UI close, lifecycle/read triage, and data deletion are not equivalent; some actions dynamically use Done/Archive labels |
| Existing chat versus New Session | Draft feature explicitly covers unsent New Session; picker and approval availability differ |
| Session grid versus chat groups versus editor groups | Separate spatial objects and commands; scope bindings intentionally |
| Focus session versus restore input | Native focus does not establish caret/selection restoration |
| Native setting default versus effective setting | Experiments/profile/application/workspace overrides can change actual values |

## Context glossary

These identifiers were inspected in the pinned bundle. The mappings are explanations, not a generated ready-to-install keymap.

| Compiled symbol | Native context key or expression |
| --- | --- |
| ` ci ` | ` isSessionsWindow ` |
| ` XS ` | ` editorAreaFocus ` |
| ` j_ ` | ` isNewChatSession ` |
| ` fhe ` | ` newSessionComposerFocus ` |
| ` Mz ` | ` sessionWorkspacePickerVisible ` |
| ` Xji ` | ` sessionEnvironmentPickerVisible ` |
| ` Loe ` | ` sessionHarnessPickerVisible ` |
| ` Jji ` | ` sessionBranchPickerVisible ` |
| ` Zji ` | ` sessionWorktreePickerVisible ` |
| ` yhe ` | ` sessionsFocus ` |
| ` M5 ` | ` sessionHasMultipleOpenChats ` |
| ` t4i ` | ` sessionsPickerVisible ` |
| ` i4i ` | ` sessionChatsPickerVisible ` |
| ` o4i ` | ` sessionsCanGoBack ` |
| ` n4i ` | ` sessionsCanGoForward ` |
| ` Iv ` | ` focusedView ` |
| ` fO ` | ` sessionsViewPane.grouping ` |
| ` OAt ` | ` sessionsViewPane.sorting ` |
| ` ZMe ` | ` sessionsViewPane.workspaceGroupCapped ` |
| ` sf ` | ` sessionIsCreated ` |
| ` bhe ` | ` sessionActiveChatIsClosable ` |
| ` Zd ` | ` sessionIsArchived ` |
| ` P5 ` | ` sessionSupportsMultipleChats ` |
| ` Wa ` | ` sessionsIsPhoneLayout ` |
| ` ca ` | ` isAuxiliaryWindow ` |
| `lP` | `ca.toNegated()`: not auxiliary window |
| `nyo` | `P.and(ci,P.or(XS.toNegated(),Lr.isEqualTo(_S.EDITOR_ID)))`: Agents Window plus not ordinary editor-area focus, or the specified editor input |
| `hdi` | `P.and(ci,j_,ne.enabled,P.or(ne.inputHasFocus,fhe),Mz)`: new-session workspace picker visibility/focus gate |
| `mdi / gdi / aRn / cRn` | Same new-session/focus gate, ending in environment/harness/branch/worktree visibility key |
| `aMt` | `P.and(ci,lP,ne.enabled,Wa.negate(),llt)`: Agents, main desktop window, enabled chat, not phone layout, multiple sessions visible |
| `Ehs` | `P.and(ci,lP,XS.toNegated(),M5,_D.negate())`: nested-chat quick-switch gate; unresolved `_D` intentionally retained |
| `d3e` | Focused Sessions view or `inSessionsView` |
| `Ams` | Sessions view-container-enabled context expression |
| `ne.* / We.* / P.* / Lr / kd / cdi` | Product context-expression helpers/objects. Their complete runtime values are not established here; raw expressions remain the evidence |

### New Session picker chords

| Command | Windows chord | Additional gate |
| --- | --- | --- |
| sessions.focusNewSessionWorkspacePicker | Ctrl+K Ctrl+F | hdi; workspace picker visible, New Session, chat/input focus |
| sessions.focusNewSessionEnvironmentPicker | Ctrl+K Ctrl+E | mdi; environment picker visible |
| sessions.focusNewSessionHarnessPicker | Ctrl+K Ctrl+H | gdi; harness picker visible |
| sessions.focusNewSessionBranchPicker | Ctrl+K Ctrl+B | aRn; branch picker visible |
| sessions.focusNewSessionWorktreePicker | Ctrl+K Ctrl+T | cRn; worktree picker visible |
| sessions.focusSessionSyncAction | Ctrl+K Ctrl+Y | lRn; sync control visible and corresponding focus gate |

Current docs describe workspace/harness shortcuts when the unified workspace picker is enabled. Local visibility/focus contexts above are stronger evidence than assuming that documented UI is currently active. Existing committed chats are not covered by these New Session gates.

## Existing Wisp PDE: every binding (77)

Source: [PDE manifest](../packages/wisp-pde/package.json). Contributions match installed PDE 0.1.5. Presence column means quoted literal in Agents bundle only, not registration or dispatch.

| Key | Command | when | args | Agents bundle string |
| --- | --- | --- | --- | --- |
| ` ctrl+b left ` | ` workbench.action.navigateLeft ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b down ` | ` workbench.action.navigateDown ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b up ` | ` workbench.action.navigateUp ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b right ` | ` workbench.action.navigateRight ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b h ` | ` workbench.action.moveEditorToLeftGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b j ` | ` workbench.action.moveEditorToBelowGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b k ` | ` workbench.action.moveEditorToAboveGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b l ` | ` workbench.action.moveEditorToRightGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+h ` | ` workbench.action.previousEditor ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+l ` | ` workbench.action.nextEditor ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b n ` | ` workbench.action.nextEditor ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b p ` | ` workbench.action.previousEditor ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b w ` | ` workbench.action.showAllEditors ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+5 ` | ` workbench.action.splitEditorRight ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b ' ` | ` workbench.action.splitEditorRight ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+' ` | ` workbench.action.splitEditorDown ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b c ` | ` workbench.action.files.newUntitledFile ` | ` !inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b c ` | ` workbench.action.chat.newChat ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b x ` | ` workbench.action.closeAuxiliaryBar ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b x ` | ` workbench.action.terminal.kill ` | ` !inChat && terminalFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b x ` | ` workbench.action.closePanel ` | ` !inChat && !terminalFocus && panelFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b x ` | ` workbench.action.closeSidebar ` | ` !inChat && !terminalFocus && !panelFocus && sideBarFocus ` | ` None ` | Not found as quoted literal |
| ` ctrl+b x ` | ` workbench.action.closeActiveEditor ` | ` !inChat && !terminalFocus && !panelFocus && !sideBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b b ` | ` workbench.action.toggleSidebarVisibility ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+b ` | ` workbench.action.toggleAuxiliaryBar ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b e ` | ` workbench.view.explorer ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+o ` | ` workbench.action.terminal.toggleTerminal ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b t ` | ` workbench.action.terminal.new ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b ctrl+b ` | ` workbench.action.terminal.sendSequence ` | ` terminalFocus ` | ` {"text":"\u0002"} ` | Present (S-reference) |
| ` ctrl+b o ` | ` workbench.action.focusActiveEditorGroup ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b o ` | ` workbench.action.focusActiveEditorGroup ` | ` !inChat && sideBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b o ` | ` workbench.action.focusActiveEditorGroup ` | ` !inChat && !sideBarFocus && panelFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b o ` | ` workbench.action.focusActiveEditorGroup ` | ` !inChat && !sideBarFocus && !panelFocus && auxiliaryBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b o ` | ` workbench.action.chat.open ` | ` !inChat && !sideBarFocus && !panelFocus && !auxiliaryBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b ; ` | ` workbench.action.focusActiveEditorGroup ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b ; ` | ` workbench.action.focusActiveEditorGroup ` | ` !inChat && sideBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b ; ` | ` workbench.action.focusActiveEditorGroup ` | ` !inChat && !sideBarFocus && panelFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b ; ` | ` workbench.action.focusActiveEditorGroup ` | ` !inChat && !sideBarFocus && !panelFocus && auxiliaryBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b ; ` | ` workbench.action.chat.open ` | ` !inChat && !sideBarFocus && !panelFocus && !auxiliaryBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+; ` | ` workbench.action.showCommands ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b f ` | ` workbench.action.quickOpen ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b / ` | ` workbench.action.findInFiles ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+/ ` | ` workbench.action.openGlobalKeybindings ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b d ` | ` workbench.action.closeWindow ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b a ` | ` workbench.action.chat.open ` | ` !inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b a ` | ` workbench.action.chat.openModePicker ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+a ` | ` workbench.action.chat.toggleAgentMode ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b m ` | ` workbench.action.chat.openModelPicker ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+m ` | ` workbench.action.chat.switchToNextModel ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b s ` | ` workbench.action.openRecent ` | ` !inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b s ` | ` workbench.action.chat.pickAgentSession ` | ` inChat ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+p ` | ` workbench.action.chat.open ` | ` inChat ` | ` {"query":"/plan ","isPartialQuery":true} ` | Present (S-reference) |
| ` ctrl+b ctrl+left ` | ` workbench.action.decreaseViewWidth ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b ctrl+right ` | ` workbench.action.increaseViewWidth ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b ctrl+up ` | ` workbench.action.decreaseViewHeight ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b ctrl+down ` | ` workbench.action.increaseViewHeight ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b z ` | ` workbench.action.toggleMaximizedAuxiliaryBar ` | ` auxiliaryBarFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b z ` | ` workbench.action.toggleMaximizedPanel ` | ` !auxiliaryBarFocus && panelFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b z ` | ` workbench.action.toggleZenMode ` | ` !auxiliaryBarFocus && !panelFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+b shift+z ` | ` workbench.action.toggleCenteredLayout ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 1 ` | ` workbench.action.focusFirstEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 2 ` | ` workbench.action.focusSecondEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 3 ` | ` workbench.action.focusThirdEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 4 ` | ` workbench.action.focusFourthEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 5 ` | ` workbench.action.focusFifthEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 6 ` | ` workbench.action.focusSixthEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 7 ` | ` workbench.action.focusSeventhEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 8 ` | ` workbench.action.focusEighthEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+b 9 ` | ` workbench.action.focusLastEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+escape ` | ` workbench.action.focusActiveEditorGroup ` | ` No when contributed ` | ` None ` | Present (S-reference) |
| ` ctrl+[ ` | ` workbench.action.closeQuickOpen ` | ` inQuickOpen && !editorTextFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+[ ` | ` workbench.action.closePanel ` | ` panelFocus && !terminalFocus && !editorTextFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+[ ` | ` notifications.hideList ` | ` notificationCenterVisible && !editorTextFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+[ ` | ` notifications.clearAll ` | ` notificationToastsVisible && !editorTextFocus ` | ` None ` | Present (S-reference) |
| ` alt+right ` | ` cursorEnd ` | ` textInputFocus ` | ` None ` | Present (S-reference) |
| ` alt+left ` | ` cursorHome ` | ` textInputFocus ` | ` None ` | Present (S-reference) |
| ` ctrl+shift+enter ` | ` workbench.action.terminal.runActiveFile ` | ` No when contributed ` | ` None ` | Present (S-reference) |

## Existing Wisp editor: every contributed binding (127)

Source: [editor manifest](../packages/wisp-vscode/package.json). Contributions match installed editor 0.1.8. The editor is runtime-backed; manifest equality does not prove runtime equality or Agents enablement. Prefix sequences are interpreted by Wisp, not contributed as whole VS Code chords.

| Key | Command | Core input / args | when |
| --- | --- | --- | --- |
| ` , ` | ` wisp-vscode.key ` | ` "," ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ; ` | ` wisp-vscode.key ` | ` ";" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ' ` | ` wisp-vscode.key ` | ` "'" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` [ ` | ` wisp-vscode.key ` | ` "[" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ] ` | ` wisp-vscode.key ` | ` "]" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` / ` | ` wisp-vscode.key ` | ` "/" ` | ` editorTextFocus && wisp.mode != insert ` |
| `` ` `` | ` wisp-vscode.key ` | `` "`" `` | ` editorTextFocus && wisp.mode != insert ` |
| ` 0 ` | ` wisp-vscode.key ` | ` "0" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 1 ` | ` wisp-vscode.key ` | ` "1" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 2 ` | ` wisp-vscode.key ` | ` "2" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 3 ` | ` wisp-vscode.key ` | ` "3" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 4 ` | ` wisp-vscode.key ` | ` "4" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 5 ` | ` wisp-vscode.key ` | ` "5" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 6 ` | ` wisp-vscode.key ` | ` "6" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 7 ` | ` wisp-vscode.key ` | ` "7" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 8 ` | ` wisp-vscode.key ` | ` "8" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` 9 ` | ` wisp-vscode.key ` | ` "9" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` a ` | ` wisp-vscode.key ` | ` "a" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` b ` | ` wisp-vscode.key ` | ` "b" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` c ` | ` wisp-vscode.key ` | ` "c" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ctrl+[ ` | ` wisp-vscode.key ` | ` "ctrl-[" ` | ` editorTextFocus && !suggestWidgetVisible && !parameterHintsVisible && !findWidgetVisible && !referenceSearchVisible ` |
| ` ctrl+[ ` | ` closeFindWidget ` | ` None ` | ` editorFocus && findWidgetVisible ` |
| ` ctrl+[ ` | ` hideSuggestWidget ` | ` None ` | ` editorTextFocus && suggestWidgetVisible ` |
| ` ctrl+[ ` | ` closeParameterHints ` | ` None ` | ` editorTextFocus && parameterHintsVisible ` |
| ` ctrl+[ ` | ` closeReferenceSearch ` | ` None ` | ` referenceSearchVisible ` |
| ` ctrl+d ` | ` wisp-vscode.key ` | ` "ctrl-d" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ctrl+u ` | ` wisp-vscode.key ` | ` "ctrl-u" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` d ` | ` wisp-vscode.key ` | ` "d" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` down ` | ` wisp-vscode.key ` | ` "down" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` e ` | ` wisp-vscode.key ` | ` "e" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` escape ` | ` wisp-vscode.enterNormal ` | ` None ` | ` editorTextFocus && !suggestWidgetVisible && !parameterHintsVisible && !findWidgetVisible && !referenceSearchVisible ` |
| ` f ` | ` wisp-vscode.key ` | ` "f" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` g ` | ` wisp-vscode.key ` | ` "g" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` h ` | ` wisp-vscode.key ` | ` "h" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` i ` | ` wisp-vscode.key ` | ` "i" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` j ` | ` wisp-vscode.key ` | ` "j" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` k ` | ` wisp-vscode.key ` | ` "k" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` l ` | ` wisp-vscode.key ` | ` "l" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` left ` | ` wisp-vscode.key ` | ` "left" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` m ` | ` wisp-vscode.key ` | ` "m" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` n ` | ` wisp-vscode.key ` | ` "n" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` o ` | ` wisp-vscode.key ` | ` "o" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` p ` | ` wisp-vscode.key ` | ` "p" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` q ` | ` wisp-vscode.key ` | ` "q" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` r ` | ` wisp-vscode.key ` | ` "r" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` right ` | ` wisp-vscode.key ` | ` "right" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` s ` | ` wisp-vscode.key ` | ` "s" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+, ` | ` wisp-vscode.key ` | ` "<" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+. ` | ` wisp-vscode.key ` | ` ">" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+[ ` | ` wisp-vscode.key ` | ` "{" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+] ` | ` wisp-vscode.key ` | ` "}" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+/ ` | ` wisp-vscode.key ` | ` "?" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+0 ` | ` wisp-vscode.key ` | ` ")" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+5 ` | ` wisp-vscode.key ` | ` "%" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+8 ` | ` wisp-vscode.key ` | ` "*" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+9 ` | ` wisp-vscode.key ` | ` "(" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+b ` | ` wisp-vscode.key ` | ` "B" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+d ` | ` wisp-vscode.key ` | ` "D" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+e ` | ` wisp-vscode.key ` | ` "E" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+g ` | ` wisp-vscode.key ` | ` "G" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+n ` | ` wisp-vscode.key ` | ` "N" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+q ` | ` wisp-vscode.key ` | ` "Q" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+u ` | ` wisp-vscode.key ` | ` "U" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+w ` | ` wisp-vscode.key ` | ` "W" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` space ` | ` wisp-vscode.key ` | ` "space" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` t ` | ` wisp-vscode.key ` | ` "t" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` u ` | ` wisp-vscode.key ` | ` "u" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` up ` | ` wisp-vscode.key ` | ` "up" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` v ` | ` wisp-vscode.key ` | ` "v" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` w ` | ` wisp-vscode.key ` | ` "w" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` x ` | ` wisp-vscode.key ` | ` "x" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` y ` | ` wisp-vscode.key ` | ` "y" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` z ` | ` wisp-vscode.key ` | ` "z" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+; ` | ` wisp-vscode.key ` | ` ":" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` enter ` | ` wisp-vscode.key ` | ` "enter" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+1 ` | ` wisp-vscode.key ` | ` "!" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` - ` | ` wisp-vscode.key ` | ` "-" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+h ` | ` wisp-vscode.key ` | ` "H" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+l ` | ` wisp-vscode.key ` | ` "L" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+m ` | ` wisp-vscode.key ` | ` "M" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+v ` | ` wisp-vscode.key ` | ` "V" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+z ` | ` wisp-vscode.key ` | ` "Z" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+2 ` | ` wisp-vscode.key ` | ` "@" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+3 ` | ` wisp-vscode.key ` | ` "#" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+4 ` | ` wisp-vscode.key ` | ` "$" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+6 ` | ` wisp-vscode.key ` | ` "^" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+= ` | ` wisp-vscode.key ` | ` "+" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` \ ` | ` wisp-vscode.key ` | ` "\\" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+\ ` | ` wisp-vscode.key ` | ` "\|" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+' ` | ` wisp-vscode.key ` | ` "\"" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+space ` | ` wisp-vscode.key ` | ` "space" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+p ` | ` wisp-vscode.key ` | ` "P" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+y ` | ` wisp-vscode.key ` | ` "Y" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+r ` | ` wisp-vscode.key ` | ` "R" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+i ` | ` wisp-vscode.key ` | ` "I" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+a ` | ` wisp-vscode.key ` | ` "A" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+o ` | ` wisp-vscode.key ` | ` "O" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+f ` | ` wisp-vscode.key ` | ` "F" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+t ` | ` wisp-vscode.key ` | ` "T" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` = ` | ` wisp-vscode.key ` | ` "=" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` . ` | ` wisp-vscode.key ` | ` "." ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+j ` | ` wisp-vscode.key ` | ` "J" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+s ` | ` wisp-vscode.key ` | ` "S" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+k ` | ` wisp-vscode.key ` | ` "K" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+shift+k ` | ` wisp-vscode.key ` | ` "alt-K" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+7 ` | ` wisp-vscode.key ` | ` "&" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+c ` | ` wisp-vscode.key ` | ` "C" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+o ` | ` wisp-vscode.key ` | ` "alt-o" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+i ` | ` wisp-vscode.key ` | ` "alt-i" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ctrl+o ` | ` wisp-vscode.key ` | ` "ctrl-o" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ctrl+i ` | ` wisp-vscode.key ` | ` "ctrl-i" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ctrl+c ` | ` wisp-vscode.key ` | ` "ctrl-c" ` | ` editorTextFocus && wisp.mode != insert ` |
| `` shift+` `` | ` wisp-vscode.key ` | ` "~" ` | ` editorTextFocus && wisp.mode != insert ` |
| `` alt+` `` | ` wisp-vscode.key ` | `` "alt-`" `` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+d ` | ` wisp-vscode.key ` | ` "alt-d" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+c ` | ` wisp-vscode.key ` | ` "alt-c" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+shift+c ` | ` wisp-vscode.key ` | ` "alt-C" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+x ` | ` wisp-vscode.key ` | ` "X" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+x ` | ` wisp-vscode.key ` | ` "alt-x" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+s ` | ` wisp-vscode.key ` | ` "alt-s" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` shift+- ` | ` wisp-vscode.key ` | ` "_" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+; ` | ` wisp-vscode.key ` | ` "alt-;" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+shift+; ` | ` wisp-vscode.key ` | ` "alt-:" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+, ` | ` wisp-vscode.key ` | ` "alt-," ` | ` editorTextFocus && wisp.mode != insert ` |
| ` alt+- ` | ` wisp-vscode.key ` | ` "alt-minus" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ctrl+a ` | ` wisp-vscode.key ` | ` "ctrl-a" ` | ` editorTextFocus && wisp.mode != insert ` |
| ` ctrl+x ` | ` wisp-vscode.key ` | ` "ctrl-x" ` | ` editorTextFocus && wisp.mode != insert ` |

## Wisp editor delegate atlas

Source: [delegate source](../packages/wisp-vscode/src/vscode/delegates.ts), [prefix hints](../packages/wisp-vscode/src/core/prefixes.ts), and [command matrix](../packages/wisp-vscode/docs/COMMAND_MATRIX.md). The core command ID is not itself a native VS Code command. Adapter-handled operations may perform extra steps or override the simple delegate; this table is a static map, not an execution trace.

| Wisp delegate | Native target | Matrix key evidence |
| --- | --- | --- |
| ` undo ` | ` undo ` | `u` |
| ` redo ` | ` redo ` | `U` |
| ` find.open ` | ` actions.find ` | See core/adapter; no direct exact matrix ID match |
| ` find.prevOpen ` | ` actions.find ` | See core/adapter; no direct exact matrix ID match |
| ` find.next ` | ` editor.action.nextMatchFindAction ` | `f<char>` |
| ` find.prev ` | ` editor.action.previousMatchFindAction ` | `F<char>` |
| ` search.selection ` | ` actions.findWithSelection ` | `*` |
| ` search.selectInSelections ` | ` actions.find ` | `s` |
| ` search.workspace ` | ` workbench.action.findInFiles ` | `space /` |
| ` clipboard.yank ` | ` editor.action.clipboardCopyAction ` | `space y` |
| ` clipboard.pasteAfter ` | ` editor.action.clipboardPasteAction ` | `space p` |
| ` clipboard.pasteBefore ` | ` editor.action.clipboardPasteAction ` | `space P` |
| ` file.quickOpen ` | ` workbench.action.quickOpen ` | `space f`; `space F` |
| ` buffer.quickOpen ` | ` workbench.action.showAllEditors ` | `space b` |
| ` command.palette ` | ` workbench.action.showCommands ` | `space ?` |
| ` comment.toggle ` | ` editor.action.commentLine ` | `ctrl-c`; `space c` |
| ` lsp.definition ` | ` editor.action.revealDefinition ` | `g d` |
| ` lsp.references ` | ` editor.action.referenceSearch.trigger ` | `g r` |
| ` lsp.rename ` | ` editor.action.rename ` | `space r` |
| ` lsp.codeActions ` | ` editor.action.quickFix ` | `space a` |
| ` lsp.hover ` | ` editor.action.showHover ` | `space k` |
| ` lsp.selectReferences ` | ` editor.action.changeAll ` | `space h` |
| ` symbol.document ` | ` workbench.action.gotoSymbol ` | `space s` |
| ` diagnostic.picker ` | ` workbench.actions.view.problems ` | `space d` |
| ` file.save ` | ` workbench.action.files.save ` | `:` `w` / `w!` / `write`; `:` `wa` / `wa!` / `write-all`; `:` `wq` / `write-quit`; `:` `wq!`; `:` `wqa` / `wqa!` |
| ` file.saveAll ` | ` workbench.action.files.saveAll ` | `:` `wa` / `wa!` / `write-all`; `:` `wqa` / `wqa!` |
| ` file.close ` | ` workbench.action.closeActiveEditor ` | `:` `q` / `quit`; `:` `qa` / `quit-all` |
| ` file.forceClose ` | ` workbench.action.revertAndCloseActiveEditor ` | `:` `q!`; `:` `qa!` |
| ` file.saveAndClose ` | ` workbench.action.files.save ` | `:` `wq` / `write-quit` |
| ` file.saveAndForceClose ` | ` workbench.action.files.save ` | `:` `wq!` |
| ` file.closeAll ` | ` workbench.action.closeAllEditors ` | `:` `qa` / `quit-all` |
| ` file.forceCloseAll ` | ` workbench.action.revertAndCloseActiveEditor ` | `:` `qa!` |
| ` file.saveAllAndCloseAll ` | ` workbench.action.files.saveAll ` | `:` `wqa` / `wqa!` |
| ` diagnostic.next ` | ` editor.action.marker.next ` | `] d` |
| ` diagnostic.prev ` | ` editor.action.marker.prev ` | `[ d` |
| ` diagnostic.first ` | ` editor.action.marker.prev ` | `[ D` |
| ` diagnostic.last ` | ` editor.action.marker.next ` | `] D` |
| ` fold.close ` | ` editor.fold ` | `z f` |
| ` fold.open ` | ` editor.unfold ` | `z o` |
| ` page.halfUp ` | ` editorScroll ` | `ctrl-u` |
| ` page.halfDown ` | ` editorScroll ` | `ctrl-d` |
| ` edit.indent ` | ` editor.action.indentLines ` | `>` |
| ` edit.unindent ` | ` editor.action.outdentLines ` | `<` |
| ` edit.format ` | ` editor.action.formatSelection ` | `=` |
| ` edit.joinLines ` | ` editor.action.joinLines ` | `J` |
| ` edit.lastModification ` | ` workbench.action.navigateToLastEditLocation ` | `g .` |
| ` selection.expand ` | ` editor.action.smartSelect.expand ` | `alt-o` |
| ` selection.shrink ` | ` editor.action.smartSelect.shrink ` | `alt-x`; `alt-i` |
| ` jump.back ` | ` workbench.action.navigateBack ` | `ctrl-o` |
| ` jump.forward ` | ` workbench.action.navigateForward ` | `ctrl-i` |
| ` comment.block ` | ` editor.action.blockComment ` | `space C` |
| ` chat.inline ` | ` inlineChat.start ` | `space i` |
| ` lsp.typeDefinition ` | ` editor.action.goToTypeDefinition ` | `g y` |
| ` lsp.implementation ` | ` editor.action.goToImplementation ` | `g i` |
| ` buffer.next ` | ` workbench.action.nextEditor ` | `g n` |
| ` buffer.prev ` | ` workbench.action.previousEditor ` | `g p` |
| ` buffer.lastAccessed ` | ` vscode.open ` | `g a` |
| ` view.top ` | ` revealLine ` | `z t` |
| ` view.center ` | ` revealLine ` | `z z` / `z c` |
| ` view.bottom ` | ` revealLine ` | `z b` |
| ` view.scrollUp ` | ` editorScroll ` | `z k` |
| ` view.scrollDown ` | ` editorScroll ` | `z j` |
| ` change.next ` | ` workbench.action.editor.nextChange ` | `] g` |
| ` change.prev ` | ` workbench.action.editor.previousChange ` | `[ g` |
| ` symbol.workspace ` | ` workbench.action.showAllSymbols ` | `space S` |
| ` diagnostic.workspace ` | ` workbench.actions.view.problems ` | `space D` |
| ` scm.changedFiles ` | ` workbench.view.scm ` | `space g` |
| ` group.next ` | ` workbench.action.focusNextGroup ` | `space w w` |
| ` group.splitDown ` | ` workbench.action.splitEditorDown ` | `space w s` / `space w v` |
| ` group.splitRight ` | ` workbench.action.splitEditorRight ` | `space w s` / `space w v` |
| ` group.transpose ` | ` workbench.action.toggleEditorGroupLayout ` | `space w t` |
| ` group.close ` | ` workbench.action.closeGroup ` | `space w q` |
| ` group.only ` | ` workbench.action.joinAllGroups ` | `space w o` |
| ` group.focusLeft ` | ` workbench.action.focusLeftGroup ` | `space w h/j/k/l` |
| ` group.focusDown ` | ` workbench.action.focusBelowGroup ` | See core/adapter; no direct exact matrix ID match |
| ` group.focusUp ` | ` workbench.action.focusAboveGroup ` | See core/adapter; no direct exact matrix ID match |
| ` group.focusRight ` | ` workbench.action.focusRightGroup ` | See core/adapter; no direct exact matrix ID match |
| ` group.moveLeft ` | ` workbench.action.moveActiveEditorGroupLeft ` | `space w H/J/K/L` |
| ` group.moveDown ` | ` workbench.action.moveActiveEditorGroupDown ` | See core/adapter; no direct exact matrix ID match |
| ` group.moveUp ` | ` workbench.action.moveActiveEditorGroupUp ` | See core/adapter; no direct exact matrix ID match |
| ` group.moveRight ` | ` workbench.action.moveActiveEditorGroupRight ` | See core/adapter; no direct exact matrix ID match |

Adapter-only commands include window.top/center/bottom and selection.split/keep/remove/align; they are not single native command aliases. The editor also implements search state, last-accessed-buffer selection, multi-step save/close behavior, prefix QuickPick hints and visible-word jump control. Do not infer chat-composer behavior from those editor features.

## Verified versus pending summary

| Claim | Evidence status |
| --- | --- |
| IDs, declared keys, raw conditions and source anchors in native table | S-registration, installed 1.148 bundle |
| PDE/editor manifest bindings | L-file, installed/source contribution equality |
| Quoted target presence | S-reference only |
| List workspace/created/capped/collapsed/Done presentation | U-live: main-chat tree inspection via readSessionsList |
| Ctrl+N label in screenshot | U-live visual label only |
| Native key actually reaches intended handler | **Pending for every key** |
| Effective eligibility/extension enablement/resolver winners | **Pending** |
| Caret retention, attention transitions, safe return and auto-advance | **Pending** |

See [manual validation](WISP_HELM_MANUAL_VALIDATION_2026-12-07.md) for named tests and expected evidence. No keymap has been installed or changed.

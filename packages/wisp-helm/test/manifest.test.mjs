import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const pkg = readJson('../package.json');
const bindings = pkg.contributes.keybindings;
const pdeBindings = readJson('../../wisp-pde/package.json').contributes.keybindings;
const editorBindings = readJson('../../wisp-vscode/package.json').contributes.keybindings;
const byKey = (key) => bindings.find((binding) => binding.key === key);
const terms = (when) => when.split('&&').map((term) => term.trim());
const commands = (binding) => binding.command === 'runCommands'
  ? binding.args.commands
  : [binding.command];

test('Helm is an explicitly supported, dependency-free declarative keymap', () => {
  assert.equal(pkg.capabilities.agentsWindow.supported, true);
  assert.equal(pkg.engines.vscode, '^1.148.0');
  assert.deepEqual(Object.keys(pkg.contributes), ['keybindings']);
  for (const field of ['main', 'browser', 'activationEvents', 'dependencies', 'devDependencies', 'extensionDependencies', 'extensionPack']) {
    assert.equal(pkg[field], undefined, field);
  }
});

test('every chord has canonical shape, is unique and requires the Agents Window', () => {
  const seen = new Set();
  for (const binding of bindings) {
    assert.match(binding.key, /^ctrl\+b (?:[a-z/]|shift\+[o/])$/);
    assert.ok(!seen.has(binding.key), binding.key);
    seen.add(binding.key);
    assert.ok(terms(binding.when).includes('isSessionsWindow'), binding.key);
    for (const command of commands(binding)) {
      assert.match(command, /^[a-z][\w.]*$/i);
    }
  }
});

test('the experimental surface is limited to the validated navigation routes', () => {
  assert.deepEqual(bindings.map((binding) => binding.key).sort(), [
    'ctrl+b e', 'ctrl+b f', 'ctrl+b g', 'ctrl+b n', 'ctrl+b o',
    'ctrl+b p', 'ctrl+b s', 'ctrl+b shift+/', 'ctrl+b shift+o',
  ]);
  assert.deepEqual([...new Set(bindings.flatMap(commands))].sort(), [
    'sessions.files.explorer.focus',
    'sessions.focusActiveSession',
    'sessions.showSessionsPicker',
    'sessionsViewPane.navigateNextSession',
    'sessionsViewPane.navigatePreviousSession',
    'workbench.action.agentSessions.newChangesTab',
    'workbench.action.agentSessions.newFileTab',
    'workbench.action.agentSessions.openFileInEmptyEditor',
    'workbench.action.openGlobalKeybindings',
    'workbench.action.terminal.toggleTerminal',
  ]);
});

test('file finding uses the scoped Files picker, never generic quick open', () => {
  assert.deepEqual(commands(byKey('ctrl+b f')), [
    'workbench.action.agentSessions.newFileTab',
    'workbench.action.agentSessions.openFileInEmptyEditor',
  ]);
  assert.deepEqual(commands(byKey('ctrl+b e')), [
    'workbench.action.agentSessions.newFileTab',
    'sessions.files.explorer.focus',
  ]);
  for (const key of ['ctrl+b e', 'ctrl+b f']) {
    assert.ok(terms(byKey(key).when).includes('sessionHasWorkspace'), key);
    assert.ok(terms(byKey(key).when).includes('!isQuickChatSession'), key);
    assert.ok(terms(byKey(key).when).includes('agentSessionsDesktopFilesTabAvailable'), key);
  }
  const forbidden = new Set([
    'workbench.action.quickOpen', 'workbench.view.explorer',
    'workbench.action.findInFiles', 'search.action.openEditor',
    'workbench.action.agentSessions.newSearchTab', 'workbench.action.terminal.new',
    'workbench.action.terminal.newWithProfile',
  ]);
  for (const binding of bindings) {
    for (const command of commands(binding)) assert.ok(!forbidden.has(command), command);
  }
});

test('unsupported detached routing is excluded while composer focus remains available', () => {
  for (const binding of bindings) {
    if (['ctrl+b o', 'ctrl+b shift+/'].includes(binding.key)) continue;
    assert.ok(terms(binding.when).includes('!isAuxiliaryWindow'), binding.key);
  }
  assert.equal(byKey('ctrl+b o').command, 'sessions.focusActiveSession');
  assert.equal(byKey('ctrl+b o').when, 'isSessionsWindow');
});

test('review opens changes, terminal uses native reveal, help filters by extension', () => {
  assert.equal(byKey('ctrl+b g').command, 'workbench.action.agentSessions.newChangesTab');
  assert.ok(terms(byKey('ctrl+b g').when).includes('agentSessionsDesktopChangesTabAvailable'));
  assert.equal(byKey('ctrl+b shift+o').command, 'workbench.action.terminal.toggleTerminal');
  assert.ok(terms(byKey('ctrl+b shift+o').when).includes('sessionHasWorkspace'));
  assert.ok(terms(byKey('ctrl+b shift+o').when).includes('(terminalProcessSupported || terminalHasBeenCreated)'));
  assert.equal(byKey('ctrl+b shift+/').args, `@ext:${pkg.publisher}.${pkg.name}`);
  assert.equal(byKey('ctrl+b shift+/').command, 'workbench.action.openGlobalKeybindings');
  assert.equal(byKey('ctrl+b t'), undefined);
  assert.equal(byKey('ctrl+b /'), undefined);
});

test('next and previous sessions use list order, not editor navigation or session history', () => {
  assert.equal(byKey('ctrl+b n').command, 'sessionsViewPane.navigateNextSession');
  assert.equal(byKey('ctrl+b p').command, 'sessionsViewPane.navigatePreviousSession');
  assert.equal(byKey('ctrl+b s').command, 'sessions.showSessionsPicker');
});

test('PDE cannot supply an overlapping fallback, even when Helm is ineligible or absent', () => {
  const reserved = new Set([...bindings.map((binding) => binding.key), 'ctrl+b t', 'ctrl+b /']);
  for (const binding of pdeBindings) {
    if (!reserved.has(binding.key)) continue;
    assert.ok(terms(binding.when).includes('!isSessionsWindow'), `${binding.key}: ${binding.command}`);
  }
  assert.ok(pdeBindings.some((binding) => binding.key === 'ctrl+b t'));
  assert.ok(pdeBindings.some((binding) => binding.key === 'ctrl+b /'));
});

test('Helm does not take a modal-editor key or introduce bare text bindings', () => {
  const editorKeys = new Set(editorBindings.map((binding) => binding.key));
  for (const binding of bindings) {
    assert.ok(!editorKeys.has(binding.key.split(' ')[0]), binding.key);
  }
});

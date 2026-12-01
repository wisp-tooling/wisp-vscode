import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const defaults = pkg.contributes.configurationDefaults;

test('stays declarative: no code entry points or runtime dependencies', () => {
  for (const field of ['main', 'browser', 'activationEvents', 'dependencies']) {
    assert.equal(pkg[field], undefined, `${field} must not be set`);
  }
  const allowed = ['configurationDefaults', 'keybindings'];
  for (const point of Object.keys(pkg.contributes)) {
    assert.ok(allowed.includes(point), `unexpected contribution point ${point}`);
  }
});

test('extension pack includes wisp-vscode', () => {
  assert.ok(pkg.extensionPack.includes('WispTooling.wisp-vscode'));
  for (const id of pkg.extensionPack) {
    assert.match(id, /^[\w-]+\.[\w-]+$/, `${id} is not publisher.name`);
  }
});

test('configurationDefaults keys are plain setting IDs', () => {
  for (const key of Object.keys(defaults)) {
    assert.match(key, /^[a-z][\w-]*(\.[\w-]+)+$/i, `${key} is not a setting ID`);
  }
});

// Machine/work specific or application-scoped settings that an extension must not (or cannot) set.
const forbiddenPrefixes = [
  'chat.',
  'github.copilot',
  'python.',
  'sqltools.',
  'mssql.',
  'yaml.',
  'json.schemaDownload',
  'security.',
  'telemetry.',
  'update.',
  'terminal.integrated.defaultProfile',
  'terminal.integrated.profiles',
  'window.titleBarStyle',
  'window.restoreWindows',
];

test('configurationDefaults avoid machine, work and application-scoped settings', () => {
  for (const key of Object.keys(defaults)) {
    for (const prefix of forbiddenPrefixes) {
      assert.ok(!key.startsWith(prefix), `${key} must not be shipped (matches ${prefix})`);
    }
  }
});

test('shipped files contain no work-specific values', () => {
  const files = ['package.json', 'README.md', 'CHANGELOG.md'];
  const patterns = [/ARTDUDFSPRD01/i, /\bRAMM\b/, /databricks/i, /\bmssql\b/i, /sqltools/i, /\\\\[\w.-]+\\/];
  for (const file of files) {
    const text = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    for (const pattern of patterns) {
      assert.doesNotMatch(text, pattern, `${file} matches ${pattern}`);
    }
  }
});

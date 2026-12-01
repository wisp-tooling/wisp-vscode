import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const bindings = readJson('../package.json').contributes.keybindings;
const wispBindings = readJson('../../wisp-vscode/package.json').contributes.keybindings;

const MODIFIERS = ['ctrl', 'shift', 'alt', 'meta', 'cmd', 'win'];
const NAMED_KEYS = [
  'left', 'up', 'right', 'down', 'pageup', 'pagedown', 'end', 'home', 'tab', 'enter',
  'escape', 'space', 'backspace', 'delete', 'pausebreak', 'capslock', 'insert',
];
const isValidKey = (k) =>
  /^[a-z0-9]$/.test(k) ||
  /^[`\-=[\]\\;',./]$/.test(k) ||
  /^f([1-9]|1[0-9])$/.test(k) ||
  /^numpad([0-9]|_multiply|_add|_separator|_subtract|_decimal|_divide)$/.test(k) ||
  /^oem_([1-8]|102|plus|comma|minus|period)$/.test(k) ||
  NAMED_KEYS.includes(k);

const normalizePart = (part) => {
  const tokens = part.trim().toLowerCase().split('+');
  const key = tokens.pop();
  return [...tokens.sort(), key].join('+');
};
const normalizeKey = (key) => key.trim().split(/\s+/).map(normalizePart).join(' ');
const normalizeWhen = (when = '') => when.replace(/\s+/g, ' ').trim();

// Excludes the editor only while wisp owns the keyboard (any non-insert mode).
const WISP_GUARD = '!(editorTextFocus && wisp.mode != insert)';

// Deliberate overlaps with wisp-vscode: transient editor overlays that ctrl+[ should close
// even in wisp normal mode, matching VS Code's own Escape behaviour. Verify in the spike.
const SHADOW_ALLOWLIST = new Set([
  'ctrl+[ closeFindWidget',
  'ctrl+[ hideSuggestWidget',
  'ctrl+[ closeParameterHints',
  'ctrl+[ closeReferenceSearch',
]);

test('every key is written in canonical, parseable form', () => {
  for (const { key } of bindings) {
    const parts = key.split(' ');
    assert.ok(parts.length <= 2, `${key}: at most one chord`);
    for (const part of parts) {
      const tokens = part.split('+');
      const k = tokens.pop();
      assert.ok(isValidKey(k), `${key}: "${k}" is not a VS Code key (use lowercase; shifted symbols as shift+<base>)`);
      for (const mod of tokens) assert.ok(MODIFIERS.includes(mod), `${key}: unknown modifier ${mod}`);
    }
  }
});

test('no two bindings share a key and when clause', () => {
  const seen = new Map();
  for (const b of bindings) {
    const id = `${normalizeKey(b.key)} | ${normalizeWhen(b.when)}`;
    assert.ok(!seen.has(id), `${b.command} duplicates ${seen.get(id)} on ${id}`);
    seen.set(id, b.command);
  }
});

test('commands are plain IDs, never removals', () => {
  for (const { key, command } of bindings) {
    assert.match(command, /^[a-z][\w.]*$/i, `${key}: ${command}`);
  }
});

test('no binding shadows wisp-vscode unless guarded or allowlisted', () => {
  const wispKeys = new Set(wispBindings.map((b) => normalizePart(b.key)));
  const used = new Set();
  for (const b of bindings) {
    const first = normalizeKey(b.key).split(' ')[0];
    if (!wispKeys.has(first)) continue;
    const id = `${b.key} ${b.command}`;
    if (SHADOW_ALLOWLIST.has(id)) {
      used.add(id);
      continue;
    }
    assert.ok((b.when ?? '').includes(WISP_GUARD), `${id} shadows wisp-vscode; add "${WISP_GUARD}" or allowlist it`);
  }
  for (const id of SHADOW_ALLOWLIST) assert.ok(used.has(id), `stale allowlist entry: ${id}`);
});

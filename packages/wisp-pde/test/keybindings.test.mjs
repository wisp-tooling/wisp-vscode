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
const whenTerms = (when = '') => when.split('&&').map((term) => term.trim());

// Keeps a binding off the editor entirely; required when wisp owns the key in insert mode too.
const EDITOR_GUARD = '!editorTextFocus';
// Keeps a binding off the editor only while wisp owns the keyboard (any non-insert mode).
const WISP_GUARD = '!(editorTextFocus && wisp.mode != insert)';
const WISP_NON_INSERT = 'wisp.mode != insert';

// Deliberate overlaps with wisp-vscode: editor overlays that ctrl+[ closes, matching VS Code's
// own Escape. Each maps to the context key wisp-vscode must exclude so the two never both match.
const SHADOW_ALLOWLIST = new Map([
  ['ctrl+[ closeFindWidget', 'findWidgetVisible'],
  ['ctrl+[ hideSuggestWidget', 'suggestWidgetVisible'],
  ['ctrl+[ closeParameterHints', 'parameterHintsVisible'],
  ['ctrl+[ closeReferenceSearch', 'referenceSearchVisible'],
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

// A leader chord may route by context (e.g. chat vs editor), but the variants must never both
// match: one needs a term the other negates.
test('leader chords bound more than once have disjoint when clauses', () => {
  const byKey = new Map();
  for (const b of bindings) {
    const key = normalizeKey(b.key);
    if (!key.includes(' ')) continue;
    byKey.set(key, [...(byKey.get(key) ?? []), b]);
  }
  for (const [key, list] of byKey) {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = whenTerms(list[i].when);
        const b = whenTerms(list[j].when);
        const disjoint = a.some((t) => (t.startsWith('!') ? b.includes(t.slice(1)) : b.includes(`!${t}`)));
        assert.ok(disjoint, `${key}: ${list[i].command} and ${list[j].command} can both match`);
      }
    }
  }
});

test('no binding shadows wisp-vscode unless guarded or allowlisted', () => {
  const wispByKey = new Map();
  for (const b of wispBindings) {
    const key = normalizePart(b.key);
    wispByKey.set(key, [...(wispByKey.get(key) ?? []), b]);
  }
  const used = new Set();
  for (const b of bindings) {
    const first = normalizeKey(b.key).split(' ')[0];
    const wisp = wispByKey.get(first);
    if (!wisp) continue;
    const id = `${b.key} ${b.command}`;
    const widget = SHADOW_ALLOWLIST.get(id);
    if (widget) {
      used.add(id);
      for (const w of wisp) {
        assert.ok(whenTerms(w.when).includes(`!${widget}`), `${id}: wisp-vscode ${w.key} must exclude ${widget}`);
      }
      continue;
    }
    const terms = whenTerms(b.when);
    const wispInInsert = wisp.some((w) => !whenTerms(w.when).includes(WISP_NON_INSERT));
    const guarded =
      terms.includes(EDITOR_GUARD) || (!wispInInsert && normalizeWhen(b.when).includes(WISP_GUARD));
    const need = wispInInsert ? `"${EDITOR_GUARD}"` : `"${EDITOR_GUARD}" or "${WISP_GUARD}"`;
    assert.ok(guarded, `${id} shadows wisp-vscode; add ${need} or allowlist it`);
  }
  for (const id of SHADOW_ALLOWLIST.keys()) assert.ok(used.has(id), `stale allowlist entry: ${id}`);
});

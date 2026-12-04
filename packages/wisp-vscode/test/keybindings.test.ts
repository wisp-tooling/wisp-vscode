import { describe, expect, test } from 'vitest'
import pkg from '../package.json' with { type: 'json' }

type Keybinding = { key: string; args?: string; command?: string; when?: string }

const keybindings = (pkg.contributes?.keybindings ?? []) as Keybinding[]

const WIDGET_CONTEXT_KEYS = ['suggestWidgetVisible', 'parameterHintsVisible', 'findWidgetVisible', 'referenceSearchVisible']

function has(key: string, args: string): boolean {
  return keybindings.some((k) => k.key === key && k.args === args)
}

function whenTerms(when = ''): string[] {
  return when.split('&&').map((term) => term.trim())
}

describe('extension keybindings', () => {
  test('captures g r sequence input', () => {
    expect(has('g', 'g')).toBe(true)
    expect(has('r', 'r')).toBe(true)
  })

  test('captures long word motion keys', () => {
    expect(has('shift+w', 'W')).toBe(true)
    expect(has('shift+b', 'B')).toBe(true)
    expect(has('shift+e', 'E')).toBe(true)
  })

  test('captures page movement keys', () => {
    expect(has('ctrl+u', 'ctrl-u')).toBe(true)
    expect(has('ctrl+d', 'ctrl-d')).toBe(true)
  })

  test('captures helix delegate keys', () => {
    expect(has('=', '=')).toBe(true)
    expect(has('shift+j', 'J')).toBe(true)
    expect(has('alt+o', 'alt-o')).toBe(true)
    expect(has('alt+i', 'alt-i')).toBe(true)
    expect(has('alt+up', 'alt-up')).toBe(false)
    expect(has('alt+down', 'alt-down')).toBe(false)
    expect(has('ctrl+o', 'ctrl-o')).toBe(true)
    expect(has('ctrl+i', 'ctrl-i')).toBe(true)
    expect(has('ctrl+c', 'ctrl-c')).toBe(true)
  })

  test('captures helix selection and case keys', () => {
    expect(has('shift+`', '~')).toBe(true)
    expect(has('`', '`')).toBe(true)
    expect(has('alt+`', 'alt-`')).toBe(true)
    expect(has('alt+d', 'alt-d')).toBe(true)
    expect(has('alt+c', 'alt-c')).toBe(true)
    expect(has('shift+c', 'C')).toBe(true)
    expect(has('alt+shift+c', 'alt-C')).toBe(true)
    expect(has('shift+x', 'X')).toBe(true)
    expect(has('alt+x', 'alt-x')).toBe(true)
    expect(has('alt+s', 'alt-s')).toBe(true)
    expect(has('shift+-', '_')).toBe(true)
    expect(has('alt+;', 'alt-;')).toBe(true)
    expect(has('alt+shift+;', 'alt-:')).toBe(true)
    expect(has('alt+,', 'alt-,')).toBe(true)
    expect(has('shift+9', '(')).toBe(true)
    expect(has('shift+0', ')')).toBe(true)
    expect(has('alt+-', 'alt-minus')).toBe(true)
  })

  test('captures helix increment keys', () => {
    expect(has('ctrl+a', 'ctrl-a')).toBe(true)
    expect(has('ctrl+x', 'ctrl-x')).toBe(true)
  })

  test('captures helix regex selection keys', () => {
    expect(has('shift+s', 'S')).toBe(true)
    expect(has('shift+k', 'K')).toBe(true)
    expect(has('alt+shift+k', 'alt-K')).toBe(true)
    expect(has('shift+7', '&')).toBe(true)
  })

  test('captures search keys', () => {
    expect(has('/', '/')).toBe(true)
    expect(has('shift+/', '?')).toBe(true)
    expect(has('shift+8', '*')).toBe(true)
    expect(has('s', 's')).toBe(true)
    expect(has('n', 'n')).toBe(true)
    expect(has('shift+n', 'N')).toBe(true)
  })

  test('captures escape parity, command prefix, and selection collapse keys', () => {
    expect(has('ctrl+[', 'ctrl-[')).toBe(true)
    expect(has(';', ';')).toBe(true)
    expect(has('shift+;', ':')).toBe(true)
    expect(has('q', 'q')).toBe(true)
    expect(has('shift+q', 'Q')).toBe(true)
    expect(has('shift+w', 'W')).toBe(true)
    expect(has('shift+r', 'R')).toBe(true)
    expect(has('shift+i', 'I')).toBe(true)
    expect(has('shift+a', 'A')).toBe(true)
    expect(has('shift+o', 'O')).toBe(true)
    expect(has('f', 'f')).toBe(true)
    expect(has('shift+f', 'F')).toBe(true)
    expect(has('t', 't')).toBe(true)
    expect(has('shift+t', 'T')).toBe(true)
    expect(has('enter', 'enter')).toBe(true)
    expect(has('a', 'a')).toBe(true)
    expect(has('shift+1', '!')).toBe(true)
    expect(has(',', ',')).toBe(true)
  })

  test('every printable key is captured outside insert mode, so none types text', () => {
    const plain = [...'abcdefghijklmnopqrstuvwxyz0123456789', '-', '=', '[', ']', '\\', ';', "'", ',', '.', '/', '`', 'space']
    const captured = new Set(keybindings.filter((k) => k.command === 'wisp-vscode.key' && whenTerms(k.when).includes('wisp.mode != insert')).map((k) => k.key))
    expect([...plain, ...plain.map((key) => `shift+${key}`)].filter((key) => !captured.has(key))).toEqual([])
  })

  test('escape and ctrl+[ yield to open editor widgets in every mode', () => {
    for (const key of ['escape', 'ctrl+[']) {
      const bindings = keybindings.filter((k) => k.key === key && k.command?.startsWith('wisp-vscode.'))
      expect(bindings).toHaveLength(1)
      const terms = whenTerms(bindings[0]?.when)
      expect(terms).toContain('editorTextFocus')
      for (const widget of WIDGET_CONTEXT_KEYS) expect(terms).toContain(`!${widget}`)
      expect(terms.some((term) => term.includes('wisp.mode'))).toBe(false)
    }
  })

  // ctrl+[ is Escape to a terminal, so it closes the same editor widgets Escape does.
  test('ctrl+[ closes each editor widget wisp yields to', () => {
    const closers = keybindings.filter((k) => k.key === 'ctrl+[' && !k.command?.startsWith('wisp-vscode.'))
    for (const widget of WIDGET_CONTEXT_KEYS) {
      expect(closers.some((k) => whenTerms(k.when).includes(widget))).toBe(true)
    }
  })

  test('keys have no surrounding whitespace', () => {
    for (const { key } of keybindings) expect(key).toBe(key.trim())
  })

  test('captures every jump label alphabet key', () => {
    for (const key of 'asdfghjklqwertyuiopzxcvbnm') {
      expect(has(key, key)).toBe(true)
    }
  })
})

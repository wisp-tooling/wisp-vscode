import { describe, expect, test } from 'vitest'
import { prefixHints } from '../src/core/prefixes.js'

describe('prefix hints', () => {
  test('g prefix exposes ordered goto commands', () => {
    expect(prefixHints(['g']).map((hint) => hint.key)).toEqual(['g', 'e', 'h', 'l', 's', 'd', 'y', 'r', 'i', 't', 'c', 'b', 'a', 'n', 'p', '.', 'w'])
  })

  test('space prefix exposes picker commands', () => {
    const keys = prefixHints(['space']).map((hint) => hint.key)
    expect(keys).toContain('?')
    expect(keys).toContain('/')
    expect(keys).toContain('d')
    expect(keys).toContain('s')
    expect(keys).toContain('y')
    expect(keys).toContain('p')
  })

  test('colon prefix exposes Helix command-mode file commands', () => {
    const keys = prefixHints([':']).map((hint) => hint.key)
    expect(keys).toEqual(expect.arrayContaining(['w', 'w!', 'wa', 'wa!', 'q', 'q!', 'qa', 'qa!', 'wq', 'wq!', 'wqa', 'wqa!']))
  })

  test('match prefix exposes nested surround hints', () => {
    expect(prefixHints(['m']).map((hint) => hint.key)).toContain('s')
    expect(prefixHints(['m', 's']).map((hint) => hint.key)).toContain('(')
  })

  test('space w exposes Helix window mode hints', () => {
    expect(prefixHints(['space']).map((hint) => hint.key)).toContain('w')
    expect(prefixHints(['space', 'w']).map((hint) => hint.key)).toEqual(['w', 's', 'v', 't', 'q', 'o', 'h', 'j', 'k', 'l', 'H', 'J', 'K', 'L'])
  })

  test('[ and ] expose add-newline hints for a typed space', () => {
    expect(prefixHints(['[']).map((hint) => hint.key)).toContain('space')
    expect(prefixHints([']']).map((hint) => hint.key)).toContain('space')
  })

  test('replace surround exposes target delimiter hints after source delimiter', () => {
    expect(prefixHints(['m', 'r', '(']).map((hint) => hint.key)).toContain('[')
  })

  test('unknown prefix has no hints', () => {
    expect(prefixHints(['unknown'])).toEqual([])
  })
})

import { describe, expect, test } from 'vitest'
import { changedSpan } from '../src/core/diff.js'

function apply(prev: string, next: string): string {
  const change = changedSpan(prev, next)
  if (!change) return prev
  return prev.slice(0, change.start) + change.text + prev.slice(change.end)
}

describe('changedSpan', () => {
  test('equal text has no change', () => {
    expect(changedSpan('abc', 'abc')).toBeUndefined()
  })

  test('limits a middle insert, delete and replace to the changed span', () => {
    expect(changedSpan('one two', 'one big two')).toEqual({ start: 4, end: 4, text: 'big ' })
    expect(changedSpan('one big two', 'one two')).toEqual({ start: 4, end: 8, text: '' })
    expect(changedSpan('one two six', 'one TWO six')).toEqual({ start: 4, end: 7, text: 'TWO' })
  })

  test('handles edits at the start and end', () => {
    expect(changedSpan('abc', 'xabc')).toEqual({ start: 0, end: 0, text: 'x' })
    expect(changedSpan('abc', 'abcx')).toEqual({ start: 3, end: 3, text: 'x' })
    expect(changedSpan('abc', '')).toEqual({ start: 0, end: 3, text: '' })
  })

  test('prefix and suffix never overlap on repeated characters', () => {
    expect(changedSpan('aaa', 'aaaa')).toEqual({ start: 3, end: 3, text: 'a' })
    expect(changedSpan('aaaa', 'aa')).toEqual({ start: 2, end: 4, text: '' })
  })

  test('never splits CRLF or surrogate pairs', () => {
    const crlf = changedSpan('a\r\nb', 'a\r\r\nb')!
    expect(crlf.start === 2 || crlf.start === 3).toBe(false)
    expect(changedSpan('a\r\nb', 'a\nb')).toEqual({ start: 1, end: 3, text: '\n' })
    const emoji = changedSpan('x\u{1F600}y', 'x\u{1F601}y')!
    expect(emoji).toEqual({ start: 1, end: 3, text: '\u{1F601}' })
  })

  test('applying the change always reproduces next', () => {
    const samples = ['', 'a', 'abc', 'a\r\nb\r\n', '\r\n\r\n', 'x\u{1F600}y', 'aaaa', 'one\ntwo\nthree\n']
    for (const prev of samples) {
      for (const next of samples) expect(apply(prev, next)).toBe(next)
    }
  })
})

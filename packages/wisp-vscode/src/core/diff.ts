export type TextChange = {
  start: number
  end: number
  text: string
}

// Never cut between \r\n or inside a surrogate pair: VS Code cannot address those offsets.
function isLeadUnit(code: number): boolean {
  return code === 13 || (code >= 0xd800 && code <= 0xdbff)
}

function isTrailUnit(code: number): boolean {
  return code === 10 || (code >= 0xdc00 && code <= 0xdfff)
}

/** Smallest single replacement that turns `prev` into `next`, or undefined when equal. */
export function changedSpan(prev: string, next: string): TextChange | undefined {
  if (prev === next) return undefined
  const shorter = Math.min(prev.length, next.length)

  let prefix = 0
  while (prefix < shorter && prev.charCodeAt(prefix) === next.charCodeAt(prefix)) prefix++
  while (prefix > 0 && isLeadUnit(prev.charCodeAt(prefix - 1))) prefix--

  let suffix = 0
  const maxSuffix = shorter - prefix
  while (suffix < maxSuffix && prev.charCodeAt(prev.length - 1 - suffix) === next.charCodeAt(next.length - 1 - suffix)) suffix++
  while (suffix > 0 && isTrailUnit(prev.charCodeAt(prev.length - suffix))) suffix--

  return { start: prefix, end: prev.length - suffix, text: next.slice(prefix, next.length - suffix) }
}

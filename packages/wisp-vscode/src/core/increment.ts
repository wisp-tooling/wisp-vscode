// Ports of Helix's helix-core/src/increment: the whole selected text must be one integer
// or one date/time, otherwise nothing changes.

const SEPARATOR = '_'
const I128_MAX = (1n << 127n) - 1n
const I128_MIN = -(1n << 127n)
const U128_MAX = (1n << 128n) - 1n

function saturate(value: bigint): bigint {
  return value > I128_MAX ? I128_MAX : value < I128_MIN ? I128_MIN : value
}

// Rust `{:0width$}`: the sign counts toward the width, zeros go after it.
function zeroPad(value: bigint, width: number, radix: number): string {
  const negative = value < 0n
  const sign = negative ? '-' : ''
  return sign + (negative ? -value : value).toString(radix).padStart(Math.max(0, width - sign.length), '0')
}

// Helix increment::integer. Bases 2 (0b), 8 (0o), 10 and 16 (0x); `_` separators; only
// base 10 goes negative. Separator handling copies Helix, quirks included.
export function incrementInteger(selected: string, amount: number): string | undefined {
  if (selected === '' || selected.endsWith(SEPARATOR) || selected.startsWith(SEPARATOR)) return undefined
  const radix = selected.startsWith('0x') ? 16 : selected.startsWith('0o') ? 8 : selected.startsWith('0b') ? 2 : 10
  const separators: number[] = []
  ;[...selected].reverse().forEach((ch, i) => {
    if (ch === SEPARATOR) separators.push(i)
  })
  const word = [...selected].filter((ch) => ch !== SEPARATOR).join('')
  const step = BigInt(amount)

  let newText: string
  if (radix === 10) {
    if (!/^[+-]?\d+$/.test(word)) return undefined
    const value = BigInt(word)
    if (value > I128_MAX || value < I128_MIN) return undefined
    const newValue = saturate(value + step)
    const signDelta = value < 0n && newValue >= 0n ? -1 : value >= 0n && newValue < 0n ? 1 : 0
    const width = word.length + signDelta - separators.length
    newText = word.startsWith('0') || word.startsWith('-0') ? zeroPad(newValue, width, 10) : newValue.toString()
  } else {
    const digits = word.slice(2)
    const valid = radix === 16 ? /^\+?[0-9a-fA-F]+$/ : radix === 8 ? /^\+?[0-7]+$/ : /^\+?[01]+$/
    if (!valid.test(digits)) return undefined
    const unsigned = BigInt(`0${radix === 16 ? 'x' : radix === 8 ? 'o' : 'b'}${digits.replace('+', '')}`)
    if (unsigned > U128_MAX) return undefined
    // Rust `as i128` wraps.
    const signed = BigInt.asIntN(128, unsigned)
    let newValue = saturate(signed + step)
    if (newValue < 0n) newValue = 0n
    const width = selected.length - 2 - separators.length
    if (radix === 16) {
      const lower = [...digits].filter((ch) => /[a-z]/.test(ch)).length
      const upper = [...digits].filter((ch) => /[A-Z]/.test(ch)).length
      const hex = zeroPad(newValue, width, 16)
      newText = `0x${upper > lower ? hex.toUpperCase() : hex}`
    } else {
      newText = `${radix === 8 ? '0o' : '0b'}${zeroPad(newValue, width, radix)}`
    }
  }

  for (const rtl of separators) {
    if (rtl < newText.length) {
      const index = newText.length - rtl
      if (index > 0) newText = newText.slice(0, index) + SEPARATOR + newText.slice(index)
    }
  }

  if (newText.length > selected.length && separators.length > 0) {
    const spacing = separators.length >= 2 ? separators[separators.length - 1]! - separators[separators.length - 2]! - 1 : separators[0]!
    const prefixLength = radix === 10 ? 0 : 2
    let index = newText.indexOf(SEPARATOR)
    if (index >= 0 && spacing > 0) {
      while (index - prefixLength > spacing) {
        index -= spacing
        newText = newText.slice(0, index) + SEPARATOR + newText.slice(index)
      }
    }
  }

  return newText
}

type Spec = 'Y' | 'm' | 'd' | 'a' | 'b' | 'H' | 'M' | 'S' | '-I' | 'P' | 'p'
type Token = { literal: string } | { spec: Spec }

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const SPEC_REGEX: Record<Spec, string> = {
  Y: '\\d{4}',
  m: '[0-1]\\d',
  d: '[0-3]\\d',
  a: WEEKDAYS.join('|'),
  b: MONTHS.join('|'),
  H: '[0-2]\\d',
  M: '[0-5]\\d',
  S: '[0-5]\\d',
  '-I': '1?\\d',
  P: 'am|pm',
  p: 'AM|PM',
}

// Helix's date_time FORMATS, in its order: the first that parses wins.
const FORMATS = [
  '%Y-%m-%d %H:%M:%S',
  '%Y/%m/%d %H:%M:%S',
  '%Y-%m-%d %H:%M',
  '%Y/%m/%d %H:%M',
  '%Y-%m-%d',
  '%Y/%m/%d',
  '%a %b %d %Y',
  '%d-%b-%Y',
  '%Y %b %d',
  '%b %d, %Y',
  '%-I:%M:%S %P',
  '%-I:%M %P',
  '%-I:%M:%S %p',
  '%-I:%M %p',
  '%H:%M:%S',
  '%H:%M',
].map((format) => {
  const tokens: Token[] = []
  for (const part of format.split(/(%-?[A-Za-z])/)) {
    if (part.startsWith('%')) tokens.push({ spec: part.slice(1) as Spec })
    else if (part !== '') tokens.push({ literal: part })
  }
  const source = tokens.map((t) => ('spec' in t ? `(${SPEC_REGEX[t.spec]})` : t.literal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('')
  const specs = tokens.flatMap((t) => ('spec' in t ? [t.spec] : []))
  return { tokens, regex: new RegExp(`^${source}$`), hasDate: specs.some((s) => 'Ymdab'.includes(s)), hasTime: specs.some((s) => ['H', 'M', 'S', '-I'].includes(s)) }
})

// Days since 1970-01-01 in the proleptic Gregorian calendar (Howard Hinnant's algorithm).
function daysFromCivil(year: number, month: number, day: number): number {
  const y = month <= 2 ? year - 1 : year
  const era = Math.floor(y / 400)
  const yoe = y - era * 400
  const doy = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + day - 1
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy - 719468
}

function civilFromDays(days: number): { year: number; month: number; day: number } {
  const z = days + 719468
  const era = Math.floor(z / 146097)
  const doe = z - era * 146097
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365)
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100))
  const mp = Math.floor((5 * doy + 2) / 153)
  const month = mp + (mp < 10 ? 3 : -9)
  return { year: yoe + era * 400 + (month <= 2 ? 1 : 0), month, day: doy - Math.floor((153 * mp + 2) / 5) + 1 }
}

function weekday(days: number): number {
  return (((days + 4) % 7) + 7) % 7
}

function pad(value: number, width: number): string {
  return String(value).padStart(width, '0')
}

// chrono's %Y: zero-padded to four digits, signed outside 0..=9999.
function formatYear(year: number): string {
  return year < 0 ? `-${pad(-year, 4)}` : year > 9999 ? `+${year}` : pad(year, 4)
}

// Helix increment::date_time. A date moves by days; a date-time or time by minutes, and a
// time alone wraps around midnight. Parsing rejects impossible dates, like chrono.
export function incrementDateTime(selected: string, amount: number): string | undefined {
  if (selected === '') return undefined
  for (const format of FORMATS) {
    const match = format.regex.exec(selected)
    if (!match) continue
    let year = 1970
    let month = 1
    let day = 1
    let weekdayName: string | undefined
    let hour = 0
    let hour12: number | undefined
    let pm = false
    let minute = 0
    let second = 0
    let group = 1
    for (const token of format.tokens) {
      if (!('spec' in token)) continue
      const value = match[group++]!
      switch (token.spec) {
        case 'Y': year = Number(value); break
        case 'm': month = Number(value); break
        case 'd': day = Number(value); break
        case 'a': weekdayName = value; break
        case 'b': month = MONTHS.indexOf(value) + 1; break
        case 'H': hour = Number(value); break
        case 'M': minute = Number(value); break
        case 'S': second = Number(value); break
        case '-I': hour12 = Number(value); break
        case 'P': case 'p': pm = value.toLowerCase() === 'pm'; break
      }
    }
    if (hour12 !== undefined) {
      if (hour12 < 1 || hour12 > 12) continue
      hour = (hour12 % 12) + (pm ? 12 : 0)
    }
    if (hour > 23) continue
    let days = 0
    if (format.hasDate) {
      if (month < 1 || month > 12 || day < 1) continue
      days = daysFromCivil(year, month, day)
      if (civilFromDays(days).month !== month) continue
      if (weekdayName !== undefined && WEEKDAYS[weekday(days)] !== weekdayName) continue
    }

    if (format.hasDate && !format.hasTime) {
      days += amount
    } else {
      const minutes = (format.hasDate ? days * 1440 : 0) + hour * 60 + minute + amount
      const minuteOfDay = ((minutes % 1440) + 1440) % 1440
      days = format.hasDate ? Math.floor(minutes / 1440) : 0
      hour = Math.floor(minuteOfDay / 60)
      minute = minuteOfDay % 60
    }
    const date = civilFromDays(days)
    return format.tokens
      .map((token) => {
        if (!('spec' in token)) return token.literal
        switch (token.spec) {
          case 'Y': return formatYear(date.year)
          case 'm': return pad(date.month, 2)
          case 'd': return pad(date.day, 2)
          case 'a': return WEEKDAYS[weekday(days)]!
          case 'b': return MONTHS[date.month - 1]!
          case 'H': return pad(hour, 2)
          case 'M': return pad(minute, 2)
          case 'S': return pad(second, 2)
          case '-I': return String(hour % 12 === 0 ? 12 : hour % 12)
          case 'P': return hour >= 12 ? 'pm' : 'am'
          case 'p': return hour >= 12 ? 'PM' : 'AM'
        }
      })
      .join('')
  }
  return undefined
}

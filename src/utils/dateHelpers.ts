import { format, parseISO, isToday, isYesterday, isValid, subDays, startOfMonth } from 'date-fns'

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/
const NO_DATA_LOOKBACK_DAYS = 365
const PRE_SIGNUP_BACKFILL_DAYS = 30

// Local-timezone key: an entry at 00:30 IST belongs to that IST day, not the previous UTC day
export function toDateKey(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function todayKey(): string {
  return toDateKey(new Date())
}

function isDateKey(key: string): boolean {
  if (!DATE_KEY_RE.test(key)) return false
  const parsed = parseISO(key)
  // Round-trip rejects overflow dates such as 2026-02-30
  return isValid(parsed) && toDateKey(parsed) === key
}

// New users may want to record the days just before signing up, so the bound reaches 30 days
// before createdAt. createdAt can be missing or later than real data (profile recreated,
// fallback to "now"), so the earliest log or weigh-in also counts. Nothing at all → one year back.
export function backfillMinDate(
  createdAt: Date | null | undefined,
  logDates: string[],
  weightDates: string[]
): string {
  const candidates = [...logDates, ...weightDates].filter(isDateKey)
  if (createdAt && isValid(createdAt)) {
    candidates.push(toDateKey(subDays(createdAt, PRE_SIGNUP_BACKFILL_DAYS)))
  }
  if (candidates.length === 0) return toDateKey(subDays(new Date(), NO_DATA_LOOKBACK_DAYS))
  return candidates.reduce((min, d) => (d < min ? d : min))
}

// A loggable date is a real calendar day between minDate and today (inclusive)
export function isValidLogDate(key: string, minDate: string): boolean {
  return isDateKey(key) && key >= minDate && key <= todayKey()
}

// History's ?date= focus: a valid backfill date, otherwise null so the page behaves as today
export function resolveFocusDate(param: string | null, minDate: string): string | null {
  return param !== null && isValidLogDate(param, minDate) ? param : null
}

export function calendarMonthFor(focusDate: string | null): Date {
  return startOfMonth(focusDate ? parseISO(focusDate) : new Date())
}

export function formatDateDisplay(dateStr: string): string {
  const date = parseISO(dateStr)
  if (isToday(date)) return 'Today'
  if (isYesterday(date)) return 'Yesterday'
  return format(date, 'EEEE, MMM d')
}

export function formatDateShort(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d')
}

export function formatDateFull(dateStr: string): string {
  return format(parseISO(dateStr), 'EEEE, MMMM d, yyyy')
}

export function getDaysAgo(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return format(date, 'yyyy-MM-dd')
}

export function getDatesBetween(start: string, end: string): string[] {
  const dates: string[] = []
  const current = parseISO(start)
  const endDate = parseISO(end)
  while (current <= endDate) {
    dates.push(format(current, 'yyyy-MM-dd'))
    current.setDate(current.getDate() + 1)
  }
  return dates
}

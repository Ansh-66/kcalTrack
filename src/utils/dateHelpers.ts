import { format, parse, parseISO, isToday, isYesterday, isValid } from 'date-fns'

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/

// Local-timezone key: an entry at 00:30 IST belongs to that IST day, not the previous UTC day
export function toDateKey(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function todayKey(): string {
  return toDateKey(new Date())
}

// A loggable date is a real calendar day between account creation and today (inclusive)
export function isValidLogDate(key: string, createdAt: Date): boolean {
  if (!DATE_KEY_RE.test(key)) return false
  const parsed = parse(key, 'yyyy-MM-dd', new Date())
  // Round-trip rejects overflow dates such as 2026-02-30
  if (!isValid(parsed) || toDateKey(parsed) !== key) return false
  return key >= toDateKey(createdAt) && key <= todayKey()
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

export function formatHeaderDate(): string {
  return format(new Date(), "'Today,' MMM d")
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

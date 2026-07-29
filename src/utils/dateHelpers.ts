import { format, parseISO, isToday, isYesterday } from 'date-fns'

export function todayString(): string {
  return format(new Date(), 'yyyy-MM-dd')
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

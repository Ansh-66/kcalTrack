import type { DailyLog, DayTargets, LogItem, MealKey } from '../types'
import { MEAL_KEYS } from '../types'

export const EARLIER_ENTRIES_NAME = 'Earlier entries'

function isNum(n: unknown): n is number {
  return typeof n === 'number' && Number.isFinite(n)
}

// Fallback chain: stored snapshot → reconstructed from stored deficit (profile at write time)
// → current profile. Keeps old days stable when the user changes their goal later.
export function goalFor(log: DailyLog, profileGoalKcal: number): number {
  if (isNum(log.goalKcal)) return log.goalKcal
  if (isNum(log.total) && isNum(log.deficitMax)) return log.total + log.deficitMax
  return profileGoalKcal
}

export function bmrFor(log: DailyLog, profileBmrKcal: number): number {
  if (isNum(log.bmrKcal)) return log.bmrKcal
  if (isNum(log.total) && isNum(log.deficitBMR)) return log.total + log.deficitBMR
  return profileBmrKcal
}

export function goalDeficitFor(log: DailyLog, profileGoalKcal: number): number {
  return goalFor(log, profileGoalKcal) - log.total
}

export function bmrDeficitFor(log: DailyLog, profileBmrKcal: number): number {
  return bmrFor(log, profileBmrKcal) - log.total
}

// Old documents have a meal total but no items: surface it as one removable row
export function itemsForMeal(log: DailyLog | undefined, meal: MealKey): LogItem[] {
  if (!log) return []
  const stored = log.items?.[meal]
  if (stored) return stored
  if (log[meal] > 0) return [{ id: `earlier-${meal}`, name: EARLIER_ENTRIES_NAME, kcal: log[meal] }]
  return []
}

function emptyLog(date: string): DailyLog {
  return {
    date,
    coffee: 0,
    breakfast: 0,
    lunch: 0,
    snacks: 0,
    dinner: 0,
    others: 0,
    total: 0,
    deficitBMR: 0,
    deficitMax: 0,
    updatedAt: new Date(),
  }
}

// Builds the full day document after replacing one meal's items.
// Meals with stored items are re-summed; legacy meals without items keep their total.
export function applyMealItems(
  base: DailyLog | undefined,
  date: string,
  meal: MealKey,
  mealItems: LogItem[],
  profile: DayTargets
): DailyLog {
  const start = base ?? emptyLog(date)
  const goalKcal = base ? goalFor(base, profile.dailyGoalKcal) : profile.dailyGoalKcal
  const bmrKcal = base ? bmrFor(base, profile.bmrKcal) : profile.bmrKcal
  const items: Partial<Record<MealKey, LogItem[]>> = { ...start.items, [meal]: mealItems }

  const next: DailyLog = { ...start, date, items, goalKcal, bmrKcal, updatedAt: new Date() }
  for (const m of MEAL_KEYS) {
    const list = items[m]
    if (list) next[m] = list.reduce((sum, it) => sum + it.kcal, 0)
  }
  next.total = MEAL_KEYS.reduce((sum, m) => sum + next[m], 0)
  next.deficitBMR = bmrKcal - next.total
  next.deficitMax = goalKcal - next.total
  return next
}

export function mergeLog(
  logs: Record<string, DailyLog>,
  log: DailyLog
): Record<string, DailyLog> {
  return { ...logs, [log.date]: log }
}

// Newest first, matching the order the old 90-document query returned
export function sortLogsDesc(logs: Record<string, DailyLog>): DailyLog[] {
  return Object.values(logs).sort((a, b) => b.date.localeCompare(a.date))
}

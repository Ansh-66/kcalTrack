import { differenceInCalendarDays, parseISO, subDays, format } from 'date-fns'
import type { DailyLog, WeightLog, UserProfile } from '../types'

const KCAL_PER_KG = 7700
const MIN_DAILY_KCAL = 1200
const WINDOW_DAYS = 28 // only weigh-ins from the recent window count
const MIN_SPAN_DAYS = 7 // need a real gap between first & last weigh-in
const MIN_INTAKE_DAYS = 5 // need enough logged days to trust the average intake
const SUGGESTION_THRESHOLD = 75 // ignore trivial goal changes to avoid nagging

export interface AdaptiveGoal {
  estimatedTdee: number // measured maintenance calories
  expectedTdee: number // formula-based TDEE from the profile
  suggestedGoalKcal: number
  currentGoalKcal: number
  weightChangeKg: number
  windowDays: number
  intakeDays: number
}

function round10(n: number): number {
  return Math.round(n / 10) * 10
}

// Infers real maintenance calories by comparing measured weight change against
// average logged intake, then suggests a daily goal that keeps the user on pace.
// Returns null when there isn't enough data or the change is too small to matter.
export function computeAdaptiveGoal(
  logs: DailyLog[],
  weightLogs: WeightLog[],
  profile: Pick<UserProfile, 'tdeeKcal' | 'bmrKcal' | 'goalPace' | 'dailyGoalKcal'>
): AdaptiveGoal | null {
  if (weightLogs.length < 2 || profile.bmrKcal <= 0) return null

  const sorted = [...weightLogs].sort((a, b) => a.date.localeCompare(b.date))
  const latest = sorted[sorted.length - 1]
  const windowStart = format(subDays(parseISO(latest.date), WINDOW_DAYS), 'yyyy-MM-dd')

  // Earliest weigh-in still inside the rolling window
  const earliest = sorted.find((w) => w.date >= windowStart)
  if (!earliest || earliest.date === latest.date) return null

  const spanDays = differenceInCalendarDays(parseISO(latest.date), parseISO(earliest.date))
  if (spanDays < MIN_SPAN_DAYS) return null

  // Average intake across logged days that fall within the measured span
  const intakeLogs = logs.filter(
    (l) => l.total > 0 && l.date >= earliest.date && l.date <= latest.date
  )
  if (intakeLogs.length < MIN_INTAKE_DAYS) return null
  const avgIntake = intakeLogs.reduce((s, l) => s + l.total, 0) / intakeLogs.length

  // Positive weight change = surplus → maintenance sits below intake, and vice versa
  const weightChangeKg = latest.weightKg - earliest.weightKg
  const dailyBalance = (weightChangeKg * KCAL_PER_KG) / spanDays
  const rawTdee = avgIntake - dailyBalance

  // Maintenance realistically can't fall below BMR or run wildly high — clamp to sane bounds
  const estimatedTdee = round10(Math.min(Math.max(rawTdee, profile.bmrKcal), profile.bmrKcal * 2.5))

  const dailyDeficit = Math.round((profile.goalPace * KCAL_PER_KG) / 7)
  const suggestedGoalKcal = Math.max(MIN_DAILY_KCAL, round10(estimatedTdee - dailyDeficit))

  if (Math.abs(suggestedGoalKcal - profile.dailyGoalKcal) < SUGGESTION_THRESHOLD) return null

  return {
    estimatedTdee,
    expectedTdee: profile.tdeeKcal,
    suggestedGoalKcal,
    currentGoalKcal: profile.dailyGoalKcal,
    weightChangeKg: parseFloat(weightChangeKg.toFixed(1)),
    windowDays: spanDays,
    intakeDays: intakeLogs.length,
  }
}

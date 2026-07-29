import type { DailyLog } from '../types'

export function calculateDeficit(goalKcal: number, totalKcal: number): number {
  return goalKcal - totalKcal
}

export function kcalToKg(kcal: number): number {
  return parseFloat((kcal / 7700).toFixed(3))
}

export function cumulativeDeficit(logs: DailyLog[]): number {
  return logs.reduce((sum, log) => sum + log.deficitMax, 0)
}

export function runningCumulativeDeficit(deficits: number[]): number[] {
  let running = 0
  return deficits.map((d) => (running += d))
}

export function remainingDeficit(currentWeightKg: number, targetWeightKg: number): number {
  return Math.max(0, (currentWeightKg - targetWeightKg) * 7700)
}

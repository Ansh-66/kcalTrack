import { calculateBMR, calculateTDEE } from './bmr'
import type { ActivityLevel, CalorieMethod } from '../types'

const KCAL_PER_KG = 7700
const MIN_DAILY_KCAL = 1200

export interface TargetInputs {
  currentWeightKg: number
  heightCm: number
  age: number
  gender: 'male' | 'female'
  activityLevel: ActivityLevel
  goalPace: number
  calorieMethod: CalorieMethod
  // Preserved as-is when the user picked a custom target
  currentGoalKcal: number
}

export interface ComputedTargets {
  bmrKcal: number
  tdeeKcal: number
  dailyGoalKcal: number
}

// Recomputes BMR/TDEE/daily goal from body metrics — used whenever the profile
// changes so an edit (e.g. new weight) actually moves the calorie target.
export function computeTargets(input: TargetInputs): ComputedTargets {
  const bmr = calculateBMR(input.currentWeightKg, input.heightCm, input.age, input.gender)
  const tdee = calculateTDEE(bmr, input.activityLevel)
  const dailyDeficit = Math.round((input.goalPace * KCAL_PER_KG) / 7)

  let dailyGoal: number
  if (input.calorieMethod === 'custom') {
    dailyGoal = input.currentGoalKcal
  } else if (input.calorieMethod === 'bmr') {
    dailyGoal = Math.max(MIN_DAILY_KCAL, bmr - dailyDeficit)
  } else {
    dailyGoal = Math.max(MIN_DAILY_KCAL, tdee - dailyDeficit)
  }

  return { bmrKcal: bmr, tdeeKcal: tdee, dailyGoalKcal: dailyGoal }
}

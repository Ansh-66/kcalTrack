export const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very_active: 1.725,
} as const

export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'male' | 'female'
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age
  return gender === 'male' ? Math.round(base + 5) : Math.round(base - 161)
}

export function calculateTDEE(
  bmr: number,
  activityLevel: keyof typeof activityMultipliers
): number {
  return Math.round(bmr * activityMultipliers[activityLevel])
}

export function calculateDailyGoal(tdee: number, goalPaceKgPerWeek: 0.5 | 1.0): number {
  const weeklyDeficit = goalPaceKgPerWeek * 7700
  const dailyDeficit = weeklyDeficit / 7
  const goal = Math.round(tdee - dailyDeficit)
  return Math.max(1200, goal)
}

export type MealKey = 'coffee' | 'breakfast' | 'lunch' | 'snacks' | 'dinner' | 'others'

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'very_active'

export type CalorieMethod = 'bmr' | 'tdee' | 'custom'

export interface UserProfile {
  uid: string
  name: string
  email: string
  age: number
  gender: 'male' | 'female'
  heightCm: number
  currentWeightKg: number
  targetWeightKg: number
  activityLevel: ActivityLevel
  goalPace: number
  calorieMethod: CalorieMethod
  dailyGoalKcal: number
  bmrKcal: number
  tdeeKcal: number
  notificationEnabled: boolean
  notificationTime: string | null
  onboardingComplete: boolean
  createdAt: Date
}

export interface LogItem {
  id: string
  name: string
  kcal: number
}

export interface DailyLog {
  date: string
  coffee: number
  breakfast: number
  lunch: number
  snacks: number
  dinner: number
  others: number
  total: number
  deficitBMR: number
  deficitMax: number
  updatedAt: Date
  // Goal snapshot taken when the day was first written; absent on older documents
  goalKcal?: number
  bmrKcal?: number
  // Source of truth for a meal's total when present; older documents only have totals
  items?: Partial<Record<MealKey, LogItem[]>>
}

export interface DayTargets {
  dailyGoalKcal: number
  bmrKcal: number
}

export interface WeightLog {
  date: string
  weightKg: number
  createdAt: Date
}

export interface CustomFood {
  id: string
  name: string
  kcal: number
  serving: string
  category: MealKey
  createdAt: Date
}

export interface FoodResult {
  id: string
  name: string
  kcal: number
  serving: string
  category?: string
  brand?: string
  source: 'custom' | 'ifct' | 'openfoodfacts' | 'nutritionix'
}

export const MEAL_LABELS: Record<MealKey, string> = {
  coffee: 'Coffee',
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  snacks: 'Snacks',
  dinner: 'Dinner',
  others: 'Others',
}

export const MEAL_EMOJIS: Record<MealKey, string> = {
  coffee: '☕',
  breakfast: '🍳',
  lunch: '🍽️',
  snacks: '🧃',
  dinner: '🍛',
  others: '🔣',
}

export const MEAL_KEYS: MealKey[] = ['coffee', 'breakfast', 'lunch', 'snacks', 'dinner', 'others']

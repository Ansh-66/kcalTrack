import { useCallback } from 'react'
import { useLogStore } from '../store/logStore'
import { useProfileStore } from '../store/profileStore'
import type { MealKey } from '../types'

export function useDailyLog() {
  const { todayLog, loading, updateMeal } = useLogStore()
  const { profile } = useProfileStore()

  const addToMeal = useCallback(
    async (meal: MealKey, additionalKcal: number) => {
      if (!profile) return
      const currentKcal = todayLog[meal]
      await updateMeal(meal, currentKcal + additionalKcal, {
        bmrKcal: profile.bmrKcal,
        dailyGoalKcal: profile.dailyGoalKcal,
      })
    },
    [todayLog, profile, updateMeal]
  )

  const setMeal = useCallback(
    async (meal: MealKey, kcal: number) => {
      if (!profile) return
      await updateMeal(meal, kcal, {
        bmrKcal: profile.bmrKcal,
        dailyGoalKcal: profile.dailyGoalKcal,
      })
    },
    [profile, updateMeal]
  )

  return { todayLog, loading, addToMeal, setMeal }
}

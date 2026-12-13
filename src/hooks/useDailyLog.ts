import { useCallback, useEffect } from 'react'
import { useLogStore } from '../store/logStore'
import { useProfileStore } from '../store/profileStore'
import type { DailyLog, LogItem, MealKey } from '../types'

interface UseDailyLogResult {
  log: DailyLog | undefined
  addItem: (meal: MealKey, item: LogItem) => Promise<void>
  removeItem: (meal: MealKey, id: string) => Promise<void>
}

export function useDailyLog(date: string): UseDailyLogResult {
  const log = useLogStore((s) => s.logs[date])
  const userId = useLogStore((s) => s.userId)
  const getOrLoadLog = useLogStore((s) => s.getOrLoadLog)
  const updateMealItems = useLogStore((s) => s.updateMealItems)
  const profile = useProfileStore((s) => s.profile)

  useEffect(() => {
    if (userId) void getOrLoadLog(date)
  }, [date, userId, getOrLoadLog])

  const addItem = useCallback(
    async (meal: MealKey, item: LogItem) => {
      if (!profile) return
      await updateMealItems(date, meal, (items) => [...items, item], profile)
    },
    [date, profile, updateMealItems]
  )

  const removeItem = useCallback(
    async (meal: MealKey, id: string) => {
      if (!profile) return
      await updateMealItems(date, meal, (items) => items.filter((i) => i.id !== id), profile)
    },
    [date, profile, updateMealItems]
  )

  return { log, addItem, removeItem }
}

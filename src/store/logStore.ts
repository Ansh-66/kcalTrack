import { create } from 'zustand'
import type { DailyLog, WeightLog, CustomFood, MealKey } from '../types'
import {
  fetchDailyLog,
  saveDailyLog,
  fetchRecentLogs,
  saveWeightLog,
  fetchWeightLogs,
  fetchCustomFoods,
  saveCustomFood,
} from '../services/firestoreService'
import { calculateDeficit } from '../utils/deficit'
import { todayString } from '../utils/dateHelpers'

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

const MEAL_KEYS: MealKey[] = ['coffee', 'breakfast', 'lunch', 'snacks', 'dinner', 'others']

interface LogState {
  todayLog: DailyLog
  recentLogs: DailyLog[]
  weightLogs: WeightLog[]
  customFoods: CustomFood[]
  loading: boolean
  userId: string | null

  initLog: (userId: string, profile: { bmrKcal: number; dailyGoalKcal: number }) => Promise<void>
  updateMeal: (
    meal: MealKey,
    kcal: number,
    profile: { bmrKcal: number; dailyGoalKcal: number }
  ) => Promise<void>
  logWeight: (kg: number, date: string) => Promise<void>
  fetchHistory: (days: number) => Promise<void>
  addCustomFood: (food: CustomFood) => Promise<void>
  fetchCustomFoods: () => Promise<void>
  clearLogs: () => void
}

export const useLogStore = create<LogState>((set, get) => ({
  todayLog: emptyLog(todayString()),
  recentLogs: [],
  weightLogs: [],
  customFoods: [],
  loading: false,
  userId: null,

  initLog: async (userId, profile) => {
    set({ loading: true, userId })
    try {
      const existing = await fetchDailyLog(userId, todayString())
      set({ todayLog: existing ?? emptyLog(todayString()) })
    } finally {
      set({ loading: false })
    }

    // Background fetch of history and weight
    fetchRecentLogs(userId, 90).then((logs) => set({ recentLogs: logs })).catch(() => undefined)
    fetchWeightLogs(userId).then((logs) => set({ weightLogs: logs })).catch(() => undefined)
    fetchCustomFoods(userId).then((foods) => set({ customFoods: foods })).catch(() => undefined)
    void profile
  },

  updateMeal: async (meal, kcal, profile) => {
    const { todayLog, userId } = get()
    if (!userId) return

    const updated: DailyLog = { ...todayLog, [meal]: kcal }
    updated.total = MEAL_KEYS.reduce((sum, m) => sum + updated[m], 0)
    updated.deficitBMR = calculateDeficit(profile.bmrKcal, updated.total)
    updated.deficitMax = calculateDeficit(profile.dailyGoalKcal, updated.total)

    // Optimistic update
    set({ todayLog: updated })
    await saveDailyLog(userId, updated)

    // Refresh recent logs
    fetchRecentLogs(userId, 90).then((logs) => set({ recentLogs: logs })).catch(() => undefined)
  },

  logWeight: async (kg, date) => {
    const { userId } = get()
    if (!userId) return

    const wl: WeightLog = { date, weightKg: kg, createdAt: new Date() }
    set((s) => ({
      weightLogs: [...s.weightLogs.filter((w) => w.date !== date), wl].sort((a, b) =>
        a.date.localeCompare(b.date)
      ),
    }))
    await saveWeightLog(userId, wl)
  },

  fetchHistory: async (days) => {
    const { userId } = get()
    if (!userId) return
    const logs = await fetchRecentLogs(userId, days)
    set({ recentLogs: logs })
  },

  addCustomFood: async (food) => {
    const { userId } = get()
    if (!userId) return
    set((s) => ({ customFoods: [...s.customFoods, food] }))
    await saveCustomFood(userId, food)
  },

  fetchCustomFoods: async () => {
    const { userId } = get()
    if (!userId) return
    const foods = await fetchCustomFoods(userId)
    set({ customFoods: foods })
  },

  clearLogs: () =>
    set({
      todayLog: emptyLog(todayString()),
      recentLogs: [],
      weightLogs: [],
      customFoods: [],
      userId: null,
    }),
}))

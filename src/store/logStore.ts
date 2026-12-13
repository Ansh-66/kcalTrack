import { create } from 'zustand'
import type { DailyLog, WeightLog, CustomFood, MealKey, LogItem, DayTargets } from '../types'
import {
  fetchDailyLog,
  saveDailyLog,
  fetchAllLogs,
  saveWeightLog,
  fetchWeightLogs,
  fetchCustomFoods,
  saveCustomFood,
} from '../services/firestoreService'
import { applyMealItems, itemsForMeal, mergeLog } from '../utils/dailyLog'
import { todayKey } from '../utils/dateHelpers'

interface LogState {
  // Every loaded day document, keyed by yyyy-MM-dd. No entry = not logged.
  logs: Record<string, DailyLog>
  allLoaded: boolean
  weightLogs: WeightLog[]
  customFoods: CustomFood[]
  loading: boolean
  userId: string | null

  initLog: (userId: string, profile: { bmrKcal: number; dailyGoalKcal: number }) => Promise<void>
  loadAllLogs: () => Promise<void>
  getOrLoadLog: (date: string) => Promise<DailyLog | null>
  updateMealItems: (
    date: string,
    meal: MealKey,
    update: (items: LogItem[]) => LogItem[],
    profile: DayTargets
  ) => Promise<void>
  logWeight: (kg: number, date: string) => Promise<void>
  addCustomFood: (food: CustomFood) => Promise<void>
  fetchCustomFoods: () => Promise<void>
  clearLogs: () => void
}

export const useLogStore = create<LogState>((set, get) => ({
  logs: {},
  allLoaded: false,
  weightLogs: [],
  customFoods: [],
  loading: false,
  userId: null,

  initLog: async (userId, profile) => {
    set({ loading: true, userId })
    try {
      await get().getOrLoadLog(todayKey())
    } finally {
      set({ loading: false })
    }

    // Background fetch of history and weight
    get().loadAllLogs().catch(() => undefined)
    fetchWeightLogs(userId).then((logs) => set({ weightLogs: logs })).catch(() => undefined)
    fetchCustomFoods(userId).then((foods) => set({ customFoods: foods })).catch(() => undefined)
    void profile
  },

  loadAllLogs: async () => {
    const { userId } = get()
    if (!userId) return
    const fetched = await fetchAllLogs(userId)
    const byDate = Object.fromEntries(fetched.map((l) => [l.date, l]))
    // Days already in the store were loaded or edited this session and are at least as fresh
    set((s) => ({ logs: { ...byDate, ...s.logs }, allLoaded: true }))
  },

  getOrLoadLog: async (date) => {
    const { userId, logs, allLoaded } = get()
    if (logs[date]) return logs[date]
    if (!userId || allLoaded) return null
    const fetched = await fetchDailyLog(userId, date)
    if (!fetched) return null
    // Don't overwrite an edit made while the fetch was in flight
    const current = get().logs[date]
    if (current) return current
    set((s) => ({ logs: mergeLog(s.logs, fetched) }))
    return fetched
  },

  updateMealItems: async (date, meal, update, profile) => {
    const { userId } = get()
    if (!userId) return
    // Load the existing day first so a write never replaces a document we haven't seen
    if (!get().logs[date]) await get().getOrLoadLog(date)

    const base = get().logs[date]
    const next = applyMealItems(base, date, meal, update(itemsForMeal(base, meal)), profile)

    // Optimistic update; every consumer reads from `logs`, so stats refresh without a reload
    set((s) => ({ logs: mergeLog(s.logs, next) }))
    await saveDailyLog(userId, next)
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
      logs: {},
      allLoaded: false,
      weightLogs: [],
      customFoods: [],
      userId: null,
    }),
}))

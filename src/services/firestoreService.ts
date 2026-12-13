import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db } from '../firebase'
import type { UserProfile, DailyLog, WeightLog, CustomFood, MealKey } from '../types'
import { calculateDeficit } from '../utils/deficit'

// ── User Profile ─────────────────────────────────────────────────

export async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', userId))
  if (!snap.exists()) return null
  const data = snap.data()
  return {
    ...data,
    uid: userId,
    createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate() : new Date(),
  } as UserProfile
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  const { uid, ...rest } = profile
  await setDoc(doc(db, 'users', uid), {
    ...rest,
    createdAt: Timestamp.fromDate(profile.createdAt),
  })
}

export async function updateUserProfile(
  userId: string,
  updates: Partial<UserProfile>
): Promise<void> {
  await setDoc(doc(db, 'users', userId), updates as Record<string, unknown>, { merge: true })
}

// ── Daily Logs ───────────────────────────────────────────────────

export async function fetchDailyLog(userId: string, date: string): Promise<DailyLog | null> {
  const snap = await getDoc(doc(db, 'users', userId, 'logs', date))
  if (!snap.exists()) return null
  const data = snap.data()
  return {
    ...data,
    updatedAt: (data.updatedAt as Timestamp).toDate(),
  } as DailyLog
}

export async function saveDailyLog(userId: string, log: DailyLog): Promise<void> {
  await setDoc(doc(db, 'users', userId, 'logs', log.date), {
    ...log,
    updatedAt: Timestamp.now(),
  })
}

export async function updateMealInLog(
  userId: string,
  date: string,
  meal: MealKey,
  kcal: number,
  profile: { bmrKcal: number; dailyGoalKcal: number }
): Promise<DailyLog> {
  const existing = await fetchDailyLog(userId, date)
  const base: DailyLog = existing ?? {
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

  const updated: DailyLog = { ...base, [meal]: kcal }
  const meals: MealKey[] = ['coffee', 'breakfast', 'lunch', 'snacks', 'dinner', 'others']
  updated.total = meals.reduce((sum, m) => sum + updated[m], 0)
  updated.deficitBMR = calculateDeficit(profile.bmrKcal, updated.total)
  updated.deficitMax = calculateDeficit(profile.dailyGoalKcal, updated.total)

  await saveDailyLog(userId, updated)
  return updated
}

// Loads every daily log: one small document per day, needed for all-time cumulative stats
export async function fetchAllLogs(userId: string): Promise<DailyLog[]> {
  const logsRef = collection(db, 'users', userId, 'logs')
  const q = query(logsRef, orderBy('date', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => {
    const data = d.data()
    return {
      ...data,
      updatedAt: (data.updatedAt as Timestamp).toDate(),
    } as DailyLog
  })
}

// ── Weight Logs ──────────────────────────────────────────────────

export async function saveWeightLog(userId: string, wl: WeightLog): Promise<void> {
  await setDoc(doc(db, 'users', userId, 'weight_logs', wl.date), {
    date: wl.date,
    weightKg: wl.weightKg,
    createdAt: Timestamp.fromDate(wl.createdAt),
  })
}

export async function fetchWeightLogs(userId: string): Promise<WeightLog[]> {
  const ref = collection(db, 'users', userId, 'weight_logs')
  const q = query(ref, orderBy('date', 'asc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => {
    const data = d.data()
    return {
      date: data.date as string,
      weightKg: data.weightKg as number,
      createdAt: (data.createdAt as Timestamp).toDate(),
    }
  })
}

// ── Custom Foods ─────────────────────────────────────────────────

export async function fetchCustomFoods(userId: string): Promise<CustomFood[]> {
  const ref = collection(db, 'users', userId, 'custom_foods')
  const snap = await getDocs(ref)
  return snap.docs.map((d) => {
    const data = d.data()
    return {
      ...data,
      id: d.id,
      createdAt: (data.createdAt as Timestamp).toDate(),
    } as CustomFood
  })
}

export async function saveCustomFood(userId: string, food: CustomFood): Promise<void> {
  await setDoc(doc(db, 'users', userId, 'custom_foods', food.id), {
    name: food.name,
    kcal: food.kcal,
    serving: food.serving,
    category: food.category,
    createdAt: Timestamp.fromDate(food.createdAt),
  })
}

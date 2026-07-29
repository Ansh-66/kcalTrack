import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserProfile } from '../types'
import { fetchUserProfile, saveUserProfile, updateUserProfile } from '../services/firestoreService'

interface ProfileState {
  profile: UserProfile | null
  loading: boolean
  setProfile: (profile: UserProfile) => void
  updateProfile: (userId: string, updates: Partial<UserProfile>) => Promise<void>
  fetchProfile: (userId: string) => Promise<void>
  clearProfile: () => void
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      profile: null,
      loading: false,

      setProfile: (profile) => set({ profile }),

      fetchProfile: async (userId) => {
        set({ loading: true })
        try {
          const profile = await fetchUserProfile(userId)
          set({ profile })
        } catch {
          set({ profile: null })
        } finally {
          set({ loading: false })
        }
      },

      updateProfile: async (userId, updates) => {
        const current = get().profile
        const updated = current ? { ...current, ...updates } : { uid: userId, ...updates } as UserProfile
        set({ profile: updated })
        await updateUserProfile(userId, updates)
      },

      clearProfile: () => set({ profile: null }),
    }),
    {
      name: 'kcaltrack-profile',
      partialize: (state) => ({ profile: state.profile }),
    }
  )
)

export async function createInitialProfile(
  userId: string,
  email: string,
  name: string
): Promise<void> {
  const profile: UserProfile = {
    uid: userId,
    name,
    email,
    age: 0,
    gender: 'male',
    heightCm: 0,
    currentWeightKg: 0,
    targetWeightKg: 0,
    activityLevel: 'sedentary',
    goalPace: 0.5,
    calorieMethod: 'tdee',
    dailyGoalKcal: 1600,
    bmrKcal: 0,
    tdeeKcal: 0,
    notificationEnabled: false,
    notificationTime: null,
    onboardingComplete: false,
    createdAt: new Date(),
  }
  await saveUserProfile(profile)
}

import { useCallback } from 'react'
import { useProfileStore } from '../store/profileStore'
import { useAuthStore } from '../store/authStore'
import type { UserProfile } from '../types'

export function useProfile() {
  const { profile, loading, setProfile, updateProfile, fetchProfile } = useProfileStore()
  const { user } = useAuthStore()

  const update = useCallback(
    async (updates: Partial<UserProfile>) => {
      if (!user) return
      await updateProfile(user.uid, updates)
    },
    [user, updateProfile]
  )

  const refresh = useCallback(async () => {
    if (!user) return
    await fetchProfile(user.uid)
  }, [user, fetchProfile])

  return { profile, loading, setProfile, update, refresh }
}

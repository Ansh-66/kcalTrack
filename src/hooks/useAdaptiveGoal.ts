import { useCallback, useMemo } from 'react'
import { useLogStore } from '../store/logStore'
import { useProfileStore } from '../store/profileStore'
import { computeAdaptiveGoal } from '../utils/adaptiveTdee'
import type { AdaptiveGoal } from '../utils/adaptiveTdee'

interface UseAdaptiveGoalResult {
  suggestion: AdaptiveGoal | null
  apply: () => Promise<void>
}

export function useAdaptiveGoal(): UseAdaptiveGoalResult {
  const profile = useProfileStore((s) => s.profile)
  const updateProfile = useProfileStore((s) => s.updateProfile)
  const recentLogs = useLogStore((s) => s.recentLogs)
  const weightLogs = useLogStore((s) => s.weightLogs)

  const suggestion = useMemo(() => {
    if (!profile) return null
    return computeAdaptiveGoal(recentLogs, weightLogs, profile)
  }, [profile, recentLogs, weightLogs])

  const apply = useCallback(async () => {
    if (!profile || !suggestion) return
    await updateProfile(profile.uid, { dailyGoalKcal: suggestion.suggestedGoalKcal })
  }, [profile, suggestion, updateProfile])

  return { suggestion, apply }
}

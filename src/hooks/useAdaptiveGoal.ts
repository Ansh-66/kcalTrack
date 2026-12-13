import { useCallback, useMemo } from 'react'
import { useLogStore } from '../store/logStore'
import { useProfileStore } from '../store/profileStore'
import { useAllLogs } from './useAllLogs'
import { computeAdaptiveGoal } from '../utils/adaptiveTdee'
import type { AdaptiveGoal } from '../utils/adaptiveTdee'

interface UseAdaptiveGoalResult {
  suggestion: AdaptiveGoal | null
  apply: () => Promise<void>
}

export function useAdaptiveGoal(): UseAdaptiveGoalResult {
  const profile = useProfileStore((s) => s.profile)
  const updateProfile = useProfileStore((s) => s.updateProfile)
  const allLogs = useAllLogs()
  const weightLogs = useLogStore((s) => s.weightLogs)

  const suggestion = useMemo(() => {
    if (!profile) return null
    return computeAdaptiveGoal(allLogs, weightLogs, profile)
  }, [profile, allLogs, weightLogs])

  const apply = useCallback(async () => {
    if (!profile || !suggestion) return
    await updateProfile(profile.uid, { dailyGoalKcal: suggestion.suggestedGoalKcal })
  }, [profile, suggestion, updateProfile])

  return { suggestion, apply }
}

import { useMemo } from 'react'

import { useLogStore } from '../store/logStore'
import { useProfileStore } from '../store/profileStore'
import { backfillMinDate } from '../utils/dateHelpers'

// Earliest date the user may view or backfill
export function useBackfillMinDate(): string {
  const createdAt = useProfileStore((s) => s.profile?.createdAt)
  const logs = useLogStore((s) => s.logs)
  const weightLogs = useLogStore((s) => s.weightLogs)

  return useMemo(
    () => backfillMinDate(createdAt, Object.keys(logs), weightLogs.map((w) => w.date)),
    [createdAt, logs, weightLogs]
  )
}

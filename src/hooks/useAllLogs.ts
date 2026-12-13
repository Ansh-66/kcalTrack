import { useMemo } from 'react'

import { useLogStore } from '../store/logStore'
import { sortLogsDesc } from '../utils/dailyLog'

import type { DailyLog } from '../types'

// All loaded day documents, newest first
export function useAllLogs(): DailyLog[] {
  const logs = useLogStore((s) => s.logs)
  return useMemo(() => sortLogsDesc(logs), [logs])
}

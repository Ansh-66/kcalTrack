import { useCallback } from 'react'
import { useLogStore } from '../store/logStore'
import { todayKey } from '../utils/dateHelpers'

export function useWeightLog() {
  const { weightLogs, logWeight } = useLogStore()

  const log = useCallback(
    async (kg: number, date?: string) => {
      await logWeight(kg, date ?? todayKey())
    },
    [logWeight]
  )

  return { weightLogs, log }
}

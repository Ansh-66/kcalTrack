import { useCallback } from 'react'
import { useLogStore } from '../store/logStore'
import { todayString } from '../utils/dateHelpers'

export function useWeightLog() {
  const { weightLogs, logWeight } = useLogStore()

  const log = useCallback(
    async (kg: number, date?: string) => {
      await logWeight(kg, date ?? todayString())
    },
    [logWeight]
  )

  return { weightLogs, log }
}

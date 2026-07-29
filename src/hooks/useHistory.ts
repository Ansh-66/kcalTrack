import { useEffect } from 'react'
import { useLogStore } from '../store/logStore'

export function useHistory(days = 90) {
  const { recentLogs, weightLogs, fetchHistory } = useLogStore()

  useEffect(() => {
    fetchHistory(days)
  }, [days, fetchHistory])

  return { logs: recentLogs, weightLogs }
}

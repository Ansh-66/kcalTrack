import { useEffect } from 'react'
import { useLogStore } from '../store/logStore'
import { useAllLogs } from './useAllLogs'

export function useHistory() {
  const { weightLogs, loadAllLogs } = useLogStore()
  const logs = useAllLogs()

  useEffect(() => {
    loadAllLogs()
  }, [loadAllLogs])

  return { logs, weightLogs }
}

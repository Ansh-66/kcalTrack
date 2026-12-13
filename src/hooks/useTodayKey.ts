import { useEffect, useState } from 'react'

import { todayKey } from '../utils/dateHelpers'

// Re-reads the local date when the app regains focus, so a tab left open overnight rolls over
export function useTodayKey(): string {
  const [today, setToday] = useState(todayKey)

  useEffect(() => {
    const refresh = () => setToday(todayKey())
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return today
}

import { useCallback, useEffect, useState } from 'react'

declare global {
  interface Window {
    __getTheme?: () => string
    __setTheme?: (theme: string) => void
  }
}

export function useTheme(): [string, () => void] {
  const [theme, setTheme] = useState<string>(() =>
    window.__getTheme ? window.__getTheme() : 'light'
  )

  useEffect(() => {
    const handler = (e: Event) => {
      setTheme((e as CustomEvent<string>).detail)
    }
    window.addEventListener('themechange', handler)
    return () => window.removeEventListener('themechange', handler)
  }, [])

  const toggle = useCallback(() => {
    if (window.__setTheme) {
      window.__setTheme(theme === 'dark' ? 'light' : 'dark')
    }
  }, [theme])

  return [theme, toggle]
}

import type { CSSProperties } from 'react'

export type IconName =
  | 'home' | 'dashboard' | 'history' | 'settings'
  | 'plus' | 'minus' | 'search' | 'close' | 'chevL' | 'chevR' | 'chevDown' | 'chevUp'
  | 'check' | 'scale' | 'calendar' | 'list' | 'download'
  | 'signout' | 'bell' | 'target' | 'flame' | 'trend'
  | 'sparkle' | 'user' | 'leaf' | 'google' | 'edit'

interface IconProps {
  name: IconName
  size?: number
  stroke?: number
  style?: CSSProperties
  className?: string
  'aria-hidden'?: boolean
  'aria-label'?: string
}

const PATHS: Record<Exclude<IconName, 'google'>, string> = {
  home:      'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10',
  dashboard: 'M18 20V10 M12 20V4 M6 20v-6',
  history:   'M3 7a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V7z M16 3v4 M8 3v4 M3 11h18',
  settings:  'M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z',
  plus:      'M12 5v14 M5 12h14',
  minus:     'M5 12h14',
  search:    'M11 19a8 8 0 100-16 8 8 0 000 16z M21 21l-4.35-4.35',
  close:     'M18 6L6 18 M6 6l12 12',
  chevL:     'M15 18l-6-6 6-6',
  chevR:     'M9 18l6-6-6-6',
  chevDown:  'M6 9l6 6 6-6',
  chevUp:    'M18 15l-6-6-6 6',
  check:     'M20 6L9 17l-5-5',
  scale:     'M12 3a1 1 0 011 1v2h5a1 1 0 010 2h-.78l-1.56 8H8.34L6.78 8H6a1 1 0 010-2h5V4a1 1 0 011-1z M9 21h6 M12 18v3',
  calendar:  'M3 7a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V7z M16 3v4 M8 3v4 M3 11h18',
  list:      'M9 6h11 M9 12h11 M9 18h11 M4 6h.01 M4 12h.01 M4 18h.01',
  download:  'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M7 10l5 5 5-5 M12 15V3',
  signout:   'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9',
  bell:      'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0',
  target:    'M12 22a10 10 0 100-20 10 10 0 000 20z M12 18a6 6 0 100-12 6 6 0 000 12z M12 14a2 2 0 100-4 2 2 0 000 4z',
  flame:     'M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z',
  trend:     'M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6',
  sparkle:   'M12 2l2.09 6.26L21 10l-5.45 4.74L17.18 22 12 18.27 6.82 22l1.63-7.26L3 10l6.91-1.74z',
  user:      'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z',
  leaf:      'M2 22c0 0 8-4 10-12 2 0 8 2 8 8-4 0-8-2-10-8 0 4-2 8-8 12z',
  edit:      'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z',
}

export function Icon({
  name,
  size = 24,
  stroke = 1.8,
  style,
  className,
  'aria-hidden': ariaHidden = true,
  'aria-label': ariaLabel,
}: IconProps) {
  if (name === 'google') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={style}
        className={className}
        aria-hidden={ariaHidden}
        aria-label={ariaLabel}
      >
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
      </svg>
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
      aria-hidden={ariaHidden}
      aria-label={ariaLabel}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

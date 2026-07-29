import type { CSSProperties, ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: string
  bg?: string
  className?: string
  style?: CSSProperties
}

export function Badge({ children, color = 'var(--text-2)', bg, className = '', style }: BadgeProps) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 8px',
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        color,
        background: bg ?? 'transparent',
        border: bg ? 'none' : '1px solid currentColor',
        ...style,
      }}
    >
      {children}
    </span>
  )
}

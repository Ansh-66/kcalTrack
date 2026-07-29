import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padding?: number | string
}

export function Card({ children, padding = 20, style, className = '', ...props }: CardProps) {
  const paddingStyle: CSSProperties =
    typeof padding === 'number'
      ? { padding }
      : { padding }

  return (
    <div
      {...props}
      className={className}
      style={{
        borderRadius: 'var(--radius-card)',
        background: 'var(--surface)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-2)',
        ...paddingStyle,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

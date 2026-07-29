import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface IconBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'ghost'
  size?: number
  children: ReactNode
}

const variantStyles: Record<string, { background: string; color: string; border?: string }> = {
  default: { background: 'var(--chip-bg)', color: 'var(--text)' },
  primary: { background: 'var(--primary-50)', color: 'var(--primary)' },
  ghost:   { background: 'transparent', color: 'var(--text-2)' },
}

export function IconBtn({ variant = 'default', size = 40, children, style, className, ...props }: IconBtnProps) {
  const vs = variantStyles[variant]
  return (
    <button
      {...props}
      className={`press ${className ?? ''}`}
      style={{
        width: size, height: size,
        borderRadius: 12,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        ...vs,
        ...style,
      }}
    >
      {children}
    </button>
  )
}

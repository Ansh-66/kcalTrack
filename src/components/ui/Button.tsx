import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent' | 'white'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  loading?: boolean
  icon?: ReactNode
  iconRight?: ReactNode
}

const HEIGHT: Record<string, number> = { sm: 36, md: 44, lg: 52 }
const FONT: Record<string, number> = { sm: 13, md: 14, lg: 15 }
const PADDING: Record<string, string> = { sm: '0 14px', md: '0 18px', lg: '0 22px' }

const VARIANT_STYLE: Record<string, CSSProperties> = {
  primary:   { background: 'var(--primary)', color: 'var(--text-on-primary)' },
  secondary: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)' },
  ghost:     { background: 'transparent', color: 'var(--primary)' },
  danger:    { background: 'var(--error)', color: '#fff' },
  accent:    { background: 'var(--accent)', color: 'var(--text-on-primary)' },
  white:     { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' },
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  loading = false,
  icon,
  iconRight,
  style,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled ?? loading}
      className={`press ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        height: HEIGHT[size],
        padding: PADDING[size],
        borderRadius: 'var(--radius-btn)',
        fontFamily: 'inherit',
        fontSize: FONT[size],
        fontWeight: 600,
        cursor: 'pointer',
        border: 'none',
        outline: 'none',
        opacity: (disabled || loading) ? 0.5 : 1,
        whiteSpace: 'nowrap',
        ...VARIANT_STYLE[variant],
        ...style,
      }}
    >
      {loading ? (
        <span
          aria-label="Loading"
          style={{
            width: 16, height: 16, borderRadius: '50%',
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            animation: 'spin 0.7s linear infinite',
            display: 'block',
          }}
        />
      ) : icon}
      {children}
      {!loading && iconRight}
    </button>
  )
}

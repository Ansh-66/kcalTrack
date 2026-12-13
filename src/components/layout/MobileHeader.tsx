import type { ReactNode } from 'react'

interface MobileHeaderProps {
  title: string
  subtitle?: string
  right?: ReactNode
}

export function MobileHeader({ title, subtitle, right }: MobileHeaderProps) {
  return (
    <header
      style={{
        position: 'sticky', top: 0, zIndex: 30,
        background: 'var(--sticky-bg)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-2)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        height: 'calc(56px + env(safe-area-inset-top, 0px))',
        flexShrink: 0,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 16, color: 'var(--text)', lineHeight: 1.2 }}>{title}</div>
        {subtitle && (
          <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{subtitle}</div>
        )}
      </div>
      {right && <div style={{ flexShrink: 0 }}>{right}</div>}
    </header>
  )
}

import type { ReactNode } from 'react'

interface SegmentedOption {
  value: string
  label?: string
  icon?: ReactNode
}

interface SegmentedProps {
  value: string
  onChange: (value: string) => void
  options: SegmentedOption[]
  className?: string
}

export function Segmented({ value, onChange, options, className }: SegmentedProps) {
  return (
    <div
      role="tablist"
      className={className}
      style={{
        display: 'flex',
        background: 'var(--chip-bg)',
        borderRadius: 10,
        padding: 3,
        gap: 2,
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            aria-label={opt.label ?? String(opt.value)}
            onClick={() => onChange(opt.value)}
            className="press"
            style={{
              flex: 1,
              padding: '6px 12px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              fontFamily: 'inherit',
              transition: 'background 0.15s ease, box-shadow 0.15s ease, color 0.1s ease',
              background: active ? 'var(--surface)' : 'transparent',
              color: active ? 'var(--text)' : 'var(--text-2)',
              boxShadow: active ? 'var(--shadow-sm)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              minWidth: opt.label ? undefined : 40,
            }}
          >
            {opt.icon}
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

import { useTheme } from '../../hooks/useTheme'

interface ThemeToggleProps {
  compact?: boolean
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const [theme, toggle] = useTheme()
  const isDark = theme === 'dark'
  const icon = isDark ? '☀' : '☾'
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        title={label}
        className="press"
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          display: 'grid',
          placeItems: 'center',
          background: 'var(--chip-bg)',
          color: 'var(--text)',
          border: 'none',
          cursor: 'pointer',
          transition: 'background 0.15s',
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 16, lineHeight: 1 }}>{icon}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="press"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        padding: '10px 12px',
        borderRadius: 12,
        background: 'var(--chip-bg)',
        color: 'var(--text)',
        fontSize: 13,
        fontWeight: 500,
        textAlign: 'left',
        border: 'none',
        cursor: 'pointer',
        transition: 'background 0.15s',
      }}
    >
      <span style={{
        width: 24,
        height: 24,
        borderRadius: 8,
        display: 'grid',
        placeItems: 'center',
        background: 'var(--primary-50)',
        color: 'var(--primary)',
        fontSize: 13,
        flexShrink: 0,
      }}>
        {icon}
      </span>
      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}

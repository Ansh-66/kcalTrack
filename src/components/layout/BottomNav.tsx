import { NavLink } from 'react-router-dom'
import { Icon } from '../ui/Icon'

const TABS = [
  { to: '/',          label: 'Home',      icon: 'home'      as const },
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' as const },
  { to: '/history',   label: 'History',   icon: 'history'   as const },
  { to: '/settings',  label: 'Settings',  icon: 'settings'  as const },
]

export function BottomNav() {
  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid var(--border-2)',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        padding: '8px 8px calc(8px + env(safe-area-inset-bottom))',
      }}
    >
      {TABS.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          aria-label={label}
          style={({ isActive }) => ({
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 3,
            textDecoration: 'none',
            color: isActive ? 'var(--primary)' : 'var(--text-3)',
            minHeight: 44,
          })}
        >
          {({ isActive }) => (
            <>
              <div style={{
                padding: '4px 14px',
                borderRadius: 12,
                background: isActive ? 'var(--primary-50)' : 'transparent',
                transition: 'background 0.2s ease',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={icon} size={20} stroke={isActive ? 2.2 : 1.8} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 600 }}>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

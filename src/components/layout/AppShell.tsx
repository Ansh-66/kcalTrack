import { NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'
import { Logo } from '../ui/Logo'
import { Icon } from '../ui/Icon'
import { ThemeToggle } from '../ui/ThemeToggle'
import { useAuthStore } from '../../store/authStore'
import { useProfileStore } from '../../store/profileStore'
import { useViewport } from '../../hooks/useViewport'

interface AppShellProps {
  children: ReactNode
}

const NAV_ITEMS = [
  { to: '/',          label: 'Home',      icon: 'home'      as const },
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' as const },
  { to: '/history',   label: 'History',   icon: 'history'   as const },
  { to: '/settings',  label: 'Settings',  icon: 'settings'  as const },
]

export function AppShell({ children }: AppShellProps) {
  const { user } = useAuthStore()
  const profile = useProfileStore((s) => s.profile)
  const { isTablet, isDesktop } = useViewport()

  const showSidebar = isTablet || isDesktop
  const sidebarWidth = isDesktop ? 240 : 64
  const collapsed = !isDesktop

  const displayName = profile?.name ?? user?.displayName?.split(' ')[0] ?? 'User'

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {showSidebar && (
        <aside
          aria-label="Sidebar navigation"
          style={{
            position: 'fixed', left: 0, top: 0, bottom: 0,
            width: sidebarWidth,
            background: 'var(--surface)',
            borderRight: '1px solid var(--border-2)',
            display: 'flex', flexDirection: 'column',
            zIndex: 40,
            transition: 'width 0.2s ease',
          }}
        >
          {/* Logo row */}
          <div style={{
            height: 64,
            display: 'flex', alignItems: 'center',
            padding: collapsed ? '0' : '0 20px',
            justifyContent: collapsed ? 'center' : 'flex-start',
            borderBottom: '1px solid var(--border-2)',
            flexShrink: 0,
            gap: 10,
          }}>
            <Logo size={32} />
            {!collapsed && (
              <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text)' }}>
                KcalTrack
              </span>
            )}
          </div>

          {/* Nav */}
          <nav style={{ flex: 1, padding: collapsed ? '20px 8px' : '22px 16px', overflowY: 'auto' }}>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {NAV_ITEMS.map(({ to, label, icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    title={label}
                    aria-label={label}
                    style={({ isActive }) => ({
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: collapsed ? '12px' : '12px 14px',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      borderRadius: 12,
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: 14,
                      color: isActive ? 'var(--primary)' : 'var(--text-2)',
                      background: isActive ? 'var(--primary-50)' : 'transparent',
                      minHeight: 44,
                      transition: 'background 0.15s ease, color 0.15s ease',
                    })}
                  >
                    <Icon name={icon} size={20} stroke={1.8} />
                    {!collapsed && <span>{label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Theme toggle */}
          <div style={{
            padding: collapsed ? '0 12px 12px' : '0 16px 12px',
            display: 'flex',
            justifyContent: collapsed ? 'center' : 'stretch',
          }}>
            <ThemeToggle compact={collapsed} />
          </div>

          {/* User card — desktop only */}
          {isDesktop && (
            <div style={{
              borderTop: '1px solid var(--border-2)',
              padding: 16,
              flexShrink: 0,
              background: 'var(--subtle-bg)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={displayName}
                    width={32} height={32}
                    style={{ borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                  />
                ) : (
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                    background: 'var(--primary)', color: 'var(--text-on-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700,
                  }}>
                    {displayName[0]?.toUpperCase()}
                  </div>
                )}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {displayName}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user?.email}
                  </div>
                </div>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Main content */}
      <div style={{
        marginLeft: isDesktop ? 240 : isTablet ? 64 : 0,
        padding: showSidebar ? (isTablet ? '24px 24px 40px' : '32px 40px 40px') : 0,
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        transition: 'margin-left 0.2s ease',
      }}>
        {children}
      </div>

      {/* Mobile bottom nav */}
      {!showSidebar && <BottomNav />}
    </div>
  )
}

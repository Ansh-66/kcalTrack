import { useState } from 'react'
import { Logo } from '../components/ui/Logo'
import { Icon } from '../components/ui/Icon'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuth } from '../hooks/useAuth'

const FEATURES = [
  { icon: 'target' as const, title: 'BMR-based goals',      sub: 'Calorie targets tuned to you' },
  { icon: 'flame'  as const, title: 'South Indian food DB', sub: 'Idli, dosa, sambar & more' },
  { icon: 'trend'  as const, title: 'Trends & charts',      sub: 'Weight, deficit & patterns' },
  { icon: 'download' as const, title: 'Excel export',       sub: 'Take your data anywhere' },
]

export function AuthPage() {
  const { signIn } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSignIn() {
    setLoading(true)
    setError(null)
    try {
      await signIn()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="page-in"
      style={{
        minHeight: '100vh',
        background: 'var(--bg-gradient)',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
      }}
    >
      <div style={{
        width: '100%',
        maxWidth: 420,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        alignItems: 'center',
      }}>
        {/* Logo row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
          <Logo size={48} />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text)' }}>
            KcalTrack
          </div>
        </div>

        {/* Subtitle */}
        <div style={{ color: 'var(--text-2)', fontSize: 16, textAlign: 'center' }}>
          Your personal calorie companion
        </div>

        {/* Card */}
        <Card style={{ width: '100%' }} padding={28}>
          {/* Feature list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
            {FEATURES.map(({ icon, title, sub }) => (
              <div key={icon} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: 'var(--primary-50)', color: 'var(--primary)',
                  display: 'grid', placeItems: 'center',
                }}>
                  <Icon name={icon} size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="white"
            size="lg"
            onClick={handleSignIn}
            loading={loading}
            icon={<Icon name="google" size={20} />}
            style={{ width: '100%' }}
          >
            Continue with Google
          </Button>

          {error && (
            <p
              role="alert"
              style={{ fontSize: 13, color: 'var(--error)', textAlign: 'center', marginTop: 10 }}
            >
              {error}
            </p>
          )}

          <div style={{
            fontSize: 11, color: 'var(--text-3)',
            textAlign: 'center', marginTop: 16, lineHeight: 1.5,
          }}>
            By continuing, you agree to our Terms and Privacy Policy.
          </div>
        </Card>
      </div>
    </div>
  )
}

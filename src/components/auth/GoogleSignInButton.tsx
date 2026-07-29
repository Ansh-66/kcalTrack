import { useState } from 'react'
import { Icon } from '../ui/Icon'
import { useAuth } from '../../hooks/useAuth'

export function GoogleSignInButton() {
  const { signIn } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSignIn = async () => {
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
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <button
        onClick={handleSignIn}
        disabled={loading}
        className="press"
        aria-label="Continue with Google"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
          width: '100%', minHeight: 52,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-btn)',
          fontSize: 15, fontWeight: 600, fontFamily: 'inherit',
          color: 'var(--text)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          opacity: loading ? 0.6 : 1,
          transition: 'box-shadow 0.15s ease, border-color 0.15s ease',
        }}
      >
        {loading ? (
          <span
            aria-label="Signing in…"
            style={{
              width: 18, height: 18, borderRadius: '50%',
              border: '2px solid var(--text-3)',
              borderTopColor: 'transparent',
              animation: 'spin 0.7s linear infinite',
              display: 'block',
            }}
          />
        ) : (
          <Icon name="google" size={20} />
        )}
        {loading ? 'Signing in…' : 'Continue with Google'}
      </button>
      {error && (
        <p style={{ fontSize: 13, color: 'var(--error)', textAlign: 'center' }} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

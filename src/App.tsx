import { useEffect, type ReactNode } from 'react'
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { useAuthStore } from './store/authStore'
import { useProfileStore } from './store/profileStore'
import { useLogStore } from './store/logStore'
import { AppShell } from './components/layout/AppShell'
import { FullPageSpinner } from './components/ui/Spinner'
import { AuthPage } from './pages/AuthPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { HomePage } from './pages/HomePage'
import { DashboardPage } from './pages/DashboardPage'
import { HistoryPage } from './pages/HistoryPage'
import { SettingsPage } from './pages/SettingsPage'

function AuthGuard({ children }: { children: ReactNode }) {
  const user = useAuthStore((s) => s.user)
  const loading = useAuthStore((s) => s.loading)

  if (loading) return <FullPageSpinner />
  if (!user) return <Navigate to="/auth" replace />
  return <>{children}</>
}

function OnboardingGuard({ children }: { children: ReactNode }) {
  const profile = useProfileStore((s) => s.profile)
  const profileLoading = useProfileStore((s) => s.loading)

  if (profileLoading) return <FullPageSpinner />
  if (profile && !profile.onboardingComplete) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

export function App() {
  const { setUser, setLoading } = useAuthStore()
  const { fetchProfile, clearProfile } = useProfileStore()
  const { initLog, clearLogs } = useLogStore()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)

      if (firebaseUser) {
        try {
          await fetchProfile(firebaseUser.uid)
        } catch {
          // fetchProfile errors are handled inside the store; continue with null profile
        }
        const profile = useProfileStore.getState().profile
        if (profile?.onboardingComplete) {
          initLog(firebaseUser.uid, {
            bmrKcal: profile.bmrKcal,
            dailyGoalKcal: profile.dailyGoalKcal,
          })
          if (location.pathname === '/auth') {
            navigate('/', { replace: true })
          }
        } else if (location.pathname !== '/onboarding') {
          navigate('/onboarding', { replace: true })
        }
      } else {
        clearProfile()
        clearLogs()
      }
    })

    return unsubscribe
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/onboarding"
        element={
          <AuthGuard>
            <OnboardingPage />
          </AuthGuard>
        }
      />
      <Route
        path="/*"
        element={
          <AuthGuard>
            <OnboardingGuard>
              <AppShell>
                <Routes>
                  <Route index element={<HomePage />} />
                  <Route path="dashboard" element={<DashboardPage />} />
                  <Route path="history" element={<HistoryPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </AppShell>
            </OnboardingGuard>
          </AuthGuard>
        }
      />
    </Routes>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MobileHeader } from '../components/layout/MobileHeader'
import { PageHeader } from '../components/layout/PageHeader'
import { Icon } from '../components/ui/Icon'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Toggle } from '../components/ui/Toggle'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { useAuthStore } from '../store/authStore'
import { useProfileStore } from '../store/profileStore'
import { useLogStore } from '../store/logStore'
import { useAuth } from '../hooks/useAuth'
import { useNotifications } from '../hooks/useNotifications'
import { useViewport } from '../hooks/useViewport'
import { useAllLogs } from '../hooks/useAllLogs'
import { exportToExcel } from '../utils/exportExcel'
import { computeTargets } from '../utils/targets'
import type { ActivityLevel } from '../types'

const ACTIVITIES: { id: ActivityLevel; label: string }[] = [
  { id: 'sedentary', label: 'Sedentary' },
  { id: 'light', label: 'Light' },
  { id: 'moderate', label: 'Moderate' },
  { id: 'very_active', label: 'Active' },
]

export function SettingsPage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const profile = useProfileStore((s) => s.profile)
  const { updateProfile } = useProfileStore()
  const { clearLogs, weightLogs } = useLogStore()
  const allLogs = useAllLogs()
  const { signOut } = useAuth()
  const { enableNotifications, disableNotifications } = useNotifications()
  const { isMobile, isDesktop } = useViewport()

  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [editing, setEditing] = useState(false)
  const [notifLoading, setNotifLoading] = useState(false)
  const [exporting, setExporting] = useState(false)

  const [name, setName] = useState(profile?.name ?? '')
  const [currentWeight, setCurrentWeight] = useState(String(profile?.currentWeightKg ?? ''))
  const [targetWeight, setTargetWeight] = useState(String(profile?.targetWeightKg ?? ''))
  const [height, setHeight] = useState(String(profile?.heightCm ?? ''))
  const [activity, setActivity] = useState<ActivityLevel>(profile?.activityLevel ?? 'moderate')
  const [notifEnabled, setNotifEnabled] = useState(profile?.notificationEnabled ?? false)
  const [notifTime, setNotifTime] = useState(profile?.notificationTime ?? '08:00')

  function handleEditProfile() {
    setName(profile?.name ?? '')
    setCurrentWeight(String(profile?.currentWeightKg ?? ''))
    setTargetWeight(String(profile?.targetWeightKg ?? ''))
    setHeight(String(profile?.heightCm ?? ''))
    setActivity(profile?.activityLevel ?? 'moderate')
    setEditing(true)
  }

  function handleCancelEdit() {
    setEditing(false)
    setSaved(false)
  }

  async function handleSaveProfile() {
    if (!user || !profile) return
    setSaving(true)
    try {
      // Recompute targets so an edit to weight/height/activity moves the calorie goal
      const targets = computeTargets({
        currentWeightKg: Number(currentWeight),
        heightCm: Number(height),
        age: profile.age,
        gender: profile.gender,
        activityLevel: activity,
        goalPace: profile.goalPace,
        calorieMethod: profile.calorieMethod,
        currentGoalKcal: profile.dailyGoalKcal,
      })
      await updateProfile(user.uid, {
        name,
        currentWeightKg: Number(currentWeight),
        targetWeightKg: Number(targetWeight),
        heightCm: Number(height),
        activityLevel: activity,
        bmrKcal: targets.bmrKcal,
        tdeeKcal: targets.tdeeKcal,
        dailyGoalKcal: targets.dailyGoalKcal,
      })
      setSaved(true)
      setEditing(false)
      setTimeout(() => setSaved(false), 1800)
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleNotifications(enabled: boolean) {
    if (!user) return
    setNotifLoading(true)
    try {
      if (enabled) {
        const result = await enableNotifications()
        if (!result.blocked) {
          setNotifEnabled(true)
          await updateProfile(user.uid, {
            notificationEnabled: true,
            notificationTime: notifTime,
          })
        }
      } else {
        await disableNotifications()
        setNotifEnabled(false)
        await updateProfile(user.uid, { notificationEnabled: false })
      }
    } finally {
      setNotifLoading(false)
    }
  }

  async function handleExport() {
    if (!profile) return
    setExporting(true)
    try {
      await exportToExcel(allLogs, weightLogs, profile)
    } finally {
      setExporting(false)
    }
  }

  async function handleSignOut() {
    await signOut()
    clearLogs()
    navigate('/auth', { replace: true })
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const NAV_ITEMS = [
    { id: 'settings-profile', label: 'Profile' },
    { id: 'settings-notifications', label: 'Notifications' },
    { id: 'settings-export', label: 'Export' },
    { id: 'settings-appearance', label: 'Appearance' },
    { id: 'settings-account', label: 'Account' },
  ]

  return (
    <div className="page-in" style={{ paddingBottom: 120 }}>
      {isMobile && <MobileHeader title="Settings" />}

      <div style={{ padding: isMobile ? '20px' : '0', maxWidth: isDesktop ? 960 : 720, margin: '0 auto' }}>
        {!isMobile && <PageHeader title="Settings" subtitle="Manage your profile and preferences" />}

        <div style={{ display: isDesktop ? 'grid' : 'flex', gridTemplateColumns: isDesktop ? '220px 1fr' : undefined, flexDirection: isDesktop ? undefined : 'column', gap: isDesktop ? 32 : 16, alignItems: 'start' }}>
          {isDesktop && (
            <div style={{ position: 'sticky', top: 24 }}>
              <nav aria-label="Settings sections">
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(item.id)}
                        style={{
                          width: '100%', textAlign: 'left', padding: '10px 14px',
                          borderRadius: 10, fontSize: 14, fontWeight: 500,
                          color: 'var(--text)', background: 'transparent', border: 'none',
                          cursor: 'pointer', transition: 'background 0.12s',
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--primary-50)' }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
          {/* Profile */}
          <div id="settings-profile">
          <Card padding={24}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>Profile</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 2 }}>Used to calculate your daily targets</div>
              </div>
              {!editing && (
                <Button variant="secondary" icon={<Icon name="edit" size={15} />} onClick={handleEditProfile}>
                  Edit Profile
                </Button>
              )}
            </div>

            {editing ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                  <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
                  <Input
                    label="Current weight"
                    type="number"
                    step={0.1}
                    value={currentWeight}
                    onChange={(e) => setCurrentWeight(e.target.value)}
                    suffix="kg"
                    min={30}
                    max={300}
                  />
                  <Input
                    label="Target weight"
                    type="number"
                    step={0.1}
                    value={targetWeight}
                    onChange={(e) => setTargetWeight(e.target.value)}
                    suffix="kg"
                    min={30}
                    max={300}
                  />
                  <Input
                    label="Height"
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    suffix="cm"
                    min={100}
                    max={250}
                  />
                </div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-2)', marginBottom: 8 }}>Activity level</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, background: 'var(--chip-bg)', borderRadius: 12, padding: 4 }}>
                    {ACTIVITIES.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setActivity(a.id)}
                        className="press"
                        style={{
                          padding: '10px 6px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                          background: activity === a.id ? 'var(--chip-active-bg)' : 'transparent',
                          color: activity === a.id ? 'var(--text)' : 'var(--text-2)',
                          boxShadow: activity === a.id ? 'var(--shadow-sm)' : 'none',
                          transition: 'all 0.15s',
                        }}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 10, marginTop: 20 }}>
                  <Button variant="secondary" onClick={handleCancelEdit}>Cancel</Button>
                  <Button variant="primary" onClick={handleSaveProfile} loading={saving}>
                    Save Changes
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                  <ProfileField label="Name" value={profile?.name ?? '—'} />
                  <ProfileField label="Current weight" value={profile?.currentWeightKg ? `${profile.currentWeightKg} kg` : '—'} />
                  <ProfileField label="Target weight" value={profile?.targetWeightKg ? `${profile.targetWeightKg} kg` : '—'} />
                  <ProfileField label="Height" value={profile?.heightCm ? `${profile.heightCm} cm` : '—'} />
                </div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-2)', marginBottom: 8 }}>Activity level</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, background: 'var(--chip-bg)', borderRadius: 12, padding: 4 }}>
                    {ACTIVITIES.map((a) => (
                      <div
                        key={a.id}
                        style={{
                          padding: '10px 6px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                          textAlign: 'center',
                          background: (profile?.activityLevel ?? 'moderate') === a.id ? 'var(--chip-active-bg)' : 'transparent',
                          color: (profile?.activityLevel ?? 'moderate') === a.id ? 'var(--text)' : 'var(--text-2)',
                          boxShadow: (profile?.activityLevel ?? 'moderate') === a.id ? 'var(--shadow-sm)' : 'none',
                        }}
                      >
                        {a.label}
                      </div>
                    ))}
                  </div>
                </div>
                {saved && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 16, fontSize: 13, color: 'var(--success)' }}>
                    <Icon name="check" size={14} /> Changes saved
                  </div>
                )}
              </>
            )}
          </Card>
          </div>

          <div id="settings-notifications">
          <Card padding={24}>
            <SectionHead title="Notifications" sub="Daily reminders to log your meals" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--primary-50)', color: 'var(--primary)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Icon name="bell" size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Daily reminder</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)' }}>
                  {notifEnabled ? `Every day at ${notifTime}` : 'Off'}
                </div>
              </div>
              <Toggle
                checked={notifEnabled}
                onChange={handleToggleNotifications}
                disabled={notifLoading}
                aria-label="Toggle daily reminder"
              />
            </div>
            {notifEnabled && (
              <div style={{ marginTop: 16 }}>
                <Input
                  label="Reminder time"
                  type="time"
                  value={notifTime ?? '08:00'}
                  onChange={async (e) => {
                    setNotifTime(e.target.value)
                    if (user) await updateProfile(user.uid, { notificationTime: e.target.value })
                  }}
                />
              </div>
            )}
          </Card>
          </div>

          <div id="settings-export">
          <Card padding={24}>
            <SectionHead title="Export data" sub="Download your full calorie and weight history" />
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent-50)', color: 'var(--accent)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Icon name="download" size={20} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Export to Excel</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)' }}>30 days of meals, totals, and weight</div>
              </div>
              <Button
                variant="secondary"
                icon={<Icon name="download" size={16} />}
                onClick={handleExport}
                loading={exporting}
              >
                Export
              </Button>
            </div>
          </Card>
          </div>

          <div id="settings-appearance">
          <Card padding={24}>
            <SectionHead title="Appearance" sub="Choose your preferred color theme" />
            <ThemeToggle />
          </Card>
          </div>

          <div id="settings-account">
          <Card padding={24}>
            <SectionHead title="Account" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 22,
                background: 'var(--primary)', color: 'var(--text-on-primary)',
                display: 'grid', placeItems: 'center',
                fontWeight: 600, fontSize: 18, flexShrink: 0,
              }}>
                {(profile?.name ?? user?.displayName ?? 'U')[0].toUpperCase()}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{profile?.name ?? user?.displayName ?? ''}</div>
                <div style={{ fontSize: 13, color: 'var(--text-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user?.email}
                </div>
              </div>
            </div>
            <Button
              variant="danger"
              icon={<Icon name="signout" size={16} />}
              onClick={handleSignOut}
            >
              Sign Out
            </Button>
          </Card>
          </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface SectionHeadProps {
  title: string
  sub?: string
}

function SectionHead({ title, sub }: SectionHeadProps) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</div>
      {sub && <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 2 }}>{sub}</div>}
    </div>
  )
}

interface ProfileFieldProps {
  label: string
  value: string
}

function ProfileField({ label, value }: ProfileFieldProps) {
  return (
    <div style={{
      padding: '12px 14px', borderRadius: 10,
      background: 'var(--subtle-bg)', border: '1px solid var(--border-2)',
    }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--text)' }}>{value}</div>
    </div>
  )
}

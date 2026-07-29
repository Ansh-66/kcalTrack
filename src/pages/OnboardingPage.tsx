import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../components/ui/Logo'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Icon } from '../components/ui/Icon'
import { Toggle } from '../components/ui/Toggle'
import { CountUp } from '../components/ui/CountUp'
import { useAuthStore } from '../store/authStore'
import { useProfileStore } from '../store/profileStore'
import { useLogStore } from '../store/logStore'
import { useNotifications } from '../hooks/useNotifications'
import { calculateBMR, calculateTDEE } from '../utils/bmr'
import type { ActivityLevel, CalorieMethod, UserProfile } from '../types'

const TOTAL_STEPS = 4

type PaceId = 'gradual' | 'aggressive' | 'custom'
type GenderId = 'male' | 'female'

interface BasicInfo {
  name: string
  age: string
  gender: GenderId
  heightCm: string
  currentWeightKg: string
}

interface GoalSetup {
  targetWeightKg: string
  activityLevel: ActivityLevel
}

const ACTIVITIES: { id: ActivityLevel; label: string; sub: string }[] = [
  { id: 'sedentary',   label: 'Sedentary',  sub: 'Desk job, little exercise' },
  { id: 'light',       label: 'Light',      sub: '1–3 workouts per week' },
  { id: 'moderate',    label: 'Moderate',   sub: '3–5 workouts per week' },
  { id: 'very_active', label: 'Active',     sub: 'Daily exercise or physical job' },
]

const PACES: { id: PaceId; label: string; sub: string; kcalHint?: string }[] = [
  { id: 'gradual',    label: 'Gradual',    sub: '0.5 kg / week',   kcalHint: '~550 kcal deficit' },
  { id: 'aggressive', label: 'Aggressive', sub: '1.0 kg / week',   kcalHint: '~1100 kcal deficit' },
  { id: 'custom',     label: 'Custom',     sub: 'Set your own pace' },
]

// ─── Step title helper ────────────────────────────────────────────────────────

function StepTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h1 style={{ margin: 0, fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em' }}>{title}</h1>
      <div style={{ color: 'var(--text-2)', fontSize: 16, marginTop: 6 }}>{subtitle}</div>
    </div>
  )
}

// ─── Step 1 ───────────────────────────────────────────────────────────────────

interface Step1Props {
  data: BasicInfo
  onChange: (d: BasicInfo) => void
}

function Step1({ data, onChange }: Step1Props) {
  const set = (field: keyof BasicInfo) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...data, [field]: e.target.value })

  return (
    <>
      <StepTitle title="About you" subtitle="We use this to estimate your daily energy needs." />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input label="Name" value={data.name} onChange={set('name')} placeholder="Your name" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Input label="Age" type="number" value={data.age} onChange={set('age')} suffix="yrs" min={10} max={100} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-2)', marginBottom: 6 }}>Gender</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, background: 'var(--chip-bg)', borderRadius: 12, padding: 4, height: 48 }}>
              {(['male', 'female'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onChange({ ...data, gender: g })}
                  className="press"
                  style={{
                    borderRadius: 8, fontWeight: 600, fontSize: 14,
                    background: data.gender === g ? 'var(--chip-active-bg)' : 'transparent',
                    color: data.gender === g ? 'var(--text)' : 'var(--text-2)',
                    boxShadow: data.gender === g ? 'var(--shadow-sm)' : 'none',
                    transition: 'all 0.15s',
                  }}
                >
                  {g === 'male' ? 'Male' : 'Female'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Input label="Height" type="number" value={data.heightCm} onChange={set('heightCm')} suffix="cm" min={100} max={250} />
          <Input label="Current weight" type="number" step={0.1} value={data.currentWeightKg} onChange={set('currentWeightKg')} suffix="kg" min={30} max={300} />
        </div>
      </div>
    </>
  )
}

// ─── Step 2 ───────────────────────────────────────────────────────────────────

interface Step2Props {
  goal: GoalSetup
  pace: PaceId
  customPace: string
  onGoalChange: (d: GoalSetup) => void
  onPaceChange: (pace: PaceId, custom: string) => void
}

function Step2({ goal, pace, customPace, onGoalChange, onPaceChange }: Step2Props) {
  return (
    <>
      <StepTitle title="Your goal" subtitle="Where do you want to go, and how fast?" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Input
          label="Target weight"
          type="number"
          step={0.1}
          value={goal.targetWeightKg}
          onChange={(e) => onGoalChange({ ...goal, targetWeightKg: e.target.value })}
          suffix="kg"
          min={30}
          max={300}
        />

        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-2)', marginBottom: 10 }}>Activity level</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
            {ACTIVITIES.map((a) => {
              const active = goal.activityLevel === a.id
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onGoalChange({ ...goal, activityLevel: a.id })}
                  className="press"
                  style={{
                    textAlign: 'left', padding: 14, borderRadius: 14,
                    background: active ? 'var(--primary-50)' : 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 14, color: active ? 'var(--primary)' : 'var(--text)' }}>{a.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{a.sub}</div>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-2)', marginBottom: 10 }}>Goal pace</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {PACES.map((p) => {
              const active = pace === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onPaceChange(p.id, customPace)}
                  className="press"
                  style={{
                    textAlign: 'left', padding: '14px 16px', borderRadius: 14,
                    background: active ? 'var(--primary-50)' : 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', gap: 12,
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: active ? 'var(--primary)' : 'var(--text)' }}>{p.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{p.sub}</div>
                  </div>
                  {p.kcalHint && (
                    <div style={{ fontSize: 11, color: 'var(--text-2)', fontWeight: 500 }}>{p.kcalHint}</div>
                  )}
                  <div style={{
                    width: 18, height: 18, borderRadius: 9,
                    border: `2px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                    background: active ? 'var(--primary)' : 'transparent',
                    display: 'grid', placeItems: 'center', flexShrink: 0,
                  }}>
                    {active && <Icon name="check" size={10} style={{ color: 'var(--text-on-primary)' }} />}
                  </div>
                </button>
              )
            })}
          </div>
          {pace === 'custom' && (
            <div style={{ marginTop: 12 }}>
              <Input
                label="Weekly weight loss"
                type="number"
                step={0.1}
                value={customPace}
                onChange={(e) => onPaceChange('custom', e.target.value)}
                suffix="kg / week"
                min={0.1}
                max={2.0}
              />
            </div>
          )}
        </div>
      </div>
    </>
  )
}

// ─── Step 3 ───────────────────────────────────────────────────────────────────

interface Step3Props {
  bmr: number
  tdee: number
  goalKcal: number
  deficit: number
  displayKcal: number
  calorieMethod: CalorieMethod
  customKcal: string
  onMethodChange: (method: CalorieMethod, kcal: string) => void
}

function Step3({ bmr, tdee, goalKcal, deficit, displayKcal, calorieMethod, customKcal, onMethodChange }: Step3Props) {
  const methods: { id: CalorieMethod; label: string; sub: string; value: number }[] = [
    { id: 'bmr',    label: 'BMR',    sub: 'Basal rate minus deficit',        value: bmr - deficit },
    { id: 'tdee',   label: 'TDEE',   sub: 'Activity-adjusted (recommended)', value: goalKcal },
    { id: 'custom', label: 'Custom', sub: 'Pick your own',                   value: Number(customKcal) || 0 },
  ]

  return (
    <>
      <StepTitle title="Calorie target" subtitle="Pick the method that fits how you want to track." />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
        {methods.map((m) => {
          const active = calorieMethod === m.id
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onMethodChange(m.id, String(Math.round(m.value)))}
              className="press"
              style={{
                textAlign: 'left', padding: 14, borderRadius: 14,
                background: active ? 'var(--primary-50)' : 'var(--surface)',
                border: `1.5px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                transition: 'all 0.15s', minHeight: 90,
                display: 'flex', flexDirection: 'column', gap: 4,
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 600, color: active ? 'var(--primary)' : 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{m.label}</div>
              <div className="tnum" style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.01em' }}>{Math.round(m.value).toLocaleString()}</div>
              <div style={{ fontSize: 11, color: 'var(--text-2)' }}>{m.sub}</div>
            </button>
          )
        })}
      </div>

      <Card padding={24} style={{ background: 'var(--primary)', color: 'var(--text-on-primary)', border: 'none', textAlign: 'center' }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8 }}>Daily target</div>
        <div className="tnum" style={{ fontSize: 56, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 4, lineHeight: 1 }}>
          <CountUp to={displayKcal} />
        </div>
        <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>kcal per day</div>
      </Card>

      {calorieMethod === 'custom' && (
        <div style={{ marginTop: 16 }}>
          <Input
            label="Custom daily kcal"
            type="number"
            value={customKcal}
            onChange={(e) => onMethodChange('custom', e.target.value)}
            suffix="kcal"
            min={1200}
            max={5000}
          />
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
        <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--border-2)' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>BMR</div>
          <div className="tnum" style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>
            {bmr.toLocaleString()} <span style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 500 }}>kcal</span>
          </div>
        </div>
        <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--border-2)' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>TDEE</div>
          <div className="tnum" style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>
            {tdee.toLocaleString()} <span style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 500 }}>kcal</span>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Step 4 ───────────────────────────────────────────────────────────────────

interface Step4Props {
  notifEnabled: boolean
  notifTime: string
  onToggle: (enabled: boolean) => void
  onTimeChange: (time: string) => void
}

function Step4({ notifEnabled, notifTime, onToggle, onTimeChange }: Step4Props) {
  return (
    <>
      <StepTitle title="Notifications" subtitle="Daily reminders keep the habit easy." />
      <Card padding={20}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--primary-50)', color: 'var(--primary)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <Icon name="bell" size={20} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Daily reminder</div>
            <div style={{ fontSize: 13, color: 'var(--text-2)' }}>We'll nudge you to log dinner</div>
          </div>
          <Toggle checked={notifEnabled} onChange={onToggle} aria-label="Toggle daily reminder" />
        </div>

        {notifEnabled && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-2)' }}>
            <Input
              label="Reminder time"
              type="time"
              value={notifTime}
              onChange={(e) => onTimeChange(e.target.value)}
            />
          </div>
        )}
      </Card>

      <div style={{
        marginTop: 16, padding: 14, borderRadius: 12,
        background: 'var(--accent-50)', border: '1px solid color-mix(in oklab, var(--accent) 20%, white)',
        fontSize: 13, color: 'var(--text)',
      }}>
        <strong style={{ color: 'var(--accent)' }}>Tip —</strong>{' '}
        Log your meals within a few hours; memory fades fast.
      </div>
    </>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export function OnboardingPage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const { updateProfile } = useProfileStore()
  const { initLog } = useLogStore()
  const { enableNotifications } = useNotifications()

  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [loading, setLoading] = useState(false)

  const [basic, setBasic] = useState<BasicInfo>({
    name: '', age: '', gender: 'male', heightCm: '', currentWeightKg: '',
  })

  const [goalSetup, setGoalSetup] = useState<GoalSetup>({
    targetWeightKg: '', activityLevel: 'moderate',
  })

  const [pace, setPace] = useState<PaceId>('gradual')
  const [customPace, setCustomPace] = useState('')

  const [calorieMethod, setCalorieMethod] = useState<CalorieMethod>('tdee')
  const [customKcal, setCustomKcal] = useState('')

  const [notifEnabled, setNotifEnabled] = useState(false)
  const [notifTime, setNotifTime] = useState('08:00')

  const bmr = useMemo(() => calculateBMR(
    Number(basic.currentWeightKg),
    Number(basic.heightCm),
    Number(basic.age),
    basic.gender,
  ), [basic.currentWeightKg, basic.heightCm, basic.age, basic.gender])

  const tdee = useMemo(() => calculateTDEE(bmr, goalSetup.activityLevel), [bmr, goalSetup.activityLevel])

  const paceKg = pace === 'gradual' ? 0.5 : pace === 'aggressive' ? 1.0 : (parseFloat(customPace) || 0.5)
  const deficit = Math.round((paceKg * 7700) / 7)
  const goalKcal = Math.max(1200, tdee - deficit)

  const displayKcal = useMemo(() => {
    if (calorieMethod === 'bmr') return Math.max(1200, bmr - deficit)
    if (calorieMethod === 'custom') return Number(customKcal) || goalKcal
    return goalKcal
  }, [calorieMethod, bmr, deficit, customKcal, goalKcal])

  function next() {
    setDir(1)
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1))
  }

  function prev() {
    setDir(-1)
    setStep((s) => Math.max(0, s - 1))
  }

  function handlePaceChange(p: PaceId, custom: string) {
    setPace(p)
    setCustomPace(custom)
  }

  function handleMethodChange(method: CalorieMethod, kcal: string) {
    setCalorieMethod(method)
    if (method === 'custom') setCustomKcal(kcal)
  }

  async function handleFinish() {
    if (!user) return
    setLoading(true)
    try {
      if (notifEnabled) await enableNotifications()

      const profile: Partial<UserProfile> = {
        name: basic.name.trim(),
        age: Number(basic.age),
        gender: basic.gender,
        heightCm: Number(basic.heightCm),
        currentWeightKg: Number(basic.currentWeightKg),
        targetWeightKg: Number(goalSetup.targetWeightKg),
        activityLevel: goalSetup.activityLevel,
        goalPace: paceKg,
        calorieMethod,
        dailyGoalKcal: displayKcal,
        bmrKcal: Math.round(bmr),
        tdeeKcal: Math.round(tdee),
        notificationEnabled: notifEnabled,
        notificationTime: notifTime,
        onboardingComplete: true,
      }

      await updateProfile(user.uid, profile)
      await initLog(user.uid, { bmrKcal: Math.round(bmr), dailyGoalKcal: displayKcal })
      navigate('/', { replace: true })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-in" style={{ minHeight: '100dvh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: '1px solid var(--border-2)', background: 'var(--surface)', flexShrink: 0,
      }}>
        <Logo size={28} />
        <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>KcalTrack</div>
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 13, color: 'var(--text-2)' }}>Step {step + 1} of {TOTAL_STEPS}</div>
      </header>

      {/* Progress bar */}
      <div style={{ padding: '0 24px', background: 'var(--surface)', flexShrink: 0 }}>
        <div style={{ maxWidth: 560, margin: '0 auto', padding: '12px 0' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <div
                key={i}
                aria-hidden="true"
                style={{
                  flex: 1, height: 4, borderRadius: 2,
                  background: i <= step ? 'var(--primary)' : 'var(--border-2)',
                  transition: 'background 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Step content */}
      <div style={{ flex: 1, padding: 24, display: 'grid', placeItems: 'start center', overflowY: 'auto' }}>
        <div
          key={step}
          style={{
            width: '100%', maxWidth: 560,
            animation: `slideStep${dir > 0 ? 'R' : 'L'} 280ms ease-out both`,
          }}
        >
          <style>{`
            @keyframes slideStepR { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
            @keyframes slideStepL { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
          `}</style>

          {step === 0 && <Step1 data={basic} onChange={setBasic} />}
          {step === 1 && (
            <Step2
              goal={goalSetup}
              pace={pace}
              customPace={customPace}
              onGoalChange={setGoalSetup}
              onPaceChange={handlePaceChange}
            />
          )}
          {step === 2 && (
            <Step3
              bmr={Math.round(bmr)}
              tdee={Math.round(tdee)}
              goalKcal={goalKcal}
              deficit={deficit}
              displayKcal={displayKcal}
              calorieMethod={calorieMethod}
              customKcal={customKcal}
              onMethodChange={handleMethodChange}
            />
          )}
          {step === 3 && (
            <Step4
              notifEnabled={notifEnabled}
              notifTime={notifTime}
              onToggle={setNotifEnabled}
              onTimeChange={setNotifTime}
            />
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        position: 'sticky', bottom: 0, background: 'var(--surface)',
        borderTop: '1px solid var(--border-2)',
        padding: '16px 24px',
        display: 'flex', justifyContent: 'space-between', gap: 12,
        flexShrink: 0,
      }}>
        <Button variant="secondary" onClick={prev} disabled={step === 0}>Back</Button>
        {step < TOTAL_STEPS - 1
          ? <Button variant="primary" onClick={next} iconRight={<Icon name="chevR" size={16} />}>Continue</Button>
          : <Button variant="primary" onClick={handleFinish} loading={loading}>Finish Setup</Button>
        }
      </div>
    </div>
  )
}

import { useState, useCallback } from 'react'
import { MobileHeader } from '../components/layout/MobileHeader'
import { PageHeader } from '../components/layout/PageHeader'
import { Ring } from '../components/ui/Ring'
import { CountUp } from '../components/ui/CountUp'
import { Badge } from '../components/ui/Badge'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Card } from '../components/ui/Card'
import { Icon } from '../components/ui/Icon'
import { IconBtn } from '../components/ui/IconBtn'
import { Sheet } from '../components/ui/Sheet'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { MealSlot } from '../components/log/MealSlot'
import type { MealItem } from '../components/log/MealSlot'
import { MealEntryModal } from '../components/log/MealEntryModal'
import { DailySummaryBar } from '../components/log/DailySummaryBar'
import { AdaptiveGoalBanner } from '../components/log/AdaptiveGoalBanner'
import { useAuthStore } from '../store/authStore'
import { useProfileStore } from '../store/profileStore'
import { useLogStore } from '../store/logStore'
import { useDailyLog } from '../hooks/useDailyLog'
import { useWeightLog } from '../hooks/useWeightLog'
import { useAdaptiveGoal } from '../hooks/useAdaptiveGoal'
import { useViewport } from '../hooks/useViewport'
import { formatHeaderDate } from '../utils/dateHelpers'
import { MEAL_KEYS, type MealKey } from '../types'
import type { FoodResult } from '../types'

function greeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

type LocalItems = Record<MealKey, MealItem[]>

const EMPTY_LOCAL: LocalItems = {
  coffee: [], breakfast: [], lunch: [], snacks: [], dinner: [], others: [],
}

export function HomePage() {
  const user = useAuthStore((s) => s.user)
  const profile = useProfileStore((s) => s.profile)
  const { todayLog } = useLogStore()
  const { setMeal } = useDailyLog()
  const { log: logWeight } = useWeightLog()
  const { suggestion, apply: applyAdaptiveGoal } = useAdaptiveGoal()
  const { isMobile, isDesktop } = useViewport()

  const [activeMeal, setActiveMeal] = useState<MealKey | null>(null)
  const [localItems, setLocalItems] = useState<LocalItems>(EMPTY_LOCAL)
  const [flashSlot, setFlashSlot] = useState<MealKey | null>(null)
  const [showWeightSheet, setShowWeightSheet] = useState(false)
  const [weightInput, setWeightInput] = useState('')
  const [weightLogging, setWeightLogging] = useState(false)
  const [adaptiveDismissed, setAdaptiveDismissed] = useState(false)

  const goal = profile?.dailyGoalKcal ?? 2000
  const consumed = todayLog?.total ?? 0
  const bmrDeficit = (profile?.bmrKcal ?? 0) - consumed
  const goalDeficit = goal - consumed
  const firstName = profile?.name ?? user?.displayName?.split(' ')[0] ?? 'there'

  const handleAddFood = useCallback((food: FoodResult) => {
    if (!activeMeal) return
    const item: MealItem = { id: `${Date.now()}-${Math.random()}`, name: food.name, kcal: food.kcal }
    setLocalItems((prev) => ({ ...prev, [activeMeal]: [...prev[activeMeal], item] }))
    setFlashSlot(activeMeal)
    setTimeout(() => setFlashSlot(null), 900)
  }, [activeMeal])

  function handleRemoveItem(mealKey: MealKey, id: string) {
    const item = localItems[mealKey].find((i) => i.id === id)
    if (!item) return
    setLocalItems((prev) => ({ ...prev, [mealKey]: prev[mealKey].filter((i) => i.id !== id) }))
    setMeal(mealKey, Math.max(0, (todayLog?.[mealKey] ?? 0) - item.kcal))
  }

  async function handleLogWeight() {
    if (!weightInput || Number(weightInput) <= 0) return
    setWeightLogging(true)
    try {
      await logWeight(Number(weightInput))
      setShowWeightSheet(false)
      setWeightInput('')
    } finally {
      setWeightLogging(false)
    }
  }

  const weightBtn = (
    <IconBtn onClick={() => setShowWeightSheet(true)} title="Log weight" aria-label="Log weight">
      <Icon name="scale" size={20} />
    </IconBtn>
  )

  return (
    <div className="page-in" style={{ paddingBottom: 120 }}>
      {isMobile && (
        <MobileHeader
          title={`${greeting()}, ${firstName}!`}
          subtitle={formatHeaderDate()}
          right={weightBtn}
        />
      )}

      <div style={{ padding: isMobile ? '20px' : '0', maxWidth: 1040, margin: '0 auto' }}>
        {!isMobile && (
          <PageHeader
            title={`${greeting()}, ${firstName}`}
            subtitle={formatHeaderDate()}
            actions={
              <Button
                variant="secondary"
                icon={<Icon name="scale" size={16} />}
                onClick={() => setShowWeightSheet(true)}
              >
                Log weight
              </Button>
            }
          />
        )}

        {suggestion && !adaptiveDismissed && (
          <AdaptiveGoalBanner
            suggestion={suggestion}
            onApply={applyAdaptiveGoal}
            onDismiss={() => setAdaptiveDismissed(true)}
          />
        )}

        {/* Ring + summary */}
        <Card
          padding={isMobile ? 20 : 28}
          style={{
            marginBottom: 20,
            display: 'flex',
            gap: isDesktop ? 32 : 20,
            alignItems: 'center',
            flexDirection: isMobile ? 'column' : 'row',
          }}
        >
          <Ring
            value={consumed}
            goal={goal}
            size={isMobile ? 200 : 240}
            stroke={isMobile ? 16 : 20}
          />
          <div style={{ flex: 1, width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>Today's progress</div>
              <div style={{ flex: 1 }} />
              <Badge color="var(--primary)" bg="var(--primary-50)">on track</Badge>
            </div>
            <div className="tnum" style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 6, lineHeight: 1.1 }}>
              <CountUp to={consumed} />{' '}
              <span style={{ color: 'var(--text-2)', fontSize: 18, fontWeight: 500 }}>
                / {goal.toLocaleString()} kcal
              </span>
            </div>
            <div style={{ marginTop: 14 }}>
              <ProgressBar value={consumed} max={goal} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Deficit (BMR)
                </div>
                <div className="tnum" style={{ fontSize: 18, fontWeight: 600, marginTop: 2, color: bmrDeficit > 0 ? 'var(--success)' : 'var(--text)' }}>
                  {bmrDeficit > 0 ? '−' : '+'}{Math.abs(Math.round(bmrDeficit)).toLocaleString()}{' '}
                  <span style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 500 }}>kcal</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Deficit (Goal)
                </div>
                <div className="tnum" style={{ fontSize: 18, fontWeight: 600, marginTop: 2, color: goalDeficit > 0 ? 'var(--success)' : 'var(--error)' }}>
                  {goalDeficit > 0 ? '−' : '+'}{Math.abs(Math.round(goalDeficit)).toLocaleString()}{' '}
                  <span style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 500 }}>kcal</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Meals label */}
        <div style={{
          fontSize: 13, fontWeight: 600, color: 'var(--text-2)',
          letterSpacing: '0.04em', textTransform: 'uppercase',
          padding: '4px 4px 10px',
        }}>
          Meals
        </div>

        {/* Meal grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? '1fr 1fr' : '1fr',
          gap: 12,
        }}>
          {MEAL_KEYS.map((key) => (
            <MealSlot
              key={key}
              mealKey={key}
              kcal={todayLog?.[key] ?? 0}
              items={localItems[key]}
              onAdd={() => setActiveMeal(key)}
              onRemove={(id) => handleRemoveItem(key, id)}
              flashing={flashSlot === key}
            />
          ))}
        </div>
      </div>

      <DailySummaryBar total={consumed} bmrDeficit={bmrDeficit} goalDeficit={goalDeficit} />

      <MealEntryModal
        open={activeMeal !== null}
        mealKey={activeMeal ?? 'breakfast'}
        onClose={() => setActiveMeal(null)}
        onAdd={handleAddFood}
      />

      <Sheet open={showWeightSheet} onClose={() => setShowWeightSheet(false)} title="Log today's weight" maxWidth={420}>
        <div style={{ padding: '8px 20px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Input
            label="Weight"
            type="number"
            step={0.1}
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            placeholder={`e.g. ${profile?.currentWeightKg ?? 80}`}
            min={30}
            max={300}
            suffix="kg"
            autoFocus
          />
          <Button
            variant="primary"
            size="lg"
            onClick={handleLogWeight}
            loading={weightLogging}
            disabled={!weightInput || Number(weightInput) <= 0}
          >
            Save
          </Button>
        </div>
      </Sheet>
    </div>
  )
}

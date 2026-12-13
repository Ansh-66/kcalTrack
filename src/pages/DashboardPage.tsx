import type { ReactNode } from 'react'
import { MobileHeader } from '../components/layout/MobileHeader'
import { PageHeader } from '../components/layout/PageHeader'
import { Card } from '../components/ui/Card'
import { Icon } from '../components/ui/Icon'
import { CountUp } from '../components/ui/CountUp'
import { WeightChart } from '../components/charts/WeightChart'
import { DailyCalorieChart } from '../components/charts/DailyCalorieChart'
import { CumulativeDeficitChart } from '../components/charts/CumulativeDeficitChart'
import { MealBreakdownChart } from '../components/charts/MealBreakdownChart'
import { WeeklyPatternChart } from '../components/charts/WeeklyPatternChart'
import { useProfileStore } from '../store/profileStore'
import { useLogStore } from '../store/logStore'
import { useViewport } from '../hooks/useViewport'
import { useAllLogs } from '../hooks/useAllLogs'
import { todayKey } from '../utils/dateHelpers'
import { bmrDeficitFor } from '../utils/dailyLog'
import { kcalToKg } from '../utils/deficit'

export function DashboardPage() {
  const profile = useProfileStore((s) => s.profile)
  const todayLog = useLogStore((s) => s.logs[todayKey()])
  const weightLogs = useLogStore((s) => s.weightLogs)
  const allLogs = useAllLogs()
  const { isMobile, isDesktop } = useViewport()

  const goal = profile?.dailyGoalKcal ?? 2000
  const targetKg = profile?.targetWeightKg ?? (profile?.currentWeightKg ?? 80) - 5

  const profileBmr = profile?.bmrKcal ?? 0
  const totalDeficit = allLogs.reduce((s, l) => s + bmrDeficitFor(l, profileBmr), 0)
  const weightLost = parseFloat(kcalToKg(totalDeficit).toFixed(1))
  const avgDailyKcal = allLogs.length > 0
    ? Math.round(allLogs.reduce((s, l) => s + l.total, 0) / allLogs.length)
    : 0
  const latestWeight = weightLogs.length > 0
    ? [...weightLogs].sort((a, b) => b.date.localeCompare(a.date))[0].weightKg
    : profile?.currentWeightKg ?? null

  const targetDeficitKcal = profile
    ? (profile.currentWeightKg - targetKg) * 7700
    : 0

  const todayTotal = todayLog?.total ?? 0

  return (
    <div className="page-in" style={{ paddingBottom: 'calc(120px + env(safe-area-inset-bottom, 0px))' }}>
      {isMobile && <MobileHeader title="Dashboard" subtitle="All-time progress" />}

      <div style={{ padding: isMobile ? '20px' : '0', maxWidth: 1040, margin: '0 auto' }}>
        {!isMobile && <PageHeader title="Dashboard" subtitle="Your all-time progress at a glance" />}

        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'repeat(3, 1fr)',
          gap: 12,
          marginBottom: 20,
        }}>
          <Stat
            label="Avg Daily kcal"
            value={avgDailyKcal}
            unit="kcal"
            icon={<Icon name="flame" size={18} />}
            color="var(--primary)"
          />
          <Stat
            label="Est. Weight Lost"
            value={weightLost}
            unit="kg"
            icon={<Icon name="trend" size={18} />}
            color="var(--accent)"
          />
          <Stat
            label="Current Weight"
            value={latestWeight ?? 0}
            displayValue={latestWeight != null ? latestWeight.toString() : '—'}
            unit="kg"
            icon={<Icon name="scale" size={18} />}
            color="#6366F1"
          />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isDesktop ? '1fr 1fr' : 'minmax(0, 1fr)',
          gap: 16,
        }}>
          <ChartCard title="Weight Over Time" subtitle="All weigh-ins">
            <WeightChart logs={weightLogs} targetKg={targetKg} />
          </ChartCard>

          <ChartCard title="Daily Calories" subtitle={`Last 30 logged days · Goal: ${goal.toLocaleString()} kcal`}>
            <DailyCalorieChart logs={allLogs} goal={goal} />
          </ChartCard>

          <ChartCard title="Cumulative Deficit" subtitle="All-time kcal below BMR">
            <CumulativeDeficitChart logs={allLogs} targetDeficitKcal={targetDeficitKcal} profileBmrKcal={profileBmr} />
          </ChartCard>

          <ChartCard title="Today's Meal Breakdown" subtitle={`${todayTotal.toLocaleString()} kcal logged`}>
            {todayLog
              ? <MealBreakdownChart log={todayLog} />
              : <div style={{ height: 220, display: 'grid', placeItems: 'center', color: 'var(--text-2)', fontSize: 14 }}>No meals logged yet today</div>
            }
          </ChartCard>

          <ChartCard title="Weekly Pattern" subtitle="Average kcal by weekday, all time" wide>
            <WeeklyPatternChart logs={allLogs} />
          </ChartCard>
        </div>
      </div>
    </div>
  )
}

interface StatProps {
  label: string
  value: number
  displayValue?: string
  unit: string
  icon: ReactNode
  color: string
}

function Stat({ label, value, displayValue, unit, icon, color }: StatProps) {
  return (
    <Card padding={20} style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: `color-mix(in oklab, ${color} 12%, white)`,
          color,
          display: 'grid', placeItems: 'center',
          flexShrink: 0,
        }}>
          {icon}
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {label}
        </div>
      </div>
      <div className="tnum" style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
        <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1 }}>
          {displayValue ?? <CountUp to={value} />}
        </div>
        <div style={{ color: 'var(--text-2)', fontSize: 14, fontWeight: 500 }}>{unit}</div>
      </div>
    </Card>
  )
}

interface ChartCardProps {
  title: string
  subtitle?: string
  children: ReactNode
  wide?: boolean
}

function ChartCard({ title, subtitle, children, wide }: ChartCardProps) {
  return (
    <Card padding={20} style={wide ? { gridColumn: '1 / -1' } : {}}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16, gap: 12 }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em' }}>{title}</div>
          {subtitle && <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{subtitle}</div>}
        </div>
      </div>
      {children}
    </Card>
  )
}

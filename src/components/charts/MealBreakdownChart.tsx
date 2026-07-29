import type { DailyLog } from '../../types'
import { MEAL_LABELS, MEAL_KEYS } from '../../types'
import { useGrow } from '../../hooks/useGrow'

interface Props {
  log: DailyLog
}

const COLORS = ['var(--primary)', 'var(--accent)', '#16A34A', '#F59E0B', '#6366F1', '#9CA3AF']
const SIZE = 220
const INNER = 60

export function MealBreakdownChart({ log }: Props) {
  const grow = useGrow(900)

  const data = MEAL_KEYS.map((key, i) => ({
    name: MEAL_LABELS[key],
    v: log[key],
    color: COLORS[i],
  })).filter((d) => d.v > 0)

  if (data.length === 0) {
    return (
      <div style={{ height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)', fontSize: 13 }}>
        No meals logged today
      </div>
    )
  }

  const total = data.reduce((s, d) => s + d.v, 0)
  const r = SIZE / 2

  let a0 = -Math.PI / 2
  const arcs = data.map((d) => {
    const slice = (d.v / total) * Math.PI * 2 * grow
    const a1 = a0 + slice
    const large = slice > Math.PI ? 1 : 0
    const x0 = r + r * Math.cos(a0), y0 = r + r * Math.sin(a0)
    const x1 = r + r * Math.cos(a1), y1 = r + r * Math.sin(a1)
    const ix0 = r + INNER * Math.cos(a0), iy0 = r + INNER * Math.sin(a0)
    const ix1 = r + INNER * Math.cos(a1), iy1 = r + INNER * Math.sin(a1)
    const path = `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} L ${ix1} ${iy1} A ${INNER} ${INNER} 0 ${large} 0 ${ix0} ${iy0} Z`
    a0 = a1
    return { path, color: d.color, name: d.name, v: d.v, pct: d.v / total }
  })

  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
      <svg width={SIZE} height={SIZE} aria-label="Meal breakdown donut chart" role="img">
        {arcs.map((a, i) => <path key={i} d={a.path} fill={a.color} />)}
        <text x={SIZE / 2} y={SIZE / 2 - 4} textAnchor="middle" fontSize={12} fill="var(--text-2)" fontWeight={600} letterSpacing="0.04em">TOTAL</text>
        <text x={SIZE / 2} y={SIZE / 2 + 18} textAnchor="middle" fontSize={22} fill="var(--text)" fontWeight={600} letterSpacing="-0.02em" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {Math.round(total).toLocaleString()}
        </text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 140 }}>
        {arcs.map((a, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: a.color, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>{a.name}</div>
            <div style={{ color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums' }}>{Math.round(a.v)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

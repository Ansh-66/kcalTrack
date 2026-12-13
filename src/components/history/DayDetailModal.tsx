import { format, parseISO } from 'date-fns'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { goalFor } from '../../utils/dailyLog'
import type { DailyLog } from '../../types'
import { MEAL_LABELS, MEAL_EMOJIS, MEAL_KEYS } from '../../types'

interface Props {
  log: DailyLog
  goal: number
  onClose: () => void
  onEdit: () => void
  inline?: boolean
}

function getStatus(kcal: number, goal: number): { color: string; label: string } {
  const r = kcal / goal
  if (r < 0.95) return { color: 'var(--success)', label: 'Under' }
  if (r < 1.05) return { color: 'var(--warning)', label: 'Near goal' }
  return { color: 'var(--error)', label: 'Over' }
}

export function DayDetailModal({ log, goal, onClose: _onClose, onEdit, inline = false }: Props) {
  const dayGoal = goalFor(log, goal)
  const s = getStatus(log.total, dayGoal)
  const date = parseISO(log.date)
  const total = log.total
  const vsGoal = dayGoal - total

  const content = (
    <div>
      {!inline && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 500 }}>
            {format(date, 'EEEE')}
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>
            {format(date, 'MMMM d, yyyy')}
          </div>
        </div>
      )}

      {/* Total + Vs Goal summary */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, borderRadius: 14, background: 'var(--subtle-bg)', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Total</div>
          <div className="tnum" style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>{total.toLocaleString()}</div>
        </div>
        <div style={{ width: 1, height: 32, background: 'var(--border-2)' }} />
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Vs Goal</div>
          <div className="tnum" style={{ fontSize: 24, fontWeight: 600, color: s.color }}>
            {vsGoal > 0 ? '−' : '+'}{Math.abs(vsGoal).toLocaleString()}
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <Badge color={s.color} bg={`color-mix(in oklab, ${s.color} 12%, white)`}>{s.label}</Badge>
      </div>

      {/* Meal breakdown */}
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 10 }}>
        Meal breakdown
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {MEAL_KEYS.map((key) => {
          const kcal = log[key]
          return (
            <div
              key={key}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 10,
                background: 'var(--subtle-bg)',
              }}
            >
              <div style={{ fontSize: 18 }}>{MEAL_EMOJIS[key]}</div>
              <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{MEAL_LABELS[key]}</div>
              <div style={{ flex: 1, height: 4, background: 'var(--border-2)', borderRadius: 2, overflow: 'hidden', maxWidth: 120 }}>
                {total > 0 && <div style={{ width: `${(kcal / total) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: 2 }} />}
              </div>
              <div className="tnum" style={{ fontSize: 13, color: 'var(--text-2)', minWidth: 50, textAlign: 'right' }}>
                {kcal} <span style={{ fontSize: 11 }}>kcal</span>
              </div>
            </div>
          )
        })}
      </div>

      <Button
        variant="secondary"
        icon={<Icon name="plus" size={16} />}
        onClick={onEdit}
        style={{ width: '100%', marginTop: 16 }}
      >
        Edit this day
      </Button>
    </div>
  )

  if (inline) return content

  return (
    <Card padding={24} style={{ position: 'sticky', top: 20 }}>
      {content}
    </Card>
  )
}

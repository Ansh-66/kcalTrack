import { useEffect, useRef } from 'react'
import { format, parseISO } from 'date-fns'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { goalFor } from '../../utils/dailyLog'
import type { DailyLog } from '../../types'

interface Props {
  logs: DailyLog[]
  goal: number
  selectedDate: string | null
  onSelectDate: (date: string) => void
  focusDate: string | null
  highlightDate: string | null
}

function getStatus(kcal: number, goal: number): { color: string; label: string } {
  const r = kcal / goal
  if (r < 0.95) return { color: 'var(--success)', label: 'Under' }
  if (r < 1.05) return { color: 'var(--warning)', label: 'Near goal' }
  return { color: 'var(--error)', label: 'Over' }
}

export function ListView({ logs, goal, selectedDate, onSelectDate, focusDate, highlightDate }: Props) {
  const focusRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    focusRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [focusDate])
  const sorted = [...logs].sort((a, b) => b.date.localeCompare(a.date))

  if (sorted.length === 0) {
    return (
      <Card padding={20}>
        <p style={{ textAlign: 'center', color: 'var(--text-2)', fontSize: 13, margin: 0, padding: '40px 0' }}>No history yet</p>
      </Card>
    )
  }

  return (
    <Card padding={0}>
      <div style={{ maxHeight: 560, overflowY: 'auto' }}>
        {sorted.map((log, i) => {
          const dayGoal = goalFor(log, goal)
          const s = getStatus(log.total, dayGoal)
          const isSelected = selectedDate === log.date
          const deficit = dayGoal - log.total
          const date = parseISO(log.date)

          return (
            <button
              key={log.date}
              ref={log.date === focusDate ? focusRef : undefined}
              type="button"
              onClick={() => onSelectDate(log.date)}
              className="press"
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 18px', textAlign: 'left',
                background: isSelected ? 'var(--primary-50)' : 'transparent',
                borderBottom: i < sorted.length - 1 ? '1px solid var(--border-2)' : 'none',
                boxShadow: highlightDate === log.date ? 'inset 0 0 0 2px var(--primary)' : 'inset 0 0 0 0 transparent',
                transition: 'background 0.15s, box-shadow 0.6s ease',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'var(--subtle-bg)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <div style={{ fontSize: 9, fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.06em' }}>
                  {format(date, 'MMM').toUpperCase()}
                </div>
                <div className="tnum" style={{ fontSize: 15, fontWeight: 600, lineHeight: 1 }}>
                  {format(date, 'd')}
                </div>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="tnum" style={{ fontWeight: 600, fontSize: 15 }}>
                    {log.total.toLocaleString()} kcal
                  </div>
                  <Badge color={s.color}>{s.label}</Badge>
                </div>
                <div style={{ marginTop: 6, position: 'relative', height: 4, background: 'var(--border-2)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min(100, (log.total / dayGoal) * 100)}%`, height: '100%', background: s.color, borderRadius: 2 }} />
                </div>
              </div>

              <div className="tnum" style={{ textAlign: 'right', fontSize: 13, color: deficit > 0 ? 'var(--success)' : 'var(--error)', fontWeight: 600, flexShrink: 0 }}>
                {deficit > 0 ? '−' : '+'}{Math.abs(deficit).toLocaleString()}
              </div>
            </button>
          )
        })}
      </div>
    </Card>
  )
}

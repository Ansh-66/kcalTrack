import { useEffect, useState } from 'react'
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth } from 'date-fns'
import { Icon } from '../ui/Icon'
import { Card } from '../ui/Card'
import { IconBtn } from '../ui/IconBtn'
import { useViewport } from '../../hooks/useViewport'
import { goalFor } from '../../utils/dailyLog'
import { calendarMonthFor } from '../../utils/dateHelpers'
import type { DailyLog } from '../../types'

interface Props {
  logs: DailyLog[]
  goal: number
  selectedDate: string | null
  onSelectDate: (date: string) => void
  minDate: string
  maxDate: string
  onOpenEmpty: (date: string) => void
  focusDate: string | null
  highlightDate: string | null
}

function statusColor(kcal: number, goal: number): string {
  const r = kcal / goal
  if (r < 0.95) return 'var(--success)'
  if (r < 1.05) return 'var(--warning)'
  return 'var(--error)'
}

const DAY_HEADERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

// Shared by unlogged-day dots and the legend so they can't drift apart
const NOT_LOGGED_COLOR = 'var(--text-3)'
const MUTED_TEXT_COLOR = 'var(--text-3)'

export function CalendarView({
  logs, goal, selectedDate, onSelectDate, minDate, maxDate, onOpenEmpty, focusDate, highlightDate,
}: Props) {
  const [viewMonth, setViewMonth] = useState(() => calendarMonthFor(focusDate))
  const { isMobile } = useViewport()
  // Tighter spacing on phones so 7 columns fit at 320px without overflowing the card
  const cellGap = isMobile ? 2 : 4

  // Open on the focused day's month, including when the focus resolves after logs load
  useEffect(() => {
    if (focusDate) setViewMonth(calendarMonthFor(focusDate))
  }, [focusDate])

  const logMap = new Map(logs.map((l) => [l.date, l]))

  const monthStart = startOfMonth(viewMonth)
  const monthEnd = endOfMonth(viewMonth)
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 })
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })
  const days = eachDayOfInterval({ start: calStart, end: calEnd })

  return (
    <Card padding={isMobile ? 12 : 20} style={{ minWidth: 0, maxWidth: '100%' }}>
      {/* Month navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ fontSize: 16, fontWeight: 600 }}>{format(viewMonth, 'MMMM yyyy')}</div>
        <div style={{ display: 'flex', gap: 6 }}>
          <IconBtn
            variant="ghost"
            size={32}
            onClick={() => setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1))}
            aria-label="Previous month"
          >
            <Icon name="chevL" size={16} />
          </IconBtn>
          <IconBtn
            variant="ghost"
            size={32}
            onClick={() => setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1))}
            aria-label="Next month"
          >
            <Icon name="chevR" size={16} />
          </IconBtn>
        </div>
      </div>

      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: cellGap, marginBottom: 4 }}>
        {DAY_HEADERS.map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--text-3)', padding: '4px 0', letterSpacing: '0.04em' }}>
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: cellGap }}>
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const log = logMap.get(dateStr)
          const inMonth = isSameMonth(day, viewMonth)
          const isSelected = selectedDate === dateStr
          // Unlogged days inside the loggable range stay tappable so they can be backfilled
          const inRange = dateStr >= minDate && dateStr <= maxDate
          const tappable = inMonth && (!!log || inRange)
          const color = log ? statusColor(log.total, goalFor(log, goal)) : NOT_LOGGED_COLOR
          const isFuture = dateStr > maxDate
          const isHighlighted = inMonth && highlightDate === dateStr

          function handleClick() {
            if (log) onSelectDate(dateStr)
            else if (inRange) onOpenEmpty(dateStr)
          }

          return (
            <button
              key={dateStr}
              type="button"
              onClick={handleClick}
              disabled={!tappable}
              aria-label={`${format(day, 'MMMM d')}: ${log ? `${log.total} kcal` : inRange ? 'not logged, add entries' : 'no entry'}`}
              aria-pressed={isSelected}
              className={tappable ? 'press' : ''}
              style={{
                minHeight: 44,
                minWidth: 0,
                borderRadius: 10,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
                background: isSelected ? 'var(--primary)' : tappable ? 'var(--subtle-bg)' : 'transparent',
                color: isSelected ? 'var(--text-on-primary)' : !inMonth || isFuture ? MUTED_TEXT_COLOR : 'var(--text)',
                border: isSelected ? 'none' : tappable ? '1px solid var(--border-2)' : 'none',
                cursor: tappable ? 'pointer' : 'default',
                boxShadow: isHighlighted ? '0 0 0 2px var(--primary)' : '0 0 0 0 transparent',
                transition: 'all 0.15s, box-shadow 0.6s ease',
                opacity: !inMonth ? 0.3 : 1,
              }}
            >
              <div className="tnum" style={{ fontSize: 13, fontWeight: 600 }}>{format(day, 'd')}</div>
              {tappable && (
                <div style={{ width: 6, height: 6, borderRadius: 3, background: isSelected ? 'var(--text-on-primary)' : color }} />
              )}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-2)', display: 'flex', gap: '8px 16px', justifyContent: 'center', flexWrap: 'wrap', fontSize: 12 }}>
        {[
          { c: 'var(--success)', l: 'Under goal' },
          { c: 'var(--warning)', l: 'Near goal' },
          { c: 'var(--error)', l: 'Over goal' },
          { c: NOT_LOGGED_COLOR, l: 'Not logged' },
        ].map((x) => (
          <div key={x.l} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)' }}>
            <div style={{ width: 8, height: 8, borderRadius: 4, background: x.c }} />
            {x.l}
          </div>
        ))}
      </div>
    </Card>
  )
}

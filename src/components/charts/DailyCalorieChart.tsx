import { useEffect, useRef, useState } from 'react'
import { format, parseISO } from 'date-fns'
import type { DailyLog } from '../../types'
import { goalFor } from '../../utils/dailyLog'
import { useGrow } from '../../hooks/useGrow'

interface Props {
  logs: DailyLog[]
  goal: number
  days?: number
}

const PAD = { l: 40, r: 12, t: 16, b: 28 }
const H = 220

export function DailyCalorieChart({ logs, goal, days = 30 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(300)
  const [hover, setHover] = useState<number | null>(null)
  const grow = useGrow(700)

  useEffect(() => {
    if (!containerRef.current) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(containerRef.current)
    setWidth(containerRef.current.offsetWidth)
    return () => ro.disconnect()
  }, [])

  const sorted = [...logs].sort((a, b) => a.date.localeCompare(b.date)).slice(-days)

  if (sorted.length === 0) {
    return (
      <div ref={containerRef} style={{ height: H, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)', fontSize: 13 }}>
        No daily logs yet
      </div>
    )
  }

  const data = sorted.map((l) => ({
    x: format(parseISO(l.date), 'd MMM'),
    v: l.total,
    over: l.total > goalFor(l, goal),
  }))

  const n = data.length
  const W = width
  const w = W - PAD.l - PAD.r
  const h = H - PAD.t - PAD.b

  const maxVal = Math.max(...data.map((d) => d.v), goal || 0) * 1.1
  const bw = (w / n) * 0.64
  const gap = (w / n) * 0.36
  const y = (v: number) => PAD.t + (1 - v / maxVal) * h
  const xLeft = (i: number) => PAD.l + i * (bw + gap) + gap / 2
  const xCenter = (i: number) => xLeft(i) + bw / 2
  const goalY = y(goal)

  return (
    <div ref={containerRef} style={{ width: '100%', position: 'relative' }}>
      <svg width={W} height={H} aria-label="Daily calorie intake chart" role="img">
        {[0, 0.5, 1].map((t, i) => (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(maxVal * t)} y2={y(maxVal * t)} stroke="var(--border-2)" strokeDasharray="3 4" />
            <text x={PAD.l - 8} y={y(maxVal * t) + 4} fontSize={10} fill="var(--text-3)" textAnchor="end">{Math.round(maxVal * t)}</text>
          </g>
        ))}

        {data.map((d, i) => {
          const barH = Math.max(2, ((H - PAD.t - PAD.b) * d.v / maxVal) * grow)
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect
                x={xLeft(i)} y={H - PAD.b - barH} width={bw} height={barH}
                rx={4}
                fill={d.over ? 'var(--error)' : 'var(--primary)'}
                opacity={hover === null || hover === i ? 1 : 0.55}
                style={{ transition: 'opacity 0.15s' }}
              />
            </g>
          )
        })}

        <line x1={PAD.l} y1={goalY} x2={W - PAD.r} y2={goalY} stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="5 4" />
        <text x={W - PAD.r - 4} y={goalY - 6} fontSize={10} fill="var(--accent)" textAnchor="end" fontWeight={600}>Goal {goal.toLocaleString()}</text>

        {data.map((d, i) => {
          if (n > 10 && i % Math.ceil(n / 6) !== 0 && i !== n - 1) return null
          return <text key={i} x={xCenter(i)} y={H - 8} fontSize={10} fill="var(--text-3)" textAnchor="middle">{d.x}</text>
        })}
      </svg>

      {hover !== null && (
        <div style={{
          position: 'absolute',
          left: Math.min(Math.max(xCenter(hover) - 55, 0), W - 110),
          top: y(data[hover].v) - 48,
          background: 'var(--text)', color: 'var(--bg)',
          padding: '6px 10px', borderRadius: 8, fontSize: 12,
          pointerEvents: 'none', whiteSpace: 'nowrap',
        }}>
          <div style={{ fontWeight: 600 }}>{Math.round(data[hover].v).toLocaleString()} kcal</div>
          <div style={{ opacity: 0.7 }}>{data[hover].x}</div>
        </div>
      )}
    </div>
  )
}

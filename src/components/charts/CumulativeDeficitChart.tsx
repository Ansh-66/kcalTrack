import { useEffect, useRef, useState } from 'react'
import { format, parseISO } from 'date-fns'
import type { DailyLog } from '../../types'
import { useGrow } from '../../hooks/useGrow'
import { runningCumulativeDeficit } from '../../utils/deficit'
import { bmrDeficitFor } from '../../utils/dailyLog'

interface Props {
  logs: DailyLog[]
  targetDeficitKcal: number
  profileBmrKcal: number
}

const PAD = { l: 48, r: 12, t: 16, b: 28 }
const H = 220

export function CumulativeDeficitChart({ logs, targetDeficitKcal, profileBmrKcal }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(300)
  const [hover, setHover] = useState<number | null>(null)
  const grow = useGrow(900)

  useEffect(() => {
    if (!containerRef.current) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(containerRef.current)
    setWidth(containerRef.current.offsetWidth)
    return () => ro.disconnect()
  }, [])

  const sorted = [...logs].sort((a, b) => a.date.localeCompare(b.date))

  if (sorted.length === 0) {
    return (
      <div ref={containerRef} style={{ height: H, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)', fontSize: 13 }}>
        No data yet
      </div>
    )
  }

  const deficits = sorted.map((l) => bmrDeficitFor(l, profileBmrKcal))
  const cumulative = runningCumulativeDeficit(deficits)
  const n = sorted.length

  const data = sorted.map((l, i) => ({
    x: format(parseISO(l.date), 'd MMM'),
    v: cumulative[i],
  }))

  const W = width
  const w = W - PAD.l - PAD.r
  const h = H - PAD.t - PAD.b

  const values = data.map((d) => d.v)
  const minVal = Math.min(0, ...values)
  const maxVal = Math.max(...values, targetDeficitKcal, 1)

  const x = (i: number) => PAD.l + (n > 1 ? (i / (n - 1)) * w : w / 2)
  const y = (v: number) => PAD.t + (1 - (v - minVal) / (maxVal - minVal)) * h

  const pts = data.map((d, i) => [x(i), y(d.v)] as [number, number])
  const path = pts.map((pt, i) => (i === 0 ? `M ${pt[0]},${pt[1]}` : `L ${pt[0]},${pt[1]}`)).join(' ')
  const zeroY = y(0)
  const area = `${path} L ${pts[pts.length - 1][0]},${zeroY} L ${pts[0][0]},${zeroY} Z`
  const targetY = y(targetDeficitKcal)

  return (
    <div ref={containerRef} style={{ width: '100%', position: 'relative' }}>
      <svg width={W} height={H} aria-label="Cumulative deficit chart" role="img">
        <defs>
          <linearGradient id="cdc-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.25} />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.03} />
          </linearGradient>
          <clipPath id="cdc-clip">
            <rect x={PAD.l} y={0} width={grow * w} height={H} />
          </clipPath>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const tickY = PAD.t + t * h
          const tickVal = Math.round(maxVal - (maxVal - minVal) * t)
          return (
            <g key={i}>
              <line x1={PAD.l} x2={W - PAD.r} y1={tickY} y2={tickY} stroke="var(--border-2)" strokeDasharray="3 4" />
              <text x={PAD.l - 8} y={tickY + 4} fontSize={10} fill="var(--text-3)" textAnchor="end">{tickVal.toLocaleString()}</text>
            </g>
          )
        })}

        <line x1={PAD.l} y1={zeroY} x2={W - PAD.r} y2={zeroY} stroke="var(--border)" strokeWidth={1} />

        <line x1={PAD.l} y1={targetY} x2={W - PAD.r} y2={targetY} stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="5 4" />
        <text x={W - PAD.r - 4} y={targetY - 5} textAnchor="end" fill="var(--accent)" fontSize={9} fontWeight={600}>Target</text>

        <g clipPath="url(#cdc-clip)">
          <path d={area} fill="url(#cdc-grad)" />
          <path d={path} fill="none" stroke="var(--primary)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {hover !== null && (
          <circle cx={pts[hover][0]} cy={pts[hover][1]} r={5} fill="var(--surface)" stroke="var(--primary)" strokeWidth={2} />
        )}

        {data.map((_, i) => (
          <rect
            key={i}
            x={x(i) - 10} y={0} width={20} height={H}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          />
        ))}

        {data.map((d, i) => {
          if (i % Math.ceil(n / 6) !== 0 && i !== n - 1) return null
          return <text key={i} x={x(i)} y={H - 8} fontSize={10} fill="var(--text-3)" textAnchor="middle">{d.x}</text>
        })}
      </svg>

      {hover !== null && (
        <div style={{
          position: 'absolute',
          left: Math.min(Math.max(x(hover) - 60, 0), W - 120),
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

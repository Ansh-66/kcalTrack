import { useEffect, useRef, useState } from 'react'
import { format, parseISO } from 'date-fns'
import type { WeightLog } from '../../types'
import { useGrow } from '../../hooks/useGrow'

interface Props {
  logs: WeightLog[]
  targetKg: number
}

const PAD = { l: 40, r: 16, t: 16, b: 28 }
const H = 220

export function WeightChart({ logs, targetKg }: Props) {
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

  if (logs.length === 0) {
    return (
      <div ref={containerRef} style={{ height: H, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-2)', fontSize: 13 }}>
        No weight entries yet
      </div>
    )
  }

  const data = [...logs]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((l) => ({ v: l.weightKg, x: format(parseISO(l.date), 'd MMM') }))

  const values = data.map((d) => d.v)
  const minY = Math.min(...values, targetKg) - 0.3
  const maxY = Math.max(...values, targetKg) + 0.3

  const W = width
  const w = W - PAD.l - PAD.r
  const h = H - PAD.t - PAD.b
  const n = data.length

  const x = (i: number) => PAD.l + (n > 1 ? (i / (n - 1)) * w : w / 2)
  const y = (v: number) => PAD.t + (1 - (v - minY) / (maxY - minY)) * h

  const pts = data.map((d, i) => [x(i), y(d.v)] as [number, number])
  const path = pts.map((pt, i) => (i === 0 ? `M ${pt[0]},${pt[1]}` : `L ${pt[0]},${pt[1]}`)).join(' ')
  const area = `${path} L ${pts[pts.length - 1][0]},${PAD.t + h} L ${pts[0][0]},${PAD.t + h} Z`
  const targetY = y(targetKg)

  const yticks = 4
  const ticks = Array.from({ length: yticks + 1 }, (_, i) => minY + (maxY - minY) * (i / yticks))

  const clipW = grow * w

  return (
    <div ref={containerRef} style={{ width: '100%', position: 'relative' }}>
      <svg width={W} height={H} aria-label="Weight over time chart" role="img">
        <defs>
          <linearGradient id="wc-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.18} />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
          </linearGradient>
          <clipPath id="wc-clip">
            <rect x={PAD.l} y={0} width={clipW} height={H} />
          </clipPath>
        </defs>

        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="var(--border-2)" strokeDasharray="3 4" />
            <text x={PAD.l - 8} y={y(t) + 4} fontSize={10} fill="var(--text-3)" textAnchor="end">{t.toFixed(1)}</text>
          </g>
        ))}

        <line x1={PAD.l} y1={targetY} x2={W - PAD.r} y2={targetY} stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="5 4" />
        <text x={W - PAD.r - 4} y={targetY - 5} textAnchor="end" fill="var(--accent)" fontSize={9} fontWeight={600}>Target {targetKg}kg</text>

        <g clipPath="url(#wc-clip)">
          <path d={area} fill="url(#wc-grad)" />
          <path d={path} fill="none" stroke="var(--primary)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {pts.map((pt, i) => (
          <circle
            key={i}
            cx={pt[0]} cy={pt[1]}
            r={hover === i ? 5 : 0}
            fill="var(--surface)" stroke="var(--primary)" strokeWidth={2}
            style={{ transition: 'r 0.15s' }}
          />
        ))}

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
          if (n > 10 && i % Math.ceil(n / 6) !== 0 && i !== n - 1) return null
          return <text key={i} x={x(i)} y={H - 8} fontSize={10} fill="var(--text-3)" textAnchor="middle">{d.x}</text>
        })}
      </svg>

      {hover !== null && (
        <div style={{
          position: 'absolute',
          left: Math.min(Math.max(x(hover) - 55, 0), W - 110),
          top: y(data[hover].v) - 48,
          background: 'var(--text)', color: 'var(--bg)',
          padding: '6px 10px', borderRadius: 8, fontSize: 12,
          pointerEvents: 'none', whiteSpace: 'nowrap',
        }}>
          <div style={{ fontWeight: 600 }}>{data[hover].v.toFixed(1)} kg</div>
          <div style={{ opacity: 0.7 }}>{data[hover].x}</div>
        </div>
      )}
    </div>
  )
}

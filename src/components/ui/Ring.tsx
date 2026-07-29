import { useEffect, useRef, useState } from 'react'

interface RingProps {
  value: number
  goal: number
  size?: number
  stroke?: number
  className?: string
}

export function Ring({ value, goal, size = 200, stroke = 16, className }: RingProps) {
  const r = (size - stroke) / 2
  const cx = size / 2
  const cy = size / 2
  const circumference = 2 * Math.PI * r

  const pct = goal > 0 ? Math.min(1, value / goal) : 0
  const [animPct, setAnimPct] = useState(0)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    startRef.current = null
    const target = pct

    const animate = (ts: number) => {
      if (startRef.current === null) startRef.current = ts
      const t = Math.min((ts - startRef.current) / 900, 1)
      const eased = 1 - (1 - t) ** 3
      setAnimPct(eased * target)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setAnimPct(target)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [pct])

  const dashOffset = circumference - animPct * circumference
  const remaining = Math.max(0, goal - value)
  const isOver = value > goal

  const color = isOver ? 'var(--error)' : pct > 0.85 ? 'var(--warning)' : 'var(--primary)'

  return (
    <div className={className} style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-label={`${value} of ${goal} calories consumed`}
        role="img"
      >
        {/* Track */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--border-2)"
          strokeWidth={stroke}
        />
        {/* Progress */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cy})`}
        />
      </svg>

      {/* Center text */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 2,
      }}>
        <div
          className="tnum"
          style={{ fontSize: size * 0.14, fontWeight: 700, lineHeight: 1, color: 'var(--text)' }}
        >
          {remaining.toLocaleString()}
        </div>
        <div style={{ fontSize: size * 0.065, color: 'var(--text-2)', textAlign: 'center', lineHeight: 1.2 }}>
          of {goal.toLocaleString()} kcal
        </div>
      </div>
    </div>
  )
}

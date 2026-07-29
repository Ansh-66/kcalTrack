interface ProgressBarProps {
  value: number
  max: number
  color?: string
  height?: number
  className?: string
  showLabel?: boolean
}

export function ProgressBar({
  value,
  max,
  color = 'var(--primary)',
  height = 6,
  className = '',
  showLabel = false,
}: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0

  return (
    <div className={className}>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-2)', marginBottom: 4 }}>
          <span>{value.toLocaleString()}</span>
          <span>{pct}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        style={{
          width: '100%', height,
          background: 'var(--border-2)',
          borderRadius: height,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: color,
            borderRadius: height,
            transition: 'width 0.4s cubic-bezier(.2,.9,.3,1)',
          }}
        />
      </div>
    </div>
  )
}

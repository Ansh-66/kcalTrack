interface CalorieRingProps {
  consumed: number
  goal: number
  className?: string
}

export function CalorieRing({ consumed, goal, className = '' }: CalorieRingProps) {
  const pct = goal > 0 ? consumed / goal : 0
  const radius = 54
  const stroke = 10
  const normalizedRadius = radius - stroke / 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - Math.min(1, pct) * circumference

  const color =
    pct > 1 ? '#DC2626' :
    pct > 0.85 ? '#D97706' :
    '#16A34A'

  const deficit = goal - consumed
  const isOver = deficit < 0

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${radius * 2} ${radius * 2}`}
          aria-label={`${consumed} of ${goal} calories consumed`}
          role="img"
        >
          {/* Track */}
          <circle
            cx={radius}
            cy={radius}
            r={normalizedRadius}
            fill="none"
            stroke="var(--border)"
            strokeWidth={stroke}
          />
          {/* Progress */}
          <circle
            cx={radius}
            cy={radius}
            r={normalizedRadius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${radius} ${radius})`}
            style={{ transition: 'stroke-dashoffset 0.4s ease, stroke 0.3s ease' }}
          />
          {/* Center text */}
          <text
            x="50%"
            y="44%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="font-bold"
            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 700, fill: 'var(--text)' }}
          >
            {consumed.toLocaleString()}
          </text>
          <text
            x="50%"
            y="60%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '10px', fill: 'var(--text-2)' }}
          >
            / {goal.toLocaleString()} kcal
          </text>
        </svg>
      </div>

      <p className={`text-sm font-semibold ${isOver ? 'text-error' : 'text-success'}`}>
        {isOver
          ? `${Math.abs(deficit).toLocaleString()} kcal over`
          : `${deficit.toLocaleString()} kcal deficit today`}
      </p>
    </div>
  )
}

interface LogoProps {
  size?: number
  className?: string
}

export function Logo({ size = 40, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role="img"
      aria-label="KcalTrack logo"
    >
      <path
        d="M60 22a38 38 0 1 0 38 38"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M60 22c8-6 18-6 24 0-6 6-16 6-24 0z" fill="var(--primary)" />
      <path d="M62 22c4-3 10-3 14 0" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
    </svg>
  )
}

import { useViewport } from '../../hooks/useViewport'

// The bar is inverted (var(--text) background), so its accents mix towards var(--bg) to stay
// readable in both themes
const DIVIDER = 'color-mix(in oklab, var(--bg) 15%, transparent)'
const POSITIVE = 'color-mix(in oklab, var(--success) 50%, var(--bg))'
const NEGATIVE = 'color-mix(in oklab, var(--error) 50%, var(--bg))'

interface Props {
  total: number
  bmrDeficit: number
  goalDeficit: number
}

export function DailySummaryBar({ total, bmrDeficit, goalDeficit }: Props) {
  const { isMobile, isDesktop } = useViewport()

  if (isDesktop) return null

  return (
    <div style={{
      position: 'fixed',
      // Clear the BottomNav (which grows by the home-indicator inset) on mobile
      bottom: `calc(${isMobile ? 72 : 16}px + env(safe-area-inset-bottom, 0px))`,
      left: 0, right: 0,
      display: 'flex', justifyContent: 'center',
      padding: '0 16px',
      zIndex: 10,
      pointerEvents: 'none',
    }}>
      <div style={{
        background: 'var(--text)', color: 'var(--bg)',
        borderRadius: 16, padding: '12px 18px',
        display: 'flex', gap: isMobile ? 14 : 28, alignItems: 'center',
        boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
        fontSize: 12, fontWeight: 500,
        pointerEvents: 'auto',
        maxWidth: '100%', overflow: 'hidden',
      }}>
        <StatItem label="Total" value={total} />
        <div style={{ width: 1, height: 28, background: DIVIDER }} aria-hidden="true" />
        <DeficitItem label="Vs BMR" deficit={bmrDeficit} />
        <div style={{ width: 1, height: 28, background: DIVIDER }} aria-hidden="true" />
        <DeficitItem label="Vs Goal" deficit={goalDeficit} />
      </div>
    </div>
  )
}

function StatItem({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div style={{ opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 10, fontWeight: 600 }}>
        {label}
      </div>
      <div className="tnum" style={{ fontSize: 16, fontWeight: 600 }}>
        {value.toLocaleString()}
      </div>
    </div>
  )
}

function DeficitItem({ label, deficit }: { label: string; deficit: number }) {
  return (
    <div>
      <div style={{ opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 10, fontWeight: 600 }}>
        {label}
      </div>
      <div className="tnum" style={{ fontSize: 16, fontWeight: 600, color: deficit > 0 ? POSITIVE : NEGATIVE }}>
        {deficit > 0 ? '−' : '+'}{Math.abs(Math.round(deficit)).toLocaleString()}
      </div>
    </div>
  )
}

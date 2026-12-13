import { useState } from 'react'
import { Icon } from '../ui/Icon'
import { Button } from '../ui/Button'
import type { AdaptiveGoal } from '../../utils/adaptiveTdee'

interface AdaptiveGoalBannerProps {
  suggestion: AdaptiveGoal
  onApply: () => Promise<void>
  onDismiss: () => void
}

export function AdaptiveGoalBanner({ suggestion, onApply, onDismiss }: AdaptiveGoalBannerProps) {
  const [applying, setApplying] = useState(false)

  async function handleApply() {
    setApplying(true)
    try {
      await onApply()
    } finally {
      setApplying(false)
    }
  }

  const goingUp = suggestion.suggestedGoalKcal > suggestion.currentGoalKcal

  return (
    <section
      aria-label="Adaptive calorie target suggestion"
      style={{
        marginBottom: 20,
        padding: 20,
        borderRadius: 16,
        background: 'var(--accent-50)',
        border: '1px solid color-mix(in oklab, var(--accent) 22%, white)',
      }}
    >
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12, flexShrink: 0,
          background: 'var(--accent)', color: 'var(--text-on-primary)',
          display: 'grid', placeItems: 'center',
        }}>
          <Icon name="sparkle" size={20} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.01em' }}>
            Your target may need adjusting
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 4, lineHeight: 1.5 }}>
            Over the last {suggestion.windowDays} days your weight{' '}
            {suggestion.weightChangeKg === 0
              ? 'held steady'
              : `${suggestion.weightChangeKg > 0 ? 'rose' : 'dropped'} ${Math.abs(suggestion.weightChangeKg)} kg`}
            . Your real maintenance looks like{' '}
            <strong style={{ color: 'var(--text)' }}>
              ~{suggestion.estimatedTdee.toLocaleString()} kcal
            </strong>{' '}
            (you planned for {suggestion.expectedTdee.toLocaleString()}).
          </div>

          <div style={{
            display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 12,
            flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Suggested goal
            </span>
            <span className="tnum" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--accent)' }}>
              {suggestion.suggestedGoalKcal.toLocaleString()}
            </span>
            <span style={{ fontSize: 13, color: 'var(--text-2)' }}>
              kcal ({goingUp ? '+' : '−'}{Math.abs(suggestion.suggestedGoalKcal - suggestion.currentGoalKcal).toLocaleString()} vs {suggestion.currentGoalKcal.toLocaleString()})
            </span>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <Button variant="accent" size="sm" onClick={handleApply} loading={applying}>
              Apply new goal
            </Button>
            <Button variant="ghost" size="sm" onClick={onDismiss} disabled={applying}>
              Dismiss
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

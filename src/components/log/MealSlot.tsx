import { Icon } from '../ui/Icon'
import { Card } from '../ui/Card'
import type { MealKey } from '../../types'
import { MEAL_LABELS, MEAL_EMOJIS } from '../../types'

export interface MealItem {
  id: string
  name: string
  kcal: number
}

const MEAL_HINTS: Record<MealKey, string> = {
  coffee:    'Add drinks & coffee',
  breakfast: 'Add morning meal',
  lunch:     'Add lunch',
  snacks:    'Add snacks',
  dinner:    'Add dinner',
  others:    'Add other items',
}

interface Props {
  mealKey: MealKey
  kcal: number
  items: MealItem[]
  onAdd: () => void
  onRemove: (id: string) => void
  flashing: boolean
}

export function MealSlot({ mealKey, kcal, items, onAdd, onRemove, flashing }: Props) {
  const itemCount = items.length

  return (
    <Card
      padding={16}
      style={{
        borderColor: flashing ? 'var(--primary)' : 'var(--border-2)',
        background: flashing ? 'var(--primary-50)' : 'var(--surface)',
        transition: 'all 0.6s',
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0,
          background: 'var(--subtle-bg)', display: 'grid', placeItems: 'center',
          fontSize: 22,
        }}>
          {MEAL_EMOJIS[mealKey]}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)' }}>
            {MEAL_LABELS[mealKey]}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-2)' }}>
            {itemCount ? `${itemCount} item${itemCount > 1 ? 's' : ''}` : MEAL_HINTS[mealKey]}
          </div>
        </div>
        <div className="tnum" style={{ fontSize: 15, fontWeight: 600, color: kcal > 0 ? 'var(--text)' : 'var(--text-3)', flexShrink: 0 }}>
          {kcal.toLocaleString()} <span style={{ fontSize: 11, color: 'var(--text-2)', fontWeight: 500 }}>kcal</span>
        </div>
      </div>

      {/* Items list */}
      {items.length > 0 && (
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 10px', borderRadius: 8,
                background: 'var(--subtle-bg)', fontSize: 13,
              }}
            >
              <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text)' }}>
                {item.name}
              </div>
              <div className="tnum" style={{ color: 'var(--text-2)', flexShrink: 0 }}>{item.kcal}</div>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="press"
                aria-label={`Remove ${item.name}`}
                style={{ color: 'var(--text-3)', padding: 2, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <Icon name="close" size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add button */}
      <button
        type="button"
        onClick={onAdd}
        className="press"
        aria-label={`Add food to ${MEAL_LABELS[mealKey]}`}
        style={{
          marginTop: 12, width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '10px', borderRadius: 10,
          background: 'var(--primary-50)', color: 'var(--primary)',
          fontWeight: 600, fontSize: 13,
          border: '1px dashed color-mix(in oklab, var(--primary) 30%, white)',
          cursor: 'pointer',
        }}
      >
        <Icon name="plus" size={14} stroke={2.4} /> Add
      </button>
    </Card>
  )
}

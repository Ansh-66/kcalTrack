import { Icon } from '../ui/Icon'
import { Badge } from '../ui/Badge'
import { IconBtn } from '../ui/IconBtn'

import type { FoodResult } from '../../types'

interface Props {
  food: FoodResult
  onAdd: (food: FoodResult) => void
}

const SOURCE_LABELS: Record<FoodResult['source'], string> = {
  custom: '📝 My Food',
  ifct: '✅ IFCT Verified',
  openfoodfacts: '📦 Packaged',
  nutritionix: '⚠️ Estimate',
}

const SOURCE_COLOR: Record<FoodResult['source'], string> = {
  custom: 'var(--accent)',
  ifct: 'var(--primary)',
  openfoodfacts: '#7c3aed',
  nutritionix: '#d97706',
}

export function FoodResultCard({ food, onAdd }: Props) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 12px', borderRadius: 12,
      background: 'var(--subtle-bg)', border: '1px solid var(--border-2)',
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontWeight: 500, fontSize: 14, color: 'var(--text)' }}>{food.name}</span>
          <Badge color={SOURCE_COLOR[food.source]}>{SOURCE_LABELS[food.source]}</Badge>
        </div>
        {food.source === 'openfoodfacts' && food.brand && (
          <div style={{ fontSize: 11, color: 'var(--text-2)', marginTop: 1 }}>{food.brand}</div>
        )}
        <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>
          {food.kcal} kcal · {food.serving}
        </div>
      </div>
      <IconBtn
        variant="primary"
        onClick={() => onAdd(food)}
        aria-label={`Add ${food.name} (${food.kcal} kcal)`}
      >
        <Icon name="plus" size={18} />
      </IconBtn>
    </div>
  )
}

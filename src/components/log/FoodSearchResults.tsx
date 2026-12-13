import type { FoodResult } from '../../types'
import { FoodResultCard } from './FoodResultCard'
import { Skeleton } from '../ui/Skeleton'
import { Button } from '../ui/Button'

interface Props {
  results: FoodResult[]
  query: string
  loading: boolean
  onAdd: (food: FoodResult) => void
  onAddManually: (query: string) => void
}

const GROUP_ORDER: FoodResult['source'][] = ['custom', 'ifct', 'openfoodfacts', 'nutritionix']
const GROUP_LABELS: Record<FoodResult['source'], string> = {
  custom: 'My Foods',
  ifct: 'South Indian',
  openfoodfacts: 'General',
  nutritionix: 'Estimates',
}

export function FoodSearchResults({ results, query, loading, onAdd, onAddManually }: Props) {
  if (!query) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-2)', fontSize: 13 }}>
        Start typing to search foods
      </div>
    )
  }

  if (loading && results.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
        <Skeleton height={52} borderRadius={12} />
        <Skeleton height={52} borderRadius={12} />
        <Skeleton height={52} borderRadius={12} />
      </div>
    )
  }

  if (!loading && results.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-2)' }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
        <div style={{ fontSize: 14 }}>No matches for "{query}"</div>
        <Button
          variant="secondary"
          size="sm"
          style={{ marginTop: 16 }}
          onClick={() => onAddManually(query)}
        >
          Add manually
        </Button>
      </div>
    )
  }

  const grouped = GROUP_ORDER.reduce<Record<FoodResult['source'], FoodResult[]>>(
    (acc, src) => {
      acc[src] = results.filter((r) => r.source === src)
      return acc
    },
    { custom: [], ifct: [], openfoodfacts: [], nutritionix: [] }
  )

  return (
    <>
      {GROUP_ORDER.map((src) => {
        const items = grouped[src]
        if (items.length === 0) return null
        return (
          <div key={src} style={{ marginBottom: 8 }}>
            <div style={{
              fontSize: 11, fontWeight: 600, color: 'var(--text-2)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: '12px 4px 6px',
            }}>
              {GROUP_LABELS[src]}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {items.map((food) => (
                <FoodResultCard key={food.id} food={food} onAdd={onAdd} />
              ))}
            </div>
          </div>
        )
      })}
    </>
  )
}

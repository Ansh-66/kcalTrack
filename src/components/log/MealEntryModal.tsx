import { useState } from 'react'
import { Sheet } from '../ui/Sheet'
import { Segmented } from '../ui/Segmented'
import { FoodSearchInput } from './FoodSearchInput'
import { FoodSearchResults } from './FoodSearchResults'
import { ManualEntryForm } from './ManualEntryForm'
import { useFoodSearch } from '../../hooks/useFoodSearch'
import { useDailyLog } from '../../hooks/useDailyLog'
import { useViewport } from '../../hooks/useViewport'
import type { MealKey, FoodResult } from '../../types'
import { MEAL_LABELS } from '../../types'

interface Props {
  open: boolean
  mealKey: MealKey
  onClose: () => void
  onAdd?: (food: FoodResult) => void
}

type Tab = 'search' | 'manual'

const TAB_OPTIONS = [
  { value: 'search', label: 'Search' },
  { value: 'manual', label: 'Manual entry' },
]

export function MealEntryModal({ open, mealKey, onClose, onAdd }: Props) {
  const [tab, setTab] = useState<Tab>('search')
  const [manualInitial, setManualInitial] = useState('')
  const { query, results, loading, search, clear } = useFoodSearch()
  const { addToMeal } = useDailyLog()
  const { isMobile } = useViewport()

  const minH = isMobile ? '70vh' : 520

  function handleAdd(food: FoodResult) {
    addToMeal(mealKey, food.kcal)
    onAdd?.(food)
    onClose()
  }

  function handleQueryChange(value: string) {
    if (value) {
      search(value)
    } else {
      clear()
    }
  }

  function handleAddManually(q: string) {
    setManualInitial(q)
    setTab('manual')
    clear()
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={`Add to ${MEAL_LABELS[mealKey]}`}
      maxWidth={560}
    >
      <div style={{ padding: '0 20px 8px', flexShrink: 0 }}>
        <Segmented
          value={tab}
          onChange={(v) => setTab(v as Tab)}
          options={TAB_OPTIONS}
        />
      </div>

      <div style={{ position: 'relative', flex: 1, minHeight: minH, display: 'flex', flexDirection: 'column' }}>
        {/* Search tab */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          opacity: tab === 'search' ? 1 : 0,
          transform: tab === 'search' ? 'translateY(0)' : 'translateY(6px)',
          pointerEvents: tab === 'search' ? 'auto' : 'none',
          transition: 'opacity 0.18s ease, transform 0.22s ease',
        }}>
          <div style={{ padding: '12px 20px 8px', flexShrink: 0 }}>
            <FoodSearchInput value={query} onChange={handleQueryChange} loading={loading} />
          </div>
          <div style={{ overflowY: 'auto', flex: 1, padding: '4px 20px 20px' }}>
            <FoodSearchResults
              results={results}
              query={query}
              loading={loading}
              onAdd={handleAdd}
              onAddManually={handleAddManually}
            />
          </div>
        </div>

        {/* Manual entry tab */}
        <div style={{
          position: 'absolute', inset: 0,
          opacity: tab === 'manual' ? 1 : 0,
          transform: tab === 'manual' ? 'translateY(0)' : 'translateY(6px)',
          pointerEvents: tab === 'manual' ? 'auto' : 'none',
          transition: 'opacity 0.18s ease, transform 0.22s ease',
          overflowY: 'auto',
        }}>
          <ManualEntryForm mealKey={mealKey} initialName={manualInitial} onAdd={handleAdd} />
        </div>
      </div>
    </Sheet>
  )
}

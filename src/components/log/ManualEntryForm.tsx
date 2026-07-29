import { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { useAuthStore } from '../../store/authStore'
import { useLogStore } from '../../store/logStore'
import type { FoodResult, MealKey } from '../../types'

interface Props {
  mealKey: MealKey
  initialName?: string
  onAdd: (food: FoodResult) => void
}

export function ManualEntryForm({ mealKey, initialName = '', onAdd }: Props) {
  const [name, setName] = useState(initialName)
  const [kcal, setKcal] = useState('')
  const [saveToMyFoods, setSaveToMyFoods] = useState(false)
  const [saving, setSaving] = useState(false)

  const user = useAuthStore((s) => s.user)
  const { addCustomFood } = useLogStore()

  const isValid = name.trim().length > 0 && Number(kcal) > 0

  async function handleAdd() {
    if (!isValid) return
    const food: FoodResult = {
      id: `manual-${Date.now()}`,
      name: name.trim(),
      kcal: Number(kcal),
      serving: 'custom',
      category: mealKey,
      source: 'custom',
    }

    if (saveToMyFoods && user) {
      setSaving(true)
      try {
        await addCustomFood({
          id: food.id,
          name: food.name,
          kcal: food.kcal,
          serving: 'custom',
          category: mealKey,
          createdAt: new Date(),
        })
      } finally {
        setSaving(false)
      }
    }

    onAdd(food)
    setName('')
    setKcal('')
    setSaveToMyFoods(false)
  }

  return (
    <div style={{ padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Input
        label="Food name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Chicken biryani"
        autoFocus
      />
      <Input
        label="Calories"
        type="number"
        value={kcal}
        onChange={(e) => setKcal(e.target.value)}
        placeholder="0"
        suffix="kcal"
        min={1}
      />
      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: 4 }}>
        <input
          type="checkbox"
          checked={saveToMyFoods}
          onChange={(e) => setSaveToMyFoods(e.target.checked)}
          style={{ width: 18, height: 18, accentColor: 'var(--primary)', flexShrink: 0 }}
        />
        <span style={{ fontSize: 14 }}>Save to My Foods</span>
      </label>
      <Button
        variant="primary"
        size="lg"
        onClick={handleAdd}
        disabled={!isValid}
        loading={saving}
        style={{ width: '100%' }}
      >
        Add food
      </Button>
    </div>
  )
}

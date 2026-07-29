import { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import type { ActivityLevel } from '../../types'

interface GoalSetup {
  targetWeightKg: string
  activityLevel: ActivityLevel
  goalPace: number
}

interface Props {
  data: GoalSetup
  currentWeight: number
  onChange: (data: GoalSetup) => void
  onNext: () => void
  onBack: () => void
}

const activityOptions: { value: ActivityLevel; label: string; desc: string; icon: string }[] = [
  { value: 'sedentary',   label: 'Sedentary',         desc: 'Desk job, little movement',        icon: '🪑' },
  { value: 'light',       label: 'Lightly Active',    desc: 'Light walks, 1–3× exercise/week',  icon: '🚶' },
  { value: 'moderate',    label: 'Moderately Active', desc: '3–5× exercise/week',               icon: '🏃' },
  { value: 'very_active', label: 'Very Active',       desc: 'Physical job or intense training', icon: '💪' },
]

const PRESET_PACES = [0.5, 1.0] as const

export function StepGoalSetup({ data, currentWeight, onChange, onNext, onBack }: Props) {
  const isPreset = PRESET_PACES.includes(data.goalPace as 0.5 | 1.0)
  const [customMode, setCustomMode] = useState(!isPreset)
  const [customInput, setCustomInput] = useState(
    !isPreset ? String(data.goalPace) : ''
  )

  const customPace = parseFloat(customInput)
  const customValid = !isNaN(customPace) && customPace >= 0.1 && customPace <= 2.0

  const isValid =
    Number(data.targetWeightKg) > 0 &&
    Number(data.targetWeightKg) < currentWeight &&
    (!customMode || customValid)

  function handlePreset(pace: 0.5 | 1.0) {
    setCustomMode(false)
    onChange({ ...data, goalPace: pace })
  }

  function handleCustomMode() {
    setCustomMode(true)
    if (customValid) onChange({ ...data, goalPace: customPace })
  }

  function handleCustomInput(val: string) {
    setCustomInput(val)
    const parsed = parseFloat(val)
    if (!isNaN(parsed) && parsed >= 0.1 && parsed <= 2.0) {
      onChange({ ...data, goalPace: parsed })
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="text-text-secondary text-sm">Set your weight goal and activity level.</p>

      <Input
        label="Target weight (kg)"
        type="number"
        value={data.targetWeightKg}
        onChange={(e) => onChange({ ...data, targetWeightKg: e.target.value })}
        placeholder="e.g. 74"
        min={30}
        max={currentWeight - 0.1}
        step={0.1}
        hint={`Must be less than your current weight (${currentWeight} kg)`}
      />

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-text-primary">Activity Level</span>
        <div className="flex flex-col gap-2">
          {activityOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ ...data, activityLevel: opt.value })}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors min-h-[52px]
                ${data.activityLevel === opt.value
                  ? 'border-primary bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <span className="text-xl">{opt.icon}</span>
              <span className="flex flex-col">
                <span className={`text-sm font-semibold ${data.activityLevel === opt.value ? 'text-primary' : 'text-text-primary'}`}>
                  {opt.label}
                </span>
                <span className="text-xs text-text-secondary">{opt.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-text-primary">Goal Pace</span>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => handlePreset(0.5)}
            className={`flex-1 py-3 px-3 rounded-xl border text-sm font-medium transition-colors min-h-[44px]
              ${!customMode && data.goalPace === 0.5
                ? 'border-primary bg-primary-50 text-primary'
                : 'border-gray-200 text-text-secondary hover:border-gray-300'
              }`}
          >
            🐢 Gradual<br />
            <span className="text-xs font-normal">0.5 kg/week</span>
          </button>
          <button
            type="button"
            onClick={() => handlePreset(1.0)}
            className={`flex-1 py-3 px-3 rounded-xl border text-sm font-medium transition-colors min-h-[44px]
              ${!customMode && data.goalPace === 1.0
                ? 'border-primary bg-primary-50 text-primary'
                : 'border-gray-200 text-text-secondary hover:border-gray-300'
              }`}
          >
            ⚡ Aggressive<br />
            <span className="text-xs font-normal">1.0 kg/week</span>
          </button>
          <button
            type="button"
            onClick={handleCustomMode}
            className={`flex-1 py-3 px-3 rounded-xl border text-sm font-medium transition-colors min-h-[44px]
              ${customMode
                ? 'border-primary bg-primary-50 text-primary'
                : 'border-gray-200 text-text-secondary hover:border-gray-300'
              }`}
          >
            ✏️ Custom<br />
            <span className="text-xs font-normal">kg/week</span>
          </button>
        </div>

        {customMode && (
          <Input
            label="Custom pace (kg/week)"
            type="number"
            value={customInput}
            onChange={(e) => handleCustomInput(e.target.value)}
            placeholder="e.g. 0.75"
            min={0.1}
            max={2.0}
            step={0.05}
            hint="Between 0.1 and 2.0 kg/week"
            autoFocus
          />
        )}
      </div>

      <div className="flex gap-3 mt-2">
        <Button variant="secondary" onClick={onBack} className="flex-1">← Back</Button>
        <Button onClick={onNext} disabled={!isValid} className="flex-1">Next →</Button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import type { CalorieMethod } from '../../types'

interface Props {
  bmr: number
  tdee: number
  method: CalorieMethod
  customKcal: string
  onMethodChange: (method: CalorieMethod, kcal: string) => void
  onNext: () => void
  onBack: () => void
}

export function StepCalorieGoal({ bmr, tdee, method, customKcal, onMethodChange, onNext, onBack }: Props) {
  const [localCustom, setLocalCustom] = useState(customKcal)

  const options: { value: CalorieMethod; label: string; kcal: number; desc: string }[] = [
    { value: 'tdee', label: 'Use TDEE', kcal: tdee, desc: 'Recommended — most accurate' },
    { value: 'bmr',  label: 'Use BMR',  kcal: bmr,  desc: 'Conservative' },
  ]

  const isValid =
    method !== 'custom' || (Number(localCustom) >= 1200 && Number(localCustom) <= 5000)

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-primary-50 rounded-2xl p-4 flex flex-col gap-2">
        <p className="text-sm font-semibold text-text-primary">Your Numbers</p>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">BMR (rest)</span>
          <span className="font-bold text-primary tabular-nums">{bmr.toLocaleString()} kcal/day</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">TDEE (with activity)</span>
          <span className="font-bold text-primary tabular-nums">{tdee.toLocaleString()} kcal/day</span>
        </div>
      </div>

      <p className="text-sm font-medium text-text-primary">How would you like to set your daily calorie goal?</p>

      <div className="flex flex-col gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onMethodChange(opt.value, String(opt.kcal))}
            className={`flex items-center justify-between p-4 rounded-xl border text-left transition-colors min-h-[56px]
              ${method === opt.value
                ? 'border-primary bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
              }`}
          >
            <span>
              <span className={`text-sm font-semibold block ${method === opt.value ? 'text-primary' : 'text-text-primary'}`}>
                {opt.label} — {opt.kcal.toLocaleString()} kcal
              </span>
              <span className="text-xs text-text-secondary">{opt.desc}</span>
            </span>
            <span className={`h-5 w-5 rounded-full border-2 flex items-center justify-center
              ${method === opt.value ? 'border-primary' : 'border-gray-300'}`}>
              {method === opt.value && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
            </span>
          </button>
        ))}

        <div className={`p-4 rounded-xl border transition-colors ${method === 'custom' ? 'border-primary bg-primary-50' : 'border-gray-200'}`}>
          <button
            type="button"
            onClick={() => onMethodChange('custom', localCustom)}
            className="flex items-center justify-between w-full min-h-[24px]"
          >
            <span className={`text-sm font-semibold ${method === 'custom' ? 'text-primary' : 'text-text-primary'}`}>
              Custom — set your own target
            </span>
            <span className={`h-5 w-5 rounded-full border-2 flex items-center justify-center
              ${method === 'custom' ? 'border-primary' : 'border-gray-300'}`}>
              {method === 'custom' && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
            </span>
          </button>
          {method === 'custom' && (
            <div className="mt-3">
              <Input
                type="number"
                value={localCustom}
                onChange={(e) => {
                  setLocalCustom(e.target.value)
                  onMethodChange('custom', e.target.value)
                }}
                placeholder="e.g. 1500"
                min={1200}
                max={5000}
                hint="Minimum 1200 kcal/day"
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 mt-2">
        <Button variant="secondary" onClick={onBack} className="flex-1">← Back</Button>
        <Button onClick={onNext} disabled={!isValid} className="flex-1">Next →</Button>
      </div>
    </div>
  )
}

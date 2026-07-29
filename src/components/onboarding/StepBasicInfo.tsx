import type { ChangeEvent } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

interface BasicInfo {
  name: string
  age: string
  gender: 'male' | 'female'
  heightCm: string
  currentWeightKg: string
}

interface Props {
  data: BasicInfo
  onChange: (data: BasicInfo) => void
  onNext: () => void
}

export function StepBasicInfo({ data, onChange, onNext }: Props) {
  const set = (field: keyof BasicInfo) => (e: ChangeEvent<HTMLInputElement>) =>
    onChange({ ...data, [field]: e.target.value })

  const isValid =
    data.name.trim().length > 0 &&
    Number(data.age) >= 10 && Number(data.age) <= 100 &&
    Number(data.heightCm) >= 100 && Number(data.heightCm) <= 250 &&
    Number(data.currentWeightKg) >= 30 && Number(data.currentWeightKg) <= 300

  return (
    <div className="flex flex-col gap-5">
      <p className="text-text-secondary text-sm">Tell us a bit about yourself so we can personalise your experience.</p>

      <Input
        label="Your name"
        value={data.name}
        onChange={set('name')}
        placeholder="e.g. Jaideep"
        autoFocus
      />

      <Input
        label="Age"
        type="number"
        value={data.age}
        onChange={set('age')}
        placeholder="e.g. 28"
        min={10}
        max={100}
      />

      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-text-primary">Gender</span>
        <div className="flex gap-3">
          {(['male', 'female'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onChange({ ...data, gender: g })}
              className={`flex-1 py-2.5 rounded-xl border text-sm font-medium capitalize transition-colors min-h-[44px]
                ${data.gender === g
                  ? 'border-primary bg-primary-50 text-primary'
                  : 'border-gray-200 text-text-secondary hover:border-gray-300'
                }`}
            >
              {g === 'male' ? '♂ Male' : '♀ Female'}
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Height (cm)"
        type="number"
        value={data.heightCm}
        onChange={set('heightCm')}
        placeholder="e.g. 175"
        min={100}
        max={250}
      />

      <Input
        label="Current weight (kg)"
        type="number"
        value={data.currentWeightKg}
        onChange={set('currentWeightKg')}
        placeholder="e.g. 82"
        min={30}
        max={300}
        step={0.1}
      />

      <Button onClick={onNext} disabled={!isValid} className="w-full mt-2">
        Next →
      </Button>
    </div>
  )
}

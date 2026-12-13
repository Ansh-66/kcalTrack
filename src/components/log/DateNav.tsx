import { useState } from 'react'
import type { ChangeEvent, MouseEvent } from 'react'
import { addDays, format, parseISO } from 'date-fns'

import { Icon } from '../ui/Icon'
import { IconBtn } from '../ui/IconBtn'
import { toDateKey } from '../../utils/dateHelpers'

interface DateNavProps {
  date: string
  minDate: string
  maxDate: string
  onChange: (date: string) => void
}

function shift(date: string, days: number): string {
  return toDateKey(addDays(parseISO(date), days))
}

export function DateNav({ date, minDate, maxDate, onChange }: DateNavProps) {
  const [pickerFocused, setPickerFocused] = useState(false)
  const atMin = date <= minDate
  const atMax = date >= maxDate
  const label = date === maxDate
    ? `Today, ${format(parseISO(date), 'MMM d')}`
    : format(parseISO(date), 'EEE, MMM d')

  function handlePick(e: ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    if (value && value >= minDate && value <= maxDate) onChange(value)
  }

  function handleInputClick(e: MouseEvent<HTMLInputElement>) {
    // Desktop browsers only open the picker from the calendar icon; open it on any click
    try {
      e.currentTarget.showPicker()
    } catch {
      // showPicker is unsupported or blocked here; the native input still works on focus/typing
    }
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <IconBtn
        variant="ghost"
        size={44}
        onClick={() => onChange(shift(date, -1))}
        disabled={atMin}
        aria-label="Previous day"
        style={{ opacity: atMin ? 0.35 : 1, cursor: atMin ? 'default' : 'pointer' }}
      >
        <Icon name="chevL" size={18} />
      </IconBtn>

      {/* The real input is transparent, so its keyboard focus ring is drawn on the wrapper */}
      <div style={{
        position: 'relative', minHeight: 44, display: 'flex', alignItems: 'center', borderRadius: 10,
        outline: pickerFocused ? '2px solid var(--primary)' : 'none', outlineOffset: 2,
      }}>
        <span
          aria-hidden="true"
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px', fontSize: 15, fontWeight: 600, color: 'var(--text)' }}
        >
          <Icon name="calendar" size={16} />
          {label}
        </span>
        <input
          type="date"
          value={date}
          min={minDate}
          max={maxDate}
          onChange={handlePick}
          onClick={handleInputClick}
          onFocus={() => setPickerFocused(true)}
          onBlur={() => setPickerFocused(false)}
          aria-label={`Selected date ${label}. Choose another date`}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
        />
      </div>

      <IconBtn
        variant="ghost"
        size={44}
        onClick={() => onChange(shift(date, 1))}
        disabled={atMax}
        aria-label="Next day"
        style={{ opacity: atMax ? 0.35 : 1, cursor: atMax ? 'default' : 'pointer' }}
      >
        <Icon name="chevR" size={18} />
      </IconBtn>
    </div>
  )
}

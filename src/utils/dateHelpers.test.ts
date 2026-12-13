import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { isValidLogDate, toDateKey, todayKey } from './dateHelpers'

describe('toDateKey', () => {
  it('test_toDateKey_just_after_ist_midnight_returns_local_day', () => {
    // 00:30 IST on Dec 13 is still Dec 12 in UTC
    expect(toDateKey(new Date('2026-12-12T19:00:00Z'))).toBe('2026-12-13')
  })

  it('test_toDateKey_just_before_ist_midnight_returns_local_day', () => {
    expect(toDateKey(new Date('2026-12-12T18:29:00Z'))).toBe('2026-12-12')
  })
})

describe('todayKey / isValidLogDate', () => {
  const createdAt = new Date('2026-11-01T10:00:00+05:30')

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-13T00:30:00+05:30'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('test_todayKey_at_0030_ist_returns_local_date', () => {
    expect(todayKey()).toBe('2026-12-13')
  })

  it('test_isValidLogDate_today_returns_true', () => {
    expect(isValidLogDate('2026-12-13', createdAt)).toBe(true)
  })

  it('test_isValidLogDate_createdAt_day_returns_true', () => {
    expect(isValidLogDate('2026-11-01', createdAt)).toBe(true)
  })

  it('test_isValidLogDate_past_day_in_range_returns_true', () => {
    expect(isValidLogDate('2026-12-08', createdAt)).toBe(true)
  })

  it('test_isValidLogDate_future_returns_false', () => {
    expect(isValidLogDate('2026-12-14', createdAt)).toBe(false)
  })

  it('test_isValidLogDate_before_createdAt_returns_false', () => {
    expect(isValidLogDate('2026-10-31', createdAt)).toBe(false)
  })

  it.each(['', 'garbage', '2026-13-01', '2026-02-30', '2026-12-8', '2026/12/08', '20261208'])(
    'test_isValidLogDate_malformed_%s_returns_false',
    (key) => {
      expect(isValidLogDate(key, createdAt)).toBe(false)
    }
  )
})

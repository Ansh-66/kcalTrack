import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  backfillMinDate,
  calendarMonthFor,
  isValidLogDate,
  resolveFocusDate,
  toDateKey,
  todayKey,
} from './dateHelpers'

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
  const minDate = '2026-11-01'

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
    expect(isValidLogDate('2026-12-13', minDate)).toBe(true)
  })

  it('test_isValidLogDate_min_day_returns_true', () => {
    expect(isValidLogDate('2026-11-01', minDate)).toBe(true)
  })

  it('test_isValidLogDate_past_day_in_range_returns_true', () => {
    expect(isValidLogDate('2026-12-08', minDate)).toBe(true)
  })

  it('test_isValidLogDate_future_returns_false', () => {
    expect(isValidLogDate('2026-12-14', minDate)).toBe(false)
  })

  it('test_isValidLogDate_before_min_returns_false', () => {
    expect(isValidLogDate('2026-10-31', minDate)).toBe(false)
  })

  it.each(['', 'garbage', '2026-13-01', '2026-02-30', '2026-12-8', '2026/12/08', '20261208'])(
    'test_isValidLogDate_malformed_%s_returns_false',
    (key) => {
      expect(isValidLogDate(key, minDate)).toBe(false)
    }
  )
})

describe('resolveFocusDate / calendarMonthFor', () => {
  const minDate = '2026-11-01'

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-13T00:30:00+05:30'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('test_resolveFocusDate_valid_past_date_returns_date', () => {
    expect(resolveFocusDate('2026-11-20', minDate)).toBe('2026-11-20')
  })

  it('test_resolveFocusDate_today_returns_today', () => {
    expect(resolveFocusDate('2026-12-13', minDate)).toBe('2026-12-13')
  })

  it('test_resolveFocusDate_null_param_returns_null', () => {
    expect(resolveFocusDate(null, minDate)).toBeNull()
  })

  it.each(['', 'garbage', '2026-02-30', '2026-12-14', '2026-10-31'])(
    'test_resolveFocusDate_invalid_or_out_of_range_%s_returns_null',
    (param) => {
      expect(resolveFocusDate(param, minDate)).toBeNull()
    }
  )

  it('test_calendarMonthFor_focus_date_returns_start_of_its_month', () => {
    expect(toDateKey(calendarMonthFor('2026-11-20'))).toBe('2026-11-01')
  })

  it('test_calendarMonthFor_null_returns_start_of_current_month', () => {
    expect(toDateKey(calendarMonthFor(null))).toBe('2026-12-01')
  })

  it('test_calendarMonthFor_invalid_param_resolved_to_null_falls_back_to_current_month', () => {
    expect(toDateKey(calendarMonthFor(resolveFocusDate('2026-13-01', minDate)))).toBe('2026-12-01')
  })
})

describe('backfillMinDate', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-13T09:00:00+05:30'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('test_backfillMinDate_missing_createdAt_uses_earliest_log', () => {
    expect(backfillMinDate(undefined, ['2026-12-01', '2026-11-20'], [])).toBe('2026-11-20')
  })

  it('test_backfillMinDate_null_createdAt_uses_earliest_weight', () => {
    expect(backfillMinDate(null, [], ['2026-10-05', '2026-12-01'])).toBe('2026-10-05')
  })

  it('test_backfillMinDate_invalid_createdAt_is_ignored', () => {
    expect(backfillMinDate(new Date('nope'), ['2026-11-20'], [])).toBe('2026-11-20')
  })

  it('test_backfillMinDate_account_created_today_no_data_allows_30_days_back', () => {
    const createdAt = new Date('2026-12-13T08:00:00+05:30')
    expect(backfillMinDate(createdAt, [], [])).toBe('2026-11-13')
  })

  it('test_backfillMinDate_log_older_than_signup_window_uses_log', () => {
    const createdAt = new Date('2026-12-10T10:00:00+05:30') // e.g. profile fell back to "now"
    expect(backfillMinDate(createdAt, ['2026-10-15', '2026-12-11'], ['2026-11-18'])).toBe('2026-10-15')
  })

  it('test_backfillMinDate_weight_older_than_logs_and_signup_window_uses_weight', () => {
    const createdAt = new Date('2026-12-05T10:00:00+05:30')
    expect(backfillMinDate(createdAt, ['2026-11-12'], ['2026-11-02'])).toBe('2026-11-02')
  })

  it('test_backfillMinDate_signup_window_earliest_uses_createdAt_minus_30_days', () => {
    const createdAt = new Date('2026-10-01T10:00:00+05:30')
    expect(backfillMinDate(createdAt, ['2026-11-12'], ['2026-11-02'])).toBe('2026-09-01')
  })

  it('test_backfillMinDate_log_exactly_on_window_start_returns_that_day', () => {
    const createdAt = new Date('2026-12-01T10:00:00+05:30')
    expect(backfillMinDate(createdAt, ['2026-11-01'], [])).toBe('2026-11-01')
  })

  it('test_backfillMinDate_createdAt_just_after_ist_midnight_uses_local_day', () => {
    // 00:30 IST on Dec 1 is still Nov 30 in UTC; the window counts from the local day
    expect(backfillMinDate(new Date('2026-11-30T19:00:00Z'), [], [])).toBe('2026-11-01')
  })

  it('test_backfillMinDate_no_data_returns_365_days_back', () => {
    expect(backfillMinDate(undefined, [], [])).toBe('2025-12-13')
  })

  it('test_backfillMinDate_malformed_keys_ignored', () => {
    expect(backfillMinDate(undefined, ['garbage', '2026-02-30', '2026-11-20'], [''])).toBe('2026-11-20')
  })

  it('test_backfillMinDate_only_malformed_keys_returns_365_days_back', () => {
    expect(backfillMinDate(undefined, ['garbage'], [])).toBe('2025-12-13')
  })
})

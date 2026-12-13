import { describe, expect, it } from 'vitest'

import {
  EARLIER_ENTRIES_NAME,
  applyMealItems,
  bmrFor,
  goalFor,
  itemsForMeal,
  mergeLog,
  sortLogsDesc,
} from './dailyLog'

import type { DailyLog } from '../types'

const PROFILE = { dailyGoalKcal: 1800, bmrKcal: 1600 }

function makeLog(overrides: Partial<DailyLog> = {}): DailyLog {
  return {
    date: '2026-12-08',
    coffee: 0,
    breakfast: 0,
    lunch: 0,
    snacks: 0,
    dinner: 0,
    others: 0,
    total: 0,
    deficitBMR: 0,
    deficitMax: 0,
    updatedAt: new Date(),
    ...overrides,
  }
}

describe('goalFor / bmrFor fallback chain', () => {
  it('test_goalFor_with_snapshot_returns_snapshot', () => {
    const log = makeLog({ total: 1000, deficitMax: 500, goalKcal: 2100 })
    expect(goalFor(log, PROFILE.dailyGoalKcal)).toBe(2100)
  })

  it('test_goalFor_without_snapshot_reconstructs_from_deficit', () => {
    const log = makeLog({ total: 1000, deficitMax: 1200 })
    expect(goalFor(log, PROFILE.dailyGoalKcal)).toBe(2200)
  })

  it('test_goalFor_with_negative_deficit_reconstructs_goal', () => {
    const log = makeLog({ total: 2500, deficitMax: -300 })
    expect(goalFor(log, PROFILE.dailyGoalKcal)).toBe(2200)
  })

  it('test_goalFor_missing_fields_falls_back_to_profile', () => {
    const log = { ...makeLog(), deficitMax: undefined } as unknown as DailyLog // simulates an old doc missing the field
    expect(goalFor(log, PROFILE.dailyGoalKcal)).toBe(1800)
  })

  it('test_bmrFor_with_snapshot_returns_snapshot', () => {
    const log = makeLog({ total: 1000, deficitBMR: 400, bmrKcal: 1700 })
    expect(bmrFor(log, PROFILE.bmrKcal)).toBe(1700)
  })

  it('test_bmrFor_without_snapshot_reconstructs_from_deficit', () => {
    const log = makeLog({ total: 1000, deficitBMR: 550 })
    expect(bmrFor(log, PROFILE.bmrKcal)).toBe(1550)
  })

  it('test_bmrFor_missing_fields_falls_back_to_profile', () => {
    const log = { ...makeLog(), total: undefined } as unknown as DailyLog // simulates a malformed old doc
    expect(bmrFor(log, PROFILE.bmrKcal)).toBe(1600)
  })
})

describe('itemsForMeal', () => {
  it('test_itemsForMeal_no_log_returns_empty', () => {
    expect(itemsForMeal(undefined, 'lunch')).toEqual([])
  })

  it('test_itemsForMeal_legacy_total_returns_earlier_entries_row', () => {
    const items = itemsForMeal(makeLog({ lunch: 450, total: 450 }), 'lunch')
    expect(items).toEqual([{ id: 'earlier-lunch', name: EARLIER_ENTRIES_NAME, kcal: 450 }])
  })

  it('test_itemsForMeal_stored_empty_list_returns_empty_not_legacy', () => {
    const log = makeLog({ lunch: 0, items: { lunch: [] } })
    expect(itemsForMeal(log, 'lunch')).toEqual([])
  })
})

describe('applyMealItems', () => {
  it('test_applyMealItems_new_day_recomputes_totals_and_snapshots_profile', () => {
    const next = applyMealItems(undefined, '2026-12-08', 'lunch', [
      { id: 'a', name: 'Rice', kcal: 300 },
      { id: 'b', name: 'Sambar', kcal: 150 },
    ], PROFILE)
    expect(next.lunch).toBe(450)
    expect(next.total).toBe(450)
    expect(next.goalKcal).toBe(1800)
    expect(next.bmrKcal).toBe(1600)
    expect(next.deficitMax).toBe(1350)
    expect(next.deficitBMR).toBe(1150)
  })

  it('test_applyMealItems_existing_snapshot_kept_after_profile_change', () => {
    const base = makeLog({ goalKcal: 2000, bmrKcal: 1700, items: { lunch: [] } })
    const next = applyMealItems(base, base.date, 'lunch', [{ id: 'a', name: 'Dosa', kcal: 200 }], {
      dailyGoalKcal: 1500,
      bmrKcal: 1400,
    })
    expect(next.goalKcal).toBe(2000)
    expect(next.bmrKcal).toBe(1700)
    expect(next.deficitMax).toBe(1800)
  })

  it('test_applyMealItems_legacy_doc_snapshot_reconstructed_from_deficit', () => {
    const base = makeLog({ lunch: 500, total: 500, deficitMax: 1500, deficitBMR: 1100 })
    const next = applyMealItems(base, base.date, 'dinner', [{ id: 'a', name: 'Idli', kcal: 100 }], PROFILE)
    expect(next.goalKcal).toBe(2000)
    expect(next.bmrKcal).toBe(1600)
  })

  it('test_applyMealItems_legacy_meal_without_items_keeps_total', () => {
    const base = makeLog({ lunch: 500, breakfast: 0, total: 500, deficitMax: 1300, deficitBMR: 1100 })
    const next = applyMealItems(base, base.date, 'breakfast', [{ id: 'a', name: 'Idli', kcal: 120 }], PROFILE)
    expect(next.lunch).toBe(500)
    expect(next.breakfast).toBe(120)
    expect(next.total).toBe(620)
    expect(next.items?.lunch).toBeUndefined()
  })

  it('test_applyMealItems_editing_legacy_meal_persists_earlier_entries_item', () => {
    const base = makeLog({ lunch: 500, total: 500, deficitMax: 1300, deficitBMR: 1100 })
    const existing = itemsForMeal(base, 'lunch')
    const next = applyMealItems(base, base.date, 'lunch', [...existing, { id: 'a', name: 'Curd', kcal: 60 }], PROFILE)
    expect(next.items?.lunch).toEqual([
      { id: 'earlier-lunch', name: EARLIER_ENTRIES_NAME, kcal: 500 },
      { id: 'a', name: 'Curd', kcal: 60 },
    ])
    expect(next.lunch).toBe(560)
    expect(next.total).toBe(560)
  })

  it('test_applyMealItems_remove_all_items_sets_meal_zero_and_keeps_doc', () => {
    const base = makeLog({
      lunch: 300, total: 300, goalKcal: 1800, bmrKcal: 1600,
      items: { lunch: [{ id: 'a', name: 'Rice', kcal: 300 }] },
    })
    const next = applyMealItems(base, base.date, 'lunch', [], PROFILE)
    expect(next.lunch).toBe(0)
    expect(next.total).toBe(0)
    expect(next.items?.lunch).toEqual([])
    expect(next.deficitMax).toBe(1800)
    expect(itemsForMeal(next, 'lunch')).toEqual([])
  })
})

describe('mergeLog / sortLogsDesc', () => {
  it('test_mergeLog_edited_day_replaces_only_that_day', () => {
    const a = makeLog({ date: '2026-12-07', total: 100 })
    const b = makeLog({ date: '2026-12-08', total: 200 })
    const edited = makeLog({ date: '2026-12-08', total: 999 })
    const logs = { [a.date]: a, [b.date]: b }

    const merged = mergeLog(logs, edited)

    expect(merged['2026-12-08'].total).toBe(999)
    expect(merged['2026-12-07']).toBe(a)
    expect(logs['2026-12-08'].total).toBe(200) // input not mutated
  })

  it('test_mergeLog_new_day_is_added', () => {
    const merged = mergeLog({}, makeLog({ date: '2026-12-01' }))
    expect(Object.keys(merged)).toEqual(['2026-12-01'])
  })

  it('test_sortLogsDesc_returns_newest_first', () => {
    const logs = {
      '2026-12-01': makeLog({ date: '2026-12-01' }),
      '2026-12-09': makeLog({ date: '2026-12-09' }),
      '2026-12-05': makeLog({ date: '2026-12-05' }),
    }
    expect(sortLogsDesc(logs).map((l) => l.date)).toEqual(['2026-12-09', '2026-12-05', '2026-12-01'])
  })

  it('test_sortLogsDesc_empty_returns_empty', () => {
    expect(sortLogsDesc({})).toEqual([])
  })
})

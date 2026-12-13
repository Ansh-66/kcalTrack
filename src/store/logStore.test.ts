import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { DailyLog } from '../types'

// Keep Firebase out of unit tests: the store only needs these service calls
vi.mock('../services/firestoreService', () => ({
  fetchDailyLog: vi.fn(async () => null),
  saveDailyLog: vi.fn(async () => undefined),
  fetchAllLogs: vi.fn(async () => []),
  saveWeightLog: vi.fn(async () => undefined),
  fetchWeightLogs: vi.fn(async () => []),
  fetchCustomFoods: vi.fn(async () => []),
  saveCustomFood: vi.fn(async () => undefined),
}))

const service = await import('../services/firestoreService')
const { useLogStore } = await import('./logStore')

const PROFILE = { dailyGoalKcal: 1800, bmrKcal: 1600 }

function makeLog(overrides: Partial<DailyLog> = {}): DailyLog {
  return {
    date: '2026-12-08',
    coffee: 0, breakfast: 0, lunch: 0, snacks: 0, dinner: 0, others: 0,
    total: 0, deficitBMR: 0, deficitMax: 0,
    updatedAt: new Date(),
    ...overrides,
  }
}

describe('logStore.updateMealItems', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useLogStore.setState({ logs: {}, allLoaded: true, userId: 'u1' })
  })

  it('test_updateMealItems_edited_past_day_merges_and_keeps_other_days', async () => {
    const other = makeLog({ date: '2026-12-07', total: 900, lunch: 900, deficitMax: 900, deficitBMR: 700 })
    useLogStore.setState({ logs: { [other.date]: other } })

    await useLogStore.getState().updateMealItems(
      '2026-12-08', 'dinner', (items) => [...items, { id: 'x', name: 'Dosa', kcal: 250 }], PROFILE
    )

    const { logs } = useLogStore.getState()
    expect(logs['2026-12-07']).toBe(other)
    expect(logs['2026-12-08'].total).toBe(250)
    expect(logs['2026-12-08'].goalKcal).toBe(1800)
    expect(service.saveDailyLog).toHaveBeenCalledWith('u1', logs['2026-12-08'])
  })

  it('test_updateMealItems_sequential_adds_both_kept', async () => {
    const { updateMealItems } = useLogStore.getState()
    await Promise.all([
      updateMealItems('2026-12-08', 'lunch', (i) => [...i, { id: 'a', name: 'A', kcal: 100 }], PROFILE),
      updateMealItems('2026-12-08', 'lunch', (i) => [...i, { id: 'b', name: 'B', kcal: 200 }], PROFILE),
    ])
    expect(useLogStore.getState().logs['2026-12-08'].lunch).toBe(300)
  })

  it('test_updateMealItems_unloaded_day_fetches_existing_before_writing', async () => {
    const existing = makeLog({ lunch: 400, total: 400, deficitMax: 1400, deficitBMR: 1200 })
    vi.mocked(service.fetchDailyLog).mockResolvedValueOnce(existing)
    useLogStore.setState({ allLoaded: false })

    await useLogStore.getState().updateMealItems(
      '2026-12-08', 'dinner', (items) => [...items, { id: 'x', name: 'Roti', kcal: 100 }], PROFILE
    )

    const saved = useLogStore.getState().logs['2026-12-08']
    expect(saved.lunch).toBe(400)
    expect(saved.total).toBe(500)
    expect(saved.goalKcal).toBe(1800) // reconstructed: 400 + 1400
  })

  it('test_updateMealItems_no_user_does_nothing', async () => {
    useLogStore.setState({ userId: null })
    await useLogStore.getState().updateMealItems('2026-12-08', 'lunch', (i) => i, PROFILE)
    expect(useLogStore.getState().logs).toEqual({})
    expect(service.saveDailyLog).not.toHaveBeenCalled()
  })
})

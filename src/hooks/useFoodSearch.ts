import { useState, useEffect, useRef, useCallback } from 'react'

import { indianFoods } from '../data/indianFoods'
import { searchOpenFoodFacts } from '../services/openFoodFactsService'
import { searchNutritionix } from '../services/nutritionixService'
import { useLogStore } from '../store/logStore'

import type { FoodResult } from '../types'

const SOURCE_PRIORITY: Record<FoodResult['source'], number> = {
  custom: 0,
  ifct: 1,
  openfoodfacts: 2,
  nutritionix: 3,
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .join(' ')
}

function deduplicateResults(results: FoodResult[]): FoodResult[] {
  const seen = new Map<string, FoodResult>()
  for (const r of results) {
    const key = normalizeName(r.name)
    if (!key) continue
    const existing = seen.get(key)
    if (!existing || SOURCE_PRIORITY[r.source] < SOURCE_PRIORITY[existing.source]) {
      seen.set(key, r)
    }
  }
  return Array.from(seen.values())
}

export function useFoodSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<FoodResult[]>([])
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const customFoods = useLogStore((s) => s.customFoods)

  useEffect(() => {
    let cancelled = false

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
      debounceRef.current = null
    }

    if (!query.trim() || query.length < 2) {
      setResults([])
      return
    }

    const lower = query.toLowerCase()

    // Tier 1: Custom foods (instant)
    const custom: FoodResult[] = customFoods
      .filter((f) => f.name.toLowerCase().includes(lower))
      .map((f) => ({
        id: f.id,
        name: f.name,
        kcal: f.kcal,
        serving: f.serving,
        category: f.category,
        source: 'custom' as const,
      }))

    // Tier 2: Indian DB — IFCT/NIN verified (instant)
    const ifct: FoodResult[] = indianFoods
      .filter((f) => f.name.toLowerCase().includes(lower))
      .map((f) => ({
        id: f.id,
        name: f.name,
        kcal: f.kcal,
        serving: f.serving,
        category: f.category,
        source: 'ifct' as const,
      }))

    setResults(deduplicateResults([...custom, ...ifct]))

    // Tiers 3 & 4: OFF + Nutritionix (debounced 500ms)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const [offSettled, nixSettled] = await Promise.allSettled([
          searchOpenFoodFacts(query),
          searchNutritionix(query),
        ])

        if (cancelled) return

        const offItems: FoodResult[] =
          offSettled.status === 'fulfilled'
            ? offSettled.value.map((r) => ({
                id: `off-${r.id}`,
                name: r.name,
                kcal: r.kcal,
                serving: r.serving,
                brand: r.brand || undefined,
                source: 'openfoodfacts' as const,
              }))
            : []

        const nixItems: FoodResult[] =
          nixSettled.status === 'fulfilled' ? nixSettled.value : []

        setResults((prev) => deduplicateResults([...prev, ...offItems, ...nixItems]))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }, 500)

    return () => {
      cancelled = true
      setLoading(false)
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
        debounceRef.current = null
      }
    }
  }, [query, customFoods])

  const search = useCallback((q: string) => {
    setQuery(q)
  }, [])

  const clear = useCallback(() => {
    setQuery('')
    setResults([])
  }, [])

  return { query, results, loading, search, clear }
}

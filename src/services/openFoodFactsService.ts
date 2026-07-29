export interface OFFResult {
  id: string
  name: string
  brand: string
  kcal: number
  serving: string
}

interface OFFNutriments {
  'energy-kcal_100g'?: number
  'energy-kcal'?: number
  'energy_100g'?: number
}

interface OFFProduct {
  code: string
  product_name?: string
  brands?: string
  nutriments: OFFNutriments
}

interface OFFResponse {
  products?: OFFProduct[]
}

function extractKcal(n: OFFNutriments): number {
  if (n['energy-kcal_100g'] && n['energy-kcal_100g'] > 0) return n['energy-kcal_100g']
  if (n['energy-kcal'] && n['energy-kcal'] > 0) return n['energy-kcal']
  // energy_100g is in kJ — convert to kcal (1 kcal = 4.184 kJ)
  if (n['energy_100g'] && n['energy_100g'] > 0) return n['energy_100g'] / 4.184
  return 0
}

export async function searchOpenFoodFacts(query: string): Promise<OFFResult[]> {
  const url =
    `https://world.openfoodfacts.org/cgi/search.pl` +
    `?search_terms=${encodeURIComponent(query)}` +
    `&search_simple=1&action=process&json=1&page_size=20` +
    `&fields=code,product_name,brands,nutriments`

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)

  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) return []

    const data: OFFResponse = await res.json()

    return (data.products ?? [])
      .filter((p) => !!p.product_name && extractKcal(p.nutriments) > 0)
      .slice(0, 10)
      .map((p) => ({
        id: p.code,
        name: p.product_name ?? '',
        brand: p.brands ?? '',
        kcal: Math.round(extractKcal(p.nutriments)),
        serving: '100g',
      }))
  } catch {
    return []
  } finally {
    clearTimeout(timeout)
  }
}

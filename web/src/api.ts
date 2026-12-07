import type { Product } from './types'

// All calls to the backend live in this one file, so if the API address
// changes (e.g. when we deploy to AWS) there's only one place to update.
// In development, Vite forwards "/api" to http://localhost:5115 (see vite.config.ts).
const BASE_URL = '/api'

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`)
  if (!response.ok) {
    throw new Error(`Could not load products (HTTP ${response.status})`)
  }
  return response.json()
}

// Returns null when the product doesn't exist (the API sends a 404).
export async function getProduct(slug: string): Promise<Product | null> {
  const response = await fetch(`${BASE_URL}/products/${encodeURIComponent(slug)}`)
  if (response.status === 404) {
    return null
  }
  if (!response.ok) {
    throw new Error(`Could not load product (HTTP ${response.status})`)
  }
  return response.json()
}

// Formats 12 as "$12.00" in New Zealand dollars.
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-NZ', { style: 'currency', currency: 'NZD' }).format(price)
}

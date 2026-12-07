import { useEffect, useState } from 'react'
import { getProducts } from '../api'
import ProductCard from '../components/ProductCard'
import type { Product } from '../types'

export default function ShopPage() {
  // State: values that, when changed, make React re-draw the page.
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [category, setCategory] = useState('All')

  // useEffect with [] runs once, after the page first appears: a good place to fetch data.
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // Build the list of category buttons from the products we have,
  // e.g. ["All", "Desk", "Fidget Toys", "Keychains"]. Set removes duplicates.
  const categories = ['All', ...new Set(products.map((p) => p.category))]

  // Filtering here in the browser is fine for a small shop.
  // (The API also supports /api/products?category=Keychains for later.)
  const visibleProducts =
    category === 'All' ? products : products.filter((p) => p.category === category)

  if (loading) return <p>Loading products…</p>
  if (error) {
    return (
      <p className="text-red-600">
        {error}. Is the API running? (see README: <code>dotnet run</code> in the api folder)
      </p>
    )
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Shop</h1>
      <p className="mt-2 text-oat-700">Keychains and fun prints, designed and printed in Tauranga.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-1 text-sm font-medium ${
              c === category ? 'bg-oat-900 text-white' : 'bg-white text-oat-900 hover:bg-oat-100'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* "key" helps React keep track of each item in a list. Use something unique, like the id. */}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

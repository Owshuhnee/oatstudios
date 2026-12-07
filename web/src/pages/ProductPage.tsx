import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { formatPrice, getProduct } from '../api'
import type { Product } from '../types'

export default function ProductPage() {
  // useParams reads the ":slug" part of the URL, e.g. "kiwi-bird-keychain".
  const { slug } = useParams()

  // undefined = still loading, null = not found, Product = loaded
  const [product, setProduct] = useState<Product | null | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)
  const [colour, setColour] = useState('')

  // [slug] means: run again whenever the slug in the URL changes.
  useEffect(() => {
    if (!slug) return
    getProduct(slug)
      .then((p) => {
        setProduct(p)
        setColour(p?.colours[0] ?? '') // pre-select the first colour
      })
      .catch((err: Error) => setError(err.message))
  }, [slug])

  if (error) return <p className="text-red-600">{error}</p>
  if (product === undefined) return <p>Loading…</p>
  if (product === null) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/" className="mt-4 inline-block underline">
          Back to the shop
        </Link>
      </div>
    )
  }

  return (
    <article className="grid gap-8 md:grid-cols-2">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="aspect-square w-full rounded-xl bg-oat-100 object-cover"
      />

      <div>
        <Link to="/" className="text-sm text-oat-700 hover:underline">
          ← Back to shop
        </Link>
        <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-2xl font-semibold">{formatPrice(product.price)}</p>
        <p className="mt-4 leading-relaxed">{product.description}</p>

        <h2 className="mt-6 font-semibold">Colour</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.colours.map((c) => (
            <button
              key={c}
              onClick={() => setColour(c)}
              className={`rounded-lg border px-3 py-1 text-sm ${
                c === colour ? 'border-oat-900 bg-oat-900 text-white' : 'border-oat-100 bg-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {product.isCustomisable && (
          <p className="mt-4 rounded-lg bg-oat-100 p-3 text-sm">
            ✏️ This one can be personalised. Name and font options are coming in phase 2.
          </p>
        )}

        {/* The cart arrives in phase 3, so this button is disabled for now. */}
        <button
          disabled
          className="mt-6 w-full rounded-lg bg-oat-500 py-3 font-semibold text-white opacity-60"
        >
          {product.inStock ? 'Add to cart (coming soon)' : 'Sold out'}
        </button>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import { formatPrice } from '../api'
import type { Product } from '../types'

// "Props" are the inputs a component receives, like parameters to a function.
interface ProductCardProps {
  product: Product
}

// One tile in the shop grid. The whole card is a link to the product page.
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group overflow-hidden rounded-xl border border-oat-100 bg-white shadow-sm transition hover:shadow-md"
    >
      <img
        src={product.imageUrl}
        alt={product.name}
        className="aspect-square w-full bg-oat-100 object-cover transition group-hover:scale-105"
      />
      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-oat-700">{product.category}</p>
        <h2 className="mt-1 font-semibold">{product.name}</h2>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-bold">{formatPrice(product.price)}</span>
          {/* && means "only show this when the left side is true" */}
          {!product.inStock && <span className="text-xs font-medium text-red-600">Sold out</span>}
        </div>
      </div>
    </Link>
  )
}

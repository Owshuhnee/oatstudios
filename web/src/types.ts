// This matches the Product class in the API (api/Models/Product.cs).
// ASP.NET Core sends property names in camelCase, so "ImageUrl" becomes "imageUrl".
export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  category: string
  colours: string[]
  imageUrl: string
  isCustomisable: boolean
  inStock: boolean
}

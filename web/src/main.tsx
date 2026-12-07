import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import ShopPage from './pages/ShopPage'
import './index.css'

// The router decides which page component to show based on the URL.
//   /                  -> ShopPage (all products)
//   /products/:slug    -> ProductPage (one product; ":slug" is a variable)
//   anything else      -> NotFoundPage
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Layout wraps every page with the header and footer. */}
        <Route element={<Layout />}>
          <Route path="/" element={<ShopPage />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

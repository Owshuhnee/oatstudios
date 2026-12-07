import { Link, Outlet } from 'react-router-dom'

// Worked out once when the file loads, so it doesn't change between re-renders.
const currentYear = new Date().getFullYear()

// The frame around every page. <Outlet /> is where the current page appears.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-oat-50 text-oat-900">
      <header className="border-b border-oat-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            OAT <span className="text-oat-500">Studios</span>
          </Link>
          <nav className="text-sm font-medium">
            <Link to="/" className="hover:text-oat-500">
              Shop
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-oat-100 py-6 text-center text-sm text-oat-700">
        © {currentYear} OAT Studios · 3D printed in Tauranga, New Zealand
      </footer>
    </div>
  )
}

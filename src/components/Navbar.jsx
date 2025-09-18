import { Link, NavLink } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useState } from 'react'

export default function Navbar({ onOpenCart }) {
  const items = useCartStore((s) => s.items)
  const count = items.reduce((n, i) => n + i.quantity, 0)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border hover:bg-gray-50" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          <Link to="/" className="font-semibold text-lg tracking-tight">
            <span className="text-emerald-700">Millet</span> Mart
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-600 hover:text-gray-900'}>Home</NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-600 hover:text-gray-900'}>Products</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-600 hover:text-gray-900'}>About</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-600 hover:text-gray-900'}>Contact</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/cart" className="md:hidden relative inline-flex items-center justify-center w-10 h-10 rounded-md border hover:bg-gray-50" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            {count > 0 && <span className="absolute -top-1.5 -right-1.5 text-[10px] bg-emerald-600 text-white rounded-full px-1.5 py-0.5">{count}</span>}
          </Link>
          <button onClick={onOpenCart} className="relative hidden md:inline-flex items-center gap-2 rounded-md bg-emerald-600 text-white px-3 py-2 text-sm hover:bg-emerald-700">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            Cart {count > 0 && <span className="ml-1 inline-flex items-center justify-center min-w-5 h-5 rounded-full bg-white/20 text-[10px] px-1">{count}</span>}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t bg-white">
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 grid gap-3 text-sm">
            <NavLink to="/" onClick={() => setMobileOpen(false)} className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-700'}>Home</NavLink>
            <NavLink to="/products" onClick={() => setMobileOpen(false)} className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-700'}>Products</NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-700'}>About</NavLink>
            <NavLink to="/contact" onClick={() => setMobileOpen(false)} className={({isActive}) => isActive ? 'text-emerald-700 font-medium' : 'text-gray-700'}>Contact</NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}



import { useCartStore } from '../store/cartStore'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const addToCart = useCartStore((s) => s.addToCart)
  const [imageError, setImageError] = useState(false)

  return (
    <div className="group rounded-2xl border bg-white overflow-hidden flex flex-col hover:shadow-sm transition-shadow">
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {!imageError ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" 
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-emerald-100 to-emerald-200">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-emerald-600/20 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <p className="text-xs text-emerald-700 font-medium">{product.name}</p>
            </div>
          </div>
        )}
        <div className="absolute left-3 top-3 inline-flex items-center rounded-full bg-emerald-600/10 text-emerald-700 px-2.5 py-1 text-[11px] font-medium">Best Seller</div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
          <span className="text-sm text-emerald-700 font-semibold">₹{product.price.toFixed(2)}</span>
        </div>
        <div className="mt-1 flex items-center gap-1 text-amber-500 text-xs">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.568L24 9.75l-6 5.854L19.335 24 12 19.897 4.665 24 6 15.604 0 9.75l8.332-1.595z"/></svg>
          ))}
          <span className="text-gray-500 ml-1">4.9</span>
        </div>
        <p className="mt-2 text-sm text-gray-600 line-clamp-2 flex-1">{product.description}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className="rounded-md border px-3 py-2 text-sm hover:bg-gray-50">Details</button>
          <button onClick={() => addToCart(product, 1)} className="rounded-md bg-emerald-600 text-white px-3 py-2 text-sm hover:bg-emerald-700">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}



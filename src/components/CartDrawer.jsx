import { useCartStore } from '../store/cartStore'
import { Link } from 'react-router-dom'

export default function CartDrawer({ open, onClose }) {
  const items = useCartStore((s) => s.items)
  const removeFromCart = useCartStore((s) => s.removeFromCart)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const clearCart = useCartStore((s) => s.clearCart)
  const subtotal = useCartStore((s) => s.getSubtotal())

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
      <aside className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold">Your Cart</h2>
          <button onClick={onClose} className="inline-flex items-center justify-center w-9 h-9 rounded-md border hover:bg-gray-50" aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-200px)]">
          {items.length === 0 && <p className="text-sm text-gray-600">Your cart is empty.</p>}
          {items.map((item) => (
            <div key={item.id} className="flex gap-3">
              <img src={item.image} alt={item.name} className="w-20 h-20 rounded object-cover border" />
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-600">₹{item.price.toFixed(2)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 border rounded">-</button>
                  <input type="number" min="1" value={item.quantity} onChange={(e) => updateQuantity(item.id, Number(e.target.value))} className="w-14 h-8 border rounded text-center" />
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 border rounded">+</button>
                  <button onClick={() => removeFromCart(item.id)} className="ml-auto text-xs text-red-600 hover:underline">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Subtotal</span>
            <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={clearCart} className="flex-1 rounded-md border px-3 py-2 text-sm hover:bg-gray-50">Clear</button>
            <Link to="/checkout" onClick={onClose} className="flex-1 text-center rounded-md bg-emerald-600 text-white px-3 py-2 text-sm hover:bg-emerald-700">Checkout</Link>
          </div>
          <Link to="/cart" onClick={onClose} className="block text-center text-sm text-gray-600 hover:underline">Go to full cart</Link>
        </div>
      </aside>
    </div>
  )
}



import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

export default function Cart() {
  const items = useCartStore((s) => s.items)
  const removeFromCart = useCartStore((s) => s.removeFromCart)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const clearCart = useCartStore((s) => s.clearCart)
  const subtotal = useCartStore((s) => s.getSubtotal())

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-2xl font-semibold tracking-tight">Your Cart</h2>
      {items.length === 0 ? (
        <p className="mt-6 text-gray-600">Your cart is empty. <Link to="/products" className="text-emerald-700 underline">Browse products</Link></p>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 border rounded-xl bg-white">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded object-cover border" />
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
            <button onClick={clearCart} className="rounded-md border px-3 py-2 text-sm hover:bg-gray-50">Clear Cart</button>
          </div>
          <div className="border rounded-xl p-4 h-fit space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Subtotal</span>
              <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="block text-center rounded-md bg-emerald-600 text-white px-4 py-2 text-sm hover:bg-emerald-700">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </section>
  )
}



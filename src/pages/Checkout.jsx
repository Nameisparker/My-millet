import { useCartStore } from '../store/cartStore'

export default function Checkout() {
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.getSubtotal())

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-2xl font-semibold tracking-tight">Checkout</h2>
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="border rounded-xl p-4 bg-white">
            <p className="font-medium">Shipping Details</p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input placeholder="Full Name" className="border rounded-md px-3 py-2" />
              <input placeholder="Phone" className="border rounded-md px-3 py-2" />
              <input placeholder="Address" className="sm:col-span-2 border rounded-md px-3 py-2" />
              <input placeholder="City" className="border rounded-md px-3 py-2" />
              <input placeholder="Postal Code" className="border rounded-md px-3 py-2" />
            </div>
          </div>
          <div className="border rounded-xl p-4 bg-white">
            <p className="font-medium">Order Summary</p>
            <ul className="mt-3 space-y-2 text-sm">
              {items.map((i) => (
                <li key={i.id} className="flex justify-between text-gray-700">
                  <span>{i.name} × {i.quantity}</span>
                  <span>₹{(i.price * i.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border rounded-xl p-4 h-fit space-y-3 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Subtotal</span>
            <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
          </div>
          <button className="w-full rounded-md bg-emerald-600 text-white px-4 py-2 text-sm hover:bg-emerald-700">Proceed to Payment</button>
          <p className="text-xs text-gray-600">Payment gateway integration (Stripe/Razorpay) coming soon.</p>
        </div>
      </div>
    </section>
  )
}



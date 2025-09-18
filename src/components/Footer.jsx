export default function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-4 gap-8 text-sm">
        <div className="sm:col-span-2">
          <p className="font-semibold">Millet Mart</p>
          <p className="mt-2 text-gray-600 max-w-md">Wholesome millet products for modern kitchens. Sustainably sourced, freshly milled.</p>
        </div>
        <div>
          <p className="font-medium">Company</p>
          <ul className="mt-2 space-y-1 text-gray-600">
            <li><a href="/about" className="hover:underline">About</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="font-medium">Stay updated</p>
          <div className="mt-2 flex gap-2">
            <input placeholder="Email address" className="flex-1 border rounded-md px-3 py-2" />
            <button className="rounded-md bg-emerald-600 text-white px-3 py-2 hover:bg-emerald-700">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 text-xs text-gray-500 flex items-center justify-between">
          <p>&copy; {new Date().getFullYear()} Millet Mart. All rights reserved.</p>
          <p>Healthy grains, happier you.</p>
        </div>
      </div>
    </footer>
  )
}



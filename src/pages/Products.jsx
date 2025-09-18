import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    fetch('/products.json')
      .then((r) => r.json())
      .then((data) => { if (isMounted) { setProducts(data); setLoading(false) } })
      .catch(() => { if (isMounted) { setProducts([]); setLoading(false) } })
    return () => { isMounted = false }
  }, [])

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Shop Millet Products</h2>
          <p className="mt-1 text-sm text-gray-600">Carefully sourced grains and flours for your kitchen.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Sort</label>
          <select className="border rounded-md px-2 py-1 text-sm">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>
      {loading ? (
        <p className="mt-8 text-gray-600">Loading products...</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      )}
    </section>
  )
}



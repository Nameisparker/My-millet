import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden min-h-[80vh] flex items-center anim-fade-up">
        <div className="absolute inset-0">
          <img 
              src="/images/allmli.jpg" 
            alt="Seven bowls of different millet varieties" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 w-full">
          <div className="text-center text-white anim-fade-up">
            <p className="inline-flex items-center rounded-full bg-white/20 backdrop-blur border border-white/30 px-4 py-2 text-sm text-white mb-6 anim-fade-up-delay-1">New harvest • Freshly milled</p>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6 anim-fade-up-delay-2">Nutritious Millet Products for <span className="text-emerald-300">Everyday Wellness</span></h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto mb-8 anim-fade-up-delay-3">Discover ragi, jowar, bajra, foxtail and more — wholesome grains rich in fiber, protein, and essential minerals.</p>
            <div className="flex flex-wrap justify-center gap-4 mb-12 anim-fade-up-delay-3">
              <Link to="/products" className="rounded-md bg-emerald-600 text-white px-6 py-3 text-sm hover:bg-emerald-700 font-medium anim-pulse-glow">Shop Products</Link>
              <Link to="/about" className="rounded-md border border-white/30 text-white px-6 py-3 text-sm hover:bg-white/10 font-medium">Learn More</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto anim-fade-up-delay-3">
              <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur p-6 text-center anim-float">
                <p className="text-3xl font-bold text-white mb-2">100%</p>
                <p className="text-sm text-white/80">Whole grain</p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur p-6 text-center anim-float">
                <p className="text-3xl font-bold text-white mb-2">Rich</p>
                <p className="text-sm text-white/80">in Fiber</p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur p-6 text-center anim-float">
                <p className="text-3xl font-bold text-white mb-2">Gluten</p>
                <p className="text-sm text-white/80">Free</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-xl font-semibold tracking-tight">Why millet?</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Sustained Energy', desc: 'Low GI carbs keep you fuller for longer.' },
            { title: 'Micronutrient Dense', desc: 'Packed with iron, calcium, and magnesium.' },
            { title: 'Versatile', desc: 'Use in rotis, salads, porridges, and baked goods.' },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border bg-white p-5 hover:shadow-sm transition-shadow">
              <p className="font-medium">{f.title}</p>
              <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}



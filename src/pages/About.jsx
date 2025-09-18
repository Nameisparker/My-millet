export default function About() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight anim-fade-up">About Millet Mart</h2>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto anim-fade-up-delay-1">We’re on a mission to bring back ancient grains to modern kitchens. From soil to spoon, we obsess over quality, transparency, and taste.</p>
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {[{
          title: 'Sustainably Sourced', desc: 'Partnered with smallholder farms using regenerative practices.'
        }, {
          title: 'Nutrient Dense', desc: 'Naturally rich in fiber, protein, and essential minerals.'
        }, {
          title: 'Everyday Friendly', desc: 'Perfect for rotis, porridges, salads, and baked goods.'
        }].map((f, idx) => (
          <div key={f.title} className={`p-6 border rounded-xl bg-white hover:shadow-sm transition-shadow anim-fade-up-delay-${idx+1}`}>
            <p className="font-semibold">{f.title}</p>
            <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-8 items-center">
        <div className="rounded-2xl border p-6 bg-white anim-fade-up">
          <p className="font-semibold">Our Story</p>
          <p className="mt-2 text-gray-700">Started by nutrition enthusiasts and farmers, Millet Mart was born from a simple idea: real food tastes better. We work closely with growers to ensure traceability, fair prices, and consistent quality.</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc list-inside">
            <li>Direct trade with smallholder farms</li>
            <li>Stone-milled flours to preserve nutrients</li>
            <li>Batch-tested for freshness and safety</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4 anim-float">
          <div className="rounded-xl border p-5 bg-white text-center">
            <p className="text-3xl font-bold text-emerald-700">50+</p>
            <p className="text-sm text-gray-600">Partner farms</p>
          </div>
          <div className="rounded-xl border p-5 bg-white text-center">
            <p className="text-3xl font-bold text-emerald-700">10k+</p>
            <p className="text-sm text-gray-600">Happy customers</p>
          </div>
          <div className="rounded-xl border p-5 bg-white text-center">
            <p className="text-3xl font-bold text-emerald-700">100%</p>
            <p className="text-sm text-gray-600">Whole grain</p>
          </div>
          <div className="rounded-xl border p-5 bg-white text-center">
            <p className="text-3xl font-bold text-emerald-700">24h</p>
            <p className="text-sm text-gray-600">From mill to pack</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <p className="font-semibold anim-fade-up">Journey</p>
        <div className="mt-4 relative">
          <div className="absolute left-3 top-0 bottom-0 w-px bg-emerald-100" />
          {[
            { year: '2019', text: 'Founded with 5 partner farms' },
            { year: '2021', text: 'Launched online store and nationwide shipping' },
            { year: '2024', text: 'Expanded to 50+ farms and 30+ millet SKUs' }
          ].map((e, i) => (
            <div key={e.year} className="pl-10 py-4 anim-fade-up">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center absolute left-0 anim-pulse-glow">{i+1}</div>
              <p className="text-sm text-gray-500">{e.year}</p>
              <p className="font-medium">{e.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



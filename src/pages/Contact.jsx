export default function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight anim-fade-up">Get in touch</h2>
        <p className="mt-3 text-gray-600 anim-fade-up-delay-1">Have questions about products, wholesale, or partnerships? We’d love to help.</p>
      </div>

      <div className="mt-10 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl anim-fade-up">
            <input placeholder="Full Name" className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200" />
            <input placeholder="Email" type="email" className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200" />
            <input placeholder="Phone" className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200" />
            <input placeholder="Subject" className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200" />
            <textarea placeholder="Message" rows="6" className="sm:col-span-2 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200" />
            <button type="button" className="sm:col-span-2 rounded-md bg-emerald-600 text-white px-4 py-2 text-sm hover:bg-emerald-700 anim-pulse-glow">Send Message</button>
          </form>
        </div>
        <div className="space-y-4">
          {[{title: 'Customer Care', desc: 'support@milletmart.com • +91-98765-43210'}, {title: 'Wholesale', desc: 'wholesale@milletmart.com'}, {title: 'Address', desc: 'Millet Mart HQ, Bengaluru, India'}].map((c, i) => (
            <div key={c.title} className="p-5 border rounded-xl bg-white anim-fade-up">
              <p className="font-semibold">{c.title}</p>
              <p className="text-sm text-gray-600 mt-1">{c.desc}</p>
            </div>
          ))}
          <div className="rounded-xl border p-5 bg-white anim-float">
            <p className="font-semibold">Find us</p>
            <div className="mt-2 h-40 rounded-md bg-emerald-50 flex items-center justify-center text-emerald-700 text-sm">Map placeholder</div>
          </div>
        </div>
      </div>
    </section>
  )
}



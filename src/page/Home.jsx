export default function Home() {
  return (
    <section className="px-6 py-20 text-center md:py-32">
      <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
        <span className="text-brand">MODERN MARKERT</span> - Distributing Quality Products in <span className="text-brand"></span>
        <span className="text-brand">Nyanza District</span>
      </h1>
      <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
        MODERN MARKERT delivers clean, fast, and distribute product solutions.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-brand text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition">
          View Our Work
        </button>
        <button className="border border-gray-300 px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition">
          Contact Us
        </button>
      </div>
    </section>
  )
}
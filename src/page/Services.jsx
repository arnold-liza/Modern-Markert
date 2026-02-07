const services = [
  {
    title: "Web Development",
    desc: "High-performance React applications built with the latest Tailwind CSS v4.1 features.",
    icon: "💻"
  },
  {
    title: "Mobile Apps",
    desc: "Responsive and native-feeling mobile solutions for Android and iOS users.",
    icon: "📱"
  },
  {
    title: "UI/UX Design",
    desc: "Modernizing outdated interfaces to ensure your users have a seamless experience.",
    icon: "🎨"
  },
  {
    title: "Cloud Solutions",
    desc: "Scalable infrastructure to ensure your software grows with your business.",
    icon: "☁️"
  }
];

export default function Services() {
  return (
    <section className="px-6 py-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-brand font-bold uppercase tracking-widest text-sm">What We Do</h2>
        <h1 className="text-4xl font-black text-gray-900 mt-2">Our Services</h1>
        <p className="text-gray-600 mt-4 max-w-xl mx-auto">Our product are categorized based on the local and international products through deffirent category of foods
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <div key={i} className="p-8 border border-gray-100 rounded-3xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h3>
            <p className="text-gray-600 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
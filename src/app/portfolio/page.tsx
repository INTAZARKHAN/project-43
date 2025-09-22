export default function PortfolioPage() {
  const projects = [
    {
      name: "E-Commerce Platform",
      desc: "A sleek online store with secure checkout and product management.",
    },
    {
      name: "Analytics Dashboard",
      desc: "Real-time data visualization for businesses.",
    },
    {
      name: "Portfolio Showcase",
      desc: "Elegant presentation of creative projects.",
    },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Portfolio</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-6 border rounded-lg shadow hover:shadow-xl transition bg-white"
          >
            <h3 className="text-lg font-semibold mb-2">{p.name}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

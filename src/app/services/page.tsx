export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      desc: "Building responsive, dynamic, and reliable web applications.",
    },
    {
      title: "UI/UX Design",
      desc: "Crafting visually compelling and user-focused interfaces.",
    },
    {
      title: "Consultancy",
      desc: "Guiding businesses with strategic digital solutions.",
    },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-6 border rounded-lg shadow hover:shadow-xl transition bg-white"
          >
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

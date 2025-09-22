export default function HomePage() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center text-center md:text-left">
      {/* Left Side */}
      <div>
        <h1 className="text-4xl font-extrabold leading-snug">
          Hi, I’m <span className="text-blue-500">Intazar Khan</span>
        </h1>
        <p className="mt-4 text-gray-700 text-lg">
          Transforming concepts into seamless digital products with clarity,
          speed, and ingenuity.
        </p>
        <div className="mt-6 flex gap-4 justify-center md:justify-start">
          <a
            href="/services"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            View Services
          </a>
          <a
            href="/portfolio"
            className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50 transition"
          >
            See Portfolio
          </a>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex justify-center">
        <img
          src="/khan.jpg"
          alt="Exercising"
          className="rounded-xl shadow-lg w-80 hover:scale-105 transition-transform duration-300"
        />
      </div>
    </section>
  );
}

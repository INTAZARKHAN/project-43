export default function ContactPage() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Contact</h2>
      <p className="mb-2">
        📧 Email: <span className="text-blue-500">abbasnafees682@gmail.com</span>
      </p>
      <p className="mb-6">
        📞 Phone: <span className="text-blue-500">+92 345 5620621</span>
      </p>

      <form className="space-y-4 max-w-md">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border border-gray-300 rounded px-3 py-2 focus:ring focus:ring-blue-300"
        />
        <textarea
          placeholder="Your message..."
          className="w-full border border-gray-300 rounded px-3 py-2 focus:ring focus:ring-blue-300"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
          Send
        </button>
      </form>
    </section>
  );
}

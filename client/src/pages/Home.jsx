import Hero from "../components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-blue-600 mb-4">🔐</div>
            <h3 className="text-2xl font-bold mb-3">Secure</h3>
            <p className="text-gray-600">
              Advanced encryption and hashing techniques keep your data safe.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-purple-600 mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Fast</h3>
            <p className="text-gray-600">
              Lightning-fast authentication and response times.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-4xl font-bold text-green-600 mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-3">Responsive</h3>
            <p className="text-gray-600">
              Works perfectly on desktop, tablet, and mobile devices.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

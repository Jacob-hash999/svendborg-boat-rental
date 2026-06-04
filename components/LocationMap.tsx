export default function LocationMap() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            📍 Find Os
          </h2>
          <p className="text-xl text-gray-600">
            Vi er placeret ved Svendborg Sund Camping, kun 5 min fra Svendborg centrum
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map Placeholder */}
          <div className="relative h-96 bg-gradient-to-br from-blue-200 to-cyan-300 rounded-xl overflow-hidden shadow-lg">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-6xl mb-4">🗺️</div>
                <div className="text-xl font-bold mb-2">Interactive Google Maps Here</div>
                <div className="text-sm opacity-80">Vindebyøre 7, 5700 Svendborg</div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span>📞</span> Kontakt Os
              </h3>
              <div className="space-y-3 text-gray-700">
                <div>
                  <div className="font-semibold">Telefon:</div>
                  <a href="tel:+4562225511" className="text-blue-600 hover:underline text-lg">
                    +45 62 22 55 11
                  </a>
                </div>
                <div>
                  <div className="font-semibold">WhatsApp:</div>
                  <a href="https://wa.me/4562225511" className="text-green-600 hover:underline">
                    Chat med os direkte
                  </a>
                </div>
                <div>
                  <div className="font-semibold">Email:</div>
                  <a href="mailto:info@svendborgbaad.dk" className="text-blue-600 hover:underline">
                    info@svendborgbaad.dk
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span>🕐</span> Åbningstider
              </h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Maj - September:</span>
                  <span className="font-semibold">08:00 - 18:00</span>
                </div>
                <div className="text-sm text-gray-500">
                  Weekender i højsæsonen (juni-august): Book 2 uger i forvejen
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span>🚗</span> Parkering
              </h3>
              <div className="text-gray-700">
                <p className="mb-2">Gratis parkering direkte ved vandhullet</p>
                <p className="text-sm text-gray-500">
                  Handicapvenlig adgang til dock. Service i flere sprog (dansk, engelsk, tysk).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

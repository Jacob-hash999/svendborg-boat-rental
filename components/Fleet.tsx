'use client'

export default function Fleet() {
  const boats = [
    {
      name: 'Lille Motorbåd',
      nameEn: 'Small Motorboat',
      description: 'Perfekt for familier og begyndere',
      descriptionEn: 'Perfect for families and beginners',
      image: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?q=80&w=2044&auto=format&fit=crop',
      capacity: '4-6 personer',
      capacityEn: '4-6 people',
      license: 'Ingen kørekort',
      licenseEn: 'No license',
      engine: '4-6 HP Benzin',
      engineEn: '4-6 HP Petrol',
      priceHalf: '400 DKK',
      priceFull: '750 DKK',
      features: [
        'Redningsveste inkluderet',
        'Beskyttet motor',
        'Let at manøvrere',
        'Gratis parkering'
      ],
      featuresEn: [
        'Life jackets included',
        'Protected engine',
        'Easy to maneuver',
        'Free parking'
      ]
    },
    {
      name: 'Stor Motorbåd',
      nameEn: 'Large Motorboat',
      description: 'For fiskere og eventyrere',
      descriptionEn: 'For anglers and adventurers',
      image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop',
      capacity: '6-8 personer',
      capacityEn: '6-8 people',
      license: 'Ingen kørekort',
      licenseEn: 'No license',
      engine: '10-15 HP Benzin',
      engineEn: '10-15 HP Petrol',
      priceHalf: '600 DKK',
      priceFull: '1.000 DKK',
      features: [
        'Fiskestænger tilgængelige',
        'Større kapacitet',
        'GPS inkluderet',
        'Ankersystem'
      ],
      featuresEn: [
        'Fishing rods available',
        'Larger capacity',
        'GPS included',
        'Anchor system'
      ]
    },
    {
      name: 'Havkajak',
      nameEn: 'Sea Kayak',
      description: 'Stille og miljøvenlig',
      descriptionEn: 'Silent and eco-friendly',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop',
      capacity: '1-2 personer',
      capacityEn: '1-2 people',
      license: 'Ingen kørekort',
      licenseEn: 'No license',
      engine: 'Manuel',
      engineEn: 'Manual',
      priceHalf: '150 DKK',
      priceFull: '350 DKK',
      features: [
        'Single eller double',
        'Vandtætte tasker',
        '100% naturvenlig',
        'Perfekt til natur'
      ],
      featuresEn: [
        'Single or double',
        'Waterproof bags',
        '100% eco-friendly',
        'Perfect for nature'
      ]
    }
  ]

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Vores Båd Flåde
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Vælg den perfekte båd til din dag på vandet. Alle både er fuldt udstyret og klar til at sejle.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {boats.map((boat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Boat Image */}
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transform hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url('${boat.image}')` }}
                />
                {/* Badge */}
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  ✓ {boat.license}
                </div>
              </div>

              {/* Boat Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{boat.name}</h3>
                <p className="text-gray-600 mb-4">{boat.description}</p>

                {/* Specs */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="text-xl">👥</span>
                    <span className="font-medium">{boat.capacity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="text-xl">⚙️</span>
                    <span className="font-medium">{boat.engine}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {boat.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-green-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Pricing */}
                <div className="border-t border-gray-200 pt-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">4 timer (halv dag):</span>
                    <span className="text-xl font-bold text-blue-600">{boat.priceHalf}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">8 timer (hel dag):</span>
                    <span className="text-xl font-bold text-blue-600">{boat.priceFull}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg">
                  Book Nu →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            💡 <span className="font-semibold">Inkluderet i prisen:</span> Redningsveste, kort over området, grundig sikkerhedsinstruktion
          </p>
          <p className="text-sm text-gray-500">
            Brændstof afregnes separat baseret på forbrug. Depositum: 1.000-2.000 DKK (frigivet efter returinspektion)
          </p>
        </div>
      </div>
    </section>
  )
}

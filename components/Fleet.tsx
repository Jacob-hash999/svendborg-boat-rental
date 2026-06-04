'use client'

export default function Fleet() {
  const boats = [
    {
      name: 'Lille Motorbåd',
      capacity: '4-6 personer',
      price: 'Fra 400 DKK',
      image: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?q=80&w=2044&auto=format&fit=crop',
      badge: 'Ingen kørekort'
    },
    {
      name: 'Stor Motorbåd',
      capacity: '6-8 personer',
      price: 'Fra 600 DKK',
      image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop',
      badge: 'Perfekt til fiskeri'
    },
    {
      name: 'Havkajak',
      capacity: '1-2 personer',
      price: 'Fra 150 DKK',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop',
      badge: '100% miljøvenlig'
    }
  ]

  return (
    <section className="py-24 px-6" style={{ backgroundColor: '#FAF9F6' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#D96B43] text-sm font-semibold tracking-[0.2em] uppercase">
            VORES FLÅDE
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mt-4 mb-6" style={{ color: '#1E252B', lineHeight: 1.1 }}>
            Vælg din båd
          </h2>
          <p className="text-xl" style={{ color: '#1E252B', opacity: 0.7 }}>
            Alle både er fuldt udstyret og klar til at sejle
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {boats.map((boat, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer transition-transform hover:scale-[1.02]"
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${boat.image}')` }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C313A]/90 via-[#1C313A]/40 to-transparent" />

              {/* Badge */}
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm" style={{ color: '#1E252B' }}>
                {boat.badge}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {boat.name}
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/80 text-sm">{boat.capacity}</span>
                  <span className="text-[#D96B43] font-semibold">{boat.price}</span>
                </div>
                <button className="w-full bg-[#D96B43] hover:bg-[#C25A32] text-white py-3 rounded-lg font-semibold transition-all">
                  Book nu
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Info Bar */}
        <div className="mt-16 p-6 rounded-2xl" style={{ backgroundColor: '#E2E8F0' }}>
          <div className="flex flex-wrap gap-8 justify-center text-sm" style={{ color: '#1E252B' }}>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#8F9E8B' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Redningsveste inkluderet</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#8F9E8B' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">10 min sikkerhedsinstruktion</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#8F9E8B' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Gratis parkering ved havnen</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

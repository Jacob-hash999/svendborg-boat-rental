export default function TrustSignals() {
  const signals = [
    {
      icon: '⭐',
      title: '4.4/5 Stjerner',
      description: '200+ positive anmeldelser på Google',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: '🛡️',
      title: 'Søfartsstyrelsen Godkendt',
      description: 'Fuldt licenseret og forsikret',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: '🦺',
      title: 'Redningsveste Inkluderet',
      description: 'Alle størrelser - voksne, børn, babyer',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: '📋',
      title: '10 Min Sikkerhedsbriefing',
      description: 'Vi lærer dig alt hvad du skal vide',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: '☂️',
      title: 'Vejr Garanti',
      description: 'Gratis ombestilling ved dårligt vejr',
      color: 'from-cyan-400 to-cyan-600'
    },
    {
      icon: '🚗',
      title: 'Gratis Parkering',
      description: 'Parkér direkte ved vandet',
      color: 'from-pink-400 to-pink-600'
    }
  ]

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Hvorfor Vælge Os?
          </h2>
          <p className="text-lg text-gray-600">
            Professionel, sikker og nem bådudlejning i Svendborg Sund
          </p>
        </div>

        {/* Trust Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {signals.map((signal, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${signal.color} flex items-center justify-center text-3xl mb-4 shadow-lg`}>
                {signal.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {signal.title}
              </h3>
              <p className="text-gray-600">
                {signal.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Både i Flåden</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">2000+</div>
              <div className="text-gray-600">Glade Kunder</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">100%</div>
              <div className="text-gray-600">Sikkerhedsrekord</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">20 År</div>
              <div className="text-gray-600">Erfaring</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

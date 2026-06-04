export default function Experience() {
  const experiences = [
    {
      title: 'Beskyttet Farvand',
      description: 'Svendborg Sund er naturligt beskyttet mod åbent hav. Perfekt for begyndere og familier.',
      icon: '🏝️'
    },
    {
      title: 'Ø-Hop til Skarø & Thurø',
      description: 'Sejl til de nærliggende øer, nyd is i havnen, eller find din egen private strand.',
      icon: '⛵'
    },
    {
      title: 'Fiske i Sydfynske Øhav',
      description: 'Havørred, hornfisk og mere. Vi udlejer fiskestænger og kender de bedste spots.',
      icon: '🎣'
    },
    {
      title: 'Familiepicnic på Vandet',
      description: 'Pakket frokostkurve kan tilkøbes. Perfekt hygge på vandet med de små.',
      icon: '🧺'
    }
  ]

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Oplev Det Sydfynske Øhav
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Mere end bare en bådtur - det er en oplevelse
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="flex gap-6 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl hover:shadow-lg transition-all"
            >
              <div className="text-5xl flex-shrink-0">{exp.icon}</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                <p className="text-gray-600">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Route Suggestions */}
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 border-2 border-orange-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🗺️ Foreslåede Ruter
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h4 className="font-bold text-lg mb-2">🏖️ Familie Ruten (2 timer)</h4>
              <p className="text-sm text-gray-600 mb-4">
                Svendborg Havn → Thurø Strand → Tilbage
              </p>
              <div className="text-xs text-gray-500">
                Perfekt for børnefamilier. Fladt vand, kort distance.
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h4 className="font-bold text-lg mb-2">🎣 Fiske Ruten (4 timer)</h4>
              <p className="text-sm text-gray-600 mb-4">
                Vindebyøre Rev → Skarø Sund → Havørred spots
              </p>
              <div className="text-xs text-gray-500">
                Anbefalinger fra lokale fiskere. Bedst maj-juni.
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h4 className="font-bold text-lg mb-2">🏰 Slot Ruten (6 timer)</h4>
              <p className="text-sm text-gray-600 mb-4">
                Valdemars Slot → Picnic ved Tåsinge → Tilbage via Skarø
              </p>
              <div className="text-xs text-gray-500">
                Kulturel oplevelse. Medtag frokost og kamera!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

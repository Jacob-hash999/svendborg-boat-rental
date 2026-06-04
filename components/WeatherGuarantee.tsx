export default function WeatherGuarantee() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-cyan-500 to-blue-600 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-6xl mb-6">☂️</div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Vejr Garanti
        </h2>
        <p className="text-xl mb-8 text-blue-100">
          Bekymret for dansk sommervejr? Det er vi også. Derfor tilbyder vi en gratis vejrgaranti.
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20">
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div>
              <div className="text-3xl mb-3">🌧️</div>
              <h3 className="font-bold text-lg mb-2">Regn Garanti</h3>
              <p className="text-sm text-blue-100">
                Hvis det regner konstant under din booking, ombook gratis eller få 100% refusion
              </p>
            </div>
            <div>
              <div className="text-3xl mb-3">💨</div>
              <h3 className="font-bold text-lg mb-2">Vind Garanti</h3>
              <p className="text-sm text-blue-100">
                Ved vindstød over 8 m/s annullerer vi automatisk og refunderer fuldt beløb
              </p>
            </div>
            <div>
              <div className="text-3xl mb-3">📅</div>
              <h3 className="font-bold text-lg mb-2">Fleksibel Ombestilling</h3>
              <p className="text-sm text-blue-100">
                Ombook op til 48 timer før uden ekstra gebyr. Planlæg med ro i sindet.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20">
            <p className="text-sm text-blue-100">
              💡 <span className="font-semibold">Pro Tip:</span> Tjek DMI vejrudsigten om morgenen.
              Ser det solrigt ud? Book en båd samme dag - vi har ofte ledige både til last-minute bookinger!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

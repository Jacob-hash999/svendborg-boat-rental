export default function FinalCTA() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: '#FAF9F6' }}>
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-[#D96B43] text-sm font-semibold tracking-[0.2em] uppercase">
          KLAR TIL AT SEJLE?
        </span>

        <h2 className="text-5xl md:text-6xl font-bold mt-4 mb-8" style={{ color: '#1E252B', lineHeight: 1.1 }}>
          Book din båd i dag
        </h2>

        <p className="text-xl mb-12" style={{ color: '#1E252B', opacity: 0.7 }}>
          Det tager 2 minutter. Øjeblikkelig bekræftelse. Gratis afbestilling.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-5 rounded-lg text-lg font-semibold transition-all hover:scale-[1.02] shadow-lg" style={{ backgroundColor: '#D96B43', color: 'white' }}>
            Se ledige både
          </button>

          <a
            href="tel:+4562225511"
            className="px-10 py-5 rounded-lg text-lg font-semibold transition-all hover:scale-[1.02]"
            style={{
              backgroundColor: 'transparent',
              color: '#1E252B',
              border: '2px solid #E2E8F0'
            }}
          >
            Ring: +45 62 22 55 11
          </a>
        </div>

        {/* Location Info */}
        <div className="mt-16 pt-12 border-t" style={{ borderColor: '#E2E8F0' }}>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h4 className="font-semibold mb-2" style={{ color: '#1E252B' }}>
                📍 Adresse
              </h4>
              <p className="text-sm" style={{ color: '#1E252B', opacity: 0.7 }}>
                Vindebyøre 7<br />
                5700 Svendborg<br />
                Danmark
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2" style={{ color: '#1E252B' }}>
                🕐 Åbningstider
              </h4>
              <p className="text-sm" style={{ color: '#1E252B', opacity: 0.7 }}>
                Maj - September<br />
                08:00 - 18:00<br />
                Alle dage
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2" style={{ color: '#1E252B' }}>
                📞 Kontakt
              </h4>
              <p className="text-sm" style={{ color: '#1E252B', opacity: 0.7 }}>
                +45 62 22 55 11<br />
                info@svendborgbaad.dk<br />
                WhatsApp tilgængelig
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

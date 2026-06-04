export default function TrustSignals() {
  return (
    <section className="py-20 px-6" style={{ backgroundColor: '#1C313A' }}>
      <div className="max-w-6xl mx-auto">

        {/* Simple Grid */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* Trust Point 1 */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8F9E8B' }}>
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">
              Ingen kørekort
            </h3>
            <p className="text-white/70">
              Alle vores både kan sejles uden speedbådskørekort. Vi giver dig en grundig instruktion før afgang.
            </p>
          </div>

          {/* Trust Point 2 */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8F9E8B' }}>
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">
              Sikker og tryg
            </h3>
            <p className="text-white/70">
              Godkendt af Søfartsstyrelsen. Fuldt forsikret. Redningsveste i alle størrelser inkluderet i prisen.
            </p>
          </div>

          {/* Trust Point 3 */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8F9E8B' }}>
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">
              Fleksibel afbestilling
            </h3>
            <p className="text-white/70">
              Gratis afbestilling indtil 48 timer før. Dårligt vejr? Vi ombestiller eller refunderer fuldt beløb.
            </p>
          </div>

        </div>

        {/* Stats Bar */}
        <div className="mt-20 pt-12 border-t grid md:grid-cols-4 gap-8 text-center" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <div>
            <div className="text-5xl font-bold mb-2" style={{ color: '#D96B43' }}>15+</div>
            <div className="text-white/60">Både i flåden</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2" style={{ color: '#D96B43' }}>2000+</div>
            <div className="text-white/60">Glade kunder</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2" style={{ color: '#D96B43' }}>4.4★</div>
            <div className="text-white/60">Google rating</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2" style={{ color: '#D96B43' }}>20+</div>
            <div className="text-white/60">Års erfaring</div>
          </div>
        </div>

      </div>
    </section>
  )
}

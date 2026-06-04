'use client'

import { useState } from 'react'

export default function Hero() {
  const [language, setLanguage] = useState<'da' | 'en'>('da')

  const content = {
    da: {
      headline: 'Bliv Din Egen Kaptajn i Svendborg Sund',
      subheadline: 'Ingen Speedbådskørekort Nødvendigt',
      description: 'Udforsk Det Sydfynske Øhav med vores lette at sejle både. Perfekt for familier, par og fiskere.',
      cta: 'Book Din Båd Nu',
      badge1: 'Ingen Kørekort',
      badge2: 'Redningsveste Inkluderet',
      badge3: 'Fra 400 DKK/dag'
    },
    en: {
      headline: 'Be Your Own Captain in Svendborg Sound',
      subheadline: 'No Boat License Required',
      description: 'Explore the South Fyn Archipelago with our easy-to-sail boats. Perfect for families, couples, and anglers.',
      cta: 'Book Your Boat Now',
      badge1: 'No License',
      badge2: 'Life Jackets Included',
      badge3: 'From 400 DKK/day'
    }
  }

  const t = content[language]

  return (
    <div className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Language Toggle */}
      <div className="absolute top-6 right-6 z-20 flex gap-2">
        <button
          onClick={() => setLanguage('da')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            language === 'da'
              ? 'bg-white text-blue-600 shadow-lg'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          🇩🇰 DK
        </button>
        <button
          onClick={() => setLanguage('en')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            language === 'en'
              ? 'bg-white text-blue-600 shadow-lg'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          🇬🇧 EN
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            ✓ {t.badge1}
          </span>
          <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            ✓ {t.badge2}
          </span>
          <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            {t.badge3}
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight drop-shadow-2xl">
          {t.headline}
        </h1>

        {/* Subheadline */}
        <p className="text-2xl md:text-3xl mb-6 font-semibold text-blue-100 drop-shadow-lg">
          {t.subheadline}
        </p>

        {/* Description */}
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-100 drop-shadow-md">
          {t.description}
        </p>

        {/* CTA Button */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl transition-all transform hover:scale-105 hover:shadow-orange-500/50">
          {t.cta} →
        </button>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-white/90">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <span className="font-semibold">4.4/5 Google Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛡️</span>
            <span className="font-semibold">Søfartsstyrelsen Approved</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">📞</span>
            <span className="font-semibold">+45 62 22 55 11</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </div>
  )
}

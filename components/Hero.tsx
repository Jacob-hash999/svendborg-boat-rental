'use client'

import { useState } from 'react'

export default function Hero() {
  const [language, setLanguage] = useState<'da' | 'en'>('da')

  const content = {
    da: {
      eyebrow: 'SVENDBORG SUND',
      headline: 'Oplev friheden på vandet',
      subheadline: 'Ingen speedbådskørekort nødvendigt',
      cta: 'Se ledige både'
    },
    en: {
      eyebrow: 'SVENDBORG SOUND',
      headline: 'Experience freedom on the water',
      subheadline: 'No boat license required',
      cta: 'Check availability'
    }
  }

  const t = content[language]

  return (
    <div className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#1C313A]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C313A]/60 via-[#1C313A]/40 to-[#1C313A]/80" />
      </div>

      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-white font-bold text-xl tracking-wide">
            Svendborg Sund
          </div>

          {/* Language Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setLanguage('da')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                language === 'da'
                  ? 'bg-white/20 text-white backdrop-blur-sm'
                  : 'text-white/60 hover:text-white/90'
              }`}
            >
              DA
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                language === 'en'
                  ? 'bg-white/20 text-white backdrop-blur-sm'
                  : 'text-white/60 hover:text-white/90'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <div className="mb-6">
          <span className="text-[#D96B43] text-sm font-semibold tracking-[0.2em] uppercase">
            {t.eyebrow}
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1] text-white tracking-tight">
          {t.headline}
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl mb-12 text-white/80 max-w-2xl mx-auto font-light">
          {t.subheadline}
        </p>

        {/* CTA Button */}
        <button className="bg-[#D96B43] hover:bg-[#C25A32] text-white px-12 py-5 rounded-lg text-lg font-semibold shadow-2xl transition-all transform hover:scale-[1.02] hover:shadow-[#D96B43]/30">
          {t.cta}
        </button>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-white/70">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#D96B43]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>4.4/5 · 200+ anmeldelser</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#D96B43]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Godkendt af Søfartsstyrelsen</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#D96B43]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+45 62 22 55 11</span>
          </div>
        </div>
      </div>
    </div>
  )
}

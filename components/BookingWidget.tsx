'use client'

import { useState } from 'react'

export default function BookingWidget() {
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('2')

  return (
    <section className="relative -mt-32 z-10 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl shadow-2xl p-8" style={{ backgroundColor: 'white' }}>

          {/* Widget Title */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2" style={{ color: '#1E252B' }}>
              Book din båd
            </h3>
            <p className="text-sm" style={{ color: '#1E252B', opacity: 0.6 }}>
              Øjeblikkelig bekræftelse · Gratis afbestilling indtil 48 timer før
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#1E252B' }}>
                Dato
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-4 rounded-lg text-lg transition-all focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: '#F4F0EA',
                  color: '#1E252B',
                  border: '2px solid #E2E8F0'
                }}
              />
            </div>

            {/* Guests Selection */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#1E252B' }}>
                Antal personer
              </label>
              <div className="flex gap-3">
                {['1-2', '3-4', '5-6', '7+'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setGuests(option)}
                    className="flex-1 px-4 py-4 rounded-lg font-medium transition-all"
                    style={{
                      backgroundColor: guests === option ? '#D96B43' : '#F4F0EA',
                      color: guests === option ? 'white' : '#1E252B',
                      border: '2px solid',
                      borderColor: guests === option ? '#D96B43' : '#E2E8F0'
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full py-5 rounded-lg text-lg font-semibold transition-all hover:scale-[1.02] shadow-lg" style={{ backgroundColor: '#D96B43', color: 'white' }}>
              Se ledige både →
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 pt-6 border-t flex flex-wrap gap-6 justify-center text-xs" style={{ borderColor: '#E2E8F0', color: '#1E252B', opacity: 0.7 }}>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" style={{ color: '#8F9E8B' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Øjeblikkelig bekræftelse</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" style={{ color: '#8F9E8B' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span>Gratis afbestilling</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" style={{ color: '#8F9E8B' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Sikker betaling</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-6 text-center">
            <div className="flex justify-center gap-3 items-center">
              <div className="px-3 py-1.5 text-xs font-semibold rounded-md" style={{ backgroundColor: '#F4F0EA', color: '#1E252B' }}>
                MobilePay
              </div>
              <div className="px-3 py-1.5 text-xs font-semibold rounded-md" style={{ backgroundColor: '#F4F0EA', color: '#1E252B' }}>
                Visa/Mastercard
              </div>
              <div className="px-3 py-1.5 text-xs font-semibold rounded-md" style={{ backgroundColor: '#F4F0EA', color: '#1E252B' }}>
                Apple Pay
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

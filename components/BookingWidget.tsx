'use client'

import { useState } from 'react'

export default function BookingWidget() {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [boat, setBoat] = useState('')

  return (
    <section className="relative -mt-20 z-10 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-blue-500">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            📅 Book Din Båd Online - Øjeblikkelig Bekræftelse
          </h3>

          <div className="grid md:grid-cols-4 gap-4">
            {/* Date Picker */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Vælg Dato
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Time Picker */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Start Tid
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all appearance-none bg-white"
              >
                <option value="">Vælg tid...</option>
                <option value="08:00">08:00</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
              </select>
            </div>

            {/* Boat Type Picker */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Bådtype
              </label>
              <select
                value={boat}
                onChange={(e) => setBoat(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all appearance-none bg-white"
              >
                <option value="">Vælg båd...</option>
                <option value="small">Lille Motorbåd (400 DKK)</option>
                <option value="large">Stor Motorbåd (600 DKK)</option>
                <option value="kayak">Havkajak (150 DKK)</option>
              </select>
            </div>

            {/* Book Button */}
            <div className="flex items-end">
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                Se Tilgængelighed →
              </button>
            </div>
          </div>

          {/* Availability Indicator (Mock) */}
          <div className="mt-6 p-4 bg-green-50 border-2 border-green-300 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-green-700">
                  4 både tilgængelige i dag
                </span>
              </div>
              <span className="text-xs text-gray-600">
                ⚡ Booket 12 gange de sidste 24 timer
              </span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-3">Vi accepterer:</p>
            <div className="flex justify-center gap-4 items-center">
              <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold text-sm shadow-md">
                MobilePay
              </div>
              <div className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold text-sm border-2 border-gray-300">
                Visa / Mastercard
              </div>
              <div className="px-4 py-2 bg-black text-white rounded-lg font-semibold text-sm">
                Apple Pay
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

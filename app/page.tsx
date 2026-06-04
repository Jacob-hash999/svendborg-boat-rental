import Hero from '@/components/Hero'
import Fleet from '@/components/Fleet'
import TrustSignals from '@/components/TrustSignals'
import BookingWidget from '@/components/BookingWidget'
import WeatherGuarantee from '@/components/WeatherGuarantee'
import Experience from '@/components/Experience'
import LocationMap from '@/components/LocationMap'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Hero />
      <BookingWidget />
      <TrustSignals />
      <Fleet />
      <Experience />
      <WeatherGuarantee />
      <LocationMap />
      <Footer />
    </main>
  )
}

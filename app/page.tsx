import Hero from '@/components/Hero'
import BookingWidget from '@/components/BookingWidget'
import Fleet from '@/components/Fleet'
import TrustSignals from '@/components/TrustSignals'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <BookingWidget />
      <Fleet />
      <TrustSignals />
      <FinalCTA />
      <Footer />
    </main>
  )
}

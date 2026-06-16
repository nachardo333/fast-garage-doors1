import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Gallery from './components/Gallery'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

// ✏️ Actualizá estos datos con los reales
export const PHONE_NUMBER = '(786) 555-0199'
export const PHONE_TEL = 'tel:+17865550199'
export const WHATSAPP_URL = 'https://wa.me/17865550199?text=Hi%2C%20I%20need%20garage%20door%20service%20ASAP!'

export default function App() {
  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: '#121212' }}>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}

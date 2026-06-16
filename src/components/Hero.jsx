import { useRef, useEffect } from 'react'
import { Phone, ShieldCheck, Clock, Star } from 'lucide-react'
import { PHONE_NUMBER, PHONE_TEL, WHATSAPP_URL } from '../App'

const TRUST_BADGES = [
  { Icon: ShieldCheck, label: 'Licensed & Insured' },
  { Icon: Clock, label: 'Response in 60 min' },
  { Icon: Star, label: '5-Star Rated' },
]

const WA_ICON = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

export default function Hero() {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <section id="home" style={{
      position: 'relative', minHeight: '100vh',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '100px 1.25rem 80px', textAlign: 'center', overflow: 'hidden',
    }}>

      {/* Video de fondo con zoom */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', zIndex: 0,
          opacity: 0.45,
          transform: 'scale(1.12)',
          transformOrigin: 'top center',
        }}
      >
        <source src="/videos/cortina.mp4" type="video/mp4" />
      </video>

      {/* Overlay oscuro */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(18,18,18,0.82) 100%)',
      }} />

      {/* Grid texture */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 1, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(57,255,20,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Glow central */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '35%', left: '50%', transform: 'translate(-50%,-50%)',
        width: '700px', height: '700px', borderRadius: '50%', zIndex: 1,
        background: 'radial-gradient(circle, #39FF14 0%, transparent 68%)',
        opacity: 0.04,
      }} />

      {/* Contenido */}
      <div style={{ position: 'relative', zIndex: 3, maxWidth: '900px', width: '100%' }}>

        {/* Eyebrow */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
          <div style={{ height: '1px', width: '32px', backgroundColor: '#39FF14', opacity: 0.6 }} aria-hidden="true" />
          <span className="section-label">South Florida's #1 Garage Door Service</span>
          <div style={{ height: '1px', width: '32px', backgroundColor: '#39FF14', opacity: 0.6 }} aria-hidden="true" />
        </div>

        {/* Headline */}
        <h1 className="display-heading" style={{
          fontSize: 'clamp(2.8rem, 9vw, 6.5rem)', color: '#fff', marginBottom: '0.5rem',
        }}>
          24/7 Emergency<br />
          <span className="neon-glow">Garage Door</span><br />
          Repair &amp; Install
        </h1>

        {/* Teléfono monumental */}
        <a href={PHONE_TEL} aria-label={`Call us at ${PHONE_NUMBER}`}
          style={{ display: 'inline-block', margin: '1.5rem 0', textDecoration: 'none' }}>
          <span className="display-heading neon-glow" style={{ fontSize: 'clamp(2rem, 6.5vw, 4.5rem)' }}>
            {PHONE_NUMBER}
          </span>
        </a>

        {/* Subtítulo */}
        <p style={{
          color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem',
          maxWidth: '540px', margin: '0 auto 2rem', lineHeight: 1.65,
        }}>
          Professional, fast, and reliable local service in{' '}
          <strong style={{ color: '#fff' }}>South Florida</strong>.{' '}
          Licensed &amp; Insured — we fix it right, the first time.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'center' }}>
          <a href={PHONE_TEL} className="btn-neon"
            style={{ width: '100%', maxWidth: '360px', fontWeight: 700 }}
            aria-label={`Call us now at ${PHONE_NUMBER}`}>
            <Phone size={20} strokeWidth={2.5} aria-hidden="true" />
            Call Now — {PHONE_NUMBER}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            className="btn-outline"
            style={{ width: '100%', maxWidth: '360px', fontWeight: 700 }}
            aria-label="Chat with us on WhatsApp">
            <WA_ICON />
            Chat on WhatsApp
          </a>
        </div>

        {/* Trust badges */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
          gap: '1.5rem 2.5rem', marginTop: '3rem',
        }}>
          {TRUST_BADGES.map(({ Icon, label }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              color: 'rgba(255,255,255,0.5)', fontSize: '13px', fontWeight: 500,
            }}>
              <Icon size={16} strokeWidth={2} style={{ color: '#39FF14' }} aria-hidden="true" />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
        opacity: 0.25, zIndex: 3,
      }}>
        <span style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: '1px', height: '32px', background: 'linear-gradient(to bottom, #fff, transparent)' }} />
      </div>
    </section>
  )
}
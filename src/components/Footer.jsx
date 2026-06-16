import { Phone, MessageCircle, Instagram, Facebook, Mail, MapPin } from 'lucide-react'
import { PHONE_NUMBER, PHONE_TEL, WHATSAPP_URL } from '../App'

const COVERAGE = ['Miami-Dade County', 'Broward County', 'Palm Beach County', 'Miami Beach', 'Coral Gables', 'Doral & Hialeah', 'Fort Lauderdale', 'Boca Raton']

const WA_ICON = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const LogoMark = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <div style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px', backgroundColor: 'rgba(57,255,20,0.1)', border: '1px solid rgba(57,255,20,0.2)' }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="7" width="20" height="13" rx="1" stroke="#39FF14" strokeWidth="2"/>
        <line x1="2" y1="11" x2="22" y2="11" stroke="#39FF14" strokeWidth="1.5"/>
        <line x1="2" y1="15" x2="22" y2="15" stroke="#39FF14" strokeWidth="1.5"/>
        <line x1="12" y1="7" x2="12" y2="20" stroke="#39FF14" strokeWidth="1.5"/>
        <path d="M7 4 L12 7 L17 4" stroke="#39FF14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <div style={{ lineHeight: 1 }}>
      <span style={{ display: 'block', color: '#fff', fontSize: '1.15rem', fontFamily: "'Barlow Condensed', Impact, sans-serif", fontWeight: 800, textTransform: 'uppercase' }}>Fast Garage</span>
      <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#39FF14' }}>Doors</span>
    </div>
  </div>
)

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: '#0a0a0a', borderTop: '1px solid #242424' }}>

      {/* CTA Strip */}
      <div style={{ padding: '3rem 1.25rem', textAlign: 'center', background: 'linear-gradient(135deg, rgba(57,255,20,0.06) 0%, rgba(57,255,20,0.02) 100%)', borderBottom: '1px solid rgba(57,255,20,0.09)' }}>
        <span className="section-label">Available Right Now</span>
        <h3 className="display-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)', color: '#fff', margin: '10px 0 1.5rem' }}>
          Garage Door Down? <span className="neon-glow">We're On It.</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }} className="sm:flex-row sm:justify-center">
          <a href={PHONE_TEL} className="btn-neon" style={{ fontWeight: 700 }}>
            <Phone size={18} aria-hidden="true" />
            {PHONE_NUMBER}
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontWeight: 700 }}>
            <WA_ICON />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Main grid */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '3.5rem 1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2.5rem' }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <LogoMark />
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', lineHeight: 1.65, margin: '1rem 0 1.2rem', maxWidth: '240px' }}>
              South Florida's trusted garage door experts. Licensed, insured, and available around the clock.
            </p>
            <div style={{ display: 'flex', gap: '8px' }} aria-label="Social media">
              {[
                { label: 'Instagram', Icon: Instagram },
                { label: 'Facebook', Icon: Facebook },
              ].map(({ label, Icon }) => (
                <a key={label} href="#" aria-label={`Follow us on ${label}`}
                  style={{ width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', border: '1px solid #2e2e2e', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#39FF14'; e.currentTarget.style.borderColor = 'rgba(57,255,20,0.35)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.borderColor = '#2e2e2e'; }}>
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1.2rem' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Home', 'Services', 'Gallery', 'Contact'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`}
                    style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#39FF14'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <MapPin size={13} style={{ color: '#39FF14' }} aria-hidden="true" />
              Service Area
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {COVERAGE.map(area => (
                <li key={area} style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1.2rem' }}>Contact Us</h4>
            {[
              { href: PHONE_TEL, Icon: Phone, text: PHONE_NUMBER },
              { href: WHATSAPP_URL, Icon: MessageCircle, text: 'WhatsApp (Preferred)', target: '_blank' },
              { href: 'mailto:info@fastgaragedoors.com', Icon: Mail, text: 'info@fastgaragedoors.com' },
            ].map(({ href, Icon, text, target }) => (
              <a key={text} href={href} target={target} rel={target ? 'noopener noreferrer' : undefined}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.4)', fontSize: '13px', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}>
                <Icon size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                {text}
              </a>
            ))}
            <div style={{ marginTop: '1rem', padding: '10px 12px', borderRadius: '8px', backgroundColor: 'rgba(57,255,20,0.05)', border: '1px solid rgba(57,255,20,0.12)' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, color: '#39FF14' }}>License # CGC1234567</p>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>Fully Licensed & Insured in Florida</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #242424', padding: '1.2rem 1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', maxWidth: '1280px', margin: '0 auto' }}>
        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)' }}>
          © {year} Fast Garage Doors LLC. All rights reserved. South Florida, FL.
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Privacy Policy', 'Terms of Service', 'Accessibility'].map(item => (
            <a key={item} href="#"
              style={{ fontSize: '11px', color: 'rgba(255,255,255,0.22)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.22)'; }}>
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

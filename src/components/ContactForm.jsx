import { useState } from 'react'
import { Phone, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import { PHONE_NUMBER, PHONE_TEL, WHATSAPP_URL } from '../App'

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service…' },
  { value: 'emergency', label: '🚨 Emergency Repair (Urgent)' },
  { value: 'residential', label: '🏠 Residential Door Installation' },
  { value: 'commercial', label: '🏢 Commercial Door / Dock Leveler' },
  { value: 'spring', label: '🔧 Spring or Cable Repair' },
  { value: 'maintenance', label: '⚙️ General Maintenance / Tune-Up' },
  { value: 'rolling', label: '🚪 Rolling or Sectional Door' },
  { value: 'quote', label: '💬 Free Quote / Estimate' },
]

const INITIAL = { name: '', phone: '', service: '', message: '' }

const inputStyle = {
  width: '100%', padding: '12px 14px', borderRadius: '9px',
  backgroundColor: '#1a1a1a', border: '1px solid #2e2e2e',
  color: '#fff', fontFamily: 'Inter, sans-serif', fontSize: '14px',
  outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
  boxSizing: 'border-box',
}

function Field({ label, required, error, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.65)', marginBottom: '6px' }}>
        {label} {required && <span style={{ color: '#39FF14' }} aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <p role="alert" style={{ fontSize: '11px', color: '#f87171', marginTop: '4px' }}>{error}</p>}
    </div>
  )
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = e => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: null }))
  }

  const onFocus = e => { e.target.style.borderColor = '#39FF14'; e.target.style.boxShadow = '0 0 0 3px rgba(57,255,20,0.12)'; }
  const onBlur = e => { e.target.style.borderColor = '#2e2e2e'; e.target.style.boxShadow = 'none'; }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.phone.trim()) e.phone = 'Please enter your phone number.'
    else if (!/^[\d\s\-\(\)\+]{7,}$/.test(form.phone)) e.phone = 'Enter a valid phone number.'
    if (!form.service) e.service = 'Please select a service type.'
    return e
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setStatus('submitting')
    setTimeout(() => { setStatus('success'); setForm(INITIAL); }, 1200)
  }

  const WA_ICON = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#39FF14" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )

  return (
    <section id="contact" style={{ padding: '80px 0', backgroundColor: '#1a1a1a' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>

          {/* Left */}
          <div>
            <span className="section-label">Get In Touch</span>
            <h2 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', color: '#fff', marginTop: '10px' }}>
              Need Service<br /><span className="neon-glow">Right Now?</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', lineHeight: 1.65, maxWidth: '420px', marginTop: '1rem' }}>
              For emergencies, skip the form — call or WhatsApp us directly and we'll dispatch a tech immediately.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '2rem' }}>
              {[
                { href: PHONE_TEL, icon: <Phone size={22} style={{ color: '#39FF14' }} />, label: 'Call Direct', value: PHONE_NUMBER },
                { href: WHATSAPP_URL, icon: <WA_ICON />, label: 'WhatsApp', value: 'Start Chat Instantly', target: '_blank' },
              ].map(({ href, icon, label, value, target }) => (
                <a key={label} href={href} target={target} rel={target ? 'noopener noreferrer' : undefined}
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.1rem 1.25rem', borderRadius: '12px', border: '1px solid #2e2e2e', backgroundColor: '#121212', textDecoration: 'none', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(57,255,20,0.35)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#2e2e2e'; }}>
                  <div style={{ width: '46px', height: '46px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px', backgroundColor: 'rgba(57,255,20,0.08)', border: '1px solid rgba(57,255,20,0.18)', flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div>
                    <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '2px' }}>{label}</p>
                    <p style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>{value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div style={{ marginTop: '1.8rem', padding: '1rem', borderRadius: '10px', backgroundColor: 'rgba(57,255,20,0.05)', border: '1px solid rgba(57,255,20,0.14)', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div className="ping-dot" style={{ marginTop: '3px' }} aria-hidden="true" />
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>
                <strong style={{ color: '#fff', fontWeight: 600 }}>Available 24 hours, 7 days a week.</strong>{' '}
                Holidays included. We serve Miami-Dade, Broward, and Palm Beach counties.
              </p>
            </div>
          </div>

          {/* Right — Form */}
          <div style={{ backgroundColor: '#121212', borderRadius: '18px', padding: '2rem', border: '1px solid #2e2e2e' }}>
            <h3 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.5rem' }}>Send Us a Message</h3>

            {status === 'success' ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', textAlign: 'center', gap: '1rem' }} role="alert">
                <CheckCircle2 size={52} style={{ color: '#39FF14' }} />
                <p style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 600 }}>Message Received!</p>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', lineHeight: 1.6 }}>
                  <em>(Simulation)</em> — Our team will call you back shortly.<br />
                  For urgent needs, please call or WhatsApp directly.
                </p>
                <button onClick={() => setStatus('idle')}
                  style={{ background: 'none', border: 'none', color: '#39FF14', fontSize: '13px', fontWeight: 600, cursor: 'pointer', marginTop: '8px' }}>
                  Send another message →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  <Field label="Full Name" required error={errors.name}>
                    <input id="name" name="name" type="text" autoComplete="name" value={form.name}
                      onChange={handleChange} placeholder="John Smith"
                      style={{ ...inputStyle, borderColor: errors.name ? '#ef4444' : '#2e2e2e' }}
                      onFocus={onFocus} onBlur={onBlur} aria-invalid={!!errors.name} />
                  </Field>

                  <Field label="Phone Number" required error={errors.phone}>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone}
                      onChange={handleChange} placeholder="(786) 000-0000"
                      style={{ ...inputStyle, borderColor: errors.phone ? '#ef4444' : '#2e2e2e' }}
                      onFocus={onFocus} onBlur={onBlur} aria-invalid={!!errors.phone} />
                  </Field>

                  <Field label="Type of Service" required error={errors.service}>
                    <div style={{ position: 'relative' }}>
                      <select id="service" name="service" value={form.service} onChange={handleChange}
                        style={{ ...inputStyle, borderColor: errors.service ? '#ef4444' : '#2e2e2e', appearance: 'none', cursor: 'pointer', paddingRight: '40px', color: form.service ? '#fff' : 'rgba(255,255,255,0.3)' }}
                        onFocus={onFocus} onBlur={onBlur} aria-invalid={!!errors.service}>
                        {SERVICE_OPTIONS.map(({ value, label }) => (
                          <option key={value} value={value} style={{ background: '#1a1a1a', color: '#fff' }}>{label}</option>
                        ))}
                      </select>
                      <div style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                      </div>
                    </div>
                  </Field>

                  <Field label="Brief Description">
                    <textarea id="message" name="message" rows={3} value={form.message}
                      onChange={handleChange} placeholder="E.g. My door won't open, spring snapped this morning…"
                      style={{ ...inputStyle, resize: 'none' }}
                      onFocus={onFocus} onBlur={onBlur} />
                  </Field>

                  <button type="submit" disabled={status === 'submitting'} className="btn-neon"
                    style={{ width: '100%', padding: '15px', fontSize: '1rem', fontWeight: 700, opacity: status === 'submitting' ? 0.6 : 1, cursor: status === 'submitting' ? 'not-allowed' : 'pointer' }}>
                    {status === 'submitting' ? (
                      <>
                        <svg style={{ animation: 'spin 0.8s linear infinite' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" opacity="0.25"/>
                          <path d="M4 12a8 8 0 018-8V0" opacity="0.75" fill="currentColor"/>
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <><Send size={18} aria-hidden="true" /> Send Message</>
                    )}
                  </button>
                  <p style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(255,255,255,0.28)', marginTop: '4px' }}>
                    No spam. We'll only contact you about your request.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  )
}

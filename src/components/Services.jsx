import { Home, Building2, Wrench, PanelTop } from 'lucide-react'

const SERVICES = [
  {
    Icon: Home,
    title: 'Residential Garage Doors',
    subtitle: 'Sales & Installation',
    description: 'New door sales, custom design, and professional installation for homes across South Florida. Steel, aluminum, wood, and glass options.',
    tag: 'Most Popular',
    tagStyle: { background: '#39FF14', color: '#0a0a0a' },
  },
  {
    Icon: Building2,
    title: 'Commercial Doors & Docks',
    subtitle: 'Dock Levelers Included',
    description: 'Heavy-duty commercial sectional doors, rolling steel shutters, and loading dock levelers for warehouses and retail.',
    tag: null,
  },
  {
    Icon: Wrench,
    title: 'Maintenance & Spring Repair',
    subtitle: 'General Service',
    description: 'Broken springs, snapped cables, panel replacement, opener repair, and tune-ups. Emergency response within 60 minutes.',
    tag: '24/7 Emergency',
    tagStyle: { background: 'transparent', color: '#39FF14', border: '1px solid rgba(57,255,20,0.4)' },
  },
  {
    Icon: PanelTop,
    title: 'Rolling & Sectional Doors',
    subtitle: 'All Types',
    description: 'Specialty rolling shutters and sectional systems for security grilles, fire doors, and high-clearance installations.',
    tag: null,
  },
]

export default function Services() {
  return (
    <section id="services" style={{ padding: '80px 0', backgroundColor: '#1a1a1a' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <span className="section-label">What We Do</span>
          <h2 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', color: '#fff', marginTop: '10px' }}>
            Services We Cover
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', maxWidth: '480px', marginTop: '14px', lineHeight: 1.65 }}>
            From emergency repairs to full commercial installations — one call handles it all.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {SERVICES.map(({ Icon, title, subtitle, description, tag, tagStyle }) => (
            <div key={title} className="service-card-hover" style={{
              position: 'relative', padding: '1.5rem', borderRadius: '14px',
              border: '1px solid #2e2e2e', backgroundColor: '#121212',
              transition: 'border-color 0.3s, background-color 0.3s',
              overflow: 'hidden',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(57,255,20,0.35)'; e.currentTarget.style.backgroundColor = '#1a1a1a'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#2e2e2e'; e.currentTarget.style.backgroundColor = '#121212'; }}
            >
              {tag && (
                <span style={{
                  position: 'absolute', top: '14px', right: '14px',
                  fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
                  padding: '3px 8px', borderRadius: '100px', ...tagStyle,
                }}>{tag}</span>
              )}
              <div style={{
                width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '10px', marginBottom: '1.2rem',
                backgroundColor: 'rgba(57,255,20,0.08)', border: '1px solid rgba(57,255,20,0.15)',
              }}>
                <Icon size={22} style={{ color: '#39FF14' }} aria-hidden="true" />
              </div>
              <h3 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600, marginBottom: '3px' }}>{title}</h3>
              <p style={{ fontSize: '11px', fontWeight: 600, color: '#39FF14', marginBottom: '10px' }}>{subtitle}</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', lineHeight: 1.6 }}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

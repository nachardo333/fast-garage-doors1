const GALLERY_ITEMS = [
  { id: 1, url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=75&auto=format&fit=crop', label: 'Modern Steel Door — Coral Gables', tag: 'Residential Install' },
  { id: 2, url: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=75&auto=format&fit=crop', label: 'Glass Panel Door — Brickell', tag: 'Premium Install' },
  { id: 3, url: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=800&q=75&auto=format&fit=crop', label: 'Commercial Rolling Door — Doral', tag: 'Commercial' },
  { id: 4, url: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=75&auto=format&fit=crop', label: 'Wood Carriage Door — Coconut Grove', tag: 'Custom Design' },
  { id: 5, url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=75&auto=format&fit=crop', label: 'Spring Repair & Service — Kendall', tag: 'Emergency Repair' },
  { id: 6, url: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?w=800&q=75&auto=format&fit=crop', label: 'Aluminum Modern Door — Miami Beach', tag: 'Residential Install' },
]

export default function Gallery() {
  return (
    <section id="gallery" style={{ padding: '80px 0', backgroundColor: '#121212' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.25rem' }}>

        <div style={{ marginBottom: '3rem' }}>
          <span className="section-label">Our Work</span>
          <h2 className="display-heading" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', color: '#fff', marginTop: '10px' }}>
            Completed Projects
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', maxWidth: '480px', marginTop: '14px', lineHeight: 1.65 }}>
            Real installs across South Florida. Every job finished clean, on time, and built to last.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {GALLERY_ITEMS.map(({ id, url, label, tag }) => (
            <div key={id} style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', aspectRatio: '4/3', backgroundColor: '#1a1a1a' }}
              onMouseEnter={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1.06)'; }}
              onMouseLeave={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}
            >
              <img src={url} alt={label} loading="lazy" decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', display: 'block' }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.1) 50%, transparent 100%)',
              }} aria-hidden="true" />
              <span style={{
                position: 'absolute', top: '12px', left: '12px',
                fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
                padding: '4px 10px', borderRadius: '100px',
                backgroundColor: 'rgba(57,255,20,0.12)', color: '#39FF14',
                border: '1px solid rgba(57,255,20,0.28)', backdropFilter: 'blur(4px)',
              }}>{tag}</span>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem 1.1rem' }}>
                <p style={{ color: '#fff', fontSize: '0.82rem', fontWeight: 600, lineHeight: 1.35 }}>{label}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '5px' }}>
                  <div style={{ width: '16px', height: '1px', backgroundColor: '#39FF14' }} aria-hidden="true" />
                  <span style={{ fontSize: '10px', fontWeight: 600, color: '#39FF14' }}>Fast Garage Doors</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(255,255,255,0.25)', marginTop: '1.5rem' }}>
          * Placeholder images — real project photos coming soon.
        </p>
      </div>
    </section>
  )
}

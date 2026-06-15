import { SERVICES } from '../data/services';

export default function PremiumServices() {
  return (
    <section style={{ padding: '0 24px 32px' }}>
      <h2 style={{ marginBottom: 12 }}>Servicios premium</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {SERVICES.map((service) => (
          <article key={service.title} style={{ padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <h3 style={{ margin: '0 0 6px' }}>{service.title}</h3>
            <p style={{ margin: 0, color: '#dbeaff' }}>{service.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

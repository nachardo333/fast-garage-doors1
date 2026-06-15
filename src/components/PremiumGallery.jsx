import React from 'react';
import { GALLERY } from '../data/gallery';

export default function PremiumGallery() {
  return (
    <section style={{ padding: '0 24px 32px' }}>
      <h2 style={{ marginBottom: 12 }}>Proyectos destacados</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {GALLERY.map((item) => (
          <article key={item.title} style={{ padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <h3 style={{ margin: '0 0 6px' }}>{item.title}</h3>
            <p style={{ margin: 0, color: '#dbeaff' }}>{item.category}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

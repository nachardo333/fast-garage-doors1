import React from 'react';

export default function HeroVideoScrub() {
  return (
    <section style={{ padding: '40px 24px', display: 'grid', gap: 16 }}>
      <h1 style={{ fontSize: '2rem', margin: 0 }}>Video scrub para mostrar tu trabajo</h1>
      <p style={{ margin: 0, color: '#dbeaff', maxWidth: 720 }}>
        Aquí irá la animación scroll-driven del video de la puerta de garaje.
      </p>
      <video
        src="/videos/garage-door.mp4"
        controls
        style={{ width: '100%', maxWidth: 900, borderRadius: 18, background: '#08111d' }}
      />
    </section>
  );
}

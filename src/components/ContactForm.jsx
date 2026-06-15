import React from 'react';

export default function ContactForm() {
  return (
    <section style={{ padding: '0 24px 32px' }}>
      <h2 style={{ marginBottom: 12 }}>Contáctanos</h2>
      <form style={{ display: 'grid', gap: 10, maxWidth: 560 }}>
        <input placeholder="Nombre" style={fieldStyle} />
        <input placeholder="Teléfono" style={fieldStyle} />
        <textarea placeholder="Cuéntanos qué necesitas" rows={4} style={fieldStyle} />
        <button type="button" style={buttonStyle}>Enviar</button>
      </form>
    </section>
  );
}

const fieldStyle = {
  padding: '10px 12px',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.06)',
  color: '#fff',
};

const buttonStyle = {
  padding: '10px 14px',
  borderRadius: 10,
  border: 'none',
  background: 'linear-gradient(135deg, #4da3ff, #7bdcff)',
  color: '#03111f',
  fontWeight: 700,
  cursor: 'pointer',
};

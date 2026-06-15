import React from 'react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/"
      target="_blank"
      rel="noreferrer"
      style={{
        position: 'fixed',
        right: 18,
        bottom: 18,
        padding: '12px 14px',
        borderRadius: 999,
        background: 'linear-gradient(135deg, #25d366, #128c7e)',
        color: '#fff',
        fontWeight: 700,
        boxShadow: '0 10px 24px rgba(18,140,126,0.35)',
      }}
    >
      WhatsApp
    </a>
  );
}

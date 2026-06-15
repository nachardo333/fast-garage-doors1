import React from 'react';
import './TrustBand.css';

const ITEMS = [
  '✓ Licensed & Insured',
  '✓ 60-Min Emergency Response',
  '✓ 10-Year Warranty',
  '✓ 5★ Google Rating',
  '✓ Serving South Florida Since 2010',
];

export default function TrustBand() {
  return (
    <div className="trust-band">
      <div className="trust-band__inner">
        {ITEMS.map((item) => (
          <span key={item} className="trust-band__item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
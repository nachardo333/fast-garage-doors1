import React from 'react';

/* ─── Header.css ────────────────────────────────────────────
   Creá este archivo en src/components/Header.css
   y pegá el bloque de abajo ANTES del código JSX.
────────────────────────────────────────────────────────────

.header {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 200;
  padding: 0 5%;
  transition: background 0.4s ease,
              backdrop-filter 0.4s ease,
              border-bottom 0.4s ease;
}

.header--scrolled {
  background: rgba(10, 10, 10, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid #1C2030;
}

.header__inner {
  max-width: 1280px;
  margin: 0 auto;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header__logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.header__logo-icon {
  width: 36px;
  height: 36px;
  background: #4FC3F7;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 12px rgba(79, 195, 247, 0.35);
  flex-shrink: 0;
}

.header__logo-name {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 20px;
  letter-spacing: 0.05em;
  color: #fff;
  line-height: 1.1;
}

.header__logo-sub {
  font-size: 9px;
  color: #5A6A7A;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.header__badge {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(79, 195, 247, 0.12);
  border: 1px solid #4FC3F7;
  border-radius: 20px;
  padding: 5px 13px;
}

.header__badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4FC3F7;
  flex-shrink: 0;
}

.header__badge-text {
  font-size: 11px;
  color: #4FC3F7;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.header__cta {
  border-radius: 6px;
  padding: 10px 22px;
}

─── fin de Header.css ─── */

// ─── Header.jsx ───────────────────────────────────────────
import { useState, useEffect } from "react";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">

        {/* ── Logo ── */}
        <div
          className="header__logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="header__logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A0A0A">
              <rect x="2" y="4"  width="20" height="3" rx="1" />
              <rect x="2" y="9"  width="20" height="3" rx="1" />
              <rect x="2" y="14" width="20" height="3" rx="1" />
              <rect x="2" y="19" width="20" height="2" rx="1" />
            </svg>
          </div>
          <div>
            <div className="header__logo-name">FAST GARAGE DOORS</div>
            <div className="header__logo-sub">South Florida's Premier</div>
          </div>
        </div>

        {/* ── Navigation ── */}
        <nav className="header__nav">
          {[
            { label: "Services", id: "services" },
            { label: "Gallery",  id: "gallery"  },
            { label: "Contact",  id: "contact"  },
          ].map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => { e.preventDefault(); scrollTo(id); }}
            >
              {label}
            </a>
          ))}

          {/* 24/7 badge */}
          <div className="header__badge blink">
            <div className="header__badge-dot" />
            <span className="header__badge-text">24/7 EMERGENCY</span>
          </div>

          <button
            className="btn-primary header__cta"
            onClick={() => scrollTo("contact")}
          >
            Free Quote
          </button>
        </nav>
      </div>
    </header>
  );
}
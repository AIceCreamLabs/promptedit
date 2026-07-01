'use client';

import { useEffect, useState } from 'react';

const NAV_ITEMS = ['Video Assets', 'LUTs', 'Sound Effects', 'Prompts', 'Generative AI', 'Pricing'];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      role="banner"
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 500,
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        paddingInline: '24px',
        borderBottom: scrolled ? '1px solid rgba(229,229,226,0.9)' : '1px solid transparent',
        background: scrolled ? 'rgba(250,250,248,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'background 0.3s ease, border-color 0.3s ease',
      }}
    >
      {/* Logo */}
      <a
        href="/"
        aria-label="PromptEdit home"
        style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', flexShrink: 0 }}
      >
        <LightningBolt />
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '15px',
            color: '#0E1013',
            letterSpacing: '-0.01em',
          }}
        >
          PromptEdit
          <span style={{ fontWeight: 400, opacity: 0.35 }}>.com</span>
        </span>
      </a>

      {/* Nav */}
      <nav
        aria-label="Primary navigation"
        style={{ marginLeft: '28px', flex: 1 }}
      >
        <ul
          role="list"
          style={{ display: 'flex', alignItems: 'center', gap: '2px', listStyle: 'none', margin: 0, padding: 0 }}
          className="hidden md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a
                href="#"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  color: 'rgba(14,16,19,0.50)',
                  textDecoration: 'none',
                  padding: '5px 10px',
                  borderRadius: '6px',
                  display: 'block',
                  transition: 'color 0.15s, background 0.15s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => {
                  const t = e.currentTarget as HTMLElement;
                  t.style.color = '#0E1013';
                  t.style.background = 'rgba(14,16,19,0.06)';
                }}
                onMouseLeave={e => {
                  const t = e.currentTarget as HTMLElement;
                  t.style.color = 'rgba(14,16,19,0.50)';
                  t.style.background = 'transparent';
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Auth */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, marginLeft: 'auto' }}>
        <a
          href="#"
          className="hidden sm:block"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            fontWeight: 500,
            color: 'rgba(14,16,19,0.55)',
            textDecoration: 'none',
            padding: '6px 12px',
            borderRadius: '6px',
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#0E1013'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(14,16,19,0.55)'; }}
        >
          Sign In
        </a>
        <a
          href="#"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            fontWeight: 600,
            color: '#FAFAF8',
            background: '#0E1013',
            textDecoration: 'none',
            padding: '6px 16px',
            borderRadius: '100px',
            whiteSpace: 'nowrap',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.82'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
        >
          Sign Up
        </a>
      </div>
    </header>
  );
}

function LightningBolt() {
  return (
    <svg
      width="22" height="22" viewBox="0 0 24 24" fill="none"
      aria-hidden="true"
      style={{
        border: '1.5px solid rgba(14,16,19,0.18)',
        borderRadius: '5px',
        padding: '3px',
        flexShrink: 0,
      }}
    >
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="#FFD23F" />
    </svg>
  );
}

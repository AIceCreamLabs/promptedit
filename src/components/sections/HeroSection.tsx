'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const PARTICLES = Array.from({ length: 30 });
const PROMPT_TEXT = 'slow pan, golden hour, 35mm, shallow depth of field';

// ─── Horse leg sub-components ─────────────────────────────────────────────────

function Leg({ side, type }: { side: 'left' | 'right'; type: 'front' | 'back' }) {
  if (type === 'front') {
    return (
      <div className={`front-leg ${side}`}>
        <div className="shoulder">
          <div className="upper">
            <div className="knee">
              <div className="lower">
                <div className="ankle">
                  <div className="foot">
                    <div className="hoof" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`back-leg ${side}`}>
      <div className="top">
        <div className="thigh">
          <div className="lower-leg">
            <div className="foot">
              <div className="hoof" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HeroSection ──────────────────────────────────────────────────────────────

export function HeroSection() {
  const reducedMotion  = useReducedMotion();
  const horseGroupRef  = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const pillRef        = useRef<HTMLButtonElement>(null);
  const isExpanded     = useRef(false);

  const [view, setView]            = useState<'prompt' | 'render'>('prompt');
  const [displayText, setDisplay]  = useState('');
  const [cursorOn, setCursor]      = useState(true);

  // ── Typewriter ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (view !== 'prompt') return;
    setDisplay('');
    let i = 0;
    const typer = setInterval(() => {
      i++;
      setDisplay(PROMPT_TEXT.slice(0, i));
      if (i >= PROMPT_TEXT.length) clearInterval(typer);
    }, 45);
    return () => clearInterval(typer);
  }, [view]);

  // ── Cursor blink ─────────────────────────────────────────────────────────
  useEffect(() => {
    const blink = setInterval(() => setCursor(v => !v), 530);
    return () => clearInterval(blink);
  }, []);

  // ── Intro sequence ───────────────────────────────────────────────────────
  useEffect(() => {
    if (reducedMotion) {
      gsap.set(heroContentRef.current, { opacity: 1 });
      gsap.set(pillRef.current, { opacity: 1 });
      setView('render');
      return;
    }

    const tl = gsap.timeline({ delay: 1.6 });

    // Shrink entire horse group to top-right corner.
    // x/y are in pixels from the element's natural center (flex-centered in horse-scene).
    // After scale(0.08) the visual horse lands near the top-right.
    tl.to(horseGroupRef.current, {
      scale: 0.08,
      x: () => window.innerWidth  * 0.5 - 44,
      y: () => -(window.innerHeight * 0.5 - 76),
      opacity: 0.15,
      duration: 0.8,
      ease: 'power3.inOut',
    });

    // Fade in hero content (slightly overlapping)
    tl.to(heroContentRef.current, {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.42');

    // Fade in easter egg pill
    tl.to(pillRef.current, {
      opacity: 1,
      duration: 0.30,
      ease: 'power2.out',
    }, '-=0.10');

    return () => { tl.kill(); };
  }, [reducedMotion]);

  // ── Easter egg toggle ────────────────────────────────────────────────────
  const toggleHorse = () => {
    if (isExpanded.current) {
      gsap.to(horseGroupRef.current, {
        scale: 0.08,
        x: () => window.innerWidth  * 0.5 - 44,
        y: () => -(window.innerHeight * 0.5 - 76),
        opacity: 0.15,
        duration: 0.5,
        ease: 'power3.inOut',
      });
      isExpanded.current = false;
    } else {
      gsap.to(horseGroupRef.current, {
        scale: 1, x: 0, y: 0, opacity: 1,
        duration: 0.5,
        ease: 'power3.inOut',
      });
      isExpanded.current = true;
    }
  };

  // ── Shared style helpers ─────────────────────────────────────────────────
  const mono:    React.CSSProperties = { fontFamily: 'var(--font-mono)' };
  const display: React.CSSProperties = { fontFamily: 'var(--font-display)' };
  const body:    React.CSSProperties = { fontFamily: 'var(--font-body)' };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        willChange: 'transform',
      }}
      aria-label="Hero — Create any video you can imagine"
    >
      {/* ── Horse scene ────────────────────────────────────────────────────
          z-index:1 — sits behind hero content.
          After the intro, horseGroupRef is scaled to the corner so the
          horse-scene background (light gradient) shows through as the
          hero's page background — no separate bg needed on heroContent.
      ─────────────────────────────────────────────────────────────────── */}
      <div
        className="horse-scene"
        style={{ position: 'absolute', inset: 0, zIndex: 1 }}
      >
        {/* Checkbox powers the rig-view / slow-mo toggle.
            Clicking inside the horse label still triggers it. */}
        <input
          type="checkbox"
          id="horse-toggle"
          className="horse-toggle"
          aria-label="Toggle rig view"
        />

        <label htmlFor="horse-toggle" className="horse-label">

          {/* ── GSAP wrapper ───────────────────────────────────────────────
              GSAP ONLY ever touches this div (scale / x / y / opacity).
              NOTHING inside gets a GSAP tween — the gait keyframes own
              every transform on the individual parts.
          ──────────────────────────────────────────────────────────────── */}
          <div
            ref={horseGroupRef}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Floor, aura, logo, dust, hint: position:absolute (see horse-hero.css).
                They position relative to this wrapper, which covers inset:0,
                so 50% / 50vh / 50vw calcs all resolve identically to viewport. */}
            <div className="horse-floor" />
            <div className="elec-aura" />

            <div className="logo-wrap" aria-hidden="true">
              <svg className="logo-bolt" viewBox="4 2 14 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="var(--color-bolt)" />
              </svg>
            </div>

            {/* The horse rig — CSS keyframes own every transform inside here */}
            <div className={`horse${reducedMotion ? '' : ' animate'}`} aria-hidden="true">
              {[1,2,3,4,5,6,7,8,9,10].map(n => (
                <div key={n} className={`spark spark-${n}`} />
              ))}
              <Leg side="right" type="front" />
              <Leg side="right" type="back" />
              <div className="tail">
                <div className="nub">
                  <div className="section"><div className="section"><div className="section">
                    <div className="section"><div className="section"><div className="section last" />
                    </div></div></div></div></div>
                </div>
              </div>
              <div className="body">
                <div className="section"><div className="section"><div className="section">
                  <div className="section"><div className="section last" /></div>
                </div></div></div>
                <div className="back-side" />
              </div>
              <div className="neck">
                <div className="under" />
                <div className="front" />
                <div className="base" />
                <div className="top" />
                <div className="shoulder" />
              </div>
              <Leg side="left" type="front" />
              <Leg side="left" type="back" />
              <div className="head">
                <div className="skull" />
                <div className="nose" />
                <div className="face" />
                <div className="lip" />
                <div className="jaw" />
                <div className="chin" />
                <div className="ear" />
                <div className="eye" />
              </div>
            </div>{/* /horse */}

            <div className="horse-dust front">
              {PARTICLES.map((_, i) => <div key={i} className="particle" />)}
            </div>
            <div className="horse-dust back">
              {PARTICLES.map((_, i) => <div key={i} className="particle" />)}
            </div>

            <div className="horse-rig-hint" aria-hidden="true">
              ⚡ click to toggle rig view
            </div>
          </div>{/* /horseGroupRef */}

        </label>
      </div>{/* /horse-scene */}

      {/* ── Hero content ───────────────────────────────────────────────────
          Starts opacity:0, fades in during intro.
          No background — the horse-scene's light gradient shows through.
          z-index:10 so it's above horse-scene(z:1) but below pill(z:20).
      ─────────────────────────────────────────────────────────────────── */}
      <div
        ref={heroContentRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          opacity: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
          pointerEvents: 'none',
        }}
      >
        {/* Prompt/Render toggle pill */}
        <div
          style={{
            display: 'flex',
            border: '1px solid rgba(14,16,19,0.14)',
            borderRadius: 100,
            overflow: 'hidden',
            marginBottom: 36,
            pointerEvents: 'auto',
          }}
        >
          {(['prompt', 'render'] as const).map(v => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              style={{
                ...mono,
                fontSize: '9px',
                letterSpacing: '0.20em',
                padding: '6px 18px',
                border: 'none',
                cursor: 'pointer',
                background: view === v ? '#0E1013' : 'transparent',
                color: view === v ? '#FAFAF8' : 'rgba(14,16,19,0.40)',
                transition: 'background 0.18s, color 0.18s',
                textTransform: 'uppercase',
              }}
            >
              {v}
            </button>
          ))}
        </div>

        {/* ── Prompt view ── */}
        {view === 'prompt' && (
          <div style={{
            width: '100%',
            maxWidth: 620,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            textAlign: 'center',
            pointerEvents: 'auto',
          }}>
            <div style={{
              ...mono,
              fontSize: '9px',
              letterSpacing: '0.28em',
              color: 'rgba(14,16,19,0.30)',
              textTransform: 'uppercase',
            }}>
              Templates + AI Tools for Video Creators
            </div>

            {/* Prompt input box */}
            <div style={{
              width: '100%',
              background: 'rgba(14,16,19,0.03)',
              border: '1px solid rgba(14,16,19,0.10)',
              borderRadius: 12,
              padding: '20px 24px',
              textAlign: 'left',
              minHeight: 72,
            }}>
              <span style={{
                ...mono,
                fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
                color: '#0E1013',
                letterSpacing: '-0.01em',
              }}>
                {displayText}
              </span>
              <span style={{
                display: 'inline-block',
                width: 2,
                height: '1.1em',
                background: '#0E1013',
                marginLeft: 2,
                verticalAlign: 'middle',
                opacity: cursorOn ? 1 : 0,
              }} />
            </div>

            <p style={{
              ...body,
              fontSize: '13px',
              color: 'rgba(14,16,19,0.40)',
              margin: 0,
            }}>
              Describe your shot. Pick an AI model. Done.
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" style={{
                ...body, fontSize: '14px', fontWeight: 500,
                color: 'rgba(14,16,19,0.7)',
                background: 'transparent',
                border: '1px solid rgba(14,16,19,0.22)',
                borderRadius: 100, padding: '10px 22px', cursor: 'pointer',
                transition: 'border-color 0.18s, color 0.18s',
              }}
                onMouseEnter={e => { const t = e.currentTarget; t.style.borderColor = 'rgba(14,16,19,0.6)'; t.style.color = '#0E1013'; }}
                onMouseLeave={e => { const t = e.currentTarget; t.style.borderColor = 'rgba(14,16,19,0.22)'; t.style.color = 'rgba(14,16,19,0.7)'; }}
              >
                Browse Templates
              </button>
              <button type="button" style={{
                ...body, fontSize: '14px', fontWeight: 600,
                color: '#FAFAF8', background: '#0E1013',
                border: '1px solid transparent',
                borderRadius: 100, padding: '10px 22px', cursor: 'pointer',
                transition: 'opacity 0.18s',
              }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.82'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
              >
                Explore AI →
              </button>
            </div>
          </div>
        )}

        {/* ── Render view ── */}
        {view === 'render' && (
          <div style={{
            width: '100%',
            maxWidth: 680,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            textAlign: 'center',
            pointerEvents: 'auto',
          }}>
            <div style={{
              ...mono,
              fontSize: '10px',
              letterSpacing: '0.26em',
              color: 'rgba(14,16,19,0.34)',
              textTransform: 'uppercase',
            }}>
              Templates + AI Tools for Video Creators
            </div>

            <h1 style={{
              ...display,
              fontWeight: 700,
              fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
              letterSpacing: '-0.03em',
              color: '#0E1013',
              margin: 0,
              lineHeight: 1.04,
            }}>
              Create any video you<br />can imagine.
            </h1>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" style={{
                ...body, fontSize: '14px', fontWeight: 500,
                color: 'rgba(14,16,19,0.7)',
                background: 'transparent',
                border: '1px solid rgba(14,16,19,0.22)',
                borderRadius: 100, padding: '10px 22px', cursor: 'pointer',
                transition: 'border-color 0.18s, color 0.18s',
              }}
                onMouseEnter={e => { const t = e.currentTarget; t.style.borderColor = 'rgba(14,16,19,0.6)'; t.style.color = '#0E1013'; }}
                onMouseLeave={e => { const t = e.currentTarget; t.style.borderColor = 'rgba(14,16,19,0.22)'; t.style.color = 'rgba(14,16,19,0.7)'; }}
              >
                Browse Templates
              </button>
              <button type="button" style={{
                ...body, fontSize: '14px', fontWeight: 600,
                color: '#FAFAF8', background: '#0E1013',
                border: '1px solid transparent',
                borderRadius: 100, padding: '10px 22px', cursor: 'pointer',
                transition: 'opacity 0.18s',
              }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.82'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
              >
                Explore AI →
              </button>
            </div>
          </div>
        )}
      </div>{/* /heroContentRef */}

      {/* ── Easter egg pill ────────────────────────────────────────────────
          Fades in after intro. Toggles horse between corner and full-size.
          Positioned at the same corner the horse lands in.
          z-index:20 — above everything.
      ─────────────────────────────────────────────────────────────────── */}
      <button
        ref={pillRef}
        type="button"
        onClick={toggleHorse}
        aria-label="Toggle horse easter egg"
        style={{
          opacity: 0,
          position: 'absolute',
          top: '72px',
          right: '20px',
          zIndex: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          padding: '5px 12px',
          border: '1px solid rgba(14,16,19,0.14)',
          borderRadius: 100,
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          letterSpacing: '0.14em',
          color: 'rgba(14,16,19,0.38)',
          cursor: 'pointer',
          background: 'rgba(250,250,248,0.72)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          userSelect: 'none',
          transition: 'border-color 0.2s, color 0.2s',
        }}
        onMouseEnter={e => {
          const t = e.currentTarget as HTMLElement;
          t.style.borderColor = 'rgba(255,210,63,0.55)';
          t.style.color = 'rgba(14,16,19,0.65)';
        }}
        onMouseLeave={e => {
          const t = e.currentTarget as HTMLElement;
          t.style.borderColor = 'rgba(14,16,19,0.14)';
          t.style.color = 'rgba(14,16,19,0.38)';
        }}
      >
        ⚡
      </button>

    </div>
  );
}

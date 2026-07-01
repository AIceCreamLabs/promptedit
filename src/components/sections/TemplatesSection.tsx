'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TEMPLATES = [
  {
    app: 'Premiere Pro',
    count: '240+',
    tags: 'TRANSITIONS · COLOR GRADES · TITLES',
    color: '#9999FF',
    bg: '#F0EEFF',
  },
  {
    app: 'DaVinci Resolve',
    count: '180+',
    tags: 'LUTS · FUSION TEMPLATES · TITLES',
    color: '#FF9966',
    bg: '#FFF0EC',
  },
  {
    app: 'After Effects',
    count: '320+',
    tags: 'MOTION GRAPHICS · LOWER THIRDS · FX',
    color: '#CC99FF',
    bg: '#F8F0FF',
  },
  {
    app: 'Final Cut Pro',
    count: '150+',
    tags: 'TITLES · TRANSITIONS · GENERATORS',
    color: '#66CCAA',
    bg: '#EEF9F5',
  },
];

const SOCIAL_PROOF = [
  'New assets added every single week',
  'Expert tutorials on how to use each asset fast',
  'Most affordable marketplace on the planet',
  'All assets cleared for commercial & personal use',
];

export function TemplatesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    // Kill any existing triggers on this section
    const triggers: ScrollTrigger[] = [];

    cards.forEach((card, i) => {
      if (!card) return;
      gsap.set(card, { y: 40 + i * 10, opacity: 0 });
      const st = ScrollTrigger.create({
        trigger: card,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(card, {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: i * 0.08,
            ease: 'power3.out',
          });
        },
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, []);

  const mono:    React.CSSProperties = { fontFamily: 'var(--font-mono)' };
  const display: React.CSSProperties = { fontFamily: 'var(--font-display)' };
  const body:    React.CSSProperties = { fontFamily: 'var(--font-body)' };

  return (
    <section
      ref={sectionRef}
      aria-label="Time-saving templates"
      style={{ padding: '96px 20px 80px', maxWidth: '1160px', margin: '0 auto' }}
    >
      {/* Heading */}
      <div style={{ marginBottom: 52, maxWidth: 560 }}>
        <div style={{
          ...mono, fontSize: 9, letterSpacing: '0.28em',
          color: 'rgba(14,16,19,0.30)', textTransform: 'uppercase' as const,
          marginBottom: 10,
        }}>
          Templates
        </div>
        <h2 style={{
          ...display, fontWeight: 700,
          fontSize: 'clamp(1.7rem, 3.8vw, 2.6rem)',
          letterSpacing: '-0.03em', color: '#0E1013',
          margin: 0, lineHeight: 1.08,
        }}>
          Time-saving templates
        </h2>
      </div>

      {/* Cards grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 16,
        marginBottom: 64,
      }}>
        {TEMPLATES.map((tmpl, i) => (
          <div
            key={tmpl.app}
            ref={el => { cardsRef.current[i] = el!; }}
            style={{
              background: tmpl.bg,
              border: `1px solid ${tmpl.color}28`,
              borderRadius: 14,
              padding: '28px 24px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              cursor: 'pointer',
              transition: 'transform 0.18s, box-shadow 0.18s',
            }}
            onMouseEnter={e => {
              const t = e.currentTarget as HTMLElement;
              t.style.transform = 'translateY(-3px)';
              t.style.boxShadow = '0 8px 28px rgba(14,16,19,0.08)';
            }}
            onMouseLeave={e => {
              const t = e.currentTarget as HTMLElement;
              t.style.transform = 'translateY(0)';
              t.style.boxShadow = 'none';
            }}
          >
            {/* Count badge */}
            <div style={{
              alignSelf: 'flex-start',
              background: tmpl.color,
              color: '#FAFAF8',
              borderRadius: 100,
              padding: '3px 10px',
              ...mono, fontSize: 10, letterSpacing: '0.10em',
              fontWeight: 500,
            }}>
              {tmpl.count}
            </div>

            {/* App name */}
            <h3 style={{
              ...display, fontWeight: 700,
              fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
              letterSpacing: '-0.025em', color: '#0E1013',
              margin: 0, lineHeight: 1.15,
            }}>
              {tmpl.app}
            </h3>

            {/* Tags */}
            <div style={{
              ...mono, fontSize: 8, letterSpacing: '0.22em',
              color: `${tmpl.color}CC`,
              textTransform: 'uppercase' as const,
              lineHeight: 1.6,
            }}>
              {tmpl.tags}
            </div>

            {/* Browse link */}
            <div style={{
              ...body, fontSize: 12, fontWeight: 500,
              color: tmpl.color,
              marginTop: 'auto',
              paddingTop: 8,
            }}>
              Browse →
            </div>
          </div>
        ))}
      </div>

      {/* Social proof bar */}
      <div style={{
        borderTop: '1px solid #E5E5E2',
        paddingTop: 32,
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '6px 0',
        }}>
          <span style={{
            ...display, fontWeight: 600, fontSize: 13,
            color: '#0E1013', marginRight: 28,
            whiteSpace: 'nowrap' as const,
          }}>
            10k+ creators trust PromptEdit
          </span>
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '6px 4px',
          }}>
            {SOCIAL_PROOF.map((item, i) => (
              <span key={i} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                ...body, fontSize: 12,
                color: 'rgba(14,16,19,0.48)',
                whiteSpace: 'nowrap' as const,
                paddingRight: 16,
              }}>
                <span style={{ color: '#FFD23F', fontSize: 14, lineHeight: 1 }}>•</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

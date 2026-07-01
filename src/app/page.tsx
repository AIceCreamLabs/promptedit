'use client';

import { Header } from '@/components/layout/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { TemplatesSection } from '@/components/sections/TemplatesSection';
import { BrowseSection } from '@/components/sections/BrowseSection';

export default function PromptEditConcept() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <div style={{ background: '#FAFAF8' }}>
          <BrowseSection />
          <TemplatesSection />
          <SiteFooter />
        </div>
      </main>
    </>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

const FOOTER_COLS = [
  {
    heading: 'Generative AI',
    links: ['Image', 'Video', 'Music', 'Sound Effect'],
  },
  {
    heading: 'Templates',
    links: [
      'Video Assets',
      'LUTs',
      'Sound Effects',
      'Prompts',
      'How to Use Templates',
      'DaVinci Resolve Extension',
      'Premiere Pro Extension',
    ],
  },
  {
    heading: 'Contributor',
    links: ['Become a Contributor', 'Referral Model'],
  },
  {
    heading: 'Legal',
    links: [
      'Earnings Disclaimer',
      'Privacy Policy',
      'Terms of Service',
      'International Policies',
    ],
  },
  {
    heading: 'Social',
    links: ['Facebook', 'Instagram'],
  },
];

function SiteFooter() {
  const mono:  React.CSSProperties = { fontFamily: 'var(--font-mono)' };
  const bodyF: React.CSSProperties = { fontFamily: 'var(--font-body)' };

  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: '1px solid #E5E5E2',
        padding: 'clamp(48px,6vw,72px) 24px 36px',
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
      {/* Top grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: '40px 32px',
        marginBottom: 52,
      }}>
        {/* Brand */}
        <div style={{ gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"
              style={{ border: '1.5px solid rgba(14,16,19,0.18)', borderRadius: 5, padding: 3, flexShrink: 0 }}>
              <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="#FFD23F" />
            </svg>
            <span style={{ ...bodyF, fontWeight: 600, fontSize: 13, color: '#0E1013' }}>
              PromptEdit<span style={{ opacity: 0.3 }}>.com</span>
            </span>
          </div>
          <p style={{
            ...bodyF, fontSize: 12, lineHeight: 1.65,
            color: 'rgba(14,16,19,0.40)', margin: 0, maxWidth: 180,
          }}>
            Templates and AI tools for the modern video creator.
          </p>
        </div>

        {/* Link columns */}
        {FOOTER_COLS.map(col => (
          <div key={col.heading}>
            <h3 style={{
              ...mono, fontSize: 9, letterSpacing: '0.24em',
              color: 'rgba(14,16,19,0.30)', textTransform: 'uppercase',
              margin: '0 0 14px',
            }}>
              {col.heading}
            </h3>
            <ul role="list" style={{
              listStyle: 'none', margin: 0, padding: 0,
              display: 'flex', flexDirection: 'column', gap: 9,
            }}>
              {col.links.map(link => (
                <li key={link}>
                  <a href="#" style={{
                    ...bodyF, fontSize: 13,
                    color: 'rgba(14,16,19,0.48)',
                    textDecoration: 'none',
                    transition: 'color 0.15s',
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#0E1013'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(14,16,19,0.48)'; }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid #E5E5E2',
        paddingTop: 24,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
      }}>
        <span style={{ ...bodyF, fontSize: 12, color: 'rgba(14,16,19,0.28)' }}>
          © 2026 PromptEdit. All rights reserved.
        </span>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy Policy', 'Terms of Service'].map(l => (
            <a key={l} href="#" style={{
              ...bodyF, fontSize: 12,
              color: 'rgba(14,16,19,0.28)',
              textDecoration: 'none',
              transition: 'color 0.15s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(14,16,19,0.65)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(14,16,19,0.28)'; }}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

'use client';

const PLANS = [
  {
    label: 'PAY PER USE',
    title: 'AI Credits',
    description: 'Buy credits once, use them across every AI model.',
    bullets: [
      'Nano Banana, VEO, Kling, Grok and more',
      'New models as they ship',
      'Commercial license',
      'No subscription',
    ],
    cta: 'See AI pricing →',
  },
  {
    label: 'SUBSCRIPTION',
    title: 'Templates',
    description: 'Unlimited downloads from 40,000+ video editing assets.',
    bullets: [
      'Unlimited downloads',
      'New assets every week',
      'Commercial & personal use',
      'Cancel anytime',
    ],
    cta: 'See subscription pricing →',
  },
];

export function PricingSection() {
  const mono:    React.CSSProperties = { fontFamily: 'var(--font-mono)' };
  const display: React.CSSProperties = { fontFamily: 'var(--font-display)' };
  const body:    React.CSSProperties = { fontFamily: 'var(--font-body)' };

  return (
    <section
      aria-label="Pricing"
      style={{ padding: '96px 20px 80px', maxWidth: '1160px', margin: '0 auto' }}
    >
      {/* Heading */}
      <div style={{ marginBottom: 48 }}>
        <div style={{
          ...mono, fontSize: 9, letterSpacing: '0.28em',
          color: 'rgba(14,16,19,0.30)', textTransform: 'uppercase' as const,
          marginBottom: 10,
        }}>
          Pricing
        </div>
        <h2 style={{
          ...display, fontWeight: 700,
          fontSize: 'clamp(1.7rem, 3.8vw, 2.6rem)',
          letterSpacing: '-0.03em', color: '#0E1013',
          margin: 0, lineHeight: 1.08,
        }}>
          Find your plan
        </h2>
      </div>

      {/* Two-column plans */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 16,
      }}>
        {PLANS.map((plan, i) => (
          <div
            key={plan.label}
            style={{
              background: '#FAFAF8',
              border: '1px solid #E5E5E2',
              borderRadius: 14,
              padding: '32px 28px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              transition: 'border-color 0.18s, box-shadow 0.18s',
            }}
            onMouseEnter={e => {
              const t = e.currentTarget as HTMLElement;
              t.style.borderColor = 'rgba(14,16,19,0.20)';
              t.style.boxShadow = '0 6px 24px rgba(14,16,19,0.06)';
            }}
            onMouseLeave={e => {
              const t = e.currentTarget as HTMLElement;
              t.style.borderColor = '#E5E5E2';
              t.style.boxShadow = 'none';
            }}
          >
            {/* Label */}
            <div style={{
              ...mono, fontSize: 9, letterSpacing: '0.28em',
              color: 'rgba(14,16,19,0.30)',
              textTransform: 'uppercase' as const,
            }}>
              {plan.label}
            </div>

            {/* Title */}
            <div>
              <h3 style={{
                ...display, fontWeight: 700,
                fontSize: 'clamp(1.3rem, 2.8vw, 1.6rem)',
                letterSpacing: '-0.03em', color: '#0E1013',
                margin: '0 0 10px', lineHeight: 1.1,
              }}>
                {plan.title}
              </h3>
              <p style={{
                ...body, fontSize: 13, lineHeight: 1.65,
                color: 'rgba(14,16,19,0.50)', margin: 0,
              }}>
                {plan.description}
              </p>
            </div>

            {/* Bullets */}
            <ul
              role="list"
              style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}
            >
              {plan.bullets.map(bullet => (
                <li
                  key={bullet}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                    ...body, fontSize: 13, color: 'rgba(14,16,19,0.62)',
                    lineHeight: 1.5,
                  }}
                >
                  <span style={{ color: '#FFD23F', fontSize: 16, lineHeight: 1.3, flexShrink: 0 }}>•</span>
                  {bullet}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              type="button"
              style={{
                ...body, fontSize: 13, fontWeight: 600,
                color: i === 0 ? '#FAFAF8' : '#0E1013',
                background: i === 0 ? '#0E1013' : 'transparent',
                border: i === 0 ? '1px solid transparent' : '1px solid #E5E5E2',
                borderRadius: 100,
                padding: '10px 20px',
                cursor: 'pointer',
                alignSelf: 'flex-start',
                marginTop: 'auto',
                transition: 'opacity 0.15s, border-color 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.opacity = '0.80';
                if (i !== 0) e.currentTarget.style.borderColor = 'rgba(14,16,19,0.30)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.opacity = '1';
                if (i !== 0) e.currentTarget.style.borderColor = '#E5E5E2';
              }}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

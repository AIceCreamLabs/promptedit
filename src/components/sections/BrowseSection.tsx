'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { TOOLS, type AITool } from '@/lib/tools';

// ─── Waveform ─────────────────────────────────────────────────────────────────

function WaveformCanvas({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    let id = 0, t = 0;
    function draw() {
      if (!canvas || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      const W = canvas.offsetWidth * dpr, H = canvas.offsetHeight * dpr;
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      ctx.clearRect(0, 0, W, H);
      const bars = 40, gap = Math.max(1, W * 0.003);
      const barW = (W - (bars - 1) * gap) / bars;
      const cy = H / 2, maxH = H * 0.65;
      for (let i = 0; i < bars; i++) {
        const x = i / bars;
        const h = Math.abs(
          Math.sin(x * Math.PI * 5 + t * 2.4) * 0.48 +
          Math.sin(x * Math.PI * 11 + t * 1.6) * 0.32 +
          Math.sin(x * Math.PI * 2 + t * 3.8) * 0.20,
        ) * maxH;
        ctx.fillStyle = `rgba(${accent}, ${(0.28 + (h / maxH) * 0.72).toFixed(2)})`;
        ctx.fillRect(i * (barW + gap), cy - h / 2, barW, h);
      }
      t += 0.016;
      id = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(id);
  }, [accent]);
  return <canvas ref={ref} aria-hidden style={{ width: '100%', height: '100%', display: 'block' }} />;
}

// ─── Featured panel ───────────────────────────────────────────────────────────

function FeaturedPanel({ tool }: { tool: AITool }) {
  const mono:    React.CSSProperties = { fontFamily: 'var(--font-mono)' };
  const display: React.CSSProperties = { fontFamily: 'var(--font-display)' };
  const body:    React.CSSProperties = { fontFamily: 'var(--font-body)' };

  return (
    <div style={{
      height: '100%',
      background: tool.previewColor,
      borderRadius: 12,
      border: `1px solid rgba(${tool.accentRgb}, 0.18)`,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Preview area */}
      <div style={{
        flex: 1,
        background: `rgba(${tool.accentRgb}, 0.10)`,
        overflow: 'hidden',
        position: 'relative',
        minHeight: 160,
      }}>
        {tool.mediaType === 'waveform' ? (
          <WaveformCanvas accent={tool.accentRgb} />
        ) : (
          <span style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            ...mono, fontSize: 10, letterSpacing: '0.30em',
            color: `rgba(${tool.accentRgb}, 0.35)`,
            textTransform: 'uppercase',
          }}>
            {tool.category}
          </span>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{
          ...mono, fontSize: 9, letterSpacing: '0.28em',
          color: `rgba(${tool.accentRgb}, 0.75)`,
          textTransform: 'uppercase',
        }}>
          {tool.category} · {tool.maker}
        </div>
        <h3 style={{
          ...display, fontWeight: 700,
          fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)',
          letterSpacing: '-0.03em', color: '#0E1013',
          margin: 0, lineHeight: 1.1,
        }}>
          {tool.name}
        </h3>
        <p style={{
          ...body, fontSize: 13, lineHeight: 1.65,
          color: 'rgba(14,16,19,0.52)', margin: 0,
        }}>
          {tool.spec}
        </p>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 4 }}>
          <button type="button" style={{
            ...body, fontSize: 13, fontWeight: 600,
            color: '#FAFAF8', background: '#0E1013',
            border: 'none', borderRadius: 100,
            padding: '8px 20px', cursor: 'pointer',
            transition: 'opacity 0.15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.80'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
          >
            Try it →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function ToolCard({
  tool, active, compact, onClick,
}: {
  tool: AITool; active: boolean; compact: boolean; onClick: () => void;
}) {
  const mono:    React.CSSProperties = { fontFamily: 'var(--font-mono)' };
  const display: React.CSSProperties = { fontFamily: 'var(--font-display)' };
  const body:    React.CSSProperties = { fontFamily: 'var(--font-body)' };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
      style={{
        border: active
          ? `1.5px solid rgba(${tool.accentRgb}, 0.55)`
          : '1px solid #E5E5E2',
        borderRadius: 10,
        background: active ? tool.previewColor : '#FAFAF8',
        cursor: 'pointer',
        overflow: 'hidden',
        transition: 'border-color 0.18s, background 0.18s, box-shadow 0.18s',
        outline: 'none',
      }}
      onMouseEnter={e => {
        if (!active) {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(14,16,19,0.30)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 12px rgba(14,16,19,0.06)';
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          (e.currentTarget as HTMLElement).style.borderColor = '#E5E5E2';
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }
      }}
    >
      {/* Thumbnail — hidden in compact mode */}
      {!compact && (
        <div style={{
          aspectRatio: '16/9',
          background: `rgba(${tool.accentRgb}, 0.10)`,
          overflow: 'hidden',
          position: 'relative',
        }}>
          {tool.mediaType === 'waveform' ? (
            <WaveformCanvas accent={tool.accentRgb} />
          ) : (
            <span style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              ...mono, fontSize: 9, letterSpacing: '0.28em',
              color: `rgba(${tool.accentRgb}, 0.35)`,
              textTransform: 'uppercase',
            }}>
              {tool.category}
            </span>
          )}
        </div>
      )}

      {/* Meta */}
      <div style={{ padding: compact ? '10px 14px' : '14px 16px' }}>
        <div style={{
          ...mono, fontSize: 9, letterSpacing: '0.24em',
          color: `rgba(${tool.accentRgb}, 0.75)`,
          textTransform: 'uppercase', marginBottom: 4,
        }}>
          {tool.category}
        </div>
        <div style={{
          ...display, fontWeight: 600,
          fontSize: compact ? '13px' : '15px',
          letterSpacing: '-0.02em', color: '#0E1013',
        }}>
          {tool.name}
        </div>
        {!compact && (
          <div style={{
            ...body, fontSize: 12, lineHeight: 1.55,
            color: 'rgba(14,16,19,0.45)', marginTop: 4,
          }}>
            {tool.spec}
          </div>
        )}
      </div>
    </article>
  );
}

// ─── BrowseSection ────────────────────────────────────────────────────────────

export function BrowseSection() {
  const [activeTool, setActiveTool] = useState<AITool | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const isOpen   = useRef(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const close = useCallback(() => {
    if (!panelRef.current) return;
    gsap.to(panelRef.current, {
      width: 0,
      duration: 0.30,
      ease: 'power3.inOut',
      onComplete: () => {
        setActiveTool(null);
        isOpen.current = false;
      },
    });
  }, []);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && activeTool) close(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeTool, close]);

  const handleCardClick = useCallback((tool: AITool) => {
    if (activeTool?.id === tool.id) {
      close();
      return;
    }
    setActiveTool(tool);
    if (!isOpen.current) {
      isOpen.current = true;
      gsap.fromTo(
        panelRef.current,
        { width: 0 },
        { width: isMobile ? '100%' : '46%', duration: 0.40, ease: 'power3.out' },
      );
    }
  }, [activeTool, close, isMobile]);

  const mono:    React.CSSProperties = { fontFamily: 'var(--font-mono)' };
  const display: React.CSSProperties = { fontFamily: 'var(--font-display)' };
  const body:    React.CSSProperties = { fontFamily: 'var(--font-body)' };

  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(48px,8vw,96px) 24px' }}>

      {/* Heading */}
      <div style={{ marginBottom: 36 }}>
        <div style={{
          ...mono, fontSize: 9, letterSpacing: '0.26em',
          color: 'rgba(14,16,19,0.32)', textTransform: 'uppercase', marginBottom: 10,
        }}>
          Generative AI
        </div>
        <h2 style={{
          ...display, fontWeight: 700,
          fontSize: 'clamp(1.6rem, 3.2vw, 2.6rem)',
          letterSpacing: '-0.03em', color: '#0E1013',
          margin: 0, lineHeight: 1.1,
        }}>
          Featured AI models
        </h2>
        <p style={{
          ...body, fontSize: 15, lineHeight: 1.65,
          color: 'rgba(14,16,19,0.48)', margin: '10px 0 0',
        }}>
          One prompt. Every AI model. Pick what fits.
        </p>
      </div>

      {/* ── Grid-to-Full-Preview layout ── */}
      <div style={{
        display: 'flex',
        gap: 14,
        alignItems: 'stretch',
        minHeight: activeTool && !isMobile ? 340 : 'auto',
      }}>
        {/* Featured panel — slides in, takes left/top */}
        <div
          ref={panelRef}
          style={{
            width: 0,
            overflow: 'hidden',
            flexShrink: 0,
            // On mobile: full-width panel sits above cards (achieved via flex-direction)
          }}
        >
          <div style={{
            width: isMobile ? '100%' : 'max(260px, 100%)',
            height: '100%',
            paddingRight: isMobile ? 0 : 0,
          }}>
            {activeTool && <FeaturedPanel tool={activeTool} />}
          </div>
        </div>

        {/* Cards grid — shrinks as panel opens */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gap: 14,
            alignContent: 'start',
            gridTemplateColumns: activeTool
              ? (isMobile ? '1fr' : 'repeat(2, 1fr)')
              : 'repeat(3, 1fr)',
          }}
        >
          {TOOLS.map(tool => (
            <ToolCard
              key={tool.id}
              tool={tool}
              active={activeTool?.id === tool.id}
              compact={!!activeTool && !isMobile}
              onClick={() => handleCardClick(tool)}
            />
          ))}
        </div>
      </div>

      {/* Close hint */}
      {activeTool && (
        <div style={{ marginTop: 14, textAlign: 'right' }}>
          <button type="button" onClick={close} style={{
            ...mono, fontSize: 9, letterSpacing: '0.18em',
            color: 'rgba(14,16,19,0.28)', background: 'transparent',
            border: 'none', cursor: 'pointer', padding: '4px 0',
          }}>
            CLOSE ✕  ·  ESC
          </button>
        </div>
      )}

      {/* Footer row */}
      <div style={{
        marginTop: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
        borderTop: '1px solid #E5E5E2',
        paddingTop: 28,
      }}>
        <span style={{ ...body, fontSize: 14, color: 'rgba(14,16,19,0.45)' }}>
          New models added as they ship.
        </span>
        <a href="#" style={{
          ...body, fontSize: 13, fontWeight: 500,
          color: '#0E1013', textDecoration: 'none',
        }}>
          All AI models →
        </a>
      </div>
    </section>
  );
}

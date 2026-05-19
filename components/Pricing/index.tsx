'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const FEATURES = [
  'WhatsApp automation',
  'Context-aware responses',
  '24/7 conversational availability',
  'Human escalation support',
  'Custom knowledge integration',
  'Initial setup assistance',
];

export default function Pricing() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  function reveal(delay: number) {
    return {
      initial: { opacity: 0, y: 20 },
      animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
      transition: { duration: 0.7, ease: EASE_OUT, delay },
    };
  }

  return (
    <section
      id="pricing"
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(120px, 15vh, 180px) 0',
        background: 'transparent',
        backdropFilter: 'none',
        WebkitBackdropFilter: 'none',
        borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
        overflow: 'hidden',
      }}
    >
      {/* ── Header Container with Radial Dark Legibility Cloud ───────────── */}
      <div style={{
        maxWidth: '960px',
        margin: '0 auto',
        padding: '24px clamp(20px, 4vw, 48px)',
        marginBottom: 'clamp(44px, 6.5vh, 56px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        background: 'radial-gradient(circle at center, rgba(2, 6, 3, 0.82) 0%, rgba(2, 6, 3, 0.35) 65%, transparent 100%)',
        borderRadius: '40px',
      }}>
        {/* Small monospaced tag */}
        <motion.div {...reveal(0)}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '11px',
            fontWeight: '400',
            letterSpacing: '0.12em',
            color: 'var(--color-accent)',
            marginBottom: '16px',
          }}>
            <span style={{
              display: 'inline-block',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--color-accent)',
              boxShadow: '0 0 8px var(--color-accent)',
            }} />
            SIMPLE PRICING
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2 {...reveal(0.1)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: 'clamp(32px, 4.5vw, 48px)',
          fontWeight: '200',
          lineHeight: '1.15',
          letterSpacing: '0.02em',
          color: 'var(--color-text-primary)',
          marginBottom: '18px',
        }}>
          One setup. Everything included.
        </motion.h2>

        {/* Supporting text */}
        <motion.p {...reveal(0.18)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: '16px',
          fontWeight: '400',
          lineHeight: '1.6',
          letterSpacing: '0.01em',
          color: 'rgba(255, 255, 255, 0.92)',
          maxWidth: '540px',
        }}>
          Repliq is designed to get businesses operational quickly without complicated pricing structures or hidden add-ons.
        </motion.p>
      </div>

      {/* ── Single Centered Pricing Card with Local Radial Vignette ───── */}
      <div style={{
        width: '100%',
        background: 'radial-gradient(circle at center, rgba(2, 6, 3, 0.88) 0%, rgba(2, 6, 3, 0.20) 60%, transparent 100%)',
        padding: '40px clamp(24px, 5vw, 64px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <motion.div
          {...reveal(0.26)}
          style={{
            width: '100%',
            maxWidth: '420px',
            background: 'rgba(4, 12, 6, 0.65)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '16px',
            padding: 'clamp(32px, 5vw, 44px) clamp(24px, 4vw, 36px)',
            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.8)',
            transition: 'transform 0.4s var(--ease-out), border-color 0.4s ease, background-color 0.4s ease',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.borderColor = 'rgba(93, 219, 124, 0.25)';
            e.currentTarget.style.backgroundColor = 'rgba(4, 16, 6, 0.70)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.backgroundColor = 'rgba(4, 12, 6, 0.65)';
          }}
        >
          {/* Card Header Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: '10px',
              fontWeight: '500',
              letterSpacing: '0.15em',
              color: 'var(--color-accent)',
            }}>
              ALL-IN-ONE AUTOMATION
            </span>
            <h3 style={{
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: 'clamp(20px, 3.5vw, 26px)',
              fontWeight: '300',
              color: 'var(--color-text-primary)',
              letterSpacing: '0.01em',
              marginTop: '4px',
            }}>
              Starting at
            </h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '2px' }}>
              <span style={{
                fontFamily: 'var(--font-space-mono), monospace',
                fontSize: 'clamp(32px, 5vw, 38px)',
                fontWeight: '400',
                color: 'var(--color-text-primary)',
                letterSpacing: '-0.02em',
              }}>
                ₹XXXX
              </span>
              <span style={{
                fontFamily: 'var(--font-geist-sans), sans-serif',
                fontSize: '14px',
                color: 'var(--color-text-muted)',
              }}>
                / month
              </span>
            </div>
          </div>

          {/* Underline divider */}
          <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.06)' }} />

          {/* Checklist Area */}
          <ul style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            listStyle: 'none',
            padding: 0,
            margin: 0,
          }}>
            {FEATURES.map((feat, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                {/* Space Mono precise green tick checkmark */}
                <span style={{
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  color: 'var(--color-accent)',
                  userSelect: 'none',
                }}>
                  ✓
                </span>
                <span style={{
                  fontFamily: 'var(--font-geist-sans), sans-serif',
                  fontSize: '15px',
                  fontWeight: '400',
                  color: 'rgba(255, 255, 255, 0.90)',
                  letterSpacing: '0.01em',
                }}>
                  {feat}
                </span>
              </li>
            ))}
          </ul>

          {/* Pricing CTA Button */}
          <a
            href="#"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '46px',
              borderRadius: '23px',
              background: 'rgba(93, 219, 124, 0.06)',
              border: '1px solid rgba(93, 219, 124, 0.35)',
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: '14px',
              fontWeight: '500',
              letterSpacing: '0.03em',
              color: 'var(--color-accent)',
              textDecoration: 'none',
              transition: 'background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
              marginTop: '12px',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget;
              el.style.background = 'rgba(93, 219, 124, 0.12)';
              el.style.borderColor = 'rgba(93, 219, 124, 0.65)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget;
              el.style.background = 'rgba(93, 219, 124, 0.06)';
              el.style.borderColor = 'rgba(93, 219, 124, 0.35)';
            }}
          >
            Get Started
          </a>
        </motion.div>

        {/* Small Footnote */}
        <motion.p
          {...reveal(0.34)}
          style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.80)',
            textAlign: 'center',
            marginTop: '32px',
            letterSpacing: '0.02em',
            maxWidth: '380px',
            lineHeight: '1.5',
          }}
        >
          Custom deployments and advanced integrations available on request.
        </motion.p>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const INDICATORS = [
  { label: '24/7 Availability' },
  { label: 'Instant Responses' },
  { label: 'Smart Escalation' },
];

export default function AboutSection() {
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
      id="about"
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        background: 'linear-gradient(to bottom, rgba(2, 6, 3, 0.20), rgba(2, 6, 3, 0.35))',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.04)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
      }}
    >
      {/* Inner container */}
      <div style={{
        maxWidth: '960px',
        margin: '0 auto',
        padding: 'clamp(120px, 15vh, 180px) clamp(24px, 5vw, 64px)',
      }}>

        {/* Section label */}
        <motion.div {...reveal(0)} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: 'clamp(40px, 6vh, 60px)',
        }}>
          <div style={{
            flex: 1,
            height: '1px',
            background: 'rgba(255,255,255,0.06)',
          }} />
          <span style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '11px',
            fontWeight: '400',
            letterSpacing: '0.08em',
            color: 'var(--color-text-muted)',
            whiteSpace: 'nowrap',
          }}>
            WHAT REPLIQ DOES
          </span>
          <div style={{
            flex: 1,
            height: '1px',
            background: 'rgba(255,255,255,0.06)',
          }} />
        </motion.div>

        {/* Two-column layout on desktop, stacked on mobile */}
        <div className="about-grid" style={{
          background: 'radial-gradient(circle at center, rgba(2, 6, 3, 0.65) 0%, transparent 100%)',
          borderRadius: '40px',
          padding: '12px 0',
        }}>

          {/* Left: Headline */}
          <motion.div {...reveal(0.1)}>
            <h2 style={{
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: '300',
              lineHeight: '1.25',
              letterSpacing: '0.02em',
              color: 'var(--color-text-primary)',
            }}>
              Repliq acts as a persistent conversational layer for your business.
            </h2>
          </motion.div>

          {/* Right: Body */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <motion.p {...reveal(0.18)} style={{
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: '16px',
              fontWeight: '400',
              lineHeight: '1.65',
              letterSpacing: '0.01em',
              color: 'rgba(255, 255, 255, 0.92)',
            }}>
              Handling routine customer conversations, bookings, availability
              checks, and common inquiries automatically — so nothing falls
              through the cracks when you&apos;re at your busiest.
            </motion.p>

            <motion.p {...reveal(0.24)} style={{
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: '16px',
              fontWeight: '400',
              lineHeight: '1.65',
              letterSpacing: '0.01em',
              color: 'rgba(255, 255, 255, 0.92)',
            }}>
              It stays available 24/7, responds instantly, and escalates
              important conversations when they need a human touch.
            </motion.p>

            {/* Indicators row */}
            <motion.div
              {...reveal(0.32)}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginTop: '8px',
              }}
            >
              {INDICATORS.map((item) => (
                <span
                  key={item.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    fontFamily: 'var(--font-space-mono), monospace',
                    fontSize: '11px',
                    letterSpacing: '0.10em',
                    color: 'var(--color-text-muted)',
                    padding: '6px 12px',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '3px',
                    background: 'rgba(0,0,0,0.25)',
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: 'var(--color-accent)',
                    opacity: 0.75,
                    flexShrink: 0,
                  }} />
                  {item.label}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

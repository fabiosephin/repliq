'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function DemoVideo() {
  const ref = useRef<HTMLElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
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
      id="demo-video"
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(120px, 15vh, 180px) 0',
        background: 'transparent',
        backdropFilter: 'none',
        WebkitBackdropFilter: 'none',
        borderTop: '1px solid rgba(255, 255, 255, 0.04)',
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
            LIVE PRODUCT DEMONSTRATION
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
          See Repliq in action.
        </motion.h2>

        {/* Supporting description */}
        <motion.p {...reveal(0.18)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: '16px',
          fontWeight: '400',
          lineHeight: '1.6',
          letterSpacing: '0.01em',
          color: 'rgba(255, 255, 255, 0.92)',
          maxWidth: '540px',
        }}>
          Watch how businesses automate customer conversations directly through WhatsApp using Repliq.
        </motion.p>
      </div>

      {/* ── Full-Width Narrow Tinted Mask wrapping the Console ──────────────── */}
      <div style={{
        position: 'relative',
        width: '100%',
        background: 'rgba(2, 6, 3, 0.45)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.03)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
        padding: '60px 0',
        display: 'flex',
        justifyContent: 'center',
      }}>
        <motion.div
          {...reveal(0.26)}
          style={{
            width: '90%',
            maxWidth: '800px',
            position: 'relative',
            background: 'rgba(2, 6, 3, 0.85)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.07)',
            borderRadius: '12px',
            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.8)',
            transition: 'transform 0.4s var(--ease-out), border-color 0.4s ease, box-shadow 0.4s ease',
            overflow: 'hidden',
          }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.borderColor = 'rgba(93, 219, 124, 0.25)';
          e.currentTarget.style.boxShadow = '0 32px 64px rgba(93, 219, 124, 0.04), 0 24px 48px rgba(0, 0, 0, 0.8)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.07)';
          e.currentTarget.style.boxShadow = '0 24px 48px rgba(0, 0, 0, 0.8)';
        }}
      >
        {/* Widescreen System Title/Dot Chrome */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          background: 'rgba(0, 0, 0, 0.25)',
        }}>
          {/* Status dots */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'rgba(93, 219, 124, 0.25)' }} />
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'rgba(93, 219, 124, 0.15)' }} />
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'rgba(93, 219, 124, 0.15)' }} />
          </div>

          {/* Center feed metadata label */}
          <span style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '9px',
            fontWeight: '400',
            letterSpacing: '0.12em',
            color: 'rgba(93, 219, 124, 0.55)',
            userSelect: 'none',
          }}>
            [ CONNECTING SYSTEM FEED // REPLIQ_ACTV_01 ]
          </span>

          {/* Right indicator mark */}
          <span style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '9px',
            color: 'var(--color-text-muted)',
            opacity: 0.8,
          }}>
            1080P STREAM
          </span>
        </div>

        {/* 16:9 Aspect Ratio Iframe Container */}
        <div style={{
          width: '100%',
          position: 'relative',
          paddingBottom: '56.25%', /* 16:9 aspect ratio */
          background: '#000',
          cursor: isPlaying ? 'default' : 'pointer',
        }} onClick={() => setIsPlaying(true)}>
          {!isPlaying ? (
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: 'url(https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.4)',
                transition: 'background 0.3s ease',
              }} className="hover-darken" />
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'var(--color-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 24px rgba(93, 219, 124, 0.4)',
                zIndex: 1,
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z" fill="#000" />
                </svg>
              </div>
            </div>
          ) : (
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1"
              title="Repliq Product Demonstration"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none',
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </motion.div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Each element fades up with a stagger
function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, ease: EASE_OUT, delay },
  };
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(80px, 10vh, 120px) clamp(24px, 5vw, 64px) clamp(60px, 8vh, 100px)',
      }}
    >
      {/* ── Content column with local radial dark legibility cloud ───────── */}
      <div style={{
        width: '100%',
        maxWidth: '580px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 0,
        background: 'radial-gradient(circle at center, rgba(2, 6, 3, 0.82) 0%, rgba(2, 6, 3, 0.40) 65%, transparent 100%)',
        padding: '32px clamp(20px, 4vw, 48px)',
        borderRadius: '60px',
      }}>

        {/* Brand label */}
        <motion.div {...fadeUp(0.1)}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: 'clamp(18px, 2.5vw, 22px)',
            fontWeight: '500',
            letterSpacing: '0.08em',
            color: 'var(--color-accent)',
            marginBottom: 'clamp(24px, 3.5vh, 36px)',
          }}>
            REPLIQ
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1 {...fadeUp(0.22)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: 'clamp(44px, 6.5vw, 76px)',
          fontWeight: '200',
          lineHeight: '1.08',
          letterSpacing: '0.02em',
          color: 'var(--color-text-primary)',
          textAlign: 'center',
          marginBottom: 'clamp(20px, 3vh, 28px)',
        }}>
          Never miss a{' '}
          <br />
          customer again.
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
          style={{
            width: '32px',
            height: '1px',
            background: 'var(--color-border)',
            transformOrigin: 'center',
            marginBottom: 'clamp(20px, 3vh, 28px)',
          }}
        />

        {/* Supporting text */}
        <motion.p {...fadeUp(0.38)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: 'clamp(15px, 1.6vw, 17px)',
          fontWeight: '400',
          lineHeight: '1.65',
          letterSpacing: '0.01em',
          color: 'var(--color-text-secondary)',
          textAlign: 'center',
          marginBottom: 'clamp(10px, 1.5vh, 16px)',
          maxWidth: '480px',
        }}>
          Repliq handles routine WhatsApp conversations automatically —
          so your business stays responsive even when you&apos;re busy.
        </motion.p>

        {/* Small supporting line */}
        <motion.p {...fadeUp(0.44)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: '13px',
          fontWeight: '400',
          lineHeight: '1.5',
          letterSpacing: '0.01em',
          color: 'var(--color-text-muted)',
          textAlign: 'center',
          marginBottom: 'clamp(36px, 5vh, 52px)',
        }}>
          Built for modern restaurants, cafes, clinics, and local businesses.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.52)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <PrimaryButton href="#">Start Free Trial</PrimaryButton>
          <SecondaryButton href="#demo-video">
            Watch Demo
          </SecondaryButton>
        </motion.div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-space-mono), monospace',
          fontSize: '9px',
          letterSpacing: '0.18em',
          color: 'var(--color-text-muted)',
        }}>SCROLL</span>
        <ScrollDot />
      </motion.div>
    </section>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      id="hero-cta-primary"
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '170px',
        height: '44px',
        fontFamily: 'var(--font-geist-sans), sans-serif',
        fontSize: '13px',
        fontWeight: '500',
        letterSpacing: '0.04em',
        color: 'var(--color-accent)',
        background: 'rgba(93, 219, 124, 0.06)',
        border: '1px solid rgba(93, 219, 124, 0.40)',
        borderRadius: '22px',
        textDecoration: 'none',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = 'rgba(93, 219, 124, 0.12)';
        el.style.borderColor = 'rgba(93, 219, 124, 0.70)';
        el.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = 'rgba(93, 219, 124, 0.06)';
        el.style.borderColor = 'rgba(93, 219, 124, 0.40)';
        el.style.transform = 'none';
      }}
    >
      {children}
    </a>
  );
}

function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  const isAnchor = href.startsWith('#');
  return (
    <a
      id="hero-cta-secondary"
      href={href}
      target={isAnchor ? undefined : "_blank"}
      rel={isAnchor ? undefined : "noopener noreferrer"}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '170px',
        height: '44px',
        fontFamily: 'var(--font-geist-sans), sans-serif',
        fontSize: '13px',
        fontWeight: '500',
        letterSpacing: '0.04em',
        color: 'var(--color-text-primary)',
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: '22px',
        textDecoration: 'none',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, color 0.2s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = 'rgba(255, 255, 255, 0.12)';
        el.style.borderColor = 'rgba(255, 255, 255, 0.35)';
        el.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = 'rgba(255, 255, 255, 0.05)';
        el.style.borderColor = 'rgba(255, 255, 255, 0.16)';
        el.style.transform = 'none';
      }}
    >
      {children}
    </a>
  );
}

function ScrollDot() {
  return (
    <motion.div
      animate={{ y: [0, 6, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        width: '1px',
        height: '20px',
        background: 'linear-gradient(to bottom, rgba(232,236,233,0.25), transparent)',
        borderRadius: '1px',
      }}
    />
  );
}

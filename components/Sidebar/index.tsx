'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Navigation links (add/remove sections here easily) ────────────────────────
const NAV_LINKS = [
  { label: 'What We Do',   href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Demo',         href: '#demo-video' },
  { label: 'Pricing',      href: '#pricing' },
  { label: 'Contact',      href: '#contact' },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* ── Hamburger button ─────────────────────────────────────────────── */}
      <button
        id="sidebar-toggle"
        onClick={() => setIsOpen(v => !v)}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        style={{
          position: 'fixed',
          top: '24px',
          left: '24px',
          zIndex: 200,
          width: '40px',
          height: '40px',
          background: 'rgba(4, 10, 6, 0.60)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '5px',
          padding: 0,
          transition: 'border-color 0.2s ease, background 0.2s ease',
        }}
      >
        {/* Bar 1 */}
        <span style={{
          display: 'block',
          width: '16px',
          height: '1.5px',
          background: 'var(--color-text-primary)',
          borderRadius: '1px',
          transition: 'transform 0.3s var(--ease-out), opacity 0.3s ease',
          transform: isOpen ? 'translateY(6.5px) rotate(45deg)' : 'none',
          opacity: 1,
        }} />
        {/* Bar 2 */}
        <span style={{
          display: 'block',
          width: '16px',
          height: '1.5px',
          background: 'var(--color-text-primary)',
          borderRadius: '1px',
          transition: 'opacity 0.2s ease',
          opacity: isOpen ? 0 : 0.6,
        }} />
        {/* Bar 3 */}
        <span style={{
          display: 'block',
          width: '16px',
          height: '1.5px',
          background: 'var(--color-text-primary)',
          borderRadius: '1px',
          transition: 'transform 0.3s var(--ease-out)',
          transform: isOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none',
        }} />
      </button>

      {/* ── Backdrop ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 150,
              background: 'rgba(0, 0, 0, 0.50)',
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar panel ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="sidebar"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              height: '100%',
              width: 'clamp(240px, 75vw, 280px)',
              zIndex: 160,
              background: 'rgba(4, 10, 6, 0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRight: '1px solid rgba(255, 255, 255, 0.07)',
              display: 'flex',
              flexDirection: 'column',
              padding: '80px 32px 48px',
            }}
          >
            {/* Wordmark */}
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
              style={{
                fontFamily: 'var(--font-space-mono), monospace',
                fontSize: '11px',
                letterSpacing: '0.12em',
                color: 'var(--color-accent)',
                marginBottom: '48px',
                userSelect: 'none',
              }}
            >
              REPLIQ
            </motion.div>

            {/* Nav links */}
            <nav
              role="navigation"
              aria-label="Main navigation"
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={close}
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 + i * 0.06, ease: EASE_OUT }}
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-geist-sans), sans-serif',
                    fontSize: '15px',
                    fontWeight: '300',
                    letterSpacing: '0.02em',
                    color: hoveredLink === link.label
                      ? 'var(--color-text-primary)'
                      : 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    padding: '10px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Version / status indicator at bottom */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              style={{
                marginTop: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span style={{
                display: 'block',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--color-accent)',
                opacity: 0.8,
              }} />
              <span style={{
                fontFamily: 'var(--font-space-mono), monospace',
                fontSize: '10px',
                letterSpacing: '0.12em',
                color: 'var(--color-text-muted)',
              }}>
                EARLY ACCESS
              </span>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

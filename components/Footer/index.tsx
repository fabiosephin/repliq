'use client';

import { motion } from 'framer-motion';

const WhatsAppIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5ddb7c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 2px rgba(93, 219, 124, 0.4))' }}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5ddb7c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 2px rgba(93, 219, 124, 0.4))' }}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5ddb7c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 2px rgba(93, 219, 124, 0.4))' }}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5ddb7c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 2px rgba(93, 219, 124, 0.4))' }}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        position: 'relative',
        width: '100%',
        padding: '48px 0 32px',
        background: 'rgba(2, 6, 3, 0.20)',
        backdropFilter: 'blur(3px)',
        WebkitBackdropFilter: 'blur(3px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.03)',
        overflow: 'hidden',
      }}
    >
      <div style={{
        maxWidth: '960px',
        margin: '0 auto',
        padding: '0 clamp(24px, 5vw, 64px)',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}>
        
        {/* ── Top Grid Content ────────────────────────────────────────────── */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '32px',
          width: '100%',
        }}>
          
          {/* Left Side: Brand Wordmark & Tagline */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            maxWidth: '320px',
          }}>
            <span style={{
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: '14px',
              fontWeight: '500',
              letterSpacing: '0.12em',
              color: 'var(--color-accent)',
            }}>
              REPLIQ
            </span>
            <p style={{
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: '13px',
              fontWeight: '400',
              lineHeight: '1.6',
              letterSpacing: '0.01em',
              color: 'rgba(255, 255, 255, 0.85)',
              margin: 0,
            }}>
              Conversational infrastructure for modern businesses.
            </p>
          </div>

          {/* Right Side: Contact / Social Links */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            minWidth: '220px',
          }}>
            <span style={{
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: '9px',
              fontWeight: '500',
              letterSpacing: '0.12em',
              color: 'rgba(255, 255, 255, 0.60)',
              marginBottom: '2px',
            }}>
              SYSTEM CHANNELS
            </span>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}>
              {/* WhatsApp Link */}
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
                onMouseEnter={hoverLink}
                onMouseLeave={leaveLink}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <WhatsAppIcon />
                  <span style={labelStyle}>WHATSAPP</span>
                </div>
                <span style={valStyle}>+91 98765 43210</span>
              </a>

              {/* Instagram Link */}
              <a
                href="#"
                style={linkStyle}
                onMouseEnter={hoverLink}
                onMouseLeave={leaveLink}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <InstagramIcon />
                  <span style={labelStyle}>INSTAGRAM</span>
                </div>
                <span style={valStyle}>@repliq.ai</span>
              </a>

              {/* Email Link */}
              <a
                href="mailto:hello@repliq.ai"
                style={linkStyle}
                onMouseEnter={hoverLink}
                onMouseLeave={leaveLink}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <EmailIcon />
                  <span style={labelStyle}>EMAIL</span>
                </div>
                <span style={valStyle}>hello@repliq.ai</span>
              </a>

              {/* Phone Link */}
              <a
                href="tel:+919876543210"
                style={linkStyle}
                onMouseEnter={hoverLink}
                onMouseLeave={leaveLink}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <PhoneIcon />
                  <span style={labelStyle}>PHONE</span>
                </div>
                <span style={valStyle}>+91 98765 43210</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── Divider line ────────────────────────────────────────────────── */}
        <div style={{
          width: '100%',
          height: '1px',
          background: 'rgba(255, 255, 255, 0.04)',
        }} />

        {/* ── Bottom System Status Bar ───────────────────────────────────── */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          width: '100%',
        }}>
          {/* Copyright details */}
          <span style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '9px',
            letterSpacing: '0.06em',
            color: 'rgba(255, 255, 255, 0.50)',
          }}>
            © 2026 Repliq / Arbeit
          </span>

          {/* NODE ACTIVE status indicator */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '9px',
            letterSpacing: '0.12em',
            color: 'var(--color-accent)',
          }}>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--color-accent)',
                boxShadow: '0 0 6px var(--color-accent)',
              }}
            />
            NODE ACTIVE
          </div>
        </div>

      </div>
    </footer>
  );
}

// ── Link layout & style tokens ───────────────────────────────────────────
const linkStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  textDecoration: 'none',
  padding: '6px 0',
  borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
  transition: 'border-color 0.2s ease',
  cursor: 'pointer',
  gap: '24px',
};

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-space-mono), monospace',
  fontSize: '9px',
  letterSpacing: '0.08em',
  color: 'rgba(255, 255, 255, 0.55)',
  transition: 'color 0.2s ease',
};

const valStyle: React.CSSProperties = {
  fontFamily: 'var(--font-geist-sans), sans-serif',
  fontSize: '13px',
  color: 'rgba(255, 255, 255, 0.90)',
  transition: 'color 0.2s ease',
};

// ── Hover handlers ───────────────────────────────────────────────────────
function hoverLink(e: React.MouseEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  el.style.borderColor = 'rgba(93, 219, 124, 0.30)';
  
  const innerLeft = el.children[0] as HTMLDivElement;
  const label = innerLeft.children[1] as HTMLSpanElement;
  label.style.color = 'var(--color-accent)';
  
  const val = el.children[1] as HTMLSpanElement;
  val.style.color = '#ffffff';
}

function leaveLink(e: React.MouseEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  el.style.borderColor = 'rgba(255, 255, 255, 0.03)';
  
  const innerLeft = el.children[0] as HTMLDivElement;
  const label = innerLeft.children[1] as HTMLSpanElement;
  label.style.color = 'rgba(255, 255, 255, 0.55)';
  
  const val = el.children[1] as HTMLSpanElement;
  val.style.color = 'rgba(255, 255, 255, 0.90)';
}

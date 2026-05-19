'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "How long does setup take?",
    answer: "Initial configuration is typically completed within 48 hours. We handle custom knowledge ingestion, prompt alignment, and sync with your existing schedule or CRM system."
  },
  {
    question: "Can Repliq hand off to humans?",
    answer: "Yes. When a query is complex or flags custom keywords, Repliq escalates the conversation immediately to a human supervisor (like Fabio) via instant notification, ensuring zero friction."
  },
  {
    question: "Does it work 24/7?",
    answer: "Always. Repliq operates as an uninterrupted conversational layer, handling routine FAQs, calendar syncs, and bookings instantly at any hour of the day or night."
  },
  {
    question: "Can responses be customized?",
    answer: "Fully. Responses are dynamically generated based on your exact business documentation, policies, pricing, and tone guidelines, maintaining an authentic brand voice."
  },
  {
    question: "What businesses is it designed for?",
    answer: "Repliq is built for modern, customer-facing local businesses—including restaurants, medical clinics, boutique shops, and professional services."
  }
];

export default function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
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
      id="faq"
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(80px, 10vh, 120px) 0',
        background: 'linear-gradient(to bottom, rgba(2, 6, 3, 0.12), rgba(2, 6, 3, 0.18))',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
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
        background: 'radial-gradient(circle at center, rgba(2, 6, 3, 0.75) 0%, rgba(2, 6, 3, 0.30) 65%, transparent 100%)',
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
            letterSpacing: '0.08em',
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
            FREQUENTLY ASKED QUESTIONS
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2 {...reveal(0.1)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: 'clamp(34px, 5vw, 50px)',
          fontWeight: '200',
          lineHeight: '1.15',
          letterSpacing: '0.02em',
          color: 'var(--color-text-primary)',
          marginBottom: '18px',
        }}>
          System Intelligence FAQ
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
          Frequently requested technical details regarding Repliq integration, sync architecture, and operations.
        </motion.p>
      </div>

      {/* ── Scrollable Track of FAQ Cards ───────────────────────────────── */}
      <motion.div
        {...reveal(0.26)}
        style={{
          width: '100%',
          maxWidth: '1080px',
          margin: '0 auto',
          position: 'relative',
          padding: '0 clamp(48px, 6vw, 96px) 24px',
        }}
      >
        {/* Navigation Arrows spaced and centered perfectly relative to the 240px card */}
        <button
          onClick={() => scrollRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
          className="desktop-only-arrow"
          style={{
            position: 'absolute',
            left: '16px',
            top: '120px', // Center of the 240px card height
            transform: 'translateY(-50%)',
            background: 'rgba(2, 6, 3, 0.85)',
            border: '1px solid rgba(93, 219, 124, 0.35)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-accent)',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            zIndex: 10,
            transition: 'border-color 0.2s ease, background 0.2s ease, transform 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(93, 219, 124, 0.70)';
            e.currentTarget.style.background = 'rgba(2, 6, 3, 0.95)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(93, 219, 124, 0.35)';
            e.currentTarget.style.background = 'rgba(2, 6, 3, 0.85)';
            e.currentTarget.style.transform = 'translateY(-50%)';
          }}
        >
          ←
        </button>

        <button
          onClick={() => scrollRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
          className="desktop-only-arrow"
          style={{
            position: 'absolute',
            right: '16px',
            top: '120px', // Center of the 240px card height
            transform: 'translateY(-50%)',
            background: 'rgba(2, 6, 3, 0.85)',
            border: '1px solid rgba(93, 219, 124, 0.35)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-accent)',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            zIndex: 10,
            transition: 'border-color 0.2s ease, background 0.2s ease, transform 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(93, 219, 124, 0.70)';
            e.currentTarget.style.background = 'rgba(2, 6, 3, 0.95)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(93, 219, 124, 0.35)';
            e.currentTarget.style.background = 'rgba(2, 6, 3, 0.85)';
            e.currentTarget.style.transform = 'translateY(-50%)';
          }}
        >
          →
        </button>

        <div
          ref={scrollRef}
          className="snap-track hide-scrollbar"
          style={{
            width: '100%',
            gap: '18px',
            alignItems: 'flex-start',
          }}
        >
          {FAQS.map((faq, index) => (
            <FAQCard key={index} faq={faq} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function FAQCard({ faq }: { faq: FAQItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      onClick={() => setExpanded(!expanded)}
      className="snap-card"
      style={{
        width: 'clamp(280px, 80vw, 320px)',
        height: '240px', // STRICT pre-calculated height to prevent parent section jump/scale
        flexShrink: 0,
        background: 'rgba(2, 6, 3, 0.35)',
        border: expanded ? '1px solid rgba(93, 219, 124, 0.20)' : '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '10px',
        padding: '24px 24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        transition: 'border-color 0.3s ease, background 0.3s ease',
        cursor: 'pointer',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        if (!expanded) e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
      }}
      onMouseLeave={e => {
        if (!expanded) e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        marginBottom: '16px',
      }}>
        <span style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: '15px',
          fontWeight: '400',
          lineHeight: '1.4',
          color: expanded ? '#ffffff' : 'rgba(255, 255, 255, 0.90)',
        }}>
          {faq.question}
        </span>
        <span style={{
          fontFamily: 'var(--font-space-mono), monospace',
          fontSize: '11px',
          fontWeight: '500',
          color: 'var(--color-accent)',
          whiteSpace: 'nowrap',
        }}>
          {expanded ? '[ − ]' : '[ + ]'}
        </span>
      </div>

      <div style={{ position: 'relative', flexGrow: 1, overflow: 'hidden' }}>
        {expanded ? (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <p style={{
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: '13px',
              lineHeight: '1.6',
              color: 'rgba(255, 255, 255, 0.85)',
              margin: 0,
            }}>
              {faq.answer}
            </p>
          </motion.div>
        ) : (
          <div style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '10px',
            color: 'rgba(255, 255, 255, 0.20)',
            marginTop: '8px',
            letterSpacing: '0.04em',
          }}>
            CLICK TO INQUIRE
          </div>
        )}
      </div>
    </motion.div>
  );
}

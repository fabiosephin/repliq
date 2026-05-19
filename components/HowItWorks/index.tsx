'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface Message {
  sender: 'customer' | 'repliq' | 'human';
  text: string;
  time: string;
}

interface ChatCase {
  id: string;
  title: string;
  avatarLetter: string;
  useCase: string;
  statusText: string;
  statusType: 'success' | 'escalate';
  messages: Message[];
}

const CONVERSATIONS: ChatCase[] = [
  {
    id: 'rpq-bk-892',
    title: 'Main Street Bistro',
    avatarLetter: 'B',
    useCase: 'Restaurant Reservation',
    statusText: '✓ AUTO-CONFIRMED',
    statusType: 'success',
    messages: [
      { sender: 'customer', text: 'Hi! Do you have a table for 4 tonight around 8 PM?', time: '7:42 PM' },
      { sender: 'repliq', text: 'Checking tables... We do! I can book a table for 4 at 8:00 PM in our dining room. Shall I confirm this for you?', time: '7:42 PM' },
      { sender: 'customer', text: 'Yes please, under Fabio.', time: '7:43 PM' },
      { sender: 'repliq', text: 'All set. Table for 4 confirmed under Fabio for 8:00 PM tonight. See you then!', time: '7:43 PM' },
    ],
  },
  {
    id: 'rpq-cl-314',
    title: 'Apex Dental Care',
    avatarLetter: 'D',
    useCase: 'Availability Inquiry',
    statusText: '✓ CALENDAR SYNCED',
    statusType: 'success',
    messages: [
      { sender: 'customer', text: 'Hello, do you have any free slots for a dental cleaning tomorrow afternoon?', time: '11:05 AM' },
      { sender: 'repliq', text: 'Scanning schedule... Tomorrow we have openings at 2:30 PM and 4:15 PM. Would either of those work?', time: '11:05 AM' },
      { sender: 'customer', text: '2:30 PM works great.', time: '11:06 AM' },
      { sender: 'repliq', text: 'Perfect. I have penciled you in for 2:30 PM with Dr. Harris. A confirmation SMS has been sent.', time: '11:06 AM' },
    ],
  },
  {
    id: 'rpq-sh-542',
    title: 'Velo Gear Shop',
    avatarLetter: 'V',
    useCase: 'Order Status lookup',
    statusText: '✓ SHIPMENT DISPATCHED',
    statusType: 'success',
    messages: [
      { sender: 'customer', text: 'Hey, can I check the status of my order #8492?', time: '2:15 PM' },
      { sender: 'repliq', text: 'Querying order database... Order #8492 was shipped today via DHL. Estimated delivery is tomorrow by 4:00 PM.', time: '2:15 PM' },
      { sender: 'customer', text: 'Awesome, thanks!', time: '2:16 PM' },
      { sender: 'repliq', text: 'Always glad to help! Let me know if you need anything else.', time: '2:16 PM' },
    ],
  },
  {
    id: 'rpq-es-107',
    title: 'Apex Tech Support',
    avatarLetter: 'T',
    useCase: 'Complex Case Escalation',
    statusText: '▲ HUMAN ESCALATED',
    statusType: 'escalate',
    messages: [
      { sender: 'customer', text: 'My package arrived but the tablet screen is completely cracked. What should I do?', time: '4:30 PM' },
      { sender: 'repliq', text: 'I am so sorry to hear that. Since this involves a damaged item and replacement, I am flagging this as urgent.', time: '4:31 PM' },
      { sender: 'repliq', text: 'I have notified our support supervisor Fabio to resolve this. He is joining this chat now.', time: '4:31 PM' },
      { sender: 'human', text: 'Hi, Fabio here. I see your screen arrived damaged. I have just authorized a priority replacement to be sent out.', time: '4:32 PM' },
    ],
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeIdx, setActiveIdx] = useState(0);

  function reveal(delay: number) {
    return {
      initial: { opacity: 0, y: 20 },
      animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
      transition: { duration: 0.7, ease: EASE_OUT, delay },
    };
  }

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + CONVERSATIONS.length) % CONVERSATIONS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % CONVERSATIONS.length);
  };

  const chat = CONVERSATIONS[activeIdx];

  return (
    <section
      id="how-it-works"
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(120px, 15vh, 180px) 0',
        overflow: 'hidden',
      }}
    >
      {/* ── Header Container with Radial Dark Legibility Cloud ───────────── */}
      <div style={{
        maxWidth: '960px',
        margin: '0 auto',
        padding: '24px clamp(20px, 4vw, 48px)',
        marginBottom: 'clamp(40px, 6vh, 52px)',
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
            LIVE CONVERSATIONAL AUTOMATION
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
          How It Works
        </motion.h2>

        {/* Short supporting text */}
        <motion.p {...reveal(0.18)} style={{
          fontFamily: 'var(--font-geist-sans), sans-serif',
          fontSize: '16px',
          fontWeight: '400',
          lineHeight: '1.6',
          letterSpacing: '0.01em',
          color: 'rgba(255, 255, 255, 0.92)',
          maxWidth: '540px',
        }}>
          Repliq handles repetitive customer interactions automatically —
          while keeping conversations natural, fast, and context-aware.
        </motion.p>
      </div>

      {/* ── Infinite Carousel Card Container with absolute next/prev arrows ── */}
      <motion.div
        {...reveal(0.26)}
        style={{
          width: '100%',
          maxWidth: 'clamp(300px, 88vw, 380px)',
          margin: '0 auto',
          position: 'relative',
          padding: '0 12px',
        }}
      >
        {/* Desktop Absolute Navigation Side-Buttons */}
        <button
          onClick={handlePrev}
          className="desktop-only-arrow"
          style={{
            position: 'absolute',
            left: '-96px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.40)',
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '18px',
            fontWeight: 'normal',
            cursor: 'pointer',
            padding: '12px',
            transition: 'color 0.2s ease, transform 0.2s ease',
            zIndex: 10,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--color-accent)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.15)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.40)';
            e.currentTarget.style.transform = 'translateY(-50%)';
          }}
        >
          [ ← ]
        </button>

        <button
          onClick={handleNext}
          className="desktop-only-arrow"
          style={{
            position: 'absolute',
            right: '-96px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.40)',
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '18px',
            fontWeight: 'normal',
            cursor: 'pointer',
            padding: '12px',
            transition: 'color 0.2s ease, transform 0.2s ease',
            zIndex: 10,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--color-accent)';
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.15)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.40)';
            e.currentTarget.style.transform = 'translateY(-50%)';
          }}
        >
          [ → ]
        </button>

        {/* Dynamic Card Display Track */}
        <div style={{ position: 'relative', width: '100%', minHeight: '430px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              style={{
                width: '100%',
                height: '420px',
                display: 'flex',
                flexDirection: 'column',
                background: 'rgba(4, 10, 6, 0.65)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(93, 219, 124, 0.25)',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.8)',
              }}
            >
              {/* Card Simulated Chat Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {/* Avatar icon */}
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: chat.statusType === 'escalate' ? 'rgba(255, 179, 64, 0.15)' : 'rgba(93, 219, 124, 0.15)',
                    border: chat.statusType === 'escalate' ? '1px solid rgba(255, 179, 64, 0.3)' : '1px solid rgba(93, 219, 124, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-space-mono), monospace',
                    fontSize: '13px',
                    fontWeight: 'bold',
                    color: chat.statusType === 'escalate' ? '#ffb340' : 'var(--color-accent)',
                  }}>
                    {chat.avatarLetter}
                  </div>
                  {/* Business titles */}
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{
                      fontFamily: 'var(--font-geist-sans), sans-serif',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'var(--color-text-primary)',
                    }}>
                      {chat.title}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-space-mono), monospace',
                      fontSize: '9px',
                      letterSpacing: '0.05em',
                      color: 'rgba(255, 255, 255, 0.80)',
                    }}>
                      {chat.useCase.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Session / status metadata */}
                <span style={{
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: '9px',
                  color: 'rgba(255, 255, 255, 0.50)',
                  opacity: 0.8,
                }}>
                  {chat.id.toUpperCase()}
                </span>
              </div>

              {/* Conversation Flow */}
              <div style={{
                flex: 1,
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                overflowY: 'auto',
                scrollbarWidth: 'none',
              }} className="hide-scrollbar">
                {chat.messages.map((msg, index) => {
                  const isRepliq = msg.sender === 'repliq';
                  const isHuman = msg.sender === 'human';
                  const isCustomer = msg.sender === 'customer';

                  return (
                    <div
                      key={index}
                      style={{
                        alignSelf: isCustomer ? 'flex-start' : 'flex-end',
                        maxWidth: '82%',
                        background: isCustomer
                          ? 'rgba(255, 255, 255, 0.05)'
                          : isRepliq
                            ? 'rgba(93, 219, 124, 0.07)'
                            : 'rgba(255, 179, 64, 0.08)',
                        border: isCustomer
                          ? '1px solid rgba(255, 255, 255, 0.08)'
                          : isRepliq
                            ? '1px solid rgba(93, 219, 124, 0.20)'
                            : '1px solid rgba(255, 179, 64, 0.20)',
                        borderRadius: isCustomer ? '12px 12px 12px 3px' : '12px 12px 3px 12px',
                        padding: '10px 12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      {/* Optional Name tag for agent */}
                      {!isCustomer && (
                        <span style={{
                          fontFamily: 'var(--font-space-mono), monospace',
                          fontSize: '8px',
                          letterSpacing: '0.08em',
                          color: isRepliq ? 'var(--color-accent)' : '#ffb340',
                        }}>
                          {isRepliq ? 'REPLIQ BOT' : 'FABIO (MANAGER)'}
                        </span>
                      )}
                      
                      <p style={{
                        fontFamily: 'var(--font-geist-sans), sans-serif',
                        fontSize: '13px',
                        lineHeight: '1.45',
                        color: isCustomer ? '#ffffff' : '#f0f4f1',
                      }}>
                        {msg.text}
                      </p>
                      
                      <span style={{
                        alignSelf: 'flex-end',
                        fontFamily: 'var(--font-space-mono), monospace',
                        fontSize: '8px',
                        color: 'rgba(255, 255, 255, 0.50)',
                        marginTop: '2px',
                      }}>
                        {msg.time}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Simulated Chat Footer / Status Tag */}
              <div style={{
                padding: '14px 20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                background: 'rgba(0, 0, 0, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <span style={{
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: '10px',
                  letterSpacing: '0.1em',
                  fontWeight: '500',
                  color: chat.statusType === 'escalate' ? '#ffb340' : 'var(--color-accent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}>
                  <span style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: chat.statusType === 'escalate' ? '#ffb340' : 'var(--color-accent)',
                    boxShadow: chat.statusType === 'escalate'
                      ? '0 0 6px #ffb340'
                      : '0 0 6px var(--color-accent)',
                  }} />
                  {chat.statusText}
                </span>

                <span style={{
                  fontFamily: 'var(--font-space-mono), monospace',
                  fontSize: '8px',
                  color: 'rgba(255, 255, 255, 0.60)',
                }}>
                  ENCRYPTED INTERACTION
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile-Only Row of Next/Prev Buttons */}
        <div
          className="mobile-only-arrows"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '24px',
            marginTop: '20px',
            width: '100%',
          }}
        >
          <button
            onClick={handlePrev}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '20px',
              color: 'var(--color-accent)',
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: '13px',
              padding: '8px 16px',
              cursor: 'pointer',
            }}
          >
            ← PREV
          </button>
          <span style={{
            fontFamily: 'var(--font-space-mono), monospace',
            fontSize: '11px',
            color: 'rgba(255, 255, 255, 0.80)',
          }}>
            {activeIdx + 1} / {CONVERSATIONS.length}
          </span>
          <button
            onClick={handleNext}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '20px',
              color: 'var(--color-accent)',
              fontFamily: 'var(--font-space-mono), monospace',
              fontSize: '13px',
              padding: '8px 16px',
              cursor: 'pointer',
            }}
          >
            NEXT →
          </button>
        </div>
      </motion.div>
    </section>
  );
}

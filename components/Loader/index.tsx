'use client';

import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        {/* Animated indicator */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--color-accent)',
            boxShadow: '0 0 12px var(--color-accent)',
          }}
        />

        {/* Brand label */}
        <span style={{
          fontFamily: 'var(--font-space-mono), monospace',
          fontSize: '12px',
          fontWeight: '500',
          letterSpacing: '0.12em',
          color: 'var(--color-accent)',
        }}>
          REPLIQ
        </span>

        {/* Microtext */}
        <span style={{
          fontFamily: 'var(--font-space-mono), monospace',
          fontSize: '10px',
          fontWeight: '400',
          letterSpacing: '0.08em',
          color: 'var(--color-text-muted)',
          textTransform: 'uppercase',
        }}>
          System Initializing...
        </span>
      </div>
    </motion.div>
  );
}

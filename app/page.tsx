'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from '@/components/Sidebar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import HowItWorks from '@/components/HowItWorks';
import Loader from '@/components/Loader';

// WebGL canvas must not SSR
const TopologyBackground = dynamic(
  () => import('@/components/TopologyBackground'),
  { ssr: false }
);

// Intelligent Code Splitting: Defer below-the-fold components
const DemoVideo = dynamic(() => import('@/components/DemoVideo'));
const Pricing = dynamic(() => import('@/components/Pricing'));
const FAQ = dynamic(() => import('@/components/FAQ'));
const Footer = dynamic(() => import('@/components/Footer'));

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Media query listener
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);

    // Minimum cinematic loading duration + Readiness check
    // In a real app, this might wait for specific data or fonts
    const timer = setTimeout(() => {
      // Simulate readiness check completed
      setIsInitializing(false);
    }, 1000); // ~1s minimum cinematic duration

    return () => {
      mq.removeEventListener('change', handler);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {isInitializing && <Loader key="loader" />}
      </AnimatePresence>

      {/* ── Fixed atmospheric background ───────────────────── */}
      <TopologyBackground
        isMobile={isMobile}
        lineColor={[0.055, 0.38, 0.09]}
        glowColor={[0.10, 0.75, 0.18]}
      />

      {/* ── Scrollable UI layer ──────────────────────────────────────────── */}
      {/* We allow this to hydrate underneath the loader to avoid blocking */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: isInitializing ? 0 : 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}
      >
        <Sidebar />
        <main>
          <HeroSection />
          <AboutSection />
          <HowItWorks />
          <DemoVideo />
          <Pricing />
          <FAQ />
          {/* Transparent Spacer Gap exposing raw WebGL topology lines */}
          <div style={{ height: 'clamp(100px, 16vh, 180px)', background: 'transparent' }} />
          <Footer />
        </main>
      </motion.div>
    </>
  );
}

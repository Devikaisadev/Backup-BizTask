import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navbar from './landing/Navbar';
import Hero from './landing/Hero';
import HowItWorks from './landing/HowItWorks';
import RolesCarousel from './landing/RolesCarousel';
import FaqSection from './landing/FaqSection';
import Footer from './landing/Footer';

export default function LandingPage({ onLoginClick }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((e, href) => {
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();

    const lenis = lenisRef.current;
    const offset = href === '#top' ? 0 : -80;

    if (lenis) {
      lenis.scrollTo(href === '#top' ? 0 : href, { offset, duration: 1.15 });
    } else {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar onNavigate={handleNavigate} onLoginClick={onLoginClick} />
      <main>
        <Hero onNavigate={handleNavigate} onLoginClick={onLoginClick} />
        <HowItWorks />
        <RolesCarousel />
        <FaqSection />
      </main>
      <Footer onNavigate={handleNavigate} />
    </MotionConfig>
  );
}

import { useCallback } from 'react';
import '../styles/landing.css';
import CoreFeatures from './landing/CoreFeatures';
import FaqSection from './landing/FaqSection';
import FinalCta from './landing/FinalCta';
import Footer from './landing/Footer';
import Hero from './landing/Hero';
import HowItWorks from './landing/HowItWorks';
import Navbar from './landing/Navbar';
import PlatformBenefits from './landing/PlatformBenefits';
import RolesCarousel from './landing/RolesCarousel';

export default function LandingPage({ onLoginClick }) {
  const handleNavigate = useCallback((e, href) => {
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="landing-root">
      <Navbar onNavigate={handleNavigate} onLoginClick={onLoginClick} />
      <main>
        <Hero onNavigate={handleNavigate} onLoginClick={onLoginClick} />
        <CoreFeatures />
        <HowItWorks />
        <RolesCarousel />
        <PlatformBenefits />
        <FaqSection />
        <FinalCta onLoginClick={onLoginClick} onNavigate={handleNavigate} />
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

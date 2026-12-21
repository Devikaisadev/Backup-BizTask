import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../../data/landingData';

export default function Navbar({ onNavigate, onLoginClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    setMobileMenuOpen(false);
    onNavigate(e, href);
  };

  return (
    <header className="top-header">
      <div className="wrap top-header-inner">
        <a
          href="#top"
          className="nav-logo"
          onClick={(e) => handleLinkClick(e, '#top')}
          aria-label="BizTask home"
        >
          <img src="/biztask-logo.png" alt="BizTask" />
        </a>

        <div className="nav-actions">
          <a
            href="/login"
            className="btn btn-primary nav-cta"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onLoginClick();
            }}
          >
            Login{' '}
            <span aria-hidden="true" style={{ display: 'inline-flex' }}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <nav className={`nav-pill${scrolled ? ' scrolled' : ''}`} aria-label="Primary navigation">
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {mobileMenuOpen && (
        <nav className="mobile-nav-panel" aria-label="Mobile navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/login"
                className="mobile-nav-login"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onLoginClick();
                }}
              >
                Login to Portal
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import { Logo } from './Logo';
import './Navbar.css';

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled || mobileOpen ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Logo />

          <nav className="navbar__nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`navbar__link ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <a href="#contact" className="btn btn-gold navbar__cta">
              Get a Quote
              <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              className="navbar__toggle"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside header so backdrop-filter never clips fixed positioning */}
      <div className={`navbar__drawer ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="navbar__drawer-links" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar__drawer-link"
              onClick={handleLinkClick}
            >
              <span className="navbar__drawer-index">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="navbar__drawer-footer">
          <a href="#contact" className="btn btn-gold" onClick={handleLinkClick} style={{ width: '100%' }}>
            Request Precision Quote
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </>
  );
}

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitch from './LanguageSwitch';
import profileData from '../data/profile.json';
import './Header.css';

export default function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled || menuOpen ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="brand-logo" onClick={closeMenu} data-cursor="pointer">
          <div className="brand-symbol">2D</div>
          <div className="brand-text">
            <span className="brand-name">{profileData.name}</span>
            <span className="brand-title">{profileData.title}</span>
          </div>
        </a>

        <div className="header-right">
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              <li><a href="#work" className="nav-link" data-cursor="pointer">{t.nav.work}</a></li>
              <li><a href="#about" className="nav-link" data-cursor="pointer">{t.nav.about}</a></li>
              <li><a href="#contact" className="nav-link" data-cursor="pointer">{t.nav.contact}</a></li>
            </ul>
          </nav>

          <LanguageSwitch />

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-nav-drawer" aria-label="Mobile navigation">
          <div className="container mobile-nav-list">
            <a href="#showcase" className="mobile-nav-link" onClick={closeMenu}>{t.nav.featured}</a>
            <a href="#work" className="mobile-nav-link" onClick={closeMenu}>{t.nav.work}</a>
            <a href="#about" className="mobile-nav-link" onClick={closeMenu}>{t.nav.about}</a>
            <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>{t.nav.contact}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

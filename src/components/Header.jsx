import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import profileData from '../data/profile.json';
import './Header.css';

export default function Header({ onOpenShowreel }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="brand-logo" data-cursor="pointer">
          <div className="brand-symbol">2D</div>
          <div className="brand-text">
            <span className="brand-name">{profileData.name}</span>
            <span className="brand-title">{profileData.title}</span>
          </div>
        </a>

        <ul className="nav-links">
          <li><a href="#work" className="nav-link" data-cursor="pointer">Sản phẩm</a></li>
          <li><a href="#about" className="nav-link" data-cursor="pointer">Về tôi</a></li>
          <li><a href="#skills" className="nav-link" data-cursor="pointer">Kỹ năng</a></li>
          <li><a href="#contact" className="nav-link" data-cursor="pointer">Liên hệ</a></li>
        </ul>

        <button 
          className="btn-showreel" 
          onClick={onOpenShowreel}
          data-cursor="play"
        >
          <div className="play-icon-pulse">
            <Play size={12} fill="currentColor" />
          </div>
          <span>Watch Showreel</span>
        </button>
      </div>
    </header>
  );
}

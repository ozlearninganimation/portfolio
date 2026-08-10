import React from 'react';
import { Play, ArrowDownRight, Sparkles } from 'lucide-react';
import profileData from '../data/profile.json';
import './Hero.css';

export default function Hero({ onOpenShowreel }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>

      <div className="container hero-content">
        <div className="hero-pill">
          <span className="hero-dot"></span>
          <span>Available for Freelance & Projects</span>
        </div>

        <h1 className="hero-headline">
          Kể câu chuyện qua từng <br className="desktop-br" />
          <span className="gradient-text">Chuyển Động 2D & Motion</span>
        </h1>

        <p className="hero-tagline">
          {profileData.tagline}
        </p>

        <div className="hero-actions">
          <button 
            className="btn-primary-hero" 
            onClick={onOpenShowreel}
            data-cursor="play"
          >
            <Play size={18} fill="currentColor" />
            <span>Xem Showreel 2025</span>
          </button>

          <a 
            href="#work" 
            className="btn-secondary-hero"
            data-cursor="pointer"
          >
            <span>Khám phá sản phẩm</span>
            <ArrowDownRight size={18} />
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse-icon">
          <div className="mouse-wheel"></div>
        </div>
        <span>Cuộn xuống</span>
      </div>
    </section>
  );
}

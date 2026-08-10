import React, { useRef, useState } from 'react';
import { MoveRight } from 'lucide-react';
import projectsData from '../data/projects.json';
import './HorizontalCarousel.css';

export default function HorizontalCarousel({ onSelectProject }) {
  const trackRef = useRef(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const featuredProjects = projectsData.filter((p) => p.featured);

  const handleMouseDown = (e) => {
    setIsMouseDown(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.8; // Speed factor
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="carousel-section">
      <div className="container">
        <div className="carousel-header">
          <div>
            <span className="section-tag">Dự án Nổi Bật</span>
            <h2 className="section-title">Selected Showcase</h2>
          </div>
          <div className="carousel-hint">
            <span>Kéo thả để lướt xem</span>
            <MoveRight size={16} />
          </div>
        </div>
      </div>

      <div 
        className="carousel-track-wrapper"
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        data-cursor="drag"
      >
        <div className="container" style={{ maxWidth: 'none', paddingLeft: 'max(24px, calc((100vw - 1280px) / 2))' }}>
          <div className="carousel-track">
            {featuredProjects.map((item) => (
              <div 
                key={item.id} 
                className="carousel-card glass-card"
                onClick={() => onSelectProject(item)}
                data-cursor="view"
              >
                <img 
                  src={item.hoverPreview} 
                  alt={item.title} 
                  className="carousel-card-img" 
                  loading="lazy"
                />
                <div className="carousel-overlay">
                  <span className="carousel-category">{item.category} • {item.year}</span>
                  <h3 className="carousel-card-title">{item.title}</h3>
                  <div className="carousel-card-tools">
                    {item.tools.map((t, idx) => (
                      <span key={idx} className="badge">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

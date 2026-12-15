import React, { useEffect, useRef, useState } from 'react';
import { Play, Layers } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function ProjectCard({ project, index, onSelect }) {
  const { t } = useLanguage();
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const rectRef = useRef(null);
  const tiltRafRef = useRef(null);
  const pendingCoordsRef = useRef({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPlaying(false);
    rectRef.current = null;
    if (tiltRafRef.current) {
      cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    pendingCoordsRef.current.x = e.clientX;
    pendingCoordsRef.current.y = e.clientY;

    if (tiltRafRef.current) return;
    tiltRafRef.current = requestAnimationFrame(() => {
      tiltRafRef.current = null;
      const card = cardRef.current;
      const rect = rectRef.current;
      if (!card || !rect || !rect.width || !rect.height) return;

      const x = (pendingCoordsRef.current.x - rect.left) / rect.width - 0.5;
      const y = (pendingCoordsRef.current.y - rect.top) / rect.height - 0.5;
      const rotY = x * 5;
      const rotX = -y * 4;
      card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px)`;
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project);
    }
  };

  const multiCount = Array.isArray(project.videos) ? project.videos.length : 0;

  return (
    <article
      ref={cardRef}
      className="project-card glass-card"
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      role="button"
      tabIndex={0}
      aria-label={t.grid.viewProjectAria(project.title)}
      data-cursor="play"
    >
      <div className="project-card-thumb">
        <img
          src={project.hoverPreview}
          alt={project.title}
          className="project-card-img"
          loading="lazy"
        />

        {project.previewVideo && (
          <video
            ref={videoRef}
            src={project.previewVideo}
            poster={project.hoverPreview}
            className={`project-card-video ${isHovered && isPlaying ? 'is-visible' : ''}`}
            onPlaying={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            muted
            loop
            playsInline
            preload="metadata"
          />
        )}

        <span className="card-index-badge">{String(index + 1).padStart(2, '0')}</span>

        {multiCount > 1 && (
          <span className="card-multi-badge">
            <Layers size={12} aria-hidden="true" />
            <span>{t.grid.multiVideos(multiCount)}</span>
          </span>
        )}

        <div className="card-play-overlay" aria-hidden="true">
          <div className="play-badge-circle">
            <Play size={20} fill="currentColor" />
          </div>
        </div>
      </div>

      <div className="project-card-body">
        <div className="card-meta">
          <span className="card-meta-cat">{project.category}</span>
          <span className="card-meta-year">{project.year}</span>
        </div>

        <h3 className="card-title">{project.title}</h3>

        <p className="card-desc">{project.description}</p>

        <div className="card-tools-list">
          {project.tools.map((tool, idx) => (
            <span key={idx} className="badge">{tool}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

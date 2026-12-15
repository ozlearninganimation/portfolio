import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../i18n/LanguageContext';
import projectsData from '../data/projects.json';
import ProjectCard from './ProjectCard';
import './PortfolioGrid.css';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioGrid({ projects = projectsData, onSelectProject }) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef(null);
  const hasMountedRef = useRef(false);

  const categories = [
    { id: 'All', label: t.grid.filterAll },
    { id: 'Motion Graphics', label: 'Motion Graphics' },
    { id: '2D Animation', label: '2D Animation' },
    { id: 'Video Editing', label: 'Video Editing' },
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const getCount = (catId) =>
    catId === 'All'
      ? projects.length
      : projects.filter((p) => p.category === catId).length;

  useEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.project-card');
    if (!cards.length) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      const ctx = gsap.context(() => {
        gsap.from(cards, {
          y: 36,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }, gridRef);
      return () => ctx.revert();
    }

    const tween = gsap.fromTo(
      cards,
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.48,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
    return () => tween.kill();
  }, [activeCategory]);

  return (
    <section id="work" className="portfolio-section">
      <div className="container">
        <div className="portfolio-header">
          <div className="portfolio-header-left">
            <span className="section-tag">{t.grid.tag}</span>
            <h2 className="section-title">
              {t.grid.titleStart} <span className="editorial-italic">{t.grid.titleItalic}</span>
            </h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label={t.grid.filterAria}>
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  data-cursor="pointer"
                >
                  <span>{cat.label}</span>
                  <span className="filter-count">{getCount(cat.id)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="portfolio-grid" ref={gridRef}>
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

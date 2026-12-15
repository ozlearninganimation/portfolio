import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import projectsData from '../data/projects.json';
import ProjectCard from './ProjectCard';
import './PortfolioGrid.css';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  { id: 'All', label: 'Tất cả' },
  { id: 'Motion Graphics', label: 'Motion Graphics' },
  { id: '2D Animation', label: '2D Animation' },
  { id: 'Video Editing', label: 'Video Editing' },
];

export default function PortfolioGrid({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef(null);
  const hasMountedRef = useRef(false);

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  const getCount = (catId) =>
    catId === 'All'
      ? projectsData.length
      : projectsData.filter((p) => p.category === catId).length;

  // Staggered reveal on initial scroll & smooth re-stagger on category switch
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
            <span className="section-tag">Bộ Sưu Tập Sản Phẩm</span>
            <h2 className="section-title">
              Kho lưu trữ <span className="editorial-italic">tác phẩm</span>
            </h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Lọc theo danh mục sản phẩm">
            {CATEGORIES.map((cat) => {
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

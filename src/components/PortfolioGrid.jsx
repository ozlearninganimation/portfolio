import React, { useState } from 'react';
import projectsData from '../data/projects.json';
import ProjectCard from './ProjectCard';
import './PortfolioGrid.css';

export default function PortfolioGrid({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Motion Graphics', '2D Animation', 'Commercials'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="portfolio-section">
      <div className="container">
        <div className="portfolio-header">
          <span className="section-tag">Bộ Sưu Tập Tác Phẩm</span>
          <h2 className="section-title">Motion & Animation Portfolio</h2>

          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                data-cursor="pointer"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onSelect={onSelectProject} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

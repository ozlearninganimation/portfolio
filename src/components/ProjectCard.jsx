import React from 'react';
import { Play } from 'lucide-react';

export default function ProjectCard({ project, onSelect }) {
  return (
    <div 
      className="project-card glass-card"
      onClick={() => onSelect(project)}
      data-cursor="play"
    >
      <div className="project-card-thumb">
        <img 
          src={project.hoverPreview} 
          alt={project.title} 
          className="project-card-img"
          loading="lazy"
        />
        <div className="card-play-overlay">
          <div className="play-badge-circle">
            <Play size={22} fill="currentColor" />
          </div>
        </div>
      </div>

      <div className="project-card-body">
        <div className="card-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="card-title">{project.title}</h3>

        <p className="card-desc">{project.description}</p>

        <div className="card-tools-list">
          {project.tools.map((tool, idx) => (
            <span key={idx} className="badge">{tool}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

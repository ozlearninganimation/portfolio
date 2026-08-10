import React, { useEffect } from 'react';
import { X, Calendar, User, Wrench } from 'lucide-react';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} data-cursor="pointer">
          <X size={20} />
        </button>

        <div className="modal-video-wrapper">
          {project.videoUrl ? (
            <iframe
              src={`${project.videoUrl}?autoplay=1`}
              title={project.title}
              className="modal-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <img src={project.hoverPreview} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          )}
        </div>

        <div className="modal-body">
          <div className="modal-meta-row">
            <span className="badge badge-primary">{project.category}</span>
            <span className="badge">{project.year}</span>
          </div>

          <h2 className="modal-title">{project.title}</h2>

          <div className="modal-details-grid">
            <div className="modal-description">
              <p>{project.description}</p>
            </div>

            <div className="modal-sidebar">
              {project.client && (
                <div className="sidebar-info-block">
                  <span className="info-label">Khách hàng / Dự án</span>
                  <span className="info-value">{project.client}</span>
                </div>
              )}

              {project.role && (
                <div className="sidebar-info-block">
                  <span className="info-label">Vai trò chính</span>
                  <span className="info-value">{project.role}</span>
                </div>
              )}

              <div className="sidebar-info-block">
                <span className="info-label">Công cụ thực hiện</span>
                <div className="modal-tools-list">
                  {project.tools.map((t, idx) => (
                    <span key={idx} className="badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

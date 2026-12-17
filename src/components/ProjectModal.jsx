import React, { useEffect, useState } from 'react';
import { X, Play, ArrowLeft, ArrowRight, Link2, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import './ProjectModal.css';

export default function ProjectModal({ project, projects = [], onSelectProject, onClose }) {
  const { t } = useLanguage();
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  const currentIdx = projects.findIndex((p) => p.id === project?.id);
  const canNavigate = currentIdx !== -1 && projects.length > 1 && typeof onSelectProject === 'function';
  const prevProject = canNavigate
    ? projects[(currentIdx - 1 + projects.length) % projects.length]
    : null;
  const nextProject = canNavigate
    ? projects[(currentIdx + 1) % projects.length]
    : null;

  useEffect(() => {
    setActiveVideoIndex(0);
    setLinkCopied(false);
  }, [project?.id]);

  const handleCopyProjectLink = () => {
    const shareUrl = `${window.location.origin}/project/${project.id}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2200);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
      else if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose, onSelectProject, nextProject, prevProject]);

  if (!project) return null;

  const videoList = Array.isArray(project.videos) && project.videos.length > 0
    ? project.videos
    : null;
  const currentVideoUrl = videoList
    ? videoList[activeVideoIndex]?.videoUrl
    : project.videoUrl;
  const currentVideoTitle = videoList
    ? `${project.title} - ${videoList[activeVideoIndex]?.title}`
    : project.title;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top-bar">
          <div className="modal-top-left">
            {canNavigate && (
              <span className="modal-case-counter">
                {String(currentIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
            )}
            <span className="badge badge-primary">{project.category}</span>
            <span className="badge">{project.year}</span>
          </div>

          <div className="modal-top-right">
            <button
              type="button"
              className={`modal-copy-link-btn ${linkCopied ? 'is-copied' : ''}`}
              onClick={handleCopyProjectLink}
              aria-label={t.modal.copyLinkAria}
              data-cursor="pointer"
            >
              {linkCopied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
              <span>{linkCopied ? t.modal.linkCopied : t.modal.copyLink}</span>
            </button>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label={t.modal.closeAria}
              data-cursor="pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-video-wrapper">
          {currentVideoUrl ? (
            <iframe
              key={currentVideoUrl}
              src={`${currentVideoUrl}?autoplay=1&rel=0`}
              title={currentVideoTitle}
              className="modal-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <img
              src={project.hoverPreview}
              alt={project.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>

        {videoList && videoList.length > 1 && (
          <div className="modal-video-switcher">
            <span className="switcher-label">{t.modal.playlistLabel(videoList.length)}</span>
            <div className="switcher-pills">
              {videoList.map((vid, idx) => (
                <button
                  key={vid.videoUrl}
                  type="button"
                  className={`switcher-btn ${idx === activeVideoIndex ? 'active' : ''}`}
                  onClick={() => setActiveVideoIndex(idx)}
                  data-cursor="pointer"
                >
                  <Play size={13} fill={idx === activeVideoIndex ? 'currentColor' : 'none'} aria-hidden="true" />
                  <span>{vid.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="modal-body" key={project.id}>
          <h2 className="modal-title">{project.title}</h2>

          <div className="modal-details-grid">
            <div className="modal-description">
              <p>{project.description}</p>
            </div>

            <div className="modal-sidebar">
              {project.client && (
                <div className="sidebar-info-block">
                  <span className="info-label">{t.modal.clientLabel}</span>
                  <span className="info-value">{project.client}</span>
                </div>
              )}

              {project.role && (
                <div className="sidebar-info-block">
                  <span className="info-label">{t.modal.roleLabel}</span>
                  <span className="info-value">{project.role}</span>
                </div>
              )}

              <div className="sidebar-info-block">
                <span className="info-label">{t.modal.toolsLabel}</span>
                <div className="modal-tools-list">
                  {project.tools.map((tool, idx) => (
                    <span key={idx} className="badge">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {canNavigate && (
          <div className="modal-case-nav">
            <button
              type="button"
              className="case-nav-btn"
              onClick={() => onSelectProject(prevProject)}
              data-cursor="pointer"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <div className="case-nav-text">
                <span className="case-nav-dir">{t.modal.prevProject}</span>
                <span className="case-nav-title">{prevProject.title}</span>
              </div>
            </button>

            <button
              type="button"
              className="case-nav-btn case-nav-next"
              onClick={() => onSelectProject(nextProject)}
              data-cursor="pointer"
            >
              <div className="case-nav-text">
                <span className="case-nav-dir">{t.modal.nextProject}</span>
                <span className="case-nav-title">{nextProject.title}</span>
              </div>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

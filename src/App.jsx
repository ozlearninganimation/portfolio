import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { localizeProject } from './i18n/translations';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import HorizontalCarousel from './components/HorizontalCarousel';
import PortfolioGrid from './components/PortfolioGrid';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import projectsData from './data/projects.json';

const VALID_IDS = new Set(projectsData.map((p) => p.id));

function getProjectIdFromUrl() {
  const path = window.location.pathname.replace(/\/+$/, '');
  const match = path.match(/^\/project\/([^/]+)$/);
  if (match) {
    const decoded = decodeURIComponent(match[1]);
    if (VALID_IDS.has(decoded)) return decoded;
  }
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('project');
  if (queryId && VALID_IDS.has(queryId)) return queryId;
  return null;
}

function PortfolioContent() {
  const { lang, t } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState(() => getProjectIdFromUrl());

  const localizedProjects = useMemo(
    () => projectsData.map((p) => localizeProject(p, lang)),
    [lang]
  );

  const selectedProject = useMemo(
    () => localizedProjects.find((p) => p.id === selectedProjectId) || null,
    [localizedProjects, selectedProjectId]
  );

  // Normalize legacy ?project=<id> links to clean /project/<id> on initial load
  useEffect(() => {
    if (selectedProjectId && window.location.pathname !== `/project/${selectedProjectId}`) {
      window.history.replaceState(
        { projectId: selectedProjectId },
        '',
        `/project/${selectedProjectId}`
      );
    }
  }, []);

  // Sync modal state with browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setSelectedProjectId(getProjectIdFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title dynamically when a project modal is open
  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.title} — ${t.pageTitle}`;
    } else {
      document.title = t.pageTitle;
    }
  }, [selectedProject, t.pageTitle]);

  const handleSelectProject = useCallback((project) => {
    if (!project) {
      setSelectedProjectId(null);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }
      return;
    }

    const nextUrl = `/project/${project.id}`;
    setSelectedProjectId((prevId) => {
      if (window.location.pathname !== nextUrl) {
        if (prevId) {
          // Switching between projects inside modal keeps single-step Back to homepage
          window.history.replaceState({ projectId: project.id }, '', nextUrl);
        } else {
          window.history.pushState({ projectId: project.id }, '', nextUrl);
        }
      }
      return project.id;
    });
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
    if (window.location.pathname !== '/' || window.location.search) {
      window.history.pushState({}, '', '/');
    }
  }, []);

  return (
    <div className="app-container">
      <CustomCursor />

      <Header />

      <main>
        <Hero />

        <HorizontalCarousel
          projects={localizedProjects}
          onSelectProject={handleSelectProject}
        />

        <PortfolioGrid
          projects={localizedProjects}
          onSelectProject={handleSelectProject}
        />

        <AboutSection />

        <ContactSection />
      </main>

      <Footer />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          projects={localizedProjects}
          onSelectProject={handleSelectProject}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}

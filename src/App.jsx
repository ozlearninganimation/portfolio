import React, { useMemo, useState } from 'react';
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

function PortfolioContent() {
  const { lang } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const localizedProjects = useMemo(
    () => projectsData.map((p) => localizeProject(p, lang)),
    [lang]
  );

  const selectedProject = useMemo(
    () => localizedProjects.find((p) => p.id === selectedProjectId) || null,
    [localizedProjects, selectedProjectId]
  );

  const handleSelectProject = (project) => {
    setSelectedProjectId(project ? project.id : null);
  };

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
          onClose={() => setSelectedProjectId(null)}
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

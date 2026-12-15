import React, { useState } from 'react';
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

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="app-container">
      <CustomCursor />

      <Header />

      <main>
        <Hero />

        <HorizontalCarousel onSelectProject={setSelectedProject} />

        <PortfolioGrid onSelectProject={setSelectedProject} />

        <AboutSection />

        <ContactSection />
      </main>

      <Footer />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          projects={projectsData}
          onSelectProject={setSelectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

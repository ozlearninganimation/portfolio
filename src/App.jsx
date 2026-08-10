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
import profileData from './data/profile.json';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenShowreel = () => {
    setSelectedProject({
      id: 'showreel-2025',
      title: 'Showreel Motion Graphics & 2D Animation 2025',
      category: 'Showreel',
      year: '2025',
      videoUrl: profileData.showreelUrl,
      description: 'Tổng hợp những dự án Motion Graphics, 2D Character Animation và Quảng cáo ấn tượng nhất trong năm 2025.',
      role: 'Lead Designer & Animator',
      tools: ['After Effects', 'Spine 2D', 'Illustrator', 'Cinema 4D']
    });
  };

  return (
    <div className="app-container">
      <CustomCursor />

      <Header onOpenShowreel={handleOpenShowreel} />

      <main>
        <Hero onOpenShowreel={handleOpenShowreel} />

        <HorizontalCarousel onSelectProject={setSelectedProject} />

        <PortfolioGrid onSelectProject={setSelectedProject} />

        <AboutSection />

        <ContactSection />
      </main>

      <Footer />

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
}

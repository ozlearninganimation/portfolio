import React from 'react';
import profileData from '../data/profile.json';
import './Sections.css';

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-text-content">
            <span className="section-tag">Về Tôi</span>
            <h2 className="section-title">Motion Graphic & 2D Animation Specialist</h2>
            
            <p className="about-bio">
              {profileData.bio}
            </p>

            <div className="experience-badge-row">
              <div className="stat-box">
                <span className="stat-number">5+</span>
                <span className="stat-label">Năm kinh nghiệm</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">40+</span>
                <span className="stat-label">Dự án hoàn thành</span>
              </div>
            </div>
          </div>

          <div id="skills" className="skills-grid">
            <span className="section-tag">Kỹ Năng & Phần Mềm</span>
            
            {profileData.skills.map((skill, idx) => (
              <div key={idx} className="skill-card">
                <div className="skill-header">
                  <span className="skill-name">{skill.name} <span style={{ opacity: 0.6, fontSize: '0.8rem' }}>({skill.category})</span></span>
                  <span className="skill-percent">{skill.level}</span>
                </div>
                <div className="skill-bar-bg">
                  <div 
                    className="skill-bar-fill" 
                    style={{ width: skill.level }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

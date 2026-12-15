import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profileData from '../data/profile.json';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.skill-bar-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.0,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-text-content">
            <span className="section-tag about-reveal">Về Tôi</span>
            <h2 className="section-title about-reveal">
              Motion Graphic &amp; <span className="editorial-italic">2D Animation</span> Specialist
            </h2>

            <p className="about-bio about-reveal">
              {profileData.bio}
            </p>

            <div className="experience-badge-row about-reveal">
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
            <span className="section-tag about-reveal">Kỹ Năng &amp; Phần Mềm</span>

            {profileData.skills.map((skill, idx) => (
              <div key={idx} className="skill-card about-reveal">
                <div className="skill-header">
                  <span className="skill-name">
                    {skill.name}
                    <span className="skill-cat"> ({skill.category})</span>
                  </span>
                  <span className="skill-percent">{skill.level}</span>
                </div>
                <div className="skill-bar-bg">
                  <div
                    className="skill-bar-fill"
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

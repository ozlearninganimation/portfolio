import React from 'react';
import profileData from '../data/profile.json';
import './Sections.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {profileData.name}. All rights reserved. Designed for Motion Graphic & 2D Animation.</p>
      </div>
    </footer>
  );
}

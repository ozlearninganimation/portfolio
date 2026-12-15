import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import profileData from '../data/profile.json';
import './Sections.css';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {profileData.name}. {t.footer.rights}</p>
      </div>
    </footer>
  );
}

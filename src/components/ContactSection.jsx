import React, { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import profileData from '../data/profile.json';
import './Sections.css';

export default function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-box">
          <span className="section-tag">{t.contact.tag}</span>
          <h2 className="contact-headline">
            {t.contact.headline1} <br className="desktop-br" />
            <span className="editorial-italic">{t.contact.headline2}</span>
          </h2>

          <p className="contact-desc">
            {t.contact.desc}
          </p>

          <button
            type="button"
            className="email-copy-box"
            onClick={handleCopyEmail}
            data-cursor="pointer"
          >
            <span className="email-address">{profileData.email}</span>
            {copied ? (
              <span className="badge badge-primary">
                <Check size={14} aria-hidden="true" /> {t.contact.copied}
              </span>
            ) : (
              <span className="badge">
                <Copy size={14} aria-hidden="true" /> {t.contact.copyEmail}
              </span>
            )}
          </button>

          <div className="social-links-row">
            {profileData.socials.behance && (
              <a href={profileData.socials.behance} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>Behance</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {profileData.socials.youtube && (
              <a href={profileData.socials.youtube} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>YouTube</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {profileData.socials.linkedin && (
              <a href={profileData.socials.linkedin} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>LinkedIn</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import profileData from '../data/profile.json';
import './Sections.css';

export default function ContactSection() {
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
          <span className="section-tag">Liên Hệ Hợp Tác</span>
          <h2 className="contact-headline">
            Bạn có dự án Animation mới? <br className="desktop-br" />
            <span className="editorial-italic">Hãy cùng tạo nên chuyển động ấn tượng!</span>
          </h2>

          <p className="contact-desc">
            Tôi luôn sẵn sàng cho các dự án Freelance, hợp tác Studio hoặc vị trí Motion Graphic Designer.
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
                <Check size={14} aria-hidden="true" /> Đã sao chép!
              </span>
            ) : (
              <span className="badge">
                <Copy size={14} aria-hidden="true" /> Sao chép Email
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

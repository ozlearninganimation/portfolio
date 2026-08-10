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
            <span className="gradient-text">Hãy cùng tạo nên điều kỳ diệu!</span>
          </h2>

          <p className="contact-desc">
            Tôi luôn sẵn sàng cho các dự án Freelance, hợp tác Studio hoặc vị trí Motion Designer.
          </p>

          <div 
            className="email-copy-box" 
            onClick={handleCopyEmail}
            data-cursor="pointer"
          >
            <span className="email-address">{profileData.email}</span>
            {copied ? (
              <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Check size={14} /> Đã sao chép!
              </span>
            ) : (
              <span className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Copy size={14} /> Sao chép Email
              </span>
            )}
          </div>

          <div className="social-links-row">
            {profileData.socials.behance && (
              <a href={profileData.socials.behance} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>Behance</span>
                <ExternalLink size={14} />
              </a>
            )}
            {profileData.socials.artstation && (
              <a href={profileData.socials.artstation} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>ArtStation</span>
                <ExternalLink size={14} />
              </a>
            )}
            {profileData.socials.vimeo && (
              <a href={profileData.socials.vimeo} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>Vimeo</span>
                <ExternalLink size={14} />
              </a>
            )}
            {profileData.socials.youtube && (
              <a href={profileData.socials.youtube} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>YouTube</span>
                <ExternalLink size={14} />
              </a>
            )}
            {profileData.socials.linkedin && (
              <a href={profileData.socials.linkedin} target="_blank" rel="noreferrer" className="social-btn" data-cursor="pointer">
                <span>LinkedIn</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

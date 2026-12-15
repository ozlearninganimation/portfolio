import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../i18n/LanguageContext';
import './LanguageSwitch.css';

export default function LanguageSwitch() {
  const { lang, toggleLang, t } = useLanguage();
  const isEn = lang === 'en';

  const thumbRef = useRef(null);
  const viInThumbRef = useRef(null);
  const enInThumbRef = useRef(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const thumb = thumbRef.current;
    const viLabel = viInThumbRef.current;
    const enLabel = enInThumbRef.current;
    if (!thumb || !viLabel || !enLabel) return;

    // Measure exact travel distance from actual rendered track & thumb (works on desktop & mobile)
    const track = thumb.parentElement;
    const travel = track ? track.clientWidth - thumb.offsetWidth - 6 : 32;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(thumb, { x: isEn ? travel : 0, scaleX: 1, scaleY: 1 });
      gsap.set(viLabel, { opacity: isEn ? 0 : 1, rotation: isEn ? -90 : 0, scale: isEn ? 0.65 : 1 });
      gsap.set(enLabel, { opacity: isEn ? 1 : 0, rotation: isEn ? 0 : 90, scale: isEn ? 1 : 0.65 });
      return;
    }

    const tl = gsap.timeline({ overwrite: 'auto' });
    const dir = isEn ? 1 : -1;

    // 1. Tactile Lottie-style squash-and-stretch slide with spring overshoot
    tl.to(
      thumb,
      {
        x: isEn ? travel : 0,
        duration: 0.44,
        ease: 'back.out(1.55)',
      },
      0
    )
      .to(
        thumb,
        {
          scaleX: 1.24,
          scaleY: 0.92,
          duration: 0.16,
          ease: 'power2.out',
        },
        0
      )
      .to(
        thumb,
        {
          scaleX: 1,
          scaleY: 1,
          duration: 0.3,
          ease: 'elastic.out(1.05, 0.55)',
        },
        0.15
      );

    // 2. Rolling label rotation inside the circular thumb (inspired by + <-> - morph)
    const outgoing = isEn ? viLabel : enLabel;
    const incoming = isEn ? enLabel : viLabel;

    tl.to(
      outgoing,
      {
        opacity: 0,
        rotation: dir * 95,
        scale: 0.6,
        duration: 0.18,
        ease: 'power2.in',
      },
      0
    ).fromTo(
      incoming,
      {
        opacity: 0,
        rotation: -dir * 95,
        scale: 0.6,
      },
      {
        opacity: 1,
        rotation: 0,
        scale: 1,
        duration: 0.28,
        ease: 'back.out(1.8)',
      },
      0.13
    );

    return () => tl.kill();
  }, [isEn]);

  // Keep thumb aligned on viewport resize between desktop & mobile breakpoints
  useEffect(() => {
    const onResize = () => {
      const thumb = thumbRef.current;
      if (!thumb || !thumb.parentElement) return;
      const travel = thumb.parentElement.clientWidth - thumb.offsetWidth - 6;
      gsap.set(thumb, { x: isEn ? travel : 0 });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [isEn]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isEn}
      aria-label={t.nav.switchLangAria}
      title={t.nav.switchLangAria}
      className={`lang-switch ${isEn ? 'is-en' : 'is-vi'}`}
      onClick={toggleLang}
      data-cursor="pointer"
    >
      <span className="lang-switch-track" aria-hidden="true">
        {/* Background hint labels on opposite sides of the track */}
        <span className={`lang-track-hint lang-track-vi ${isEn ? 'is-visible' : ''}`}>VI</span>
        <span className={`lang-track-hint lang-track-en ${!isEn ? 'is-visible' : ''}`}>EN</span>

        {/* Crisp white circular thumb with squash-and-stretch + rolling active label */}
        <span ref={thumbRef} className="lang-switch-thumb">
          <span ref={viInThumbRef} className="lang-thumb-label">VI</span>
          <span ref={enInThumbRef} className="lang-thumb-label">EN</span>
        </span>
      </span>
    </button>
  );
}

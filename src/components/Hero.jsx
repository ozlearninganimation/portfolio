import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import profileData from '../data/profile.json';
import projectsData from '../data/projects.json';
import './Hero.css';

const LOBES = 12;

function createOrganicDrop(x, y, vx, vy, isSatellite = false) {
  const lobeFactors = [];
  for (let i = 0; i < LOBES; i++) {
    lobeFactors.push(0.76 + Math.random() * 0.48);
  }
  return {
    x: x + (isSatellite ? (Math.random() - 0.5) * 44 : (Math.random() - 0.5) * 8),
    y: y + (isSatellite ? (Math.random() - 0.5) * 44 : (Math.random() - 0.5) * 8),
    vx: vx * (isSatellite ? 0.16 : 0.08) + (Math.random() - 0.5) * 0.32,
    vy: vy * (isSatellite ? 0.16 : 0.08) + (Math.random() - 0.5) * 0.32,
    rStart: isSatellite ? 7 + Math.random() * 6 : 16 + Math.random() * 8,
    rEnd: isSatellite ? 26 + Math.random() * 18 : 62 + Math.random() * 32,
    rotation: Math.random() * Math.PI * 2,
    lobeFactors,
    bornAt: performance.now(),
    life: isSatellite ? 1750 + Math.random() * 550 : 2500 + Math.random() * 750,
    isSatellite,
  };
}

function traceOrganicBlob(ctx, cx, cy, radius, rotation, lobeFactors) {
  const n = lobeFactors.length;
  const pts = new Array(n);
  for (let i = 0; i < n; i++) {
    const angle = rotation + (i / n) * Math.PI * 2;
    const r = radius * lobeFactors[i];
    pts[i] = {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    };
  }
  ctx.beginPath();
  const last = pts[n - 1];
  const first = pts[0];
  ctx.moveTo((last.x + first.x) / 2, (last.y + first.y) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const next = pts[(i + 1) % n];
    const mx = (p.x + next.x) / 2;
    const my = (p.y + next.y) / 2;
    ctx.quadraticCurveTo(p.x, p.y, mx, my);
  }
  ctx.closePath();
}

export default function Hero() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef(null);
  const inkZoneRef = useRef(null);
  const headlineWrapRef = useRef(null);
  const washCanvasRef = useRef(null);
  const invertedRef = useRef(null);

  // GSAP masked headline entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-reveal-pill', { y: 16, opacity: 0, duration: 0.5 })
        .from('.hero-line-1', { yPercent: 115, duration: 0.72 }, '-=0.32')
        .from('.hero-line-2', { yPercent: 115, duration: 0.72 }, '-=0.58')
        .from('.hero-tagline', { y: 18, opacity: 0, duration: 0.58 }, '-=0.45')
        .from('.hero-actions > *', { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.42')
        .from('.hero-editorial-footer', { opacity: 0, y: 12, duration: 0.52 }, '-=0.4');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GPU-friendly Full-Zone Organic Ink Bleed + Black <-> Orange Text Swap
  useEffect(() => {
    const zone = inkZoneRef.current;
    const headlineWrap = headlineWrapRef.current;
    const washCanvas = washCanvasRef.current;
    const invertedEl = invertedRef.current;
    if (!zone || !headlineWrap || !washCanvas || !invertedEl) return;

    const washCtx = washCanvas.getContext('2d', { alpha: true });
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d', { alpha: true });
    if (!washCtx || !maskCtx) return;

    const MASK_SCALE = 0.18;
    let zoneW = 1;
    let zoneH = 1;
    let headW = 1;
    let headH = 1;
    let offsetX = 0;
    let offsetY = 0;

    const measure = () => {
      const zRect = zone.getBoundingClientRect();
      const hRect = headlineWrap.getBoundingClientRect();

      zoneW = Math.max(1, Math.round(zRect.width));
      zoneH = Math.max(1, Math.round(zRect.height));
      headW = Math.max(1, Math.round(hRect.width));
      headH = Math.max(1, Math.round(hRect.height));
      offsetX = hRect.left - zRect.left;
      offsetY = hRect.top - zRect.top;

      // Soft ink wash renders at 1x resolution + GPU CSS blur (4x less pixel fill vs 2x DPR)
      washCanvas.width = zoneW;
      washCanvas.height = zoneH;

      maskCanvas.width = Math.max(2, Math.round(headW * MASK_SCALE));
      maskCanvas.height = Math.max(2, Math.round(headH * MASK_SCALE));
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) {
      ro.observe(zone);
      ro.observe(headlineWrap);
    }
    window.addEventListener('resize', measure, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }

    const drops = [];
    let lastX = -999;
    let lastY = -999;
    let rafId = null;
    let lastMaskUpdateAt = 0;
    let scrollingUntil = 0;

    const clearMask = () => {
      if (invertedEl.style.opacity !== '0') {
        invertedEl.style.opacity = '0';
        invertedEl.style.maskImage = 'none';
        invertedEl.style.webkitMaskImage = 'none';
      }
    };

    clearMask();

    const onWindowScroll = () => {
      // Suppress accidental ink spawns during vertical wheel scrolling back to Hero
      scrollingUntil = performance.now() + 140;
    };

    const tick = (now) => {
      washCtx.clearRect(0, 0, zoneW, zoneH);

      const shouldUpdateMask = now - lastMaskUpdateAt >= 32;
      if (shouldUpdateMask) {
        maskCtx.setTransform(1, 0, 0, 1, 0, 0);
        maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        maskCtx.setTransform(
          MASK_SCALE, 0, 0, MASK_SCALE,
          -offsetX * MASK_SCALE,
          -offsetY * MASK_SCALE
        );
      }

      let touchesHeadline = false;

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        const t = (now - d.bornAt) / d.life;
        if (t >= 1) {
          drops.splice(i, 1);
          continue;
        }

        const spread = 1 - Math.pow(1 - t, 3);
        const r = d.rStart + (d.rEnd - d.rStart) * spread;

        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.93;
        d.vy *= 0.93;

        const fadeIn = Math.min(1, t / 0.08);
        const fadeOut = Math.pow(1 - t, 1.15);
        const alpha = fadeIn * fadeOut;

        // 1. Fast software-free radial gradient blob (GPU CSS blur applied once on canvas)
        const grad = washCtx.createRadialGradient(d.x, d.y, r * 0.08, d.x, d.y, r * 1.18);
        grad.addColorStop(0, `rgba(15, 20, 32, ${(alpha * 0.18).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(20, 71, 230, ${(alpha * 0.16).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(20, 71, 230, 0)');

        traceOrganicBlob(washCtx, d.x, d.y, r * 1.12, d.rotation, d.lobeFactors);
        washCtx.fillStyle = grad;
        washCtx.fill();

        // 2. Project overlapping drops onto low-res mask canvas at ~30fps
        const pad = r * 1.25;
        if (
          d.x + pad >= offsetX &&
          d.x - pad <= offsetX + headW &&
          d.y + pad >= offsetY &&
          d.y - pad <= offsetY + headH
        ) {
          touchesHeadline = true;
          if (shouldUpdateMask) {
            const maskGrad = maskCtx.createRadialGradient(d.x, d.y, r * 0.15, d.x, d.y, r * 1.05);
            maskGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, alpha * 1.25).toFixed(3)})`);
            maskGrad.addColorStop(0.75, `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`);
            maskGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

            traceOrganicBlob(maskCtx, d.x, d.y, r * 1.02, d.rotation, d.lobeFactors);
            maskCtx.fillStyle = maskGrad;
            maskCtx.fill();
          }
        }
      }

      if (drops.length > 0) {
        if (shouldUpdateMask) {
          lastMaskUpdateAt = now;
          if (touchesHeadline) {
            const maskUrl = `url(${maskCanvas.toDataURL('image/png')})`;
            invertedEl.style.opacity = '1';
            invertedEl.style.maskImage = maskUrl;
            invertedEl.style.webkitMaskImage = maskUrl;
          } else {
            clearMask();
          }
        }
        rafId = requestAnimationFrame(tick);
      } else {
        clearMask();
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e) => {
      if (e.pointerType === 'touch') return;
      if (performance.now() < scrollingUntil) return;

      const rect = zone.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        lastX = -999;
        lastY = -999;
        return;
      }

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const dx = lastX === -999 ? 0 : x - lastX;
      const dy = lastY === -999 ? 0 : y - lastY;
      const dist = Math.hypot(dx, dy);

      if (lastX === -999 || dist >= 11) {
        drops.push(createOrganicDrop(x, y, dx, dy, false));
        if (dist >= 22 || Math.random() < 0.4) {
          drops.push(createOrganicDrop(x, y, dx, dy, true));
        }
        if (drops.length > 70) {
          drops.splice(0, drops.length - 70);
        }
        lastX = x;
        lastY = y;
        ensureLoop();
      }
    };

    const handleLeave = () => {
      lastX = -999;
      lastY = -999;
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [lang]);

  const tagline = lang === 'en' ? (profileData.taglineEn || profileData.tagline) : profileData.tagline;

  return (
    <section id="home" className="hero-section" ref={sectionRef}>
      <div className="hero-ink-zone" ref={inkZoneRef}>
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-glow-2" aria-hidden="true" />

        <canvas
          ref={washCanvasRef}
          className="hero-ink-canvas"
          aria-hidden="true"
        />

        <div className="container hero-content">
          <div className="hero-pill hero-reveal-pill">
            <span className="hero-dot" aria-hidden="true" />
            <span>{t.hero.pill}</span>
          </div>

          <div className="hero-headline-wrap" ref={headlineWrapRef}>
            <h1 className="hero-headline hero-headline-base">
              <span className="hero-line">
                <span className="hero-line-inner hero-line-1">{t.hero.line1}</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner hero-line-2">
                  <span className="editorial-italic">{t.hero.line2Italic}</span> {t.hero.line2Rest}
                </span>
              </span>
            </h1>

            <div
              ref={invertedRef}
              className="hero-headline hero-headline-inverted"
              aria-hidden="true"
            >
              <span className="hero-line">
                <span className="hero-line-inner hero-line-1">{t.hero.line1}</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner hero-line-2">
                  <span className="editorial-italic-inverted">{t.hero.line2Italic}</span> {t.hero.line2Rest}
                </span>
              </span>
            </div>
          </div>

          <p className="hero-tagline">
            {tagline}
          </p>

          <div className="hero-actions">
            <a
              href="#showcase"
              className="btn-primary-hero"
              data-cursor="pointer"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="btn-secondary-hero"
              data-cursor="pointer"
            >
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero-editorial-footer">
          <div className="hero-meta-item">
            <span className="hero-meta-label">{t.hero.metaLabel}</span>
            <span className="hero-meta-val">{t.hero.metaVal}</span>
          </div>
          <a href="#showcase" className="hero-scroll-cue" data-cursor="pointer">
            <span>{t.hero.scrollCue(projectsData.length)}</span>
            <span className="scroll-arrow-circle" aria-hidden="true">
              <ArrowDown size={14} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

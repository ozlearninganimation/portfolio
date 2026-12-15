import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import projectsData from '../data/projects.json';
import './HorizontalCarousel.css';

const DEFAULT_FEATURED = projectsData.filter((p) => p.featured);
const COUNT = DEFAULT_FEATURED.length;

export default function HorizontalCarousel({ projects = projectsData, onSelectProject }) {
  const { t } = useLanguage();
  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), [projects]);
  const loopedItems = useMemo(
    () =>
      [0, 1, 2].flatMap((copyIdx) =>
        featuredProjects.map((project, origIdx) => ({
          ...project,
          _copyIdx: copyIdx,
          _origIdx: origIdx,
          _renderKey: `${copyIdx}-${project.id}`,
        }))
      ),
    [featuredProjects]
  );
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const videoRefs = useRef({});

  const [activeRenderIdx, setActiveRenderIdx] = useState(COUNT);
  const [playingRenderIdx, setPlayingRenderIdx] = useState(-1);
  const [inView, setInView] = useState(true);
  const activeLogicalIdxRef = useRef(0);

  // Cached layout geometry (eliminates per-frame getBoundingClientRect layout thrashing)
  const cardCentersRef = useRef([]);
  const trackWidthRef = useRef(1200);
  const cycleWidthRef = useRef(0);

  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartTargetRef = useRef(0);
  const draggedDistanceRef = useRef(0);
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const smoothedVelRef = useRef(0);
  const nativeVelRef = useRef(0);
  const prevNativeScrollRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const rafIdRef = useRef(null);
  const wheelSnapTimerRef = useRef(null);
  const startLoopRef = useRef(() => {});

  const activeIndex = ((activeRenderIdx % COUNT) + COUNT) % COUNT;
  const activeItem = featuredProjects[activeIndex] || featuredProjects[0];

  // Pause centered preview video when showcase is offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play ONLY the centered card's pre-warmed video; keep side neighbors paused & buffered
  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([idxStr, vid]) => {
      if (!vid) return;
      const idx = Number(idxStr);
      if (inView && idx === activeRenderIdx) {
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else if (!vid.paused) {
        vid.pause();
      }
    });
  }, [activeRenderIdx, inView]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || COUNT === 0) return;

    const measureGeometry = () => {
      trackWidthRef.current = track.clientWidth;
      cardCentersRef.current = cardRefs.current.map((card) =>
        card ? card.offsetLeft + card.offsetWidth / 2 : 0
      );
      const c0 = cardCentersRef.current[0] || 0;
      const cN = cardCentersRef.current[COUNT] || 0;
      if (cN > c0) {
        cycleWidthRef.current = cN - c0;
      }
    };

    const getCardCenterScroll = (renderIdx) => {
      const mid = cardCentersRef.current[renderIdx] || 0;
      return mid - trackWidthRef.current / 2;
    };

    // Pure math 3D kinetic card transforms — ZERO DOM reads inside RAF!
    const updateCardsAndActive = (vel) => {
      const halfW = trackWidthRef.current / 2;
      const centerX = currentScrollRef.current + halfW;
      const rotY = Math.max(-15.5, Math.min(15.5, -vel * 0.12));
      const skewX = Math.max(-3.2, Math.min(3.2, -vel * 0.025));
      const rotZ = Math.max(-1.6, Math.min(1.6, -vel * 0.012));
      const falloff = Math.max(320, trackWidthRef.current * 0.52);
      const visibleCutoff = trackWidthRef.current * 1.15;

      let closestIdx = COUNT;
      let closestDist = Infinity;

      const centers = cardCentersRef.current;
      for (let i = 0; i < centers.length; i++) {
        const dist = Math.abs(centers[i] - centerX);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
        const card = cardRefs.current[i];
        if (!card || dist > visibleCutoff) continue;

        const norm = Math.min(1, dist / falloff);
        const scale = 1.03 - norm * 0.11;
        card.style.transform =
          `perspective(900px) rotateY(${rotY.toFixed(2)}deg) skewX(${skewX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }

      activeLogicalIdxRef.current = ((closestIdx % COUNT) + COUNT) % COUNT;
      setActiveRenderIdx((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const wrapIfNeeded = () => {
      const cycle = cycleWidthRef.current;
      if (!cycle || cycle <= 0) return;

      const minEdge = cycle * 0.5;
      const maxEdge = cycle * 1.5;

      if (currentScrollRef.current < minEdge) {
        currentScrollRef.current += cycle;
        targetScrollRef.current += cycle;
        dragStartTargetRef.current += cycle;
        prevNativeScrollRef.current += cycle;
        track.scrollLeft = currentScrollRef.current;
      } else if (currentScrollRef.current > maxEdge) {
        currentScrollRef.current -= cycle;
        targetScrollRef.current -= cycle;
        dragStartTargetRef.current -= cycle;
        prevNativeScrollRef.current -= cycle;
        track.scrollLeft = currentScrollRef.current;
      }
    };

    const tick = () => {
      let rawVel = 0;

      if (isAnimatingRef.current || isDraggingRef.current) {
        const diff = targetScrollRef.current - currentScrollRef.current;
        currentScrollRef.current += diff * 0.13;
        track.scrollLeft = currentScrollRef.current;
        prevNativeScrollRef.current = currentScrollRef.current;
        wrapIfNeeded();
        rawVel = diff;

        if (!isDraggingRef.current && Math.abs(diff) < 0.4) {
          currentScrollRef.current = targetScrollRef.current;
          track.scrollLeft = currentScrollRef.current;
          prevNativeScrollRef.current = currentScrollRef.current;
          wrapIfNeeded();
          isAnimatingRef.current = false;
          rawVel = 0;
        }
      } else {
        // Elastic decay for touch/trackpad native swipe velocity
        rawVel = nativeVelRef.current;
        nativeVelRef.current *= 0.82;
        if (Math.abs(nativeVelRef.current) < 0.25) nativeVelRef.current = 0;
      }

      // Smooth spring-like damping on tilt velocity so cards lean & rebound organically
      smoothedVelRef.current += (rawVel - smoothedVelRef.current) * 0.22;
      if (!isAnimatingRef.current && !isDraggingRef.current && Math.abs(smoothedVelRef.current) < 0.35 && nativeVelRef.current === 0) {
        smoothedVelRef.current = 0;
        updateCardsAndActive(0);
        rafIdRef.current = null;
        return;
      }

      updateCardsAndActive(smoothedVelRef.current);
      rafIdRef.current = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };
    startLoopRef.current = ensureLoop;

    const snapTargetToNearestCard = () => {
      const targetCenterX = targetScrollRef.current + trackWidthRef.current / 2;
      let bestIdx = COUNT;
      let bestDist = Infinity;

      const centers = cardCentersRef.current;
      for (let i = 0; i < centers.length; i++) {
        const d = Math.abs(centers[i] - targetCenterX);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }

      targetScrollRef.current = getCardCenterScroll(bestIdx);
      isAnimatingRef.current = true;
      ensureLoop();
    };

    // Initial center on Set 1, Item 0
    measureGeometry();
    const initialScroll = getCardCenterScroll(COUNT);
    track.scrollLeft = initialScroll;
    currentScrollRef.current = initialScroll;
    targetScrollRef.current = initialScroll;
    prevNativeScrollRef.current = initialScroll;
    updateCardsAndActive(0);

    const onNativeScroll = () => {
      if (!isAnimatingRef.current && !isDraggingRef.current) {
        const nextLeft = track.scrollLeft;
        const delta = nextLeft - prevNativeScrollRef.current;
        prevNativeScrollRef.current = nextLeft;
        currentScrollRef.current = nextLeft;
        targetScrollRef.current = nextLeft;
        wrapIfNeeded();
        nativeVelRef.current = Math.max(-180, Math.min(180, delta * 3.8));
        ensureLoop();
      }
    };

    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        let delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        // Normalize Firefox DOM_DELTA_LINE (1) and DOM_DELTA_PAGE (2) to pixels
        if (e.deltaMode === 1) delta *= 32;
        else if (e.deltaMode === 2) delta *= trackWidthRef.current;

        targetScrollRef.current += delta * 1.15;
        isAnimatingRef.current = true;
        ensureLoop();

        if (wheelSnapTimerRef.current) clearTimeout(wheelSnapTimerRef.current);
        wheelSnapTimerRef.current = setTimeout(snapTargetToNearestCard, 180);
      }
    };

    const onResize = () => {
      measureGeometry();
      const centered = getCardCenterScroll(COUNT + activeLogicalIdxRef.current);
      track.scrollLeft = centered;
      currentScrollRef.current = centered;
      targetScrollRef.current = centered;
      updateCardsAndActive(0);
    };

    track.addEventListener('scroll', onNativeScroll, { passive: true });
    track.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      track.removeEventListener('scroll', onNativeScroll);
      track.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      if (wheelSnapTimerRef.current) clearTimeout(wheelSnapTimerRef.current);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const stepCarousel = (dir) => {
    const track = trackRef.current;
    if (!track) return;

    const targetCenterX = targetScrollRef.current + trackWidthRef.current / 2;
    let nearestIdx = activeRenderIdx;
    let bestDist = Infinity;
    const centers = cardCentersRef.current;
    for (let i = 0; i < centers.length; i++) {
      const d = Math.abs(centers[i] - targetCenterX);
      if (d < bestDist) {
        bestDist = d;
        nearestIdx = i;
      }
    }

    const nextIdx = Math.max(0, Math.min(loopedItems.length - 1, nearestIdx + dir));
    currentScrollRef.current = track.scrollLeft;
    targetScrollRef.current = (centers[nextIdx] || 0) - trackWidthRef.current / 2;
    isAnimatingRef.current = true;
    startLoopRef.current();
  };

  const handleMouseDown = (e) => {
    if (!trackRef.current) return;
    isDraggingRef.current = true;
    isAnimatingRef.current = true;
    draggedDistanceRef.current = 0;
    dragStartXRef.current = e.pageX;
    currentScrollRef.current = trackRef.current.scrollLeft;
    dragStartTargetRef.current = trackRef.current.scrollLeft;
    targetScrollRef.current = trackRef.current.scrollLeft;
    startLoopRef.current();
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    e.preventDefault();
    const dx = e.pageX - dragStartXRef.current;
    draggedDistanceRef.current = Math.max(draggedDistanceRef.current, Math.abs(dx));
    targetScrollRef.current = dragStartTargetRef.current - dx * 1.4;
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const projectedCenter = targetScrollRef.current + trackWidthRef.current / 2;
    let bestIdx = activeRenderIdx;
    let bestDist = Infinity;
    const centers = cardCentersRef.current;
    for (let i = 0; i < centers.length; i++) {
      const d = Math.abs(centers[i] - projectedCenter);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    targetScrollRef.current = (centers[bestIdx] || 0) - trackWidthRef.current / 2;
    isAnimatingRef.current = true;
    startLoopRef.current();
  };

  const handleCardClick = (item, renderIdx) => {
    if (draggedDistanceRef.current > 8) return;

    if (renderIdx !== activeRenderIdx && trackRef.current) {
      currentScrollRef.current = trackRef.current.scrollLeft;
      targetScrollRef.current = (cardCentersRef.current[renderIdx] || 0) - trackWidthRef.current / 2;
      isAnimatingRef.current = true;
      startLoopRef.current();
      return;
    }

    onSelectProject(item);
  };

  const progressScale = (activeIndex + 1) / COUNT;

  return (
    <section id="showcase" className="carousel-section" ref={sectionRef}>
      <div className="container">
        <div className="carousel-header">
          <div>
            <span className="section-tag">{t.showcase.tag}</span>
            <h2 className="section-title">
              {t.showcase.titleStart} <span className="editorial-italic">{t.showcase.titleItalic}</span>
            </h2>
          </div>

          <div className="showcase-controls">
            <div className="odometer-wrap" aria-live="polite" aria-label={t.showcase.counterAria(activeIndex + 1, COUNT)}>
              <div className="odometer-window">
                <div
                  className="odometer-reel"
                  style={{ transform: `translateY(-${activeIndex * 2.1}rem)` }}
                >
                  {featuredProjects.map((p, idx) => (
                    <span key={p.id} className="odometer-digit">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  ))}
                </div>
              </div>
              <span className="odometer-sep">/</span>
              <span className="odometer-total">{String(COUNT).padStart(2, '0')}</span>
            </div>

            <div className="showcase-nav-btns">
              <button
                type="button"
                className="showcase-arrow-btn"
                onClick={() => stepCarousel(-1)}
                aria-label={t.showcase.prevAria}
                data-cursor="pointer"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="showcase-arrow-btn"
                onClick={() => stepCarousel(1)}
                aria-label={t.showcase.nextAria}
                data-cursor="pointer"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="carousel-track-wrapper"
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        data-cursor="drag"
      >
        <div className="carousel-track">
          {loopedItems.map((item, renderIdx) => {
            const isCenter = renderIdx === activeRenderIdx;
            const isNearCenter = Math.abs(renderIdx - activeRenderIdx) <= 1;
            return (
              <article
                key={item._renderKey}
                ref={(el) => { cardRefs.current[renderIdx] = el; }}
                className={`carousel-card ${isCenter ? 'is-active' : 'is-side'}`}
                onClick={() => handleCardClick(item, renderIdx)}
                data-cursor={isCenter ? 'play' : 'view'}
              >
                <div className="carousel-media">
                  <img
                    src={item.hoverPreview}
                    alt={item.title}
                    className="carousel-card-img"
                    draggable="false"
                    loading={item._copyIdx === 1 ? 'eager' : 'lazy'}
                  />
                  {isNearCenter && item.previewVideo && (
                    <video
                      ref={(el) => {
                        if (el) videoRefs.current[renderIdx] = el;
                        else delete videoRefs.current[renderIdx];
                      }}
                      src={item.previewVideo}
                      poster={item.hoverPreview}
                      className={`carousel-card-video ${inView && isCenter && playingRenderIdx === renderIdx ? 'is-playing' : ''}`}
                      onPlaying={() => setPlayingRenderIdx(renderIdx)}
                      onPause={() => setPlayingRenderIdx((prev) => (prev === renderIdx ? -1 : prev))}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  )}
                  <div className="carousel-badge-top">
                    <span className="carousel-index">{String(item._origIdx + 1).padStart(2, '0')}</span>
                    <span className="carousel-cat-pill">{item.category}</span>
                  </div>
                  <div className="carousel-play-hint" aria-hidden="true">
                    <Play size={16} fill="currentColor" />
                  </div>
                </div>

                <div className="carousel-caption">
                  <div className="carousel-caption-top">
                    <span className="carousel-client">{item.client || item.category}</span>
                    <span className="carousel-year">{item.year}</span>
                  </div>
                  <h3 className="carousel-card-title">{item.title}</h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="container">
        <div className="showcase-footer-bar">
          <div className="showcase-progress-track" aria-hidden="true">
            <div
              className="showcase-progress-fill"
              style={{ transform: `scaleX(${progressScale})` }}
            />
          </div>

          {activeItem && (
            <button
              type="button"
              className="showcase-open-active"
              onClick={() => onSelectProject(activeItem)}
              data-cursor="pointer"
            >
              <span>{t.showcase.openPrefix} {activeItem.title}</span>
              <ArrowUpRight size={15} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

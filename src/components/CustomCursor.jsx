import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './CustomCursor.css';

export default function CustomCursor() {
  const { t } = useLanguage();
  const dotRef = useRef(null);
  const circleRef = useRef(null);
  const tailRef = useRef(null);

  const mouse = useRef({ x: -100, y: -100 });
  const circle = useRef({ x: -100, y: -100 });
  const tail = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  const [cursorState, setCursorState] = useState('default');
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(any-pointer: fine)').matches;
    if (!hasFinePointer) return;
    setIsEnabled(true);

    let rafId = null;

    const tick = () => {
      const cdx = mouse.current.x - circle.current.x;
      const cdy = mouse.current.y - circle.current.y;
      const tdx = mouse.current.x - tail.current.x;
      const tdy = mouse.current.y - tail.current.y;

      circle.current.x += cdx * 0.2;
      circle.current.y += cdy * 0.2;
      tail.current.x += tdx * 0.14;
      tail.current.y += tdy * 0.14;

      if (circleRef.current) {
        circleRef.current.style.transform = `translate3d(${circle.current.x.toFixed(1)}px, ${circle.current.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (tailRef.current) {
        tailRef.current.style.transform = `translate3d(${(tail.current.x + 16).toFixed(1)}px, ${(tail.current.y + 18).toFixed(1)}px, 0)`;
      }

      // Auto-sleep RAF when cursor is stationary (0% CPU during scroll!)
      if (
        Math.abs(cdx) < 0.2 &&
        Math.abs(cdy) < 0.2 &&
        Math.abs(tdx) < 0.2 &&
        Math.abs(tdy) < 0.2
      ) {
        circle.current.x = mouse.current.x;
        circle.current.y = mouse.current.y;
        tail.current.x = mouse.current.x;
        tail.current.y = mouse.current.y;
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      if (!visibleRef.current) {
        visibleRef.current = true;
        circle.current.x = e.clientX;
        circle.current.y = e.clientY;
        tail.current.x = e.clientX;
        tail.current.y = e.clientY;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (circleRef.current) circleRef.current.style.opacity = '1';
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      ensureLoop();

      const target = e.target.closest('[data-cursor]');
      if (target) {
        const mode = target.getAttribute('data-cursor');
        setCursorState((prev) => (prev === mode ? prev : mode));
      } else {
        setCursorState((prev) => (prev === 'default' ? prev : 'default'));
      }
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (circleRef.current) circleRef.current.style.opacity = '0';
      setCursorState('default');
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isEnabled) return null;

  const isProjectHover = cursorState === 'play' || cursorState === 'view';

  let circleClass = 'custom-cursor-circle';
  if (isProjectHover) circleClass += ' hovered-project';
  else if (cursorState === 'drag') circleClass += ' hovered-drag';
  else if (cursorState !== 'default') circleClass += ' hovered';

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={circleRef} className={circleClass} aria-hidden="true">
        {cursorState === 'drag' && <span className="cursor-text">{t.cursor.drag}</span>}
      </div>
      <div
        ref={tailRef}
        className={`custom-cursor-tail ${isProjectHover ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        <span className="cursor-tail-pill">{t.cursor.viewProject}</span>
      </div>
    </>
  );
}

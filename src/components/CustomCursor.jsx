import React, { useEffect, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [circlePos, setCirclePos] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState('default'); // 'default', 'hovered', 'play', 'drag', 'view'
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    let animationFrameId;

    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });

      // Detect hover targets
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const mode = target.getAttribute('data-cursor');
        setCursorState(mode);
        if (mode === 'play') setCursorText('PLAY');
        else if (mode === 'drag') setCursorText('DRAG');
        else if (mode === 'view') setCursorText('VIEW');
        else if (mode === 'pointer') setCursorText('');
        else setCursorText(mode.toUpperCase());
      } else {
        setCursorState('default');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    // Smooth trailing interpolation for cursor circle
    const followMouse = () => {
      setCirclePos((prev) => {
        const dx = pos.x - prev.x;
        const dy = pos.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15
        };
      });
      animationFrameId = requestAnimationFrame(followMouse);
    };

    animationFrameId = requestAnimationFrame(followMouse);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [pos.x, pos.y]);

  let circleClass = 'custom-cursor-circle';
  if (cursorState === 'play') circleClass += ' hovered-play';
  else if (cursorState === 'drag') circleClass += ' hovered-drag';
  else if (cursorState !== 'default') circleClass += ' hovered';

  return (
    <>
      <div 
        className="custom-cursor-dot" 
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }} 
      />
      <div 
        className={circleClass} 
        style={{ left: `${circlePos.x}px`, top: `${circlePos.y}px` }}
      >
        {cursorText && <span className="cursor-text">{cursorText}</span>}
      </div>
    </>
  );
}

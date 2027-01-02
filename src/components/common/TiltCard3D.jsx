import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * TiltCard3D — Subtle, architectural 3D perspective card on desktop pointer hover.
 * Automatically stays grounded and touch-friendly on mobile and reduced-motion setups.
 */
export function TiltCard3D({ children, className = '', maxTilt = 2.4 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [transform, setTransform] = useState('perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = (e) => {
    if (reduced || !ref.current) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - y) * (maxTilt * 2);
    setTransform(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`
    );
  };

  const handleEnter = () => {
    if (reduced) return;
    if (window.matchMedia('(hover: none)').matches) return;
    setIsHovered(true);
  };

  const handleLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: reduced ? undefined : transform,
        transformStyle: 'preserve-3d',
        transition: isHovered
          ? 'transform 140ms ease-out, box-shadow 260ms ease, border-color 260ms ease'
          : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease, border-color 260ms ease',
      }}
      className={`card-3d ${className}`}
    >
      {children}
    </div>
  );
}

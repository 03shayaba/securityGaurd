import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WingDivider({ className = '', tone = 'light' }) {
  const strokeMain = tone === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(11,64,11,0.14)';
  const strokeAccent = '#F02A0A';

  return (
    <div className={`w-full flex items-center gap-3 overflow-hidden ${className}`} aria-hidden="true">
      <svg width="56" height="14" viewBox="0 0 56 14" fill="none" className="shrink-0">
        <path d="M1 12C14 5 30 2 54 1" stroke={strokeMain} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 13C19 8 32 5 46 4" stroke={strokeAccent} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <div className="h-px flex-1" style={{ backgroundColor: strokeMain }} />
    </div>
  );
}

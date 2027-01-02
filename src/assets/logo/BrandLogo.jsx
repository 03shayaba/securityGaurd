import React from 'react';
import logoImg from '@/assets/logo/ncr-logo.jpeg';

/**
 * BrandLogo — Displays the original NCR Guarding Solutions logo
 * without distorting or modifying its aspect ratio or artwork.
 */
export function BrandLogo({ className = '', compact = false, onLight = true, size = 'header' }) {
  const heightClass =
    size === 'footer'
      ? 'h-12 sm:h-[72px]'
      : size === 'drawer'
      ? 'h-12'
      : compact
      ? 'h-12 sm:h-[54px]'
      : 'h-14 sm:h-[64px]';

  if (!onLight) {
    return (
      <div
        className={`inline-flex items-center bg-[#F6F7F1] px-2.5 py-1.5 rounded-lg shrink-0 ${className}`}
      >
        <img
          src={logoImg}
          alt="NCR Guarding Solutions"
          className={`${heightClass} w-auto object-contain select-none`}
          draggable={false}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src={logoImg}
        alt="NCR Guarding Solutions"
        className={`${heightClass} w-auto object-contain mix-blend-multiply brightness-[1.06] contrast-[1.08] select-none`}
        draggable={false}
      />
    </div>
  );
}

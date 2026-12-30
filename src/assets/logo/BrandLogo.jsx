import React from 'react';

/**
 * BrandLogo — Vector representation of the NCR Guarding Solutions emblem
 * (red and green flying bird + bold green typography).
 *
 * To replace with the original supplied logo file later, place the PNG/SVG
 * in `src/assets/logo/` and swap the JSX below with an `<img src={logoFile} ... />`.
 */
export function BrandLogo({ className = '', compact = false, onLight = true }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 38 : 44}
        height={compact ? 34 : 38}
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Lower sweeping green wing */}
        <path
          d="M4 39C14 23 31 11 58 5C47 16 37 26 26 34C37 29 48 24 60 22C47 33 32 43 13 48L4 39Z"
          fill="#0B400B"
        />
        {/* Secondary emerald feather accent */}
        <path
          d="M15 44C26 36 39 29 53 26C43 34 31 41 18 46L15 44Z"
          fill="#176338"
        />
        {/* Upper soaring crimson wing */}
        <path
          d="M6 34C17 19 33 9 56 4C44 13 31 21 19 29C14 32 10 34 6 34Z"
          fill="#F02A0A"
        />
        {/* Bird crest highlight */}
        <path
          d="M27 17C36 12 45 8 56 4C49 10 41 15 33 19L27 17Z"
          fill="#C21F06"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-tight ${
            compact ? 'text-[17px]' : 'text-[20px]'
          } ${onLight ? 'text-brand-green' : 'text-white'}`}
        >
          NCR <span className={onLight ? 'text-brand-red-dark' : 'text-brand-red'}>GUARDING</span>
        </span>
        <span
          className={`font-heading font-bold uppercase tracking-[0.22em] ${
            compact ? 'text-[9.5px] mt-0.5' : 'text-[10.5px] mt-1'
          } ${onLight ? 'text-brand-secondary' : 'text-sage'}`}
        >
          Solutions
        </span>
      </div>
    </div>
  );
}

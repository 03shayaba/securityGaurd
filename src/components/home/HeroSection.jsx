import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { IMAGES } from '@/data/images';
import { COMPANY } from '@/data/company';

const HERO_SLIDES = [
  {
    index: '01',
    theme: 'Security Guarding',
    shortTheme: 'Security',
    eyebrow: 'SECURITY & FACILITY MANAGEMENT',
    headingTop: 'Guarding Your',
    headingMid: 'Peace of Mind,',
    headingAccent: '24/7.',
    description:
      'Trained, verified security guards and facility staff across Delhi NCR, Jaipur and Agra.',
    image: IMAGES.heroGuard,
    imageAlt: 'Professional Indian security guard outside a modern corporate business park',
    ctaPrimary: { label: 'Request a Free Quote', to: '/get-quote' },
    ctaSecondary: { label: 'Explore Services', to: '/services' },
  },
  {
    index: '02',
    theme: 'Facility Management',
    shortTheme: 'Facility',
    eyebrow: 'HOUSEKEEPING & WORKPLACE CARE',
    headingTop: 'Spotless Spaces,',
    headingMid: 'Disciplined Care,',
    headingAccent: 'Every Day.',
    description:
      'Housekeeping, pantry attendants with 30-minute substitute guarantee, facade cleaning and staffing.',
    image: IMAGES.heroFacility,
    imageAlt: 'Uniformed facility management staff in a modern Indian corporate lobby',
    ctaPrimary: { label: 'Request a Free Quote', to: '/get-quote' },
    ctaSecondary: { label: 'Housekeeping', to: '/housekeeping' },
  },
  {
    index: '03',
    theme: 'Event Security',
    shortTheme: 'Events',
    eyebrow: 'EXHIBITIONS & CONFERENCES',
    headingTop: 'Calm Oversight',
    headingMid: 'For Every',
    headingAccent: 'Gathering.',
    description:
      'Entry screening, bouncers, lady guards, ticket collectors, parking attendants and traffic marshals.',
    image: IMAGES.heroEvent,
    imageAlt: 'Corporate event security personnel managing an exhibition entrance',
    ctaPrimary: { label: 'Plan Event Coverage', to: '/get-quote' },
    ctaSecondary: { label: 'Event Details', to: '/services/event-security' },
  },
];

const EDITORIAL_STATS = [
  { metric: '2022', label: 'Established', sub: 'Corporate guarding' },
  { metric: '07', label: 'Branch Locations', sub: 'NCR, Jaipur & Agra' },
  { metric: 'Verified', label: 'Personnel', sub: 'Police & medical checks' },
  { metric: 'Udyam', label: 'MSME Registered', sub: 'ISO & statutory aligned' },
];

export function HeroSection() {
  const [active, setActive] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setActive((i) => (i + 1) % HERO_SLIDES.length);
      } else {
        setActive((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    touchStartX.current = null;
  };

  const slide = HERO_SLIDES[active];

  return (
    <section className="relative bg-brand-forest text-white overflow-hidden">
      {/* MOBILE (< md): Full-bleed portrait hero with bottom gradient matching reference */}
      <div
        className="md:hidden relative h-[500px] sm:h-[560px] w-full overflow-hidden bg-brand-forest"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={`mob-${slide.index}`}
            src={slide.image}
            alt={slide.imageAlt}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.45 }}
            fetchPriority={active === 0 ? 'high' : 'auto'}
            className="absolute inset-0 w-full h-full object-cover object-[70%_12%]"
          />
        </AnimatePresence>

        {/* Smooth bottom dark forest-green scrim — keeps upper photo & face 100% clear */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,43,25,0) 0%, rgba(6,43,25,0) 44%, rgba(6,43,25,0.68) 64%, rgba(6,43,25,0.95) 82%, rgba(6,43,25,1) 100%)',
          }}
        />

        <div className="relative h-full flex flex-col justify-end px-5 sm:px-8 pb-6 sm:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`mob-copy-${slide.index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="font-heading font-extrabold text-white text-[1.95rem] sm:text-4xl leading-[1.08] tracking-[-0.025em]">
                {slide.headingTop} {slide.headingMid}{' '}
                <span className="text-brand-red">{slide.headingAccent}</span>
              </h1>
              <p className="mt-2.5 text-[14px] sm:text-base text-sage/90 leading-snug max-w-md">
                {slide.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <Link
                  to={slide.ctaPrimary.to}
                  className="group inline-flex items-center justify-center gap-1.5 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-[13px] sm:text-sm px-4 py-2.5 rounded-md transition-colors min-h-[42px] whitespace-nowrap"
                >
                  {slide.ctaPrimary.label}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to={slide.ctaSecondary.to}
                  className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-white border-b border-white/40 hover:border-white pb-0.5 transition-colors whitespace-nowrap"
                >
                  {slide.ctaSecondary.label}
                  <ArrowRight className="w-3.5 h-3.5 text-brand-red" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* DESKTOP (>= md): Cinematic full-bleed left-copy / right-vivid-photo hero */}
      <div className="hidden md:flex relative min-h-[660px] lg:min-h-[700px] items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${slide.index}`}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              fetchPriority={active === 0 ? 'high' : 'auto'}
              className="w-full h-full object-cover object-[70%_18%]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(6,43,25,0.90) 0%, rgba(6,43,25,0.72) 28%, rgba(6,43,25,0.22) 50%, rgba(6,43,25,0) 64%)',
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Content Container */}
        <div className="relative w-full max-w-site mx-auto px-8 lg:px-10 py-16 lg:py-20">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slide.index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] text-sage/75 mb-5">
                  {slide.eyebrow}
                </p>

                <h1 className="font-heading font-extrabold text-white text-[3.5rem] lg:text-[4.6rem] leading-[1.03] tracking-[-0.03em]">
                  {slide.headingTop}{' '}
                  <span className="block">{slide.headingMid}</span>{' '}
                  <span className="text-brand-red">{slide.headingAccent}</span>
                </h1>

                <p className="mt-6 text-lg lg:text-[1.15rem] text-sage/90 leading-relaxed max-w-xl">
                  {slide.description}
                </p>

                {/* Primary Button + Clean Editorial Text Link */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    to={slide.ctaPrimary.to}
                    className="group inline-flex items-center justify-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-[15px] px-6 py-3.5 rounded-md transition-colors min-h-[44px]"
                  >
                    {slide.ctaPrimary.label}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={slide.ctaSecondary.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 hover:border-white pb-0.5 transition-colors"
                  >
                    {slide.ctaSecondary.label}
                    <ArrowRight className="w-3.5 h-3.5 text-brand-red" />
                  </Link>
                </div>

                {/* Desktop quick-call line */}
                <div className="flex mt-6 items-center gap-4 text-sm text-sage/80">
                  <a
                    href={COMPANY.phones[0].href}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors font-medium"
                  >
                    <Phone className="w-4 h-4 text-brand-red" />
                    <span>{COMPANY.phones[0].display}</span>
                  </a>
                  <span className="text-white/25">·</span>
                  <span className="text-[11px] uppercase tracking-widest text-sage/65">
                    Delhi NCR · Jaipur · Agra
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* SECTION 02 — CLEAN TYPOGRAPHIC TRUST STRIP (2×2 mobile, 4×1 desktop, crisp white contrast) */}
      <div id="trust-strip" className="bg-white text-brand-forest border-b border-line">
        <div className="max-w-site mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {EDITORIAL_STATS.map((item, idx) => {
              const borderClasses = [
                idx % 2 === 0 ? 'border-r border-line' : '',
                idx < 2 ? 'border-b lg:border-b-0 border-line' : '',
                idx < 3 ? 'lg:border-r lg:border-line' : 'lg:border-r-0',
              ].join(' ');

              return (
                <div
                  key={item.label}
                  className={`py-4 px-3 sm:py-5 sm:px-6 lg:py-6 first:lg:pl-0 last:lg:pr-0 ${borderClasses}`}
                >
                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-brand-forest tracking-tight leading-none">
                    {item.metric}
                  </div>
                  <div className="font-heading font-bold text-[12px] sm:text-sm text-charcoal mt-1.5 leading-snug">
                    {item.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-muted mt-0.5 leading-snug">
                    {item.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

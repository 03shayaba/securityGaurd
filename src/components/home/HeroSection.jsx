import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  ShieldCheck,
  Award,
  ArrowDown,
} from 'lucide-react';
import { IMAGES } from '@/data/images';
import { COMPANY } from '@/data/company';

const HERO_SLIDES = [
  {
    index: '01',
    theme: 'Security Guarding',
    eyebrow: 'SECURITY & FACILITY MANAGEMENT',
    headingTop: 'Guarding Your',
    headingMid: 'Peace of Mind,',
    headingAccent: '24/7.',
    description:
      'Professional security guards, housekeeping and facility management services across Delhi NCR, Jaipur and Agra.',
    image: IMAGES.heroGuard,
    imageAlt: 'Professional Indian security guard outside a modern corporate business park',
    ctaPrimary: { label: 'Request a Free Quote', to: '/get-quote' },
    ctaSecondary: { label: 'Explore Our Services', to: '/services' },
  },
  {
    index: '02',
    theme: 'Facility Management',
    eyebrow: 'HOUSEKEEPING & WORKPLACE CARE',
    headingTop: 'Spotless Spaces,',
    headingMid: 'Disciplined Care,',
    headingAccent: 'Every Day.',
    description:
      'Structured housekeeping, pantry attendants with 30-minute substitute guarantee, facade cleaning and maintenance staffing.',
    image: IMAGES.heroFacility,
    imageAlt: 'Uniformed facility management staff in a modern Indian corporate lobby',
    ctaPrimary: { label: 'Request a Free Quote', to: '/get-quote' },
    ctaSecondary: { label: 'Housekeeping Services', to: '/housekeeping' },
  },
  {
    index: '03',
    theme: 'Event Security',
    eyebrow: 'EXHIBITIONS, CONFERENCES & VENUES',
    headingTop: 'Calm Oversight',
    headingMid: 'For Every',
    headingAccent: 'Gathering.',
    description:
      'Coordinated entry screening, bouncers, lady guards, ticket collectors, parking attendants and traffic marshals.',
    image: IMAGES.heroEvent,
    imageAlt: 'Corporate event security personnel managing an exhibition entrance',
    ctaPrimary: { label: 'Plan Event Coverage', to: '/get-quote' },
    ctaSecondary: { label: 'Event Security Details', to: '/services/event-security' },
  },
];

const TRUST_ICONS = [Calendar, MapPin, ShieldCheck, Award];

export function HeroSection() {
  const [active, setActive] = useState(0);
  const slide = HERO_SLIDES[active];

  const prev = () => setActive((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setActive((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section className="relative bg-brand-forest text-white overflow-hidden">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[600px] md:min-h-[660px] lg:min-h-[700px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.index}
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
              className="w-full h-full object-cover object-[72%_20%] sm:object-[68%_20%]"
            />
            {/* Directional dark forest-green overlay keeping the right subject vivid */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(96deg, rgba(6,43,25,0.95) 0%, rgba(6,43,25,0.88) 38%, rgba(6,43,25,0.48) 66%, rgba(6,43,25,0.18) 100%)',
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle custom wing-inspired line illustration */}
        <svg
          className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-[0.09] pointer-events-none"
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 310C120 190 230 110 385 60" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M70 345C155 225 265 145 395 100" stroke="#EDF4ED" strokeWidth="1.2" />
          <path d="M20 265C95 160 195 85 350 30" stroke="#F02A0A" strokeWidth="1.5" />
        </svg>

        <div className="relative w-full max-w-site mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-20 lg:py-20">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow text-sage/90 flex items-center gap-3 mb-5">
                  <span className="w-7 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
                  {slide.eyebrow}
                </p>

                <h1 className="display-hero text-white">
                  {slide.headingTop}
                  <br />
                  {slide.headingMid}
                  <br />
                  <span className="text-brand-red">{slide.headingAccent}</span>
                </h1>

                <p className="mt-6 text-base sm:text-lg text-sage/90 leading-relaxed max-w-xl">
                  {slide.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={slide.ctaPrimary.to}
                    className="group inline-flex items-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors min-h-[48px]"
                  >
                    {slide.ctaPrimary.label}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={slide.ctaSecondary.to}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors min-h-[48px]"
                  >
                    {slide.ctaSecondary.label}
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-sage/85">
                  <a
                    href={COMPANY.phones[0].href}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-red" />
                    <span>Call {COMPANY.phones[0].display}</span>
                  </a>
                  <span className="hidden sm:inline text-white/25">|</span>
                  <span className="text-xs uppercase tracking-widest text-sage/70">
                    Delhi NCR · Jaipur · Agra
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Hero Controls: Theme Switcher & Minimal Scroll Cue */}
          <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-6">
              {HERO_SLIDES.map((s, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={s.index}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`group text-left flex items-center gap-2.5 py-1.5 transition-colors ${
                      isCurrent ? 'text-white' : 'text-sage/60 hover:text-sage'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        isCurrent ? 'text-brand-red' : 'text-sage/50'
                      }`}
                    >
                      {s.index}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">{s.theme}</span>
                    {isCurrent && (
                      <motion.span
                        layoutId="hero-slide-bar"
                        className="w-6 h-0.5 bg-brand-red rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous hero slide"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next hero slide"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <a
                href="#trust-strip"
                className="hidden md:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-sage/70 hover:text-white ml-3 transition-colors"
              >
                Scroll <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 02 — CONNECTED TRUST STRIP */}
      <div id="trust-strip" className="bg-brand-green border-t border-white/10">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {COMPANY.trustHighlights.map((item, idx) => {
              const Icon = TRUST_ICONS[idx] || ShieldCheck;
              return (
                <div
                  key={item.label}
                  className="py-5 sm:py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white text-[15px] leading-tight">
                      {item.label}
                    </div>
                    <div className="text-xs text-sage/75 mt-0.5">{item.sub}</div>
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

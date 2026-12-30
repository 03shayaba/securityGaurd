import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { FEATURED_SERVICES } from '@/data/services';
import { Reveal } from '@/components/common/Reveal';

export function ServicesExplorer() {
  const [selected, setSelected] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(0);
  const current = FEATURED_SERVICES[selected];

  return (
    <section className="py-20 lg:py-28 bg-white border-y border-line">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Our Core Capabilities
            </p>
            <h2 className="display-h2 text-brand-forest">
              Integrated Security &amp;
              <br />
              Facility Solutions.
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-red-dark transition-colors shrink-0"
          >
            View All 24 Services
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Desktop Interactive Vertical Explorer — Open editorial layout (no card boxes) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-12 items-stretch">
          {/* Left Service Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-line border-y border-line">
            {FEATURED_SERVICES.map((svc, idx) => {
              const isActive = idx === selected;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => setSelected(idx)}
                  onMouseEnter={() => setSelected(idx)}
                  className={`relative group flex-1 flex items-center justify-between px-4 py-3.5 text-left transition-colors ${
                    isActive ? 'bg-sage/45' : 'hover:bg-ivory/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-active-bar"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-brand-green"
                    />
                  )}
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`text-xs font-bold tabular-nums tracking-wider shrink-0 w-6 ${
                        isActive ? 'text-brand-red-dark' : 'text-muted'
                      }`}
                    >
                      {svc.num}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block font-heading font-bold text-[15px] xl:text-base transition-colors truncate ${
                          isActive
                            ? 'text-brand-forest'
                            : 'text-charcoal group-hover:text-brand-green'
                        }`}
                      >
                        {svc.title}
                      </span>
                      <span className="block text-[11px] uppercase tracking-wider text-muted/80 mt-0.5">
                        {svc.category}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      isActive
                        ? 'bg-brand-green text-white'
                        : 'bg-transparent text-muted opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Open Editorial Preview */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="w-full flex flex-col justify-between"
              >
                <div className="relative h-[280px] xl:h-[310px] shrink-0 overflow-hidden rounded-panel bg-brand-forest">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover object-[center_18%]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(6,43,25,0.28) 0%, rgba(6,43,25,0.04) 55%, rgba(6,43,25,0.42) 100%)',
                    }}
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-brand-forest/85 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red" aria-hidden="true" />
                    {current.num} — {current.category}
                  </div>
                </div>

                <div className="pt-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-extrabold text-2xl xl:text-[28px] text-brand-forest">
                      {current.title}
                    </h3>
                    <p className="mt-2.5 text-sm xl:text-[15px] text-muted leading-relaxed max-w-2xl">
                      {current.shortDescription}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {current.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm text-charcoal"
                        >
                          <Check className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-line flex items-center justify-between gap-4">
                    <Link
                      to={current.customRoute || `/services/${current.slug}`}
                      className="group inline-flex items-center gap-2 bg-brand-green hover:bg-brand-forest text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors min-h-[44px]"
                    >
                      Explore Service
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      to={`/get-quote?service=${encodeURIComponent(current.title)}`}
                      className="text-sm font-semibold text-brand-red-dark hover:underline"
                    >
                      Request Quote →
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Accessible Accordion */}
        <div className="lg:hidden space-y-3">
          {FEATURED_SERVICES.map((svc, idx) => {
            const isOpen = mobileOpen === idx;
            return (
              <div
                key={svc.slug}
                className="border border-line rounded-card bg-ivory overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpen(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left bg-white min-h-[56px]"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-brand-red-dark tabular-nums">
                      {svc.num}
                    </span>
                    <span className="font-heading font-bold text-base text-brand-forest">
                      {svc.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-secondary transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-3 space-y-4">
                        <div className="rounded-lg overflow-hidden aspect-[16/10]">
                          <img
                            src={svc.image}
                            alt={svc.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-sm text-muted leading-relaxed">{svc.shortDescription}</p>
                        <ul className="space-y-2">
                          {svc.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-sm text-charcoal">
                              <Check className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to={svc.customRoute || `/services/${svc.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green"
                        >
                          Explore {svc.title} <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

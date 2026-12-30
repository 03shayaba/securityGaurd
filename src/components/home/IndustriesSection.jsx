import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { INDUSTRIES } from '@/data/industries';
import { Reveal } from '@/components/common/Reveal';

export function IndustriesSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-20 lg:py-28 bg-ivory relative overflow-hidden">
      <div className="absolute inset-0 wing-pattern-light opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Sectors We Protect
            </p>
            <h2 className="display-h2 text-brand-forest">Industries We Serve.</h2>
            <p className="mt-4 text-base text-muted">
              Select any sector below to explore how our guarding, housekeeping and support teams
              adapt to its operational needs.
            </p>
          </div>
          <Link
            to="/industries"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-red-dark transition-colors shrink-0"
          >
            Explore All Sectors
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Balanced 3-row Editorial Bento Grid (2+1+1 / 1+1+1+1 / 1+1+2 = 10 items, zero gaps) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {INDUSTRIES.map((ind) => {
            const isWide = ind.span.includes('lg:col-span-2');
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelected(ind)}
                className={`group relative rounded-panel overflow-hidden text-left border border-line/90 hover:border-brand-secondary bg-brand-forest shadow-subtle hover:shadow-elevated transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-green h-[250px] sm:h-[260px] lg:h-[285px] ${ind.span}`}
              >
                <img
                  src={ind.image}
                  alt={ind.title}
                  loading="lazy"
                  style={{ objectPosition: ind.imagePosition || 'center center' }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Strong bottom directional dark forest scrim for crisp text legibility on every image */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,43,25,0.22) 0%, rgba(6,43,25,0.18) 38%, rgba(6,43,25,0.78) 74%, rgba(6,43,25,0.94) 100%)',
                  }}
                />

                {/* Subtle top index pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tabular-nums tracking-wider text-white bg-brand-forest/65 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red" aria-hidden="true" />
                    {ind.num}
                  </span>
                  {ind.tag && (
                    <span className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-widest text-sage/95 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      {ind.tag}
                    </span>
                  )}
                </div>

                {/* Bottom Title & Arrow */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3
                      className={`font-heading font-bold text-white leading-snug drop-shadow-sm ${
                        isWide ? 'text-xl sm:text-2xl' : 'text-lg'
                      }`}
                    >
                      {ind.title}
                    </h3>
                    {isWide && (
                      <p className="mt-1.5 text-xs sm:text-sm text-sage/85 line-clamp-2 max-w-md">
                        {ind.description}
                      </p>
                    )}
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white shrink-0 transition-all duration-300 group-hover:bg-brand-red group-hover:border-brand-red group-hover:rotate-12">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-panel max-w-xl w-full overflow-hidden shadow-elevated max-h-[90vh] flex flex-col"
            >
              <div className="relative h-52 sm:h-60 shrink-0 bg-brand-forest">
                <img
                  src={selected.image}
                  alt={selected.title}
                  style={{ objectPosition: selected.imagePosition || 'center center' }}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-brand-forest/80 text-white flex items-center justify-center hover:bg-brand-forest"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-7 overflow-y-auto">
                <p className="eyebrow text-brand-secondary mb-2">
                  {selected.num} — {selected.tag || 'Sector Overview'}
                </p>
                <h3 className="font-heading font-bold text-2xl text-brand-forest">
                  {selected.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {selected.description}
                </p>
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
                    Relevant Services
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selected.services.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-charcoal">
                        <CheckCircle2 className="w-4 h-4 text-brand-secondary shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 pt-5 border-t border-line flex flex-wrap gap-3">
                  <Link
                    to="/get-quote"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
                  >
                    Request Site Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="text-sm font-medium text-muted hover:text-charcoal px-4 py-2.5"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

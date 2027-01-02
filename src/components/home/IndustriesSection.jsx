import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { INDUSTRIES } from '@/data/industries';
import { Reveal } from '@/components/common/Reveal';

export function IndustriesSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-ivory relative overflow-hidden">
      <div className="absolute inset-0 wing-pattern-light opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 sm:mb-8 lg:mb-10">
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

        {/* Balanced 3-row Editorial Card Grid — Pure unobstructed images, text below in card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {INDUSTRIES.map((ind) => {
            const isWide = ind.span.includes('lg:col-span-2');
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelected(ind)}
                className={`group flex flex-col rounded-panel overflow-hidden text-left bg-white border border-line hover:border-brand-secondary shadow-subtle hover:shadow-elevated transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-green ${ind.span}`}
              >
                {/* Pure, clean image — full natural 4:3 on mobile so zero cropping */}
                <div className="w-full aspect-[4/3] sm:aspect-auto sm:h-[195px] lg:h-[210px] overflow-hidden bg-sage/40 shrink-0">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    loading="lazy"
                    style={{ objectPosition: ind.imagePosition || 'center center' }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Card Details Below Image */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                      <span className="text-brand-red-dark font-bold tabular-nums">{ind.num}</span>
                      {ind.tag && (
                        <>
                          <span className="text-line">·</span>
                          <span className="truncate">{ind.tag}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-brand-forest group-hover:text-brand-green transition-colors leading-snug mt-1">
                      {ind.title}
                    </h3>
                    {isWide && (
                      <p className="mt-1.5 text-xs sm:text-sm text-muted line-clamp-2 max-w-xl leading-relaxed">
                        {ind.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-line/70 flex items-center justify-between text-xs font-semibold text-brand-green group-hover:text-brand-red-dark transition-colors">
                    <span>View details</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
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
              <div className="relative aspect-[4/3] sm:aspect-auto sm:h-64 shrink-0 bg-brand-forest">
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

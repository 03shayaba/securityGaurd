import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CERTIFICATIONS } from '@/data/certifications';
import { Reveal } from '@/components/common/Reveal';

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-white border-y border-line">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 sm:mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow text-[10.5px] sm:text-xs text-brand-secondary flex items-center gap-2.5 mb-2.5">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Compliance &amp; Standards
            </p>
            <h2 className="display-h2 text-brand-forest">
              Certifications &amp; Statutory Registrations.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              Verified statutory registrations and ISO management standards. Click any entry to view
              its scope.
            </p>
          </div>
          <Link
            to="/certifications"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-red-dark transition-colors shrink-0"
          >
            Full Compliance Overview
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Unified Architectural Hairline Ledger Grid (zero repetitive floating cards) */}
        <div className="rounded-panel border border-line overflow-hidden bg-white shadow-subtle">
          <div className="grid grid-cols-2 lg:grid-cols-3 bg-line gap-px">
            {CERTIFICATIONS.map((cert, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const isIso = cert.category === 'ISO Standard';
              const isLast = idx === CERTIFICATIONS.length - 1;
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className={`group relative text-left bg-white hover:bg-ivory p-4 sm:p-6 transition-colors flex flex-col justify-between min-h-[148px] sm:min-h-[168px] focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green ${
                    isLast ? 'col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  {/* Top subtle emerald accent bar on hover */}
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] bg-brand-green scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${
                        isIso
                          ? 'bg-brand-forest text-white'
                          : 'bg-sage text-brand-green'
                      }`}
                    >
                      {isIso ? 'ISO' : num}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted/70 group-hover:text-brand-red-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </div>

                  <div className="mt-4">
                    <div className="font-heading font-extrabold text-[15px] sm:text-xl text-brand-forest leading-tight tracking-tight">
                      {cert.code}
                    </div>
                    <div className="text-[11px] sm:text-[13px] text-muted mt-1 leading-snug">
                      {cert.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Connected dark forest-green verification strip */}
          <div className="bg-brand-forest text-white px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-sage/90">
              <ShieldCheck className="w-4 h-4 text-brand-red shrink-0" />
              <span>Original certificate copies available for verification on request.</span>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 bg-white text-brand-forest hover:bg-sage text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors shrink-0 min-h-[38px]"
            >
              Request Documents
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Registration Details Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-panel max-w-md w-full p-6 sm:p-8 shadow-elevated border border-line"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-brand-secondary">{activeCert.category}</p>
                  <h3 className="font-heading font-extrabold text-2xl text-brand-forest mt-1">
                    {activeCert.code}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-lg border border-line flex items-center justify-center hover:bg-sage"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="font-medium text-charcoal mt-3">{activeCert.title}</p>
              <p className="text-sm text-muted leading-relaxed mt-3">{activeCert.description}</p>
              <div className="mt-5 p-3.5 rounded-lg bg-sage/60 border border-line text-xs text-charcoal">
                Original certificate documents are provided directly by NCR Guarding Solutions
                during client empanelment or tender evaluation.
              </div>
              <div className="mt-6 flex justify-end">
                <Link
                  to="/contact"
                  onClick={() => setActiveCert(null)}
                  className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-forest text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
                >
                  Request Documents <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

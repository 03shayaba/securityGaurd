import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, X, ArrowRight } from 'lucide-react';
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
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Compliance &amp; Standards
            </p>
            <h2 className="display-h2 text-brand-forest">
              Certifications &amp; Statutory Registrations.
            </h2>
            <p className="mt-4 text-base text-muted">
              Select any registration below to review its scope. Original certificate copies are
              shared directly upon formal vendor onboarding request.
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {CERTIFICATIONS.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setActiveCert(cert)}
              className="group text-left bg-ivory hover:bg-sage/70 border border-line rounded-card p-3.5 sm:p-6 transition-all flex flex-col justify-between min-h-[126px] sm:min-h-[156px]"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white border border-line flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors shrink-0">
                  <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                </span>
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted group-hover:text-brand-red-dark transition-colors shrink-0" />
              </div>
              <div className="mt-3 sm:mt-5">
                <div className="text-[9.5px] sm:text-[11px] uppercase tracking-wider text-muted font-semibold leading-snug">
                  {cert.category}
                </div>
                <div className="font-heading font-extrabold text-[14px] sm:text-lg text-brand-forest mt-0.5 sm:mt-1 leading-tight">
                  {cert.code}
                </div>
                <div className="text-[11px] sm:text-xs text-muted mt-1 leading-snug">
                  {cert.title}
                </div>
              </div>
            </button>
          ))}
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

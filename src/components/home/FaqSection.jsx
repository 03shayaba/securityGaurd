import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Phone, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '@/data/faqs';
import { COMPANY } from '@/data/company';
import { Reveal } from '@/components/common/Reveal';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-white">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header + Quick Support Block */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div>
              <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
                <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
                Common Questions
              </p>
              <h2 className="display-h2 text-brand-forest">
                Frequently Asked
                <br />
                Questions.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                Clear answers about our verification process, coverage areas, training curriculum
                and quotation workflow.
              </p>
            </div>

            <div className="pt-6 border-t border-line space-y-4">
              <div>
                <h3 className="font-heading font-bold text-base text-brand-forest">
                  Need a specific answer?
                </h3>
                <p className="text-sm text-muted mt-1 leading-relaxed">
                  Speak directly with our team regarding staffing requirements for your site.
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                <a
                  href={COMPANY.phones[0].href}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-brand-forest hover:text-brand-green transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-sage flex items-center justify-center text-brand-red-dark shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  {COMPANY.phones[0].display}
                </a>
                <Link
                  to="/get-quote"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-red-dark hover:text-brand-red transition-colors pt-1"
                >
                  Request a Free Quote
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Numbered Accordion */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="divide-y divide-line border-y border-line">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={item.q}
                    className={`relative transition-colors ${
                      isOpen ? 'bg-sage/35' : 'hover:bg-ivory/60'
                    }`}
                  >
                    {isOpen && (
                      <motion.span
                        layoutId="faq-active-bar"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-brand-green"
                      />
                    )}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      className="w-full py-5 px-4 sm:px-5 flex items-center justify-between gap-4 text-left group min-h-[60px]"
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <span
                          className={`text-xs font-bold tabular-nums mt-1 shrink-0 w-5 ${
                            isOpen ? 'text-brand-red-dark' : 'text-muted'
                          }`}
                        >
                          {num}
                        </span>
                        <span className="font-heading font-bold text-base sm:text-[17px] text-brand-forest group-hover:text-brand-green transition-colors leading-snug">
                          {item.q}
                        </span>
                      </div>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-brand-green text-white'
                            : 'bg-ivory border border-line text-charcoal group-hover:border-brand-secondary'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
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
                          <p className="pb-5 pl-4 sm:pl-[56px] pr-4 sm:pr-12 text-sm sm:text-[15px] text-muted leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Phone, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '@/data/faqs';
import { COMPANY } from '@/data/company';
import { Reveal } from '@/components/common/Reveal';

function SupportBlock({ className = '' }) {
  return (
    <div className={className}>
      <div>
        <h3 className="font-heading font-bold text-base text-brand-forest">
          Need a specific answer?
        </h3>
        <p className="text-[13.5px] sm:text-sm text-muted mt-1 leading-relaxed">
          Speak directly with our team regarding staffing requirements for your site.
        </p>
      </div>
      <div className="mt-4 flex flex-wrap lg:flex-col items-center lg:items-start gap-3">
        <a
          href={COMPANY.phones[0].href}
          className="inline-flex items-center gap-2 text-[13.5px] sm:text-sm font-semibold text-brand-forest hover:text-brand-green border border-line bg-ivory px-3.5 py-2.5 rounded-lg lg:border-0 lg:bg-transparent lg:p-0 transition-colors min-h-[42px] lg:min-h-0"
        >
          <span className="w-7 h-7 rounded-full bg-sage flex items-center justify-center text-brand-red-dark shrink-0">
            <Phone className="w-3.5 h-3.5" />
          </span>
          <span className="whitespace-nowrap">{COMPANY.phones[0].display}</span>
        </a>
        <Link
          to="/get-quote"
          className="group inline-flex items-center gap-1.5 text-[13.5px] sm:text-sm font-semibold text-brand-red-dark hover:text-brand-red transition-colors px-1 py-2 lg:p-0 lg:pt-1 whitespace-nowrap"
        >
          Request a Free Quote
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-white">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
          {/* Left Sticky Header (+ Desktop Support Block) */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <div>
              <p className="eyebrow text-[11px] sm:text-xs text-brand-secondary flex items-center gap-2.5 mb-2.5">
                <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
                Common Questions
              </p>
              <h2 className="display-h2 text-brand-forest">
                Frequently Asked
                <br className="hidden sm:block" /> Questions.
              </h2>
              <p className="mt-3 text-[14px] sm:text-base text-muted leading-relaxed">
                Clear answers about our verification process, coverage areas, training curriculum
                and quotation workflow.
              </p>
            </div>

            {/* Desktop support block stays under sticky heading */}
            <SupportBlock className="hidden lg:block mt-8 pt-6 border-t border-line" />
          </Reveal>

          {/* Right Numbered Accordion */}
          <Reveal delay={0.06} className="lg:col-span-8">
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
                      className="w-full py-3.5 sm:py-5 px-2.5 sm:px-5 flex items-center justify-between gap-3 text-left group min-h-[52px] sm:min-h-[60px]"
                    >
                      <div className="flex items-start gap-2.5 sm:gap-4 min-w-0">
                        <span
                          className={`text-[11px] sm:text-xs font-bold tabular-nums mt-1 shrink-0 w-5 ${
                            isOpen ? 'text-brand-red-dark' : 'text-muted'
                          }`}
                        >
                          {num}
                        </span>
                        <span className="font-heading font-bold text-[14.5px] sm:text-[17px] text-brand-forest group-hover:text-brand-green transition-colors leading-snug">
                          {item.q}
                        </span>
                      </div>
                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-brand-green text-white'
                            : 'bg-ivory border border-line text-charcoal group-hover:border-brand-secondary'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        )}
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
                          <p className="pb-4 sm:pb-5 pl-[34px] sm:pl-[56px] pr-3 sm:pr-12 text-[13.5px] sm:text-[15px] text-muted leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Mobile support block cleanly placed after FAQ list */}
            <SupportBlock className="lg:hidden mt-6 p-4 rounded-xl bg-ivory border border-line" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

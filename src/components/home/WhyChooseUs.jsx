import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
  ClipboardCheck,
  RefreshCcw,
  FileCheck,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '@/data/company';
import { IMAGES } from '@/data/images';
import { Reveal } from '@/components/common/Reveal';

const ICONS = [ShieldCheck, Users, ClipboardCheck, RefreshCcw, FileCheck, MapPin];

export function WhyChooseUs() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-white border-b border-line">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left clean unobstructed photo + caption bar below */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-panel overflow-hidden border border-line bg-brand-forest flex flex-col">
              <div className="flex-1 min-h-[260px] lg:min-h-[420px] overflow-hidden">
                <img
                  src={IMAGES.supervisorInspection}
                  alt="Professional Indian security supervisor overseeing operations at a business park"
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
              <div className="p-5 sm:p-6 bg-brand-forest text-white">
                <p className="eyebrow text-[10.5px] sm:text-xs text-sage/85 mb-1">
                  Field Accountability
                </p>
                <p className="font-heading font-bold text-base sm:text-lg leading-snug">
                  Consistent supervision backed by seven local branch desks.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Accordion Benefits */}
          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col justify-center">
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Why Choose Us
            </p>
            <h2 className="display-h2 text-brand-forest mb-5 lg:mb-8">
              Built Around Discipline,
              <br />
              Verification &amp; Support.
            </h2>

            <div className="divide-y divide-line border-y border-line">
              {WHY_CHOOSE_US.map((item, idx) => {
                const Icon = ICONS[idx] || ShieldCheck;
                const isOpen = openIdx === idx;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      className="w-full py-3 sm:py-4 lg:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left group min-h-[48px] sm:min-h-[56px]"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <span
                          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-brand-green text-white'
                              : 'bg-sage text-brand-secondary group-hover:bg-brand-green/15'
                          }`}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </span>
                        <span className="font-heading font-bold text-[15px] sm:text-lg text-brand-forest leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-muted shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-brand-green' : ''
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
                          <p className="pb-3.5 sm:pb-5 pl-11 sm:pl-14 pr-2 sm:pr-6 text-[13.5px] sm:text-base text-muted leading-relaxed">
                            {item.description}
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

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { SELECTION_PROCESS, TRAINING_TOPICS } from '@/data/company';
import { IMAGES } from '@/data/images';
import { Reveal } from '@/components/common/Reveal';

export function TrainingTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const progressPct = (activeStep / (SELECTION_PROCESS.length - 1)) * 100;

  const prevStep = () => setActiveStep((s) => Math.max(0, s - 1));
  const nextStep = () => setActiveStep((s) => Math.min(SELECTION_PROCESS.length - 1, s + 1));

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-sage/55 border-y border-line">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl mb-6 sm:mb-8 lg:mb-12">
          <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
            <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
            Selection &amp; Training
          </p>
          <h2 className="display-h2 text-brand-forest">
            The People Behind
            <br />
            Your Protection.
          </h2>
          <p className="mt-4 text-base text-muted leading-relaxed">
            A disciplined seven-stage screening and induction workflow prepares every guard and
            supervisor before active site deployment.
          </p>
        </Reveal>

        {/* Desktop Interactive Horizontal Timeline */}
        <div className="hidden lg:block mb-14">
          <div className="relative mb-8">
            {/* Connecting Rail strictly between center of step 01 and step 07, BEHIND circles */}
            <div
              className="absolute top-[19px] h-[2px] bg-line z-0"
              style={{ left: 'calc(100% / 14)', right: 'calc(100% / 14)' }}
              aria-hidden="true"
            >
              <motion.div
                className="h-full bg-brand-green origin-left"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-7 gap-2">
              {SELECTION_PROCESS.map((item, idx) => {
                const isActive = idx === activeStep;
                const isDone = idx < activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className="flex flex-col items-center text-center group focus:outline-none"
                  >
                    <span
                      className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold tabular-nums border-2 transition-all duration-200 ${
                        isActive
                          ? 'bg-brand-red-dark border-brand-red-dark text-white ring-4 ring-brand-red/15 scale-105'
                          : isDone
                          ? 'bg-brand-green border-brand-green text-white'
                          : 'bg-white border-line text-muted group-hover:border-brand-secondary group-hover:text-brand-forest'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4" /> : item.step}
                    </span>
                    <span
                      className={`mt-3.5 font-heading font-bold text-[13px] leading-snug px-1 transition-colors ${
                        isActive
                          ? 'text-brand-forest'
                          : 'text-charcoal/75 group-hover:text-brand-green'
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-white border border-line rounded-panel p-6 sm:p-8 shadow-subtle flex items-center justify-between gap-8"
          >
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red-dark">
                <span className="w-5 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
                Stage {SELECTION_PROCESS[activeStep].step} of 07
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-brand-forest mt-2">
                {SELECTION_PROCESS[activeStep].title}
              </h3>
              <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed">
                {SELECTION_PROCESS[activeStep].description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevStep}
                disabled={activeStep === 0}
                aria-label="Previous stage"
                className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-charcoal hover:bg-sage disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextStep}
                disabled={activeStep === SELECTION_PROCESS.length - 1}
                aria-label="Next stage"
                className="w-10 h-10 rounded-full border border-brand-forest bg-brand-forest text-white flex items-center justify-center hover:bg-brand-green disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Mobile / Tablet Vertical Timeline — flex-column rail, zero left clipping */}
        <div className="lg:hidden mb-8">
          {SELECTION_PROCESS.map((item, idx) => {
            const isLast = idx === SELECTION_PROCESS.length - 1;
            return (
              <div key={item.step} className="flex gap-3.5">
                <div className="flex flex-col items-center shrink-0">
                  <span className="w-7 h-7 rounded-full bg-brand-forest text-white text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  {!isLast && <span className="w-0.5 flex-1 bg-brand-green/25 my-1" aria-hidden="true" />}
                </div>
                <div className={isLast ? 'pb-1' : 'pb-5'}>
                  <h3 className="font-heading font-bold text-[15px] text-brand-forest leading-snug pt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-muted mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Training Photo + Topics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="rounded-panel overflow-hidden border border-line shadow-subtle aspect-[4/3]">
              <img
                src={IMAGES.trainingSession}
                alt="Indian security personnel participating in first aid and emergency response training"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="eyebrow text-brand-secondary mb-3">Training Curriculum</p>
            <h3 className="display-h3 text-brand-forest mb-5">
              Practical readiness for daily duties and unexpected incidents.
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TRAINING_TOPICS.map((topic) => (
                <div
                  key={topic.title}
                  className="bg-white border border-line rounded-lg px-4 py-3"
                >
                  <div className="font-heading font-bold text-sm text-brand-forest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" />
                    {topic.title}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7">
              <Link
                to="/training"
                className="group inline-flex items-center gap-2 bg-brand-green hover:bg-brand-forest text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors min-h-[48px]"
              >
                Explore Our Training Process
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

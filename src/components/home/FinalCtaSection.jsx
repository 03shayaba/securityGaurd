import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { Reveal } from '@/components/common/Reveal';

export function FinalCtaSection() {
  return (
    <section className="py-9 sm:py-14 lg:py-20 bg-brand-green text-white relative overflow-hidden">
      <div className="absolute inset-0 wing-pattern-dark pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <Reveal className="max-w-3xl mx-auto">
          <p className="eyebrow text-[10.5px] sm:text-xs text-sage/90 mb-2.5 sm:mb-4">
            Start a Conversation
          </p>
          <h2 className="font-heading font-extrabold text-white text-[1.65rem] leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[3.1rem]">
            Let&apos;s Build a Safer,
            <br />
            Better-Managed Workplace.
          </h2>
          <p className="mt-3 sm:mt-5 text-[13.5px] sm:text-base lg:text-lg text-sage/85 leading-relaxed max-w-2xl mx-auto">
            Tell us about your site and our team will help you identify the right security and
            facility requirements.
          </p>
          <div className="mt-5 sm:mt-9 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <Link
              to="/get-quote"
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-[12.5px] sm:text-base px-3 sm:px-7 py-2.5 sm:py-4 rounded-lg transition-colors min-h-[42px] sm:min-h-[50px] whitespace-nowrap"
            >
              Request Quote
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={COMPANY.phones[0].href}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-[12.5px] sm:text-base px-3 sm:px-7 py-2.5 sm:py-4 rounded-lg transition-colors min-h-[42px] sm:min-h-[50px] whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-red shrink-0" />
              Call Our Team
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

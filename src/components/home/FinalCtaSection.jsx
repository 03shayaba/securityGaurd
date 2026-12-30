import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { Reveal } from '@/components/common/Reveal';

export function FinalCtaSection() {
  return (
    <section className="py-20 lg:py-24 bg-brand-green text-white relative overflow-hidden">
      <div className="absolute inset-0 wing-pattern-dark pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <Reveal className="max-w-3xl mx-auto">
          <p className="eyebrow text-sage/90 mb-4">Start a Conversation</p>
          <h2 className="display-h2 text-white">
            Let&apos;s Build a Safer,
            <br />
            Better-Managed Workplace.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-sage/85 leading-relaxed max-w-2xl mx-auto">
            Tell us about your site and our team will help you identify the right security and
            facility requirements.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/get-quote"
              className="group inline-flex items-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-base px-7 py-4 rounded-lg transition-colors min-h-[50px]"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={COMPANY.phones[0].href}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-base px-7 py-4 rounded-lg transition-colors min-h-[50px]"
            >
              <Phone className="w-4 h-4 text-brand-red" />
              Call Our Team
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

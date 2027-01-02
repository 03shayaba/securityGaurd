import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { IMAGES } from '@/data/images';
import { Reveal } from '@/components/common/Reveal';

export function PantryCommitment() {
  return (
    <section className="py-11 sm:py-14 lg:py-20 bg-brand-forest text-white relative overflow-hidden">
      <div className="absolute inset-0 wing-pattern-dark pointer-events-none" aria-hidden="true" />
      {/* Large subtle outlined clock illustration */}
      <Clock
        className="hidden lg:block absolute -left-20 -bottom-24 w-[440px] h-[440px] text-white/[0.04] pointer-events-none"
        strokeWidth={0.9}
        aria-hidden="true"
      />

      <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-sage/85 flex items-center gap-2.5 mb-5">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Featured Service Commitment
            </p>
            <div className="font-heading font-extrabold leading-[0.95] tracking-tight text-[clamp(2.65rem,11vw,6.25rem)] text-white">
              30 <span className="text-brand-red">MINUTES</span>
            </div>
            <p className="mt-6 text-lg sm:text-xl text-sage/95 leading-relaxed max-w-2xl font-medium">
              For pantry services, a substitute is guaranteed within 30 minutes in case of an
              unplanned absence.
            </p>
            <p className="mt-4 text-sm text-sage/75 leading-relaxed max-w-xl border-l-2 border-brand-red pl-4">
              Note: This 30-minute replacement guarantee applies specifically to our pantry
              services to keep boardroom and daily office hospitality uninterrupted.
            </p>
            <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3.5">
              <Link
                to="/services/pantry-services"
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white text-brand-forest hover:bg-sage font-semibold text-[12.5px] sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-lg transition-colors min-h-[42px] sm:min-h-[48px] whitespace-nowrap"
              >
                <span className="truncate">Explore Pantry</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/get-quote?service=Pantry%20Services"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 border border-white/25 hover:bg-white/10 text-white font-semibold text-[12.5px] sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-lg transition-colors min-h-[42px] sm:min-h-[48px] whitespace-nowrap"
              >
                Request Quote
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="rounded-panel overflow-hidden border border-white/15 shadow-elevated aspect-[4/3]">
              <img
                src={IMAGES.servicePantryFeature}
                alt="Uniformed Indian pantry attendant preparing refreshments in a corporate boardroom"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

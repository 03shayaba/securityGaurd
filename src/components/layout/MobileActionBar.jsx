import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { COMPANY } from '@/data/company';

export function MobileActionBar() {
  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-line px-3 sm:px-4 pt-2.5 shadow-[0_-4px_20px_rgba(6,43,25,0.08)]"
      style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <a
          href={COMPANY.phones[0].href}
          className="inline-flex items-center justify-center gap-2 border border-brand-forest text-brand-forest font-semibold text-sm rounded-lg min-h-[46px] active:bg-sage"
        >
          <Phone className="w-4 h-4 text-brand-red-dark" />
          Call Now
        </a>
        <Link
          to="/get-quote"
          className="inline-flex items-center justify-center gap-2 bg-brand-red-dark text-white font-semibold text-sm rounded-lg min-h-[46px] active:bg-brand-red"
        >
          Get Quote
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

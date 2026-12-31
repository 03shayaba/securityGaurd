import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CLIENTS } from '@/data/clients';
import { Reveal } from '@/components/common/Reveal';

export function ClientsSection() {
  const loopItems = [...CLIENTS, ...CLIENTS];

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-ivory overflow-hidden">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 mb-5 sm:mb-7">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-2">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Client Experience
            </p>
            <h2 className="display-h2 text-brand-forest">
              Organisations We Serve
              <br />
              or Have Served.
            </h2>
          </div>
          <Link
            to="/clients"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-red-dark transition-colors shrink-0"
          >
            View Directory <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>

      {/* Clean horizontal typographic marquee (pauses automatically on hover) */}
      <div className="marquee-wrapper relative border-y border-line bg-white py-4 sm:py-5 overflow-hidden">
        <div className="animate-marquee gap-3 sm:gap-4 px-4">
          {loopItems.map((name, idx) => (
            <div
              key={`${name}-${idx}`}
              className="shrink-0 px-5 sm:px-7 py-2.5 sm:py-3 rounded-lg border border-line bg-ivory text-brand-forest font-heading font-bold text-sm sm:text-base tracking-tight whitespace-nowrap"
            >
              {name}
            </div>
          ))}
        </div>
      </div>

      <p className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 mt-3 text-[11px] sm:text-xs text-muted">
        Names are displayed in typographic format where approved brand logo assets are not attached.
      </p>
    </section>
  );
}

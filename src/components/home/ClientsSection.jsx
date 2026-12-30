import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play, ArrowRight } from 'lucide-react';
import { CLIENTS } from '@/data/clients';
import { Reveal } from '@/components/common/Reveal';

export function ClientsSection() {
  const [paused, setPaused] = useState(false);
  const loopItems = [...CLIENTS, ...CLIENTS];

  return (
    <section className="py-20 lg:py-24 bg-ivory overflow-hidden">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 mb-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Client Experience
            </p>
            <h2 className="display-h2 text-brand-forest">
              Organisations We Serve
              <br />
              or Have Served.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-2 rounded-lg border border-line bg-white hover:bg-sage text-charcoal transition-colors"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {paused ? 'Resume' : 'Pause'}
            </button>
            <Link
              to="/clients"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-red-dark transition-colors"
            >
              View Directory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Clean pausable horizontal typographic marquee */}
      <div
        className={`marquee-wrapper relative border-y border-line bg-white py-6 overflow-hidden ${
          paused ? 'is-paused' : ''
        }`}
      >
        <div className="animate-marquee gap-4 px-4">
          {loopItems.map((name, idx) => (
            <div
              key={`${name}-${idx}`}
              className="shrink-0 px-7 py-3.5 rounded-lg border border-line bg-ivory text-brand-forest font-heading font-bold text-sm sm:text-base tracking-tight whitespace-nowrap"
            >
              {name}
            </div>
          ))}
        </div>
      </div>

      <p className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 mt-5 text-xs text-muted">
        Names are displayed in typographic format where approved brand logo assets are not attached.
      </p>
    </section>
  );
}

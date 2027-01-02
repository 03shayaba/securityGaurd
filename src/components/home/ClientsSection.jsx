import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Car,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Smartphone,
  Wifi,
  Home,
} from 'lucide-react';
import { CLIENTS, CLIENT_SECTORS } from '@/data/clients';
import { Reveal } from '@/components/common/Reveal';

const SECTOR_ICONS = {
  business: Building2,
  realestate: Home,
  auto: Car,
  tech: Smartphone,
  telecom: Wifi,
  commerce: ShoppingBag,
  govt: Landmark,
  healthcare: HeartPulse,
  education: GraduationCap,
};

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

      {/* Horizontal client marquee with sector badge icons (pauses on hover) */}
      <div className="marquee-wrapper relative border-y border-line bg-white py-4 sm:py-5 overflow-hidden">
        <div className="animate-marquee gap-3 sm:gap-4 px-4">
          {loopItems.map((name, idx) => {
            const Icon = SECTOR_ICONS[CLIENT_SECTORS[name]] || Building2;
            return (
              <div
                key={`${name}-${idx}`}
                className="shrink-0 inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-line bg-ivory text-brand-forest shadow-[0_2px_8px_-4px_rgba(6,43,25,0.12)] whitespace-nowrap"
              >
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand-forest text-white flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.85} />
                </span>
                <span className="font-heading font-bold text-sm sm:text-[15px] tracking-tight">
                  {name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 mt-3 text-[11px] sm:text-xs text-muted">
        Sector icons are shown as neutral emblems until approved brand logo files are supplied.
      </p>
    </section>
  );
}

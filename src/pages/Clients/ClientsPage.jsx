import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Building2,
  Car,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  ShoppingBag,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { CLIENT_GROUPS, CLIENT_SECTORS } from '@/data/clients';
import { IMAGES } from '@/data/images';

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

export default function ClientsPage() {
  return (
    <>
      <SEO
        title="Our Clients"
        path="/clients"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Clients' }]}
        description="Organisations served by NCR Guarding Solutions across business parks, automotive, telecom, government, education and healthcare sectors."
      />

      {/* Sleek Compact Hero Banner */}
      <section className="relative bg-brand-forest text-white overflow-hidden">
        <div className="relative h-[220px] sm:h-[260px] md:h-[300px] w-full">
          <img
            src={IMAGES.industryCorporate}
            alt="Modern corporate business park"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,43,25,0.08) 0%, rgba(6,43,25,0.22) 45%, rgba(6,43,25,0.92) 88%, rgba(6,43,25,0.98) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 max-w-site mx-auto px-5 sm:px-8 lg:px-10 pb-6 sm:pb-8">
            <nav aria-label="Breadcrumb" className="mb-2">
              <ol className="flex items-center gap-1.5 text-xs text-sage/90 font-medium">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-sage/60" />
                </li>
                <li className="text-white" aria-current="page">
                  Our Clients
                </li>
              </ol>
            </nav>
            <h1 className="font-heading font-extrabold text-white text-[1.9rem] sm:text-4xl lg:text-5xl tracking-[-0.025em] leading-tight">
              Our Clients
            </h1>
          </div>
        </div>
      </section>

      {/* Intro + Open Sector Cards */}
      <section className="py-8 sm:py-12 lg:py-16 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-7 sm:mb-10">
            <span className="block w-8 h-[3px] bg-brand-red mb-3.5" aria-hidden="true" />
            <p className="text-[14.5px] sm:text-base text-charcoal leading-relaxed">
              A cross-sector client base spanning business parks, manufacturing leaders, telecom
              brands, residential developers, healthcare and educational institutions.
            </p>
          </div>

          <div className="space-y-6 lg:space-y-10">
            {CLIENT_GROUPS.map((group) => (
              <div key={group.label}>
                {/* Mobile: Clean grouped list card */}
                <div className="lg:hidden rounded-xl overflow-hidden border border-line bg-white shadow-subtle">
                  <div className="w-full bg-brand-forest text-white px-4 sm:px-5 py-3.5">
                    <h2 className="font-heading font-bold text-[15px] sm:text-base leading-snug">
                      {group.label}
                    </h2>
                  </div>
                  <ul className="divide-y divide-line">
                    {group.items.map((name) => {
                      const Icon = SECTOR_ICONS[CLIENT_SECTORS[name]] || Building2;
                      return (
                        <li
                          key={name}
                          className="px-4 sm:px-5 py-3 flex items-center gap-3.5"
                        >
                          <span className="w-9 h-9 rounded-lg bg-sage text-brand-green flex items-center justify-center shrink-0">
                            <Icon className="w-4.5 h-4.5" strokeWidth={1.75} />
                          </span>
                          <span className="font-heading font-bold text-[14.5px] sm:text-[15px] text-brand-forest">
                            {name}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Desktop: Full-width sector header + individual client cards grid */}
                <div className="hidden lg:block">
                  <div className="flex items-center gap-3 pb-3 mb-5 border-b border-line">
                    <span className="w-1.5 h-5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                    <h2 className="font-heading font-bold text-xl text-brand-forest tracking-tight">
                      {group.label}
                    </h2>
                  </div>
                  <div className="grid grid-cols-3 xl:grid-cols-5 gap-4">
                    {group.items.map((name) => {
                      const Icon = SECTOR_ICONS[CLIENT_SECTORS[name]] || Building2;
                      return (
                        <div
                          key={name}
                          className="bg-white border border-line hover:border-brand-secondary rounded-xl p-5 flex flex-col items-center justify-center text-center gap-3 shadow-subtle hover:-translate-y-0.5 transition-all duration-200 min-h-[124px]"
                        >
                          <span className="w-11 h-11 rounded-xl bg-brand-forest text-white flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" strokeWidth={1.75} />
                          </span>
                          <span className="font-heading font-bold text-[15px] text-brand-forest leading-snug">
                            {name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] sm:text-xs text-muted mt-8 pt-4 border-t border-line">
            Organisations we serve or have served. Client names are presented in standardized
            typographic format where approved logo files have not been supplied.
          </p>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

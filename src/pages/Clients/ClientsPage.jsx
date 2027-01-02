import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Building2,
  Factory,
  Radio,
  GraduationCap,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { CLIENT_GROUPS } from '@/data/clients';
import { IMAGES } from '@/data/images';

const GROUP_ICONS = {
  'Business Parks & Real Estate': Building2,
  'Automotive & Manufacturing': Factory,
  'Telecom & Digital Commerce': Radio,
  'Government, Education & Healthcare': GraduationCap,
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start">
            {CLIENT_GROUPS.map((group) => {
              const Icon = GROUP_ICONS[group.label] || Building2;
              return (
                <div
                  key={group.label}
                  className="rounded-xl overflow-hidden border border-line bg-white shadow-subtle"
                >
                  {/* Clean Dark Forest Header Bar — no count pill, no arrow */}
                  <div className="w-full bg-brand-forest text-white px-4 sm:px-5 py-3.5">
                    <h2 className="font-heading font-bold text-[15px] sm:text-base leading-snug">
                      {group.label}
                    </h2>
                  </div>

                  {/* Client Rows — always visible */}
                  <ul className="divide-y divide-line">
                    {group.items.map((name) => (
                      <li
                        key={name}
                        className="px-4 sm:px-5 py-3 flex items-center gap-3.5 hover:bg-ivory/70 transition-colors"
                      >
                        <span className="w-9 h-9 rounded-lg bg-sage text-brand-green flex items-center justify-center shrink-0">
                          <Icon className="w-4.5 h-4.5" strokeWidth={1.75} />
                        </span>
                        <span className="font-heading font-bold text-[14.5px] sm:text-[15px] text-brand-forest">
                          {name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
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

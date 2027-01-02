import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ArrowRight, ExternalLink } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { COMPANY } from '@/data/company';
import { BRANCHES } from '@/data/branches';
import { IMAGES } from '@/data/images';

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us"
        path="/contact"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        description="Contact NCR Guarding Solutions corporate office in Gautam Buddha Nagar (Noida), East Delhi, Faridabad and branch representatives in Greater Noida, Ghaziabad, Jaipur and Agra."
      />
      <PageHero
        eyebrow="Get In Touch"
        title="Contact NCR Guarding Solutions."
        description="Speak directly with our corporate enquiry desk or reach your nearest branch representative across Delhi NCR, Jaipur and Agra."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        image={IMAGES.heroFacility}
        imageAlt="NCR Guarding Solutions corporate contact"
      />

      <section className="py-7 sm:py-12 lg:py-20 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Direct Contact Panel */}
            <Reveal className="lg:col-span-5 bg-brand-forest text-white rounded-panel p-5 sm:p-8 space-y-6">
              <div>
                <p className="eyebrow text-sage/80 mb-2">Direct Enquiry</p>
                <h2 className="font-heading font-extrabold text-2xl">Corporate Desk</h2>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/15">
                {COMPANY.phones.map((ph) => (
                  <a
                    key={ph.href}
                    href={ph.href}
                    className="flex items-start gap-3 hover:text-sage transition-colors"
                  >
                    <Phone className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                    <div>
                      <div className="font-heading font-bold text-lg text-white leading-tight">
                        {ph.display}
                      </div>
                      <div className="text-xs text-sage/70">{ph.label}</div>
                    </div>
                  </a>
                ))}

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 pt-2 hover:text-sage transition-colors"
                >
                  <Mail className="w-5 h-5 text-brand-red shrink-0" />
                  <span className="text-sm font-medium">{COMPANY.email}</span>
                </a>

                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-brand-red shrink-0" />
                  <span className="text-sm text-sage/90">{COMPANY.websiteDisplay}</span>
                </div>
              </div>

              <div className="pt-5 border-t border-white/15">
                <Link
                  to="/get-quote"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-sm py-3.5 px-5 rounded-lg transition-colors min-h-[48px]"
                >
                  Open Multi-Step Quote Form <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            {/* Office Addresses */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <Reveal className="bg-white border border-line rounded-panel p-5 sm:p-6">
                <p className="eyebrow text-[10.5px] sm:text-xs text-brand-secondary mb-1.5">
                  Headquarters
                </p>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-forest leading-snug">
                  Corporate Office (Noida / Gautam Buddha Nagar)
                </h3>
                <p className="text-[13px] sm:text-sm text-muted leading-relaxed mt-2.5 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-brand-red-dark shrink-0 mt-0.5" />
                  <span>{COMPANY.corporateOffice.address}</span>
                </p>
                <div className="mt-4 pt-3 border-t border-line">
                  <a
                    href={COMPANY.corporateOffice.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:text-brand-red-dark transition-colors"
                  >
                    Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {BRANCHES.filter((b) => b.id === 'east-delhi' || b.id === 'faridabad').map((b) => (
                  <Reveal
                    key={b.id}
                    className="bg-white border border-line rounded-panel p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="eyebrow text-[10.5px] sm:text-xs text-brand-secondary mb-1.5">
                        {b.label}
                      </p>
                      <h3 className="font-heading font-bold text-lg text-brand-forest leading-snug">
                        {b.city}
                      </h3>
                      <p className="text-[13px] sm:text-sm text-muted leading-relaxed mt-2.5 flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-brand-red-dark shrink-0 mt-0.5" />
                        <span>{b.address}</span>
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-line">
                      <a
                        href={b.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:text-brand-red-dark transition-colors"
                      >
                        Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="bg-white border border-line rounded-panel overflow-hidden">
                <div className="bg-brand-forest text-white px-5 py-3.5 sm:px-6">
                  <h3 className="font-heading font-bold text-base sm:text-lg leading-snug">
                    Direct Branch Representatives
                  </h3>
                </div>
                <div className="divide-y divide-line">
                  {BRANCHES.filter(
                    (b) => !['east-delhi', 'faridabad'].includes(b.id)
                  ).map((b) => (
                    <div
                      key={b.id}
                      className="px-4 py-3.5 sm:px-6 flex items-center justify-between gap-3 hover:bg-ivory/70 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-[14.5px] sm:text-[15px] text-brand-forest leading-tight">
                          {b.city}
                        </div>
                        <div className="text-xs sm:text-[13px] text-muted mt-0.5 truncate">
                          {b.contactPerson}
                        </div>
                      </div>
                      <a
                        href={b.phoneHref}
                        className="group inline-flex items-center gap-1.5 bg-sage hover:bg-brand-forest text-brand-forest hover:text-white text-xs sm:text-[13px] font-semibold px-3 py-2 rounded-lg transition-colors shrink-0 whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5 text-brand-red-dark group-hover:text-brand-red shrink-0" />
                        <span>{b.phoneDisplay}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

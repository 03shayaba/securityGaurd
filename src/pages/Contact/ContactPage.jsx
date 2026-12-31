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

      <section className="py-16 lg:py-24 bg-ivory">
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
            <div className="lg:col-span-7 space-y-5">
              <Reveal className="bg-white border border-line rounded-panel p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-brand-secondary mb-1">Headquarters</p>
                    <h3 className="font-heading font-bold text-xl text-brand-forest">
                      Corporate Office (Noida / Gautam Buddha Nagar)
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mt-2 flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-brand-red-dark shrink-0 mt-1" />
                      <span>{COMPANY.corporateOffice.address}</span>
                    </p>
                  </div>
                  <a
                    href={COMPANY.corporateOffice.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:underline shrink-0"
                  >
                    Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {BRANCHES.filter((b) => b.id === 'east-delhi' || b.id === 'faridabad').map((b) => (
                  <Reveal key={b.id} className="bg-white border border-line rounded-panel p-6">
                    <p className="eyebrow text-brand-secondary mb-1">{b.label}</p>
                    <h3 className="font-heading font-bold text-lg text-brand-forest">{b.city}</h3>
                    <p className="text-xs text-muted leading-relaxed mt-2">{b.address}</p>
                    <a
                      href={b.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green mt-3 hover:underline"
                    >
                      Open in Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  </Reveal>
                ))}
              </div>

              <Reveal className="bg-white border border-line rounded-panel p-6 sm:p-7">
                <h3 className="font-heading font-bold text-lg text-brand-forest mb-4">
                  Direct Branch Representatives
                </h3>
                <div className="divide-y divide-line">
                  {BRANCHES.filter(
                    (b) => !['east-delhi', 'faridabad'].includes(b.id)
                  ).map((b) => (
                    <div
                      key={b.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <span className="font-heading font-bold text-sm text-brand-forest">
                          {b.city}
                        </span>
                        <span className="text-sm text-muted ml-2">— {b.contactPerson}</span>
                      </div>
                      <a
                        href={b.phoneHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-red-dark"
                      >
                        <Phone className="w-3.5 h-3.5" /> {b.phoneDisplay}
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

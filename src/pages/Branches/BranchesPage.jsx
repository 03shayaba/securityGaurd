import React from 'react';
import { MapPin, Phone, User, ExternalLink } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { BRANCHES } from '@/data/branches';
import { IMAGES } from '@/data/images';

export default function BranchesPage() {
  return (
    <>
      <SEO
        title="Our Branch Network"
        path="/branches"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Network' }]}
        description="Contact NCR Guarding Solutions across 7 branch locations: Noida, Greater Noida, Ghaziabad, Faridabad, East Delhi, Jaipur and Agra."
      />
      <PageHero
        eyebrow="Regional Presence"
        title="7 Branch Locations Across Delhi NCR, Jaipur & Agra."
        description="Direct local branch contacts enable faster coordination, regular site supervision and timely field support."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Network' }]}
        image={IMAGES.aboutTeam}
        imageAlt="Regional security operations team"
      />

      <section className="py-7 sm:py-12 lg:py-20 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6">
            {BRANCHES.map((branch) => (
              <Reveal
                key={branch.id}
                className={`rounded-panel border p-4 sm:p-6 lg:p-7 flex flex-col justify-between shadow-subtle ${
                  branch.isCorporate
                    ? 'bg-brand-forest text-white border-brand-forest'
                    : 'bg-white text-charcoal border-line'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2.5">
                    <span
                      className={`eyebrow text-[10.5px] sm:text-xs ${
                        branch.isCorporate ? 'text-sage/85' : 'text-brand-secondary'
                      }`}
                    >
                      {branch.label}
                    </span>
                    {branch.isCorporate ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-red-dark text-white">
                        HQ
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-muted">
                        {branch.region}
                      </span>
                    )}
                  </div>

                  <h2
                    className={`font-heading font-extrabold text-xl sm:text-2xl leading-tight ${
                      branch.isCorporate ? 'text-white' : 'text-brand-forest'
                    }`}
                  >
                    {branch.city}
                  </h2>
                  {branch.isCorporate && (
                    <p className="text-xs mt-0.5 text-sage/75">{branch.region}</p>
                  )}

                  <div
                    className={`mt-3.5 pt-3.5 sm:mt-4 sm:pt-4 border-t space-y-2.5 text-[13px] sm:text-sm ${
                      branch.isCorporate ? 'border-white/15' : 'border-line'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                          branch.isCorporate
                            ? 'bg-white/10 text-brand-red'
                            : 'bg-sage/80 text-brand-green'
                        }`}
                      >
                        <User className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-medium">{branch.contactPerson}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                          branch.isCorporate
                            ? 'bg-white/10 text-brand-red'
                            : 'bg-sage/80 text-brand-green'
                        }`}
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </span>
                      <a
                        href={branch.phoneHref}
                        className="font-semibold hover:underline"
                      >
                        {branch.phoneDisplay}
                      </a>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                          branch.isCorporate
                            ? 'bg-white/10 text-brand-red'
                            : 'bg-sage/80 text-brand-green'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <span
                        className={`leading-relaxed ${
                          branch.isCorporate ? 'text-sage/85' : 'text-muted'
                        }`}
                      >
                        {branch.address}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-4 pt-3.5 sm:mt-5 sm:pt-4 border-t grid grid-cols-2 gap-2.5 ${
                    branch.isCorporate ? 'border-white/15' : 'border-line'
                  }`}
                >
                  <a
                    href={branch.phoneHref}
                    className={`inline-flex items-center justify-center gap-1.5 text-[13px] sm:text-sm font-semibold py-2.5 rounded-lg transition-colors min-h-[42px] ${
                      branch.isCorporate
                        ? 'bg-brand-red-dark hover:bg-brand-red text-white'
                        : 'bg-brand-green hover:bg-brand-forest text-white'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" /> Call Now
                  </a>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 text-[13px] sm:text-sm font-semibold py-2.5 rounded-lg border transition-colors min-h-[42px] ${
                      branch.isCorporate
                        ? 'border-white/25 hover:bg-white/10 text-white'
                        : 'border-line hover:bg-sage text-brand-forest'
                    }`}
                  >
                    Directions <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

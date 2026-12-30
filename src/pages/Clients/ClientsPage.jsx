import React from 'react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { CLIENT_GROUPS } from '@/data/clients';
import { IMAGES } from '@/data/images';

export default function ClientsPage() {
  return (
    <>
      <SEO
        title="Our Clients"
        path="/clients"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Clients' }]}
        description="Organisations served by NCR Guarding Solutions across business parks, automotive, telecom, government, education and healthcare sectors."
      />
      <PageHero
        eyebrow="Client Portfolio"
        title="Organisations We Serve or Have Served."
        description="A cross-sector client base spanning business parks, manufacturing leaders, telecom brands, residential developers, healthcare and educational institutions."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Clients' }]}
        image={IMAGES.industryCorporate}
        imageAlt="Modern corporate business park"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          {CLIENT_GROUPS.map((group) => (
            <Reveal key={group.label}>
              <h2 className="font-heading font-bold text-xl text-brand-forest pb-3 border-b border-line mb-5">
                {group.label}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((name) => (
                  <div
                    key={name}
                    className="bg-white border border-line rounded-card px-6 py-7 flex items-center justify-center text-center"
                  >
                    <span className="font-heading font-extrabold text-lg text-brand-forest tracking-tight">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}

          <p className="text-xs text-muted pt-4 border-t border-line">
            Client names are presented in standardized typographic format where approved logo files
            have not been supplied. No endorsements or unverified testimonials are depicted.
          </p>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

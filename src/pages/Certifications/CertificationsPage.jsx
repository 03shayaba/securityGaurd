import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { CERTIFICATIONS } from '@/data/certifications';
import { IMAGES } from '@/data/images';

export default function CertificationsPage() {
  return (
    <>
      <SEO
        title="Certifications & Compliance"
        path="/certifications"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Certifications' }]}
        description="Statutory registrations and ISO standards held by NCR Guarding Solutions: GST, Udyam MSME, EPF, ESIC, Shops & Establishment, ISO 9001:2015, ISO 45001:2018 and ISO/IEC 27001:2022."
      />
      <PageHero
        eyebrow="Compliance & Standards"
        title="Certifications & Statutory Registrations."
        description="Documented regulatory registrations and ISO management standards supporting transparent, enterprise-ready security and facility partnerships."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Certifications' }]}
        image={IMAGES.heroGuard}
        imageAlt="Compliant corporate security operations"
      />

      <section className="py-7 sm:py-12 lg:py-20 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <Reveal
                key={cert.id}
                className="bg-white border border-line rounded-panel p-5 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-sage text-brand-green flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold text-muted bg-ivory px-2.5 sm:px-3 py-1 rounded-full border border-line whitespace-nowrap">
                      {cert.category}
                    </span>
                  </div>
                  <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-brand-forest mt-4 sm:mt-5">
                    {cert.code}
                  </h2>
                  <p className="font-medium text-charcoal mt-1">{cert.title}</p>
                  <p className="text-sm text-muted leading-relaxed mt-3">{cert.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 bg-sage/70 border border-line rounded-panel p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading font-bold text-xl text-brand-forest">
                Need verified compliance copies for a tender or audit?
              </h3>
              <p className="text-sm text-muted mt-1">
                Reach out to our corporate office and we will provide the official documents
                directly.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brand-forest hover:bg-brand-green text-white text-sm font-semibold px-5 py-3 rounded-lg shrink-0 transition-colors"
            >
              Contact Corporate Desk <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

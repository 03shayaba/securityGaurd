import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, FileText } from 'lucide-react';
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

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <Reveal
                key={cert.id}
                className="bg-white border border-line rounded-panel p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="w-11 h-11 rounded-xl bg-sage text-brand-green flex items-center justify-center">
                      <ShieldCheck className="w-5.5 h-5.5" />
                    </span>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-muted bg-ivory px-3 py-1 rounded-full border border-line">
                      {cert.category}
                    </span>
                  </div>
                  <h2 className="font-heading font-extrabold text-2xl text-brand-forest mt-5">
                    {cert.code}
                  </h2>
                  <p className="font-medium text-charcoal mt-1">{cert.title}</p>
                  <p className="text-sm text-muted leading-relaxed mt-3">{cert.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-line flex items-center gap-2 text-xs text-muted">
                  <FileText className="w-4 h-4 text-brand-secondary shrink-0" />
                  <span>Original document shared directly on vendor onboarding request.</span>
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
              className="inline-flex items-center gap-2 bg-brand-forest hover:bg-brand-green text-white text-sm font-semibold px-5 py-3 rounded-lg shrink-0"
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

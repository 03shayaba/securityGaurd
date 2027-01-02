import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck, ArrowLeft } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { getServiceBySlug, ALL_SERVICES } from '@/data/services';
import { COMPANY } from '@/data/company';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedServices = (service.related || [])
    .map((r) => ALL_SERVICES.find((s) => s.slug === r))
    .filter(Boolean);

  return (
    <>
      <SEO
        title={service.title}
        path={`/services/${service.slug}`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        description={service.summary}
      />

      <PageHero
        eyebrow={
          service.category === 'security'
            ? 'Security Services'
            : service.category === 'facility'
            ? 'Facility Management'
            : 'Safety & Training'
        }
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        image={service.image}
        imageAlt={service.title}
      />

      <section className="py-7 sm:py-12 lg:py-20 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-10">
              <Reveal className="bg-white border border-line rounded-panel overflow-hidden">
                <div className="aspect-[16/9] overflow-hidden bg-brand-forest">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h2 className="display-h3 text-brand-forest">Service Overview</h2>
                  <p className="mt-4 text-base text-muted leading-relaxed">{service.overview}</p>
                </div>
              </Reveal>

              {/* Scope of Services */}
              <Reveal className="bg-white border border-line rounded-panel p-6 sm:p-8">
                <h2 className="font-heading font-bold text-xl text-brand-forest mb-5">
                  Scope of Services
                </h2>
                <ul className="space-y-3">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-charcoal">
                      <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* Key Features & Suitable Industries */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Reveal className="bg-sage/60 border border-line rounded-panel p-6">
                  <h3 className="font-heading font-bold text-lg text-brand-forest mb-4">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2.5 text-sm text-charcoal">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-2 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.08} className="bg-white border border-line rounded-panel p-6">
                  <h3 className="font-heading font-bold text-lg text-brand-forest mb-4">
                    Suitable Industries
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.industries.map((ind) => (
                      <span
                        key={ind}
                        className="px-3 py-1.5 rounded-full bg-ivory border border-line text-xs font-medium text-charcoal"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* Training & Supervision */}
              <Reveal className="bg-brand-forest text-white rounded-panel p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-brand-red" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-white">
                    Training &amp; Ongoing Supervision
                  </h3>
                  <p className="text-sm sm:text-base text-sage/85 leading-relaxed mt-2">
                    Deployed personnel receive orientation covering first aid, emergency response,
                    fire procedures, lift-operating security and critical situation handling,
                    supported by periodic refresher training and inspections from local branch
                    supervisors.
                  </p>
                  <Link
                    to="/training"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-sage mt-4"
                  >
                    View Selection &amp; Training Process <ArrowRight className="w-4 h-4 text-brand-red" />
                  </Link>
                </div>
              </Reveal>

              {/* Related Services */}
              {relatedServices.length > 0 && (
                <div>
                  <h3 className="font-heading font-bold text-xl text-brand-forest mb-5">
                    Related Services
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel.slug}
                        to={rel.customRoute || `/services/${rel.slug}`}
                        className="group bg-white border border-line hover:border-brand-secondary rounded-card p-5 transition-colors"
                      >
                        <div className="font-heading font-bold text-base text-brand-forest group-hover:text-brand-green">
                          {rel.title}
                        </div>
                        <div className="text-xs text-muted mt-1.5 line-clamp-2">{rel.summary}</div>
                        <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-secondary">
                          Explore <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-red-dark"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to All Services
                </Link>
              </div>
            </div>

            {/* Sticky Desktop Enquiry Panel */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <div className="bg-white border border-line rounded-panel p-6 sm:p-7 shadow-subtle">
                <p className="eyebrow text-brand-secondary mb-2">Enquire Now</p>
                <h3 className="font-heading font-bold text-xl text-brand-forest">
                  Need {service.title}?
                </h3>
                <p className="text-sm text-muted leading-relaxed mt-2.5">
                  Share your site location, shift timing and manpower count for a tailored service
                  proposal from our operations team.
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    to={`/get-quote?service=${encodeURIComponent(service.title)}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-sm py-3.5 px-5 rounded-lg transition-colors min-h-[48px]"
                  >
                    Request a Free Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={COMPANY.phones[0].href}
                    className="w-full inline-flex items-center justify-center gap-2 border border-brand-forest text-brand-forest hover:bg-sage font-semibold text-sm py-3 px-5 rounded-lg transition-colors min-h-[46px]"
                  >
                    <Phone className="w-4 h-4 text-brand-red-dark" />
                    Call {COMPANY.phones[0].display}
                  </a>
                </div>

                <div className="mt-6 pt-5 border-t border-line text-xs text-muted space-y-1.5">
                  <p className="font-semibold text-charcoal">Service Areas</p>
                  <p>Noida · Greater Noida · Ghaziabad · Faridabad · East Delhi · Jaipur · Agra</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

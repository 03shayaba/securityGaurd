import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { INDUSTRIES } from '@/data/industries';
import { IMAGES } from '@/data/images';

export default function IndustriesPage() {
  return (
    <>
      <SEO
        title="Industries We Serve"
        path="/industries"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        description="Tailored security guarding, housekeeping and facility management across corporate offices, manufacturing, banks, hospitals, hotels, malls, schools, construction, residential societies and events."
      />
      <PageHero
        eyebrow="Sector Experience"
        title="Industries We Serve."
        description="Every site has its own visitor flow, safety priorities and housekeeping rhythm. We tailor staffing roles and supervision to fit."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        image={IMAGES.industryCorporate}
        imageAlt="Modern Indian corporate business park"
      />

      <section className="py-7 sm:py-12 lg:py-20 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          {INDUSTRIES.map((ind, idx) => (
            <Reveal
              key={ind.id}
              className="bg-white border border-line rounded-panel overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-5 min-h-[240px] bg-brand-forest overflow-hidden ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={ind.image}
                  alt={ind.title}
                  loading="lazy"
                  style={{ objectPosition: ind.imagePosition || 'center center' }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <span className="text-xs font-bold text-brand-red-dark tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="display-h3 text-brand-forest mt-1">{ind.title}</h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed mt-3">
                  {ind.description}
                </p>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ind.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-charcoal">
                      <CheckCircle2 className="w-4 h-4 text-brand-secondary shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    to="/get-quote"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-red-dark"
                  >
                    Request Staffing for {ind.title} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

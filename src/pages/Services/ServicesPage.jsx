import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Building2, Flame } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { SERVICE_CATEGORIES, ALL_SERVICES } from '@/data/services';
import { IMAGES } from '@/data/images';

const CAT_ICONS = {
  security: ShieldCheck,
  facility: Building2,
  safety: Flame,
};

export default function ServicesPage() {
  const [filter, setFilter] = useState('all');

  const visibleCategories =
    filter === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === filter);

  return (
    <>
      <SEO
        title="Our Services"
        path="/services"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        description="Explore security guarding, lady guards, event security, housekeeping, pantry services, fire safety, facade cleaning and manpower supply by NCR Guarding Solutions."
      />
      <PageHero
        eyebrow="Complete Service Portfolio"
        title="Security, Facility Management & Safety Training."
        description="Every service is backed by structured screening, clear post orders, local branch oversight and statutory registrations."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        image={IMAGES.heroFacility}
        imageAlt="Corporate facility management and security services"
      />

      {/* Category Filter Bar */}
      <div className="bg-white border-b border-line sticky top-[68px] z-30">
        <div className="max-w-site mx-auto px-4 sm:px-8 lg:px-10 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors min-h-[40px] ${
              filter === 'all'
                ? 'bg-brand-forest text-white'
                : 'bg-ivory text-charcoal hover:bg-sage border border-line'
            }`}
          >
            All Services ({ALL_SERVICES.length})
          </button>
          {SERVICE_CATEGORIES.map((cat) => {
            const count = ALL_SERVICES.filter((s) => s.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors min-h-[40px] ${
                  filter === cat.id
                    ? 'bg-brand-forest text-white'
                    : 'bg-ivory text-charcoal hover:bg-sage border border-line'
                }`}
              >
                {cat.title} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Services */}
      <div className="py-16 lg:py-20 bg-ivory space-y-20">
        {visibleCategories.map((cat) => {
          const Icon = CAT_ICONS[cat.id] || ShieldCheck;
          const items = ALL_SERVICES.filter((s) => s.category === cat.id);
          return (
            <section
              key={cat.id}
              className="max-w-site mx-auto px-5 sm:px-8 lg:px-10"
            >
              <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-line mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-forest text-white flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="display-h3 text-brand-forest">{cat.title}</h2>
                    <p className="text-sm sm:text-base text-muted mt-1 max-w-2xl">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary shrink-0">
                  {items.length} Services
                </span>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={svc.customRoute || `/services/${svc.slug}`}
                    className="group bg-white border border-line hover:border-brand-secondary rounded-card overflow-hidden flex flex-col transition-all hover:shadow-subtle"
                  >
                    <div className="h-44 overflow-hidden bg-brand-forest">
                      <img
                        src={svc.image}
                        alt={svc.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-heading font-bold text-lg text-brand-forest group-hover:text-brand-green transition-colors">
                          {svc.title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed mt-2">{svc.summary}</p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-line inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green group-hover:text-brand-red-dark">
                        View Details
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <FinalCtaSection />
    </>
  );
}

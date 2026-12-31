import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Target, Eye } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { COMPANY } from '@/data/company';
import { BRANCHES } from '@/data/branches';
import { IMAGES } from '@/data/images';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        path="/about"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        description="Learn about NCR Guarding Solutions, established in 2022 under Proprietor Ms. Pooja Bhadauria, serving Delhi NCR, Jaipur and Agra."
      />
      <PageHero
        eyebrow="About NCR Guarding Solutions"
        title="Accountable People. Disciplined Operations."
        description="Established in 2022, NCR Guarding Solutions delivers security manpower and facility management services built on verification, practical training and responsive local supervision."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        image={IMAGES.aboutTeam}
        imageAlt="NCR Guarding Solutions security team"
      />

      {/* Overview & Leadership Facts */}
      <section className="py-20 bg-white border-b border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="eyebrow text-brand-secondary">Company Overview</p>
              <h2 className="display-h2 text-brand-forest">
                A modern guarding and facility partner built for corporate reliability.
              </h2>
              <p className="text-base text-muted leading-relaxed">
                NCR Guarding Solutions serves corporate offices, manufacturing plants, banks,
                hospitals, hotels, shopping malls, schools and colleges, construction sites,
                residential societies and organized events across Delhi NCR, Jaipur and Agra.
              </p>
              <p className="text-base text-muted leading-relaxed">
                Led by Proprietor <strong className="text-charcoal">{COMPANY.proprietor}</strong>,
                the company emphasizes documented recruitment, police verification, practical
                training and active field supervision through seven regional branch desks.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="bg-ivory border border-line rounded-panel p-7 space-y-5">
                <h3 className="font-heading font-bold text-lg text-brand-forest pb-3 border-b border-line">
                  Company Snapshot
                </h3>
                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Legal Name</dt>
                    <dd className="font-semibold text-charcoal text-right">{COMPANY.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Established</dt>
                    <dd className="font-semibold text-charcoal text-right">{COMPANY.established}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Proprietor</dt>
                    <dd className="font-semibold text-charcoal text-right">{COMPANY.proprietor}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Business Category</dt>
                    <dd className="font-semibold text-charcoal sm:text-right sm:max-w-[220px]">
                      {COMPANY.businessCategory}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Service Coverage</dt>
                    <dd className="font-semibold text-charcoal text-right">
                      {COMPANY.coverageSummary} (7 Locations)
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal className="bg-brand-forest text-white rounded-panel p-8 sm:p-10">
              <Target className="w-8 h-8 text-brand-red mb-5" />
              <p className="eyebrow text-sage/80 mb-2">Our Mission</p>
              <h3 className="font-heading font-bold text-2xl text-white mb-4">
                Dependable protection &amp; workplace upkeep.
              </h3>
              <p className="text-base text-sage/85 leading-relaxed">{COMPANY.mission}</p>
            </Reveal>

            <Reveal delay={0.1} className="bg-white border border-line rounded-panel p-8 sm:p-10">
              <Eye className="w-8 h-8 text-brand-green mb-5" />
              <p className="eyebrow text-brand-secondary mb-2">Our Vision</p>
              <h3 className="font-heading font-bold text-2xl text-brand-forest mb-4">
                Trusted regional partner across North India.
              </h3>
              <p className="text-base text-muted leading-relaxed">{COMPANY.vision}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white border-y border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="eyebrow text-brand-secondary mb-3">What Guides Us</p>
            <h2 className="display-h2 text-brand-forest">Our Core Values.</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY.values.map((val, idx) => (
              <Reveal
                key={val.title}
                delay={idx * 0.06}
                className="bg-ivory border border-line rounded-card p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-brand-red-dark tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-brand-forest mt-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mt-3">{val.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Training Approach & Coverage */}
      <section className="py-20 bg-sage/45">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6">
              <div className="rounded-panel overflow-hidden border border-line aspect-[4/3]">
                <img
                  src={IMAGES.trainingSession}
                  alt="Security training session"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
              <p className="eyebrow text-brand-secondary">Training &amp; Reach</p>
              <h2 className="display-h2 text-brand-forest">
                Prepared before deployment. Supported locally.
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Personnel complete practical orientation covering first aid, emergency response,
                fire procedures, lift-operating security and critical situation handling, reinforced
                by periodic refresher and supervisor training.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {BRANCHES.map((b) => (
                  <span
                    key={b.id}
                    className="inline-flex items-center gap-1.5 bg-white border border-line px-3 py-1.5 rounded-full text-xs font-medium text-brand-forest"
                  >
                    <MapPin className="w-3.5 h-3.5 text-brand-red-dark" />
                    {b.city}
                  </span>
                ))}
              </div>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/training"
                  className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-forest text-white text-sm font-semibold px-5 py-3 rounded-lg"
                >
                  <ShieldCheck className="w-4 h-4" /> Selection &amp; Training
                </Link>
                <Link
                  to="/branches"
                  className="inline-flex items-center gap-2 border border-brand-forest text-brand-forest hover:bg-white text-sm font-semibold px-5 py-3 rounded-lg"
                >
                  View Branch Network <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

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
      <section className="py-7 sm:py-12 lg:py-16 bg-white border-b border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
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
                    <dt className="text-muted">Constitution</dt>
                    <dd className="font-semibold text-charcoal text-right">{COMPANY.constitution}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">Proprietor</dt>
                    <dd className="font-semibold text-charcoal text-right">{COMPANY.proprietor}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-muted">GSTIN</dt>
                    <dd className="font-mono font-semibold text-brand-green text-right">
                      {COMPANY.gstin}
                    </dd>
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

      {/* Mission, Vision & Focus Area */}
      <section className="py-7 sm:py-12 lg:py-16 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal className="bg-brand-forest text-white rounded-panel p-7 sm:p-10">
              <Target className="w-8 h-8 text-brand-red mb-4" />
              <p className="eyebrow text-sage/80 mb-2">Our Mission</p>
              <h3 className="font-heading font-bold text-2xl text-white mb-3">
                Dependable protection &amp; workplace upkeep.
              </h3>
              <p className="text-sm sm:text-base text-sage/85 leading-relaxed">{COMPANY.mission}</p>
            </Reveal>

            <Reveal delay={0.1} className="bg-white border border-line rounded-panel p-7 sm:p-10">
              <Eye className="w-8 h-8 text-brand-green mb-4" />
              <p className="eyebrow text-brand-secondary mb-2">Our Vision</p>
              <h3 className="font-heading font-bold text-2xl text-brand-forest mb-3">
                Effective, efficient &amp; cost-effective solutions.
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{COMPANY.vision}</p>
            </Reveal>
          </div>

          <Reveal className="bg-sage/60 border border-line rounded-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-3xl">
              <p className="eyebrow text-brand-secondary mb-1.5">Focus Area</p>
              <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                {COMPANY.focusArea}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Management Structure */}
      <section className="py-7 sm:py-12 lg:py-16 bg-white border-t border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-6 sm:mb-8">
            <p className="eyebrow text-[10.5px] sm:text-xs text-brand-secondary flex items-center gap-2.5 mb-2">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Organization
            </p>
            <h2 className="display-h2 text-brand-forest">Management Structure.</h2>
            <p className="mt-3 text-[14px] sm:text-base text-muted leading-relaxed">
              {COMPANY.management.summary}
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
            <Reveal className="rounded-xl overflow-hidden border border-line bg-white shadow-subtle">
              <div className="bg-brand-forest text-white px-4 sm:px-5 py-3.5">
                <h3 className="font-heading font-bold text-[15px] sm:text-base">
                  Leadership Team
                </h3>
              </div>
              <ul className="divide-y divide-line">
                {COMPANY.management.leadership.map((role, idx) => (
                  <li
                    key={role}
                    className="px-4 sm:px-5 py-3 flex items-center gap-3 text-[14px] sm:text-[15px]"
                  >
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold tabular-nums shrink-0 ${
                        idx === 0
                          ? 'bg-brand-red-dark text-white'
                          : 'bg-sage text-brand-green'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={
                        idx === 0
                          ? 'font-heading font-bold text-brand-forest'
                          : 'font-medium text-charcoal'
                      }
                    >
                      {role}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-xl overflow-hidden border border-line bg-white shadow-subtle"
            >
              <div className="bg-brand-forest text-white px-4 sm:px-5 py-3.5">
                <h3 className="font-heading font-bold text-[15px] sm:text-base">
                  Operational Departments
                </h3>
              </div>
              <ul className="divide-y divide-line">
                {COMPANY.management.departments.map((dept) => (
                  <li
                    key={dept}
                    className="px-4 sm:px-5 py-3 flex items-center gap-3 text-[14px] sm:text-[15px] text-charcoal"
                  >
                    <span className="w-7 h-7 rounded-md bg-sage text-brand-green flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <span className="leading-snug">{dept}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-7 sm:py-12 lg:py-16 bg-white border-y border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-6 sm:mb-8 lg:mb-10">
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
      <section className="py-7 sm:py-12 lg:py-16 bg-sage/45 border-t border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="rounded-panel overflow-hidden border border-line shadow-subtle bg-white aspect-[4/3]">
                <img
                  src={IMAGES.trainingSession}
                  alt="Security training session"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <p className="eyebrow text-[10.5px] sm:text-xs text-brand-secondary flex items-center gap-2.5 mb-2.5">
                <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
                Training &amp; Reach
              </p>
              <h2 className="display-h2 text-brand-forest">
                Prepared Before Deployment.
                <br className="hidden sm:block" /> Supported Locally.
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-base text-muted leading-relaxed">
                Personnel complete practical orientation covering first aid (including ambulance
                protocol on 102), emergency response, fire procedures, lift-operating security and
                critical situation handling — reinforced by periodic refresher and supervisor
                training.
              </p>

              {/* Clean interactive regional branch links */}
              <div className="mt-6 pt-5 border-t border-line">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-charcoal mb-3 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-brand-red-dark" />
                  <span>7 Active Branch Locations</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {BRANCHES.map((b) => (
                    <Link
                      key={b.id}
                      to={`/branches?branch=${b.id}`}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-brand-forest hover:text-white border border-line hover:border-brand-forest px-3 py-1.5 rounded-md text-xs font-semibold text-brand-forest transition-colors"
                    >
                      {b.city}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                <Link
                  to="/training"
                  className="inline-flex items-center justify-center gap-2 bg-brand-forest hover:bg-brand-green text-white text-[13px] sm:text-sm font-semibold px-4 sm:px-5 py-3 rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Training Process</span>
                </Link>
                <Link
                  to="/branches"
                  className="inline-flex items-center justify-center gap-2 border border-brand-forest bg-white hover:bg-sage text-brand-forest text-[13px] sm:text-sm font-semibold px-4 sm:px-5 py-3 rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
                >
                  <span>Branch Network</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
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

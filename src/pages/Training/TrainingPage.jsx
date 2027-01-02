import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { SELECTION_PROCESS, TRAINING_TOPICS, ELIGIBILITY_CRITERIA } from '@/data/company';
import { IMAGES } from '@/data/images';

export default function TrainingPage() {
  return (
    <>
      <SEO
        title="Selection & Training"
        path="/training"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Selection & Training' }]}
        description="Structured candidate screening, police verification, eligibility criteria for guards and supervisors, and practical safety training at NCR Guarding Solutions."
      />
      <PageHero
        eyebrow="Screening & Readiness"
        title="Selection & Training Process."
        description="Clear eligibility standards, documented background checks and practical safety training before every site deployment."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Selection & Training' }]}
        image={IMAGES.trainingSession}
        imageAlt="Security guard training session"
      />

      {/* Responsive Eligibility Comparison Table */}
      <section className="py-6 sm:py-10 lg:py-16 bg-white border-b border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-6 sm:mb-8 lg:mb-10">
            <p className="eyebrow text-brand-secondary mb-3">Recruitment Standards</p>
            <h2 className="display-h2 text-brand-forest">Guard &amp; Supervisor Requirements.</h2>
            <p className="mt-3 text-base text-muted">
              Below are the documented baseline criteria used during candidate intake and
              verification.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Guard Requirements */}
            <Reveal className="bg-ivory border border-line rounded-panel overflow-hidden">
              <div className="bg-brand-forest text-white px-6 py-4 flex items-center justify-between">
                <h3 className="font-heading font-bold text-lg">Security Guard Requirements</h3>
                <ShieldCheck className="w-5 h-5 text-brand-red" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-sage/70 text-left text-xs uppercase tracking-wider text-brand-forest">
                      <th className="px-6 py-3 font-semibold">Criterion</th>
                      <th className="px-6 py-3 font-semibold">Requirement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {ELIGIBILITY_CRITERIA.guard.map((row) => (
                      <tr key={row.criterion} className="bg-white">
                        <td className="px-6 py-3.5 font-medium text-charcoal">{row.criterion}</td>
                        <td className="px-6 py-3.5 text-muted">{row.requirement}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            {/* Supervisor Requirements */}
            <Reveal delay={0.1} className="bg-ivory border border-line rounded-panel overflow-hidden h-fit">
              <div className="bg-brand-green text-white px-6 py-4 flex items-center justify-between">
                <h3 className="font-heading font-bold text-lg">Supervisor Requirements</h3>
                <ShieldCheck className="w-5 h-5 text-sage" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-sage/70 text-left text-xs uppercase tracking-wider text-brand-forest">
                      <th className="px-6 py-3 font-semibold">Criterion</th>
                      <th className="px-6 py-3 font-semibold">Requirement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {ELIGIBILITY_CRITERIA.supervisor.map((row) => (
                      <tr key={row.criterion} className="bg-white">
                        <td className="px-6 py-3.5 font-medium text-charcoal">{row.criterion}</td>
                        <td className="px-6 py-3.5 text-muted">{row.requirement}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="px-6 py-4 text-xs text-muted bg-ivory border-t border-line">
                Only specified requirements are listed above. Additional role expectations are
                confirmed during interviews for specific client sites.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7-Step Process */}
      <section className="py-6 sm:py-10 lg:py-16 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-6 sm:mb-8 lg:mb-10">
            <p className="eyebrow text-brand-secondary mb-3">Deployment Workflow</p>
            <h2 className="display-h2 text-brand-forest">7-Step Selection &amp; Induction.</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SELECTION_PROCESS.map((item) => (
              <Reveal
                key={item.step}
                className="bg-white border border-line rounded-card p-6 flex flex-col gap-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-sage text-brand-green font-heading font-bold text-sm">
                  {item.step}
                </span>
                <h3 className="font-heading font-bold text-lg text-brand-forest">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Training Topics */}
      <section className="py-6 sm:py-10 lg:py-16 bg-white border-t border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="rounded-panel overflow-hidden border border-line aspect-[4/3]">
                <img
                  src={IMAGES.serviceFireSafety}
                  alt="Practical fire safety training drill"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="eyebrow text-brand-secondary mb-3">Curriculum Focus</p>
              <h2 className="display-h2 text-brand-forest mb-6">Core Training Topics.</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRAINING_TOPICS.map((topic) => (
                  <div
                    key={topic.title}
                    className="bg-ivory border border-line rounded-card p-4 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading font-bold text-sm text-brand-forest">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed mt-1">{topic.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

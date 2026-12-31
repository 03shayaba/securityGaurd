import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, Clock } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { IMAGES } from '@/data/images';

const HOUSEKEEPING_SERVICES = [
  {
    title: 'Floor Stripping & Waxing',
    description:
      'Periodic machine stripping, protective finish application and polishing to restore luster on commercial corridors and lobbies.',
  },
  {
    title: 'Wet & Dry Mopping',
    description:
      'Scheduled daily dust control and damp mopping keeping high-footfall walkways clean, safe and presentable.',
  },
  {
    title: 'Carpet Cleaning',
    description:
      'Deep care for carpeted corporate zones, meeting rooms and hospitality corridors removing dust and traffic marks.',
  },
  {
    title: 'Vacuuming',
    description:
      'Routine vacuuming for workstations, upholstered seating, curtains and carpeted areas with minimal disruption.',
  },
  {
    title: 'Restroom Sanitisation',
    description:
      'Frequent washroom disinfection, mirror wiping, fixture care and consumable replenishment checks across every shift.',
  },
  {
    title: 'Window & Glass Cleaning',
    description:
      'Streak-free interior glass partitions, lobby doors, balustrades and exterior facade window cleaning.',
  },
  {
    title: 'Custom Cleaning Requests',
    description:
      'Site-specific deep cleaning schedules tailored to corporate events, move-ins, industrial bays or healthcare requirements.',
  },
];

const TQM_PILLARS = [
  'Defined daily and weekly cleaning checklists per zone',
  'Regular inspections and sign-offs by site supervisors',
  'Consistent grooming, uniform discipline and hygiene awareness',
  'Responsive feedback loops with client facility teams',
];

export default function HousekeepingPage() {
  return (
    <>
      <SEO
        title="Housekeeping Services"
        path="/housekeeping"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Housekeeping' },
        ]}
        description="Commercial housekeeping services including floor stripping & waxing, wet/dry mopping, carpet cleaning, vacuuming, restroom sanitisation, glass cleaning and Total Quality Management."
      />
      <PageHero
        eyebrow="Facility Management"
        title="Commercial Housekeeping & Workplace Hygiene."
        description="Systematic cleaning programs guided by a Total Quality Management approach for corporate offices, hospitals, malls, hotels and institutions."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'Housekeeping' },
        ]}
        image={IMAGES.serviceHousekeeping}
        imageAlt="Commercial floor cleaning and housekeeping staff"
      />

      <section className="py-10 sm:py-14 lg:py-20 bg-white border-b border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="rounded-panel overflow-hidden border border-line aspect-[4/3]">
                <img
                  src={IMAGES.serviceHousekeeping}
                  alt="Trained housekeeping professionals polishing a corporate lobby floor"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
              <p className="eyebrow text-[11px] sm:text-xs text-brand-secondary flex items-center gap-2 leading-none">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-red-dark shrink-0" />
                <span>Total Quality Management</span>
              </p>
              <h2 className="font-heading font-extrabold text-brand-forest text-[1.7rem] leading-[1.14] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem]">
                Clean environments reflect organizational discipline.
              </h2>
              <p className="text-[14.5px] sm:text-base text-muted leading-relaxed">
                Our housekeeping teams follow structured schedules, defined checklists and active
                supervision so cleanliness remains consistent across morning peak hours, shift
                changes and executive visits.
              </p>
              <ul className="space-y-2.5 pt-1">
                {TQM_PILLARS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] sm:text-base text-charcoal leading-snug">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-brand-secondary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-20 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-6 sm:mb-10">
            <p className="eyebrow text-[11px] sm:text-xs text-brand-secondary mb-2">Scope of Work</p>
            <h2 className="font-heading font-extrabold text-brand-forest text-[1.65rem] leading-[1.14] tracking-[-0.025em] sm:text-4xl">
              What Our Housekeeping Covers.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {HOUSEKEEPING_SERVICES.map((svc, idx) => (
              <Reveal
                key={svc.title}
                className="bg-white border border-line rounded-card p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-brand-red-dark tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-brand-forest mt-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mt-2.5">{svc.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pantry Cross-Sell Note */}
      <section className="py-14 bg-sage/60 border-y border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Clock className="w-8 h-8 text-brand-red-dark shrink-0 mt-1" />
            <div>
              <h3 className="font-heading font-bold text-xl text-brand-forest">
                Looking for Pantry Services too?
              </h3>
              <p className="text-sm sm:text-base text-muted mt-1 max-w-2xl">
                For pantry services specifically, a substitute is guaranteed within 30 minutes in
                case of an unplanned absence.
              </p>
            </div>
          </div>
          <Link
            to="/services/pantry-services"
            className="inline-flex items-center gap-2 bg-brand-forest text-white hover:bg-brand-green font-semibold text-sm px-5 py-3 rounded-lg shrink-0"
          >
            Explore Pantry Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

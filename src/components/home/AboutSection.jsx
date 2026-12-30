import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '@/data/images';
import { Reveal } from '@/components/common/Reveal';

const FEATURES = [
  'Background-verified personnel',
  'Professional training',
  'Regular supervision',
  'Local branch support',
];

export function AboutSection() {
  return (
    <section className="py-20 lg:py-28 bg-ivory relative overflow-hidden">
      <div className="absolute inset-0 wing-pattern-light opacity-70 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric photo composition */}
          <Reveal className="lg:col-span-6 relative pb-10 sm:pb-14">
            <div className="relative rounded-panel overflow-hidden border border-line shadow-elevated aspect-[4/3]">
              <img
                src={IMAGES.aboutTeam}
                alt="NCR Guarding Solutions uniformed male and female security team"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Smaller overlapping facility photo */}
            <div className="hidden sm:block absolute bottom-0 right-4 w-[52%] rounded-card overflow-hidden border-4 border-ivory shadow-elevated aspect-[4/3]">
              <img
                src={IMAGES.aboutFacility}
                alt="Facility management housekeeping staff maintaining a corporate lobby"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Since 2022 badge */}
            <div className="absolute top-4 left-4 bg-brand-forest text-white px-4 py-2.5 rounded-lg border border-white/15 shadow-subtle">
              <div className="text-[10px] uppercase tracking-[0.18em] text-sage/80">Established</div>
              <div className="font-heading font-extrabold text-xl leading-none mt-1">
                Since <span className="text-brand-red">2022</span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Content */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-4">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Who We Are
            </p>
            <h2 className="display-h2 text-brand-forest">
              People You Can Trust.
              <br />
              Service You Can Rely On.
            </h2>
            <p className="mt-6 text-base text-muted leading-relaxed">
              NCR Guarding Solutions provides security manpower and facility management services
              for corporate offices, industries, banks, hospitals, malls, hotels, educational
              institutions, construction sites and events.
            </p>
            <p className="mt-4 text-base text-muted leading-relaxed">
              Operating across Delhi NCR, Jaipur and Agra through seven branch locations, our focus
              is straightforward: verified people, practical training, disciplined daily supervision
              and clear statutory compliance.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-3 bg-white border border-line rounded-lg px-4 py-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0" />
                  <span className="text-sm font-medium text-charcoal">{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 bg-brand-green hover:bg-brand-forest text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors min-h-[48px]"
              >
                Discover Our Company
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, User, ExternalLink, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRANCHES } from '@/data/branches';
import { Reveal } from '@/components/common/Reveal';

export function BranchNetworkSection() {
  const [selectedId, setSelectedId] = useState(BRANCHES[0].id);
  const activeBranch = BRANCHES.find((b) => b.id === selectedId) || BRANCHES[0];

  return (
    <section className="py-20 lg:py-28 bg-sage/45">
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-secondary flex items-center gap-2.5 mb-3">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              Service Coverage
            </p>
            <h2 className="display-h2 text-brand-forest">Our Branch Network.</h2>
            <p className="mt-4 text-base text-muted">
              Select a location to view branch contact details, direct phone numbers and Google Maps
              directions across Delhi NCR, Uttar Pradesh, Haryana and Rajasthan.
            </p>
          </div>
          <Link
            to="/branches"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-red-dark transition-colors shrink-0"
          >
            Full Network Directory
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Regional Directory Selector (accurate, no fabricated map coordinates) */}
          <div className="lg:col-span-7 bg-white border border-line rounded-panel p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-line mb-6">
                <div>
                  <div className="eyebrow text-muted">Regional Footprint</div>
                  <div className="font-heading font-bold text-xl text-brand-forest mt-1">
                    Delhi NCR · Uttar Pradesh · Haryana · Rajasthan
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center justify-center px-3 py-1 rounded-full bg-sage text-brand-green text-xs font-bold">
                  7 Locations
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BRANCHES.map((branch) => {
                  const isActive = branch.id === selectedId;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedId(branch.id)}
                      className={`text-left p-4 rounded-card border transition-all flex items-start justify-between gap-3 ${
                        isActive
                          ? 'bg-brand-forest text-white border-brand-forest shadow-subtle'
                          : 'bg-ivory hover:bg-sage/70 text-charcoal border-line'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <MapPin
                          className={`w-4.5 h-4.5 mt-0.5 shrink-0 ${
                            isActive ? 'text-brand-red' : 'text-brand-secondary'
                          }`}
                        />
                        <div>
                          <div className="font-heading font-bold text-base leading-tight">
                            {branch.city}
                          </div>
                          <div
                            className={`text-xs mt-1 ${
                              isActive ? 'text-sage/80' : 'text-muted'
                            }`}
                          >
                            {branch.region}
                          </div>
                        </div>
                      </div>
                      {branch.isCorporate && (
                        <span
                          className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded shrink-0 ${
                            isActive
                              ? 'bg-brand-red-dark text-white'
                              : 'bg-sage text-brand-green'
                          }`}
                        >
                          HQ
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-muted mt-6 pt-4 border-t border-line">
              Note: Direct Google Maps search links are provided for accurate navigation to each
              branch location.
            </p>
          </div>

          {/* Right Selected Branch Detail Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranch.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="h-full bg-brand-forest text-white rounded-panel p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute inset-0 wing-pattern-dark pointer-events-none" aria-hidden="true" />
                <div className="relative">
                  <span className="eyebrow text-sage/80 inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-red" />
                    {activeBranch.label}
                  </span>
                  <h3 className="font-heading font-extrabold text-3xl text-white mt-2">
                    {activeBranch.city}
                  </h3>
                  <p className="text-sm text-sage/80 mt-1">{activeBranch.region}</p>

                  <div className="mt-7 space-y-5 pt-6 border-t border-white/15">
                    <div className="flex items-start gap-3">
                      <User className="w-4.5 h-4.5 text-brand-red shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-sage/65">
                          Contact Person
                        </div>
                        <div className="text-base font-semibold text-white mt-0.5">
                          {activeBranch.contactPerson}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-4.5 h-4.5 text-brand-red shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-sage/65">
                          Direct Phone
                        </div>
                        <a
                          href={activeBranch.phoneHref}
                          className="text-base font-semibold text-white hover:text-sage mt-0.5 inline-block"
                        >
                          {activeBranch.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4.5 h-4.5 text-brand-red shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-sage/65">
                          Location Details
                        </div>
                        <p className="text-sm text-sage/90 leading-relaxed mt-0.5">
                          {activeBranch.address}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-8 pt-6 border-t border-white/15 flex flex-wrap gap-3">
                  <a
                    href={activeBranch.phoneHref}
                    className="inline-flex items-center justify-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors flex-1 min-w-[140px]"
                  >
                    <Phone className="w-4 h-4" /> Call Branch
                  </a>
                  <a
                    href={activeBranch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
                  >
                    Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

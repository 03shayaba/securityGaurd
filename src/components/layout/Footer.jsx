import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, X } from 'lucide-react';
import { BrandLogo } from '@/assets/logo/BrandLogo';
import { COMPANY } from '@/data/company';
import { BRANCHES } from '@/data/branches';

export function Footer() {
  const [policyModal, setPolicyModal] = useState(null);
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-brand-forest text-sage/90 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 wing-pattern-dark pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
            {/* Brand Intro */}
            <div className="lg:col-span-4 space-y-5">
              <div className="inline-block bg-white px-4 py-3 rounded-card">
                <BrandLogo compact />
              </div>
              <p className="text-sm text-sage/80 leading-relaxed max-w-sm">
                NCR Guarding Solutions provides trained, background-verified security manpower and
                facility management services across Delhi NCR, Jaipur and Agra since 2022.
              </p>
              <div className="space-y-2.5 text-sm">
                {COMPANY.phones.map((ph) => (
                  <a
                    key={ph.href}
                    href={ph.href}
                    className="flex items-center gap-2.5 text-white hover:text-sage transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-red shrink-0" />
                    <span>{ph.display}</span>
                    <span className="text-xs text-sage/60">({ph.label})</span>
                  </a>
                ))}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2.5 text-white hover:text-sage transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-red shrink-0" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { to: '/about', label: 'About Us' },
                  { to: '/industries', label: 'Industries' },
                  { to: '/training', label: 'Training Process' },
                  { to: '/clients', label: 'Our Clients' },
                  { to: '/certifications', label: 'Certifications' },
                  { to: '/careers', label: 'Careers' },
                  { to: '/contact', label: 'Contact Us' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h3 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-4">
                Key Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { to: '/services/security-guarding', label: 'Uniformed Security Guards' },
                  { to: '/services/lady-guards', label: 'Lady Guards' },
                  { to: '/housekeeping', label: 'Housekeeping Services' },
                  { to: '/services/pantry-services', label: 'Pantry Services' },
                  { to: '/services/event-security', label: 'Event Security' },
                  { to: '/services/fire-safety', label: 'Fire Safety' },
                  { to: '/services/facade-glass-cleaning', label: 'Facade & Glass Cleaning' },
                  { to: '/services', label: 'All Services →' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Corporate Office & Branches */}
            <div className="lg:col-span-3 space-y-5">
              <div>
                <h3 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-3">
                  Corporate Office
                </h3>
                <a
                  href={COMPANY.corporateOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-sage/80 hover:text-white transition-colors leading-relaxed"
                >
                  <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                  <span>{COMPANY.corporateOffice.address}</span>
                </a>
              </div>
              <div>
                <h3 className="text-white font-heading font-bold text-sm uppercase tracking-wider mb-2.5">
                  Branch Network
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {BRANCHES.map((b) => (
                    <Link
                      key={b.id}
                      to={`/branches?branch=${b.id}`}
                      className="text-xs px-2.5 py-1 rounded bg-white/10 hover:bg-brand-secondary text-sage hover:text-white transition-colors"
                    >
                      {b.city}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sage/70">
            <p>© {year} {COMPANY.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setPolicyModal('privacy')}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal('terms')}
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </button>
              <Link
                to="/get-quote"
                className="inline-flex items-center gap-1 text-white hover:text-sage transition-colors font-medium"
              >
                Request a Quote <ArrowUpRight className="w-3.5 h-3.5 text-brand-red" />
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="bg-white rounded-panel max-w-lg w-full p-6 sm:p-8 shadow-elevated max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h2 className="font-heading font-bold text-xl text-brand-forest">
                {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h2>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-charcoal hover:bg-sage"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {policyModal === 'privacy' ? (
              <div className="space-y-3 text-sm text-muted leading-relaxed">
                <p>
                  This website for {COMPANY.name} operates as an informational frontend without a
                  backend database. Information entered into the quotation or career enquiry forms
                  stays in your browser until you choose to send it via your email client or copy it.
                </p>
                <p>
                  When you contact us directly via phone or email ({COMPANY.email}), we use the
                  details you share strictly to respond to your security or facility management
                  enquiry.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-muted leading-relaxed">
                <p>
                  Content on this website describes the security manpower, housekeeping and facility
                  management services offered by {COMPANY.name} across Delhi NCR, Jaipur and Agra.
                </p>
                <p>
                  Service scope, staffing deployment and formal commercial terms are confirmed
                  exclusively through written proposals and agreements issued directly by{' '}
                  {COMPANY.name}. The 30-minute substitute commitment applies specifically to pantry
                  services in the event of an unplanned absence.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

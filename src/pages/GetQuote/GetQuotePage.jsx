import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Mail,
  Phone,
  Edit3,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { ALL_SERVICES } from '@/data/services';
import { INDUSTRIES } from '@/data/industries';
import { BRANCHES } from '@/data/branches';
import { COMPANY } from '@/data/company';

const quoteSchema = z.object({
  service: z.string().min(1, 'Please select a primary service'),
  industry: z.string().min(1, 'Please select an industry type'),
  companyName: z.string().min(2, 'Enter your company or organization name'),
  siteLocation: z.string().min(3, 'Enter the site address or area'),
  city: z.string().min(1, 'Select a city'),
  personnelCount: z.string().min(1, 'Specify approximate personnel required'),
  shift: z.string().min(1, 'Select shift requirement'),
  startDate: z.string().min(1, 'Choose a preferred start date'),
  fullName: z.string().min(2, 'Enter your full name'),
  phone: z.string().regex(/^[0-9+\s-]{10,15}$/, 'Enter a valid 10-digit phone number'),
  email: z.string().email('Enter a valid email address'),
  notes: z.string().optional(),
});

const STEPS = [
  { id: 1, label: 'Service', fields: ['service', 'industry'] },
  { id: 2, label: 'Site Info', fields: ['companyName', 'siteLocation', 'city'] },
  { id: 3, label: 'Staffing', fields: ['personnelCount', 'shift', 'startDate'] },
  { id: 4, label: 'Contact', fields: ['fullName', 'phone', 'email'] },
  { id: 5, label: 'Review', fields: [] },
];

export default function GetQuotePage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || 'Uniformed Security Guards';
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);

  const {
    register,
    trigger,
    getValues,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(quoteSchema),
    mode: 'onChange',
    defaultValues: {
      service: initialService,
      industry: 'Corporate Offices',
      companyName: '',
      siteLocation: '',
      city: 'Noida',
      personnelCount: '4',
      shift: '24/7 (3 × 8-hour shifts)',
      startDate: '',
      fullName: '',
      phone: '',
      email: '',
      notes: '',
    },
  });

  const values = watch();

  const handleNext = async () => {
    const currentStepObj = STEPS.find((s) => s.id === step);
    const valid = await trigger(currentStepObj.fields);
    if (valid) setStep((s) => Math.min(5, s + 1));
  };

  const handleBack = () => setStep((s) => Math.max(1, s - 1));

  const buildSummary = () => {
    const d = getValues();
    return [
      'NCR Guarding Solutions — Quotation Request Summary',
      '--------------------------------------------------',
      `Service Required: ${d.service}`,
      `Industry Type: ${d.industry}`,
      `Company / Organization: ${d.companyName}`,
      `Site Location: ${d.siteLocation}`,
      `City: ${d.city}`,
      `Personnel Count: ${d.personnelCount}`,
      `Shift Requirement: ${d.shift}`,
      `Preferred Start Date: ${d.startDate}`,
      '',
      `Contact Name: ${d.fullName}`,
      `Phone: ${d.phone}`,
      `Email: ${d.email}`,
      d.notes ? `Additional Requirements: ${d.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildSummary());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Quotation Request: ${values.service} — ${values.city}`
  )}&body=${encodeURIComponent(buildSummary())}`;

  return (
    <>
      <SEO
        title="Request a Free Quote"
        path="/get-quote"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Get a Quote' }]}
        description="Request a customized quotation for security guards, housekeeping, pantry services, event security or facility management across Delhi NCR, Jaipur and Agra."
      />
      <PageHero
        eyebrow="Quotation Enquiry"
        title="Request a Free Quote."
        description="Share your site and staffing requirements in five quick steps. Our operations team will review and respond with a tailored proposal."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Get a Quote' }]}
      />

      <section className="py-7 sm:py-10 lg:py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
              {STEPS.map((s) => {
                const isActive = s.id === step;
                const isDone = s.id < step;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      if (s.id < step) setStep(s.id);
                    }}
                    className={`flex items-center gap-2 shrink-0 ${
                      s.id < step ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        isDone
                          ? 'bg-brand-green text-white'
                          : isActive
                          ? 'bg-brand-red-dark text-white'
                          : 'bg-white border border-line text-muted'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4" /> : s.id}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold ${
                        isActive ? 'text-brand-forest' : 'text-muted'
                      }`}
                    >
                      {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="h-1.5 w-full bg-line rounded-full overflow-hidden mt-3">
              <motion.div
                className="h-full bg-brand-green"
                animate={{ width: `${(step / STEPS.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Step Card */}
          <div className="bg-white border border-line rounded-panel p-5 sm:p-9 shadow-subtle">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
              >
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <p className="eyebrow text-brand-secondary mb-1">Step 01 of 05</p>
                      <h2 className="font-heading font-bold text-2xl text-brand-forest">
                        Select Required Service
                      </h2>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Primary Service *
                      </label>
                      <select
                        {...register('service')}
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm bg-white focus:border-brand-green focus:outline-none min-h-[46px]"
                      >
                        {ALL_SERVICES.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="text-xs text-brand-red-dark mt-1">{errors.service.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Industry Type *
                      </label>
                      <select
                        {...register('industry')}
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm bg-white focus:border-brand-green focus:outline-none min-h-[46px]"
                      >
                        {INDUSTRIES.map((i) => (
                          <option key={i.id} value={i.title}>
                            {i.title}
                          </option>
                        ))}
                      </select>
                      {errors.industry && (
                        <p className="text-xs text-brand-red-dark mt-1">{errors.industry.message}</p>
                      )}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <p className="eyebrow text-brand-secondary mb-1">Step 02 of 05</p>
                      <h2 className="font-heading font-bold text-2xl text-brand-forest">
                        Site Information
                      </h2>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Company / Organization Name *
                      </label>
                      <input
                        type="text"
                        {...register('companyName')}
                        placeholder="e.g. ABC Corporate Park Pvt. Ltd."
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none min-h-[46px]"
                      />
                      {errors.companyName && (
                        <p className="text-xs text-brand-red-dark mt-1">
                          {errors.companyName.message}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          City / Service Region *
                        </label>
                        <select
                          {...register('city')}
                          className="w-full rounded-lg border border-line px-4 py-3 text-sm bg-white focus:border-brand-green focus:outline-none min-h-[46px]"
                        >
                          {BRANCHES.map((b) => (
                            <option key={b.id} value={b.city}>
                              {b.city}
                            </option>
                          ))}
                          <option value="Other (Delhi NCR / Nearby)">Other (Delhi NCR / Nearby)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Site Area / Address *
                        </label>
                        <input
                          type="text"
                          {...register('siteLocation')}
                          placeholder="Sector, Industrial Area or Landmark"
                          className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none min-h-[46px]"
                        />
                        {errors.siteLocation && (
                          <p className="text-xs text-brand-red-dark mt-1">
                            {errors.siteLocation.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <p className="eyebrow text-brand-secondary mb-1">Step 03 of 05</p>
                      <h2 className="font-heading font-bold text-2xl text-brand-forest">
                        Staffing Requirements
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Approximate Number of Personnel *
                        </label>
                        <input
                          type="number"
                          min="1"
                          {...register('personnelCount')}
                          className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none min-h-[46px]"
                        />
                        {errors.personnelCount && (
                          <p className="text-xs text-brand-red-dark mt-1">
                            {errors.personnelCount.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Preferred Start Date *
                        </label>
                        <input
                          type="date"
                          {...register('startDate')}
                          className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none min-h-[46px]"
                        />
                        {errors.startDate && (
                          <p className="text-xs text-brand-red-dark mt-1">
                            {errors.startDate.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Shift Requirements *
                      </label>
                      <select
                        {...register('shift')}
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm bg-white focus:border-brand-green focus:outline-none min-h-[46px]"
                      >
                        <option value="24/7 (3 × 8-hour shifts)">24/7 (3 × 8-hour shifts)</option>
                        <option value="24/7 (2 × 12-hour shifts)">24/7 (2 × 12-hour shifts)</option>
                        <option value="Day Shift Only">Day Shift Only</option>
                        <option value="Night Shift Only">Night Shift Only</option>
                        <option value="Event / Short-Term Duration">
                          Event / Short-Term Duration
                        </option>
                      </select>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <p className="eyebrow text-brand-secondary mb-1">Step 04 of 05</p>
                      <h2 className="font-heading font-bold text-2xl text-brand-forest">
                        Contact Information
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          {...register('fullName')}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none min-h-[46px]"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-brand-red-dark mt-1">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          {...register('phone')}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none min-h-[46px]"
                        />
                        {errors.phone && (
                          <p className="text-xs text-brand-red-dark mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none min-h-[46px]"
                      />
                      {errors.email && (
                        <p className="text-xs text-brand-red-dark mt-1">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Additional Requirements (Optional)
                      </label>
                      <textarea
                        rows={3}
                        {...register('notes')}
                        placeholder="Any special duties, lady guard requirements, housekeeping schedule or event details..."
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-brand-green focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-6">
                    <div>
                      <p className="eyebrow text-brand-secondary mb-1">Step 05 of 05</p>
                      <h2 className="font-heading font-bold text-2xl text-brand-forest">
                        Review Request Summary
                      </h2>
                    </div>

                    <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-sage/60 border border-line text-xs text-charcoal leading-relaxed">
                      <Info className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                      <span>
                        No pricing is estimated automatically and no backend database is connected.
                        Please send the prefilled enquiry using your email client or copy the
                        summary and call our team directly.
                      </span>
                    </div>

                    <div className="divide-y divide-line border border-line rounded-card bg-ivory overflow-hidden">
                      {[
                        { label: 'Service & Sector', value: `${values.service} · ${values.industry}`, editStep: 1 },
                        { label: 'Organization & Site', value: `${values.companyName} — ${values.siteLocation}, ${values.city}`, editStep: 2 },
                        { label: 'Staffing & Shift', value: `${values.personnelCount} personnel · ${values.shift} · Start: ${values.startDate}`, editStep: 3 },
                        { label: 'Contact Details', value: `${values.fullName} · ${values.phone} · ${values.email}`, editStep: 4 },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="px-5 py-4 flex items-start justify-between gap-4"
                        >
                          <div>
                            <div className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                              {row.label}
                            </div>
                            <div className="text-sm font-medium text-charcoal mt-1">
                              {row.value}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setStep(row.editStep)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green hover:underline shrink-0"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>
                        </div>
                      ))}
                      {values.notes && (
                        <div className="px-5 py-4">
                          <div className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                            Additional Requirements
                          </div>
                          <div className="text-sm text-charcoal mt-1">{values.notes}</div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors min-h-[48px]"
                      >
                        <Mail className="w-4 h-4" /> Send via Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center justify-center gap-2 border border-brand-forest text-brand-forest hover:bg-sage font-semibold text-sm px-5 py-3.5 rounded-lg transition-colors min-h-[48px]"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-brand-green" /> Summary Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" /> Copy Enquiry Summary
                          </>
                        )}
                      </button>
                      <a
                        href={COMPANY.phones[0].href}
                        className="inline-flex items-center justify-center gap-2 border border-line bg-ivory hover:bg-sage text-charcoal font-semibold text-sm px-5 py-3.5 rounded-lg transition-colors min-h-[48px]"
                      >
                        <Phone className="w-4 h-4 text-brand-red-dark" /> Call {COMPANY.phones[0].display}
                      </a>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Step Navigation Footer */}
            <div className="mt-9 pt-6 border-t border-line flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal hover:text-brand-green px-4 py-2.5 rounded-lg border border-line bg-ivory min-h-[44px]"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step < 5 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-forest text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors min-h-[46px]"
                >
                  {step === 4 ? 'Review Request' : 'Next Step'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Info, Mail, Copy, Check, Upload, Briefcase } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { ELIGIBILITY_CRITERIA, COMPANY } from '@/data/company';
import { BRANCHES } from '@/data/branches';
import { IMAGES } from '@/data/images';

const careerSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  mobile: z.string().regex(/^[0-9+\s-]{10,15}$/, 'Enter a valid 10-digit mobile number'),
  email: z.string().email('Enter a valid email address'),
  location: z.string().min(1, 'Select a preferred location'),
  category: z.string().min(1, 'Select a job category'),
  experience: z.string().min(1, 'Select experience level'),
});

const JOB_CATEGORIES = [
  'Uniformed Security Guard',
  'Lady Guard',
  'Security Supervisor',
  'Event Security / Bouncer',
  'Housekeeping Staff',
  'Pantry Attendant',
  'Lift Operator / Maintenance',
];

export default function CareersPage() {
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeError, setResumeError] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      location: 'Noida',
      category: 'Uniformed Security Guard',
      experience: 'Fresher (0 years)',
    },
  });

  const handleFileChange = (e) => {
    setResumeError('');
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }
    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (!allowed.includes(file.type)) {
      setResumeError('Please upload a PDF, DOC or DOCX file.');
      setResumeFile(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setResumeError('File size must be under 5 MB.');
      setResumeFile(null);
      return;
    }
    setResumeFile(file);
  };

  const onSubmit = (data) => {
    const lines = [
      'NCR Guarding Solutions — Career Interest Summary',
      '-----------------------------------------------',
      `Full Name: ${data.fullName}`,
      `Mobile: ${data.mobile}`,
      `Email: ${data.email}`,
      `Preferred Location: ${data.location}`,
      `Job Category: ${data.category}`,
      `Experience: ${data.experience}`,
      `Resume Selected: ${resumeFile ? resumeFile.name : 'Not attached (please attach to email)'}`,
    ];
    setSummaryText(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!summaryText) return;
    await navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoUrl = summaryText
    ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        'Career Enquiry — NCR Guarding Solutions'
      )}&body=${encodeURIComponent(summaryText)}`
    : '';

  return (
    <>
      <SEO
        title="Careers"
        path="/careers"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
        description="Explore career opportunities with NCR Guarding Solutions across Delhi NCR, Jaipur and Agra for security guards, lady guards, supervisors, housekeeping and pantry roles."
      />
      <PageHero
        eyebrow="Join Our Team"
        title="Build a Disciplined Career With Us."
        description="We welcome dependable, verified candidates across security guarding, supervision, housekeeping and pantry roles in Delhi NCR, Jaipur and Agra."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
        image={IMAGES.aboutTeam}
        imageAlt="NCR Guarding Solutions uniformed team"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal className="bg-white border border-line rounded-panel p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-brand-forest font-heading font-bold text-lg mb-4">
                  <Briefcase className="w-5 h-5 text-brand-red-dark" />
                  Available Job Categories
                </div>
                <ul className="space-y-2 text-sm text-charcoal">
                  {JOB_CATEGORIES.map((cat) => (
                    <li key={cat} className="flex items-center gap-2.5 py-1 border-b border-line/60 last:border-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0" />
                      {cat}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="bg-sage/60 border border-line rounded-panel p-6 sm:p-7 space-y-4">
                <h3 className="font-heading font-bold text-lg text-brand-forest">
                  Baseline Guard Eligibility
                </h3>
                <ul className="space-y-2 text-sm text-charcoal">
                  {ELIGIBILITY_CRITERIA.guard.slice(0, 5).map((r) => (
                    <li key={r.criterion} className="flex justify-between gap-2">
                      <span className="text-muted">{r.criterion}</span>
                      <span className="font-medium text-right">{r.requirement}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted pt-2 border-t border-line">
                  Supervisors require graduation in any subject, residence proof, police
                  verification, photographs and experience certificate.
                </p>
              </Reveal>
            </div>

            {/* Right Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-white border border-line rounded-panel p-6 sm:p-8 shadow-subtle">
                <h2 className="font-heading font-bold text-2xl text-brand-forest">
                  Job Interest Form
                </h2>
                <div className="mt-4 mb-6 flex items-start gap-2.5 p-3.5 rounded-lg bg-sage/60 border border-line text-xs text-charcoal leading-relaxed">
                  <Info className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                  <span>
                    Frontend-only notice: No online backend endpoint is connected yet. Submitting
                    this form validates your details and prepares an email summary you can send
                    directly to {COMPANY.email} (attach your resume file manually in your email
                    app).
                  </span>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        {...register('fullName')}
                        className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm focus:border-brand-green focus:outline-none min-h-[44px]"
                        placeholder="Enter your name"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-brand-red-dark mt-1">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        {...register('mobile')}
                        className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm focus:border-brand-green focus:outline-none min-h-[44px]"
                        placeholder="e.g. 98765 43210"
                      />
                      {errors.mobile && (
                        <p className="text-xs text-brand-red-dark mt-1">{errors.mobile.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm focus:border-brand-green focus:outline-none min-h-[44px]"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-brand-red-dark mt-1">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Preferred Location *
                      </label>
                      <select
                        {...register('location')}
                        className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm bg-white focus:border-brand-green focus:outline-none min-h-[44px]"
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.id} value={b.city}>
                            {b.city}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Job Category *
                      </label>
                      <select
                        {...register('category')}
                        className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm bg-white focus:border-brand-green focus:outline-none min-h-[44px]"
                      >
                        {JOB_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Experience *
                      </label>
                      <select
                        {...register('experience')}
                        className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm bg-white focus:border-brand-green focus:outline-none min-h-[44px]"
                      >
                        <option value="Fresher (0 years)">Fresher (0 years)</option>
                        <option value="1–2 years">1–2 years</option>
                        <option value="3–5 years">3–5 years</option>
                        <option value="5+ years">5+ years</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1.5">
                      Resume Selection (PDF / DOC / DOCX, max 5 MB — validated locally)
                    </label>
                    <label className="flex items-center justify-between gap-3 rounded-lg border border-dashed border-brand-secondary/50 bg-ivory px-4 py-3.5 cursor-pointer hover:bg-sage/40 transition-colors">
                      <div className="flex items-center gap-3 text-sm text-charcoal truncate">
                        <Upload className="w-4.5 h-4.5 text-brand-secondary shrink-0" />
                        <span className="truncate">
                          {resumeFile ? resumeFile.name : 'Choose resume file'}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-brand-green shrink-0">Browse</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                    {resumeError && (
                      <p className="text-xs text-brand-red-dark mt-1">{resumeError}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-forest text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors min-h-[48px]"
                  >
                    Prepare Email Summary
                  </button>
                </form>

                {summaryText && (
                  <div className="mt-7 pt-6 border-t border-line space-y-4">
                    <p className="text-sm font-semibold text-brand-forest">
                      Your enquiry summary is ready (not uploaded to a server):
                    </p>
                    <pre className="bg-ivory border border-line rounded-lg p-4 text-xs text-charcoal whitespace-pre-wrap font-mono">
                      {summaryText}
                    </pre>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white font-semibold text-sm px-5 py-2.5 rounded-lg"
                      >
                        <Mail className="w-4 h-4" /> Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 border border-line bg-white hover:bg-sage text-charcoal font-semibold text-sm px-5 py-2.5 rounded-lg"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-brand-green" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" /> Copy Summary
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

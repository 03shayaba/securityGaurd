import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '@/components/common/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <section className="py-28 px-5 sm:px-8 text-center bg-ivory">
        <div className="max-w-lg mx-auto">
          <p className="font-heading font-extrabold text-7xl text-brand-forest">
            4<span className="text-brand-red">0</span>4
          </p>
          <h1 className="display-h3 text-brand-forest mt-4">Page Not Found</h1>
          <p className="text-base text-muted mt-3 leading-relaxed">
            The page you are looking for may have been moved or does not exist. Let&apos;s get you
            back to our main site.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 bg-brand-green hover:bg-brand-forest text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Homepage
          </Link>
        </div>
      </section>
    </>
  );
}

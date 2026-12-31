import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  imageAlt = '',
  children,
}) {
  return (
    <section className="relative bg-brand-forest text-white overflow-hidden">
      <div className="absolute inset-0 wing-pattern-dark pointer-events-none" aria-hidden="true" />
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover object-[72%_20%]"
          />
          {/* Strong dark-forest gradient on left for text, light on right so image stays vivid */}
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                'linear-gradient(105deg, rgba(6,43,25,0.92) 0%, rgba(6,43,25,0.78) 65%, rgba(6,43,25,0.48) 100%)',
            }}
          />
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(6,43,25,0.96) 0%, rgba(6,43,25,0.88) 42%, rgba(6,43,25,0.44) 68%, rgba(6,43,25,0.12) 100%)',
            }}
          />
        </div>
      )}

      <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-sage/80">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    {isLast ? (
                      <span className="text-white font-medium" aria-current="page">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link to={crumb.to} className="hover:text-white transition-colors">
                        {crumb.label}
                      </Link>
                    )}
                    {!isLast && <ChevronRight className="w-3.5 h-3.5 text-sage/50" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="eyebrow text-sage/90 flex items-center gap-2.5 mb-4">
              <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="display-h2 text-white">{title}</h1>
          {description && (
            <p className="mt-5 text-base sm:text-lg text-sage/85 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}

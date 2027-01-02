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
  // Compact dark banner variant when no image is provided (e.g. Get a Quote)
  if (!image) {
    return (
      <section className="relative bg-brand-forest text-white overflow-hidden">
        <div className="absolute inset-0 wing-pattern-dark pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14 md:py-16">
          {breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-3.5 md:mb-5">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-sage/85 font-medium">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <li key={crumb.label} className="inline-flex items-center gap-1.5">
                      {isLast ? (
                        <span className="text-white" aria-current="page">
                          {crumb.label}
                        </span>
                      ) : (
                        <Link to={crumb.to} className="hover:text-white transition-colors">
                          {crumb.label}
                        </Link>
                      )}
                      {!isLast && <ChevronRight className="w-3.5 h-3.5 text-sage/55" />}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="eyebrow text-[10.5px] sm:text-xs text-sage/90 flex items-center gap-2.5 mb-2.5">
                <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="font-heading font-extrabold text-white text-[1.75rem] sm:text-4xl lg:text-5xl tracking-[-0.025em] leading-[1.1]">
              {title}
            </h1>
            {description && (
              <p className="mt-3 md:mt-4 text-[14px] sm:text-base lg:text-lg text-sage/85 leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
            {children && <div className="mt-5">{children}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* MOBILE (< md): Compact photo banner + bottom gradient title + ivory intro strip */}
      <div className="md:hidden">
        <section className="relative bg-brand-forest text-white overflow-hidden">
          <div className="relative h-[220px] sm:h-[260px] w-full">
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-full object-cover object-[center_20%]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,43,25,0.06) 0%, rgba(6,43,25,0.20) 45%, rgba(6,43,25,0.90) 86%, rgba(6,43,25,0.97) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 px-5 sm:px-8 pb-5">
              {breadcrumbs.length > 0 && (
                <nav aria-label="Breadcrumb" className="mb-1.5">
                  <ol className="flex flex-wrap items-center gap-1.5 text-xs text-sage/90 font-medium">
                    {breadcrumbs.map((crumb, idx) => {
                      const isLast = idx === breadcrumbs.length - 1;
                      return (
                        <li key={crumb.label} className="inline-flex items-center gap-1.5">
                          {isLast ? (
                            <span className="text-white" aria-current="page">
                              {crumb.label}
                            </span>
                          ) : (
                            <Link to={crumb.to} className="hover:text-white transition-colors">
                              {crumb.label}
                            </Link>
                          )}
                          {!isLast && <ChevronRight className="w-3.5 h-3.5 text-sage/60" />}
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              )}
              <h1 className="font-heading font-extrabold text-white text-[1.65rem] sm:text-3xl tracking-[-0.025em] leading-[1.1]">
                {title}
              </h1>
            </div>
          </div>
        </section>

        {(description || children) && (
          <div className="bg-ivory border-b border-line">
            <div className="px-5 sm:px-8 py-4">
              <span className="block w-8 h-[3px] bg-brand-red mb-3" aria-hidden="true" />
              {description && (
                <p className="text-[14px] sm:text-[15px] text-charcoal leading-relaxed">
                  {description}
                </p>
              )}
              {children && <div className="mt-4">{children}</div>}
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP (>= md): Seamless full-bleed right photo blended smoothly into left dark forest green */}
      <section className="hidden md:flex relative bg-brand-forest text-white overflow-hidden min-h-[340px] lg:min-h-[380px] items-center">
        {/* Right edge-to-edge photo (zero box border, zero rounded corners) */}
        <div className="absolute inset-y-0 right-0 w-[56%] lg:w-[58%] overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover object-[center_20%]"
          />
          {/* Seamless butter-smooth feather at left edge (kills vertical seam); 0% on right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #062B19 0%, #062B19 2%, rgba(6,43,25,0.82) 10%, rgba(6,43,25,0.35) 21%, rgba(6,43,25,0) 34%)',
            }}
          />
        </div>

        <div className="absolute inset-0 wing-pattern-dark opacity-70 pointer-events-none" aria-hidden="true" />

        <div className="relative w-full max-w-site mx-auto px-8 lg:px-10 py-12 lg:py-14">
          <div className="max-w-[46%] lg:max-w-[44%]">
            {breadcrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="mb-4">
                <ol className="flex flex-wrap items-center gap-1.5 text-xs text-sage/80 font-medium">
                  {breadcrumbs.map((crumb, idx) => {
                    const isLast = idx === breadcrumbs.length - 1;
                    return (
                      <li key={crumb.label} className="inline-flex items-center gap-1.5">
                        {isLast ? (
                          <span className="text-white" aria-current="page">
                            {crumb.label}
                          </span>
                        ) : (
                          <Link to={crumb.to} className="hover:text-white transition-colors">
                            {crumb.label}
                          </Link>
                        )}
                        {!isLast && <ChevronRight className="w-3.5 h-3.5 text-sage/55" />}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}

            {eyebrow && (
              <p className="eyebrow text-xs text-sage/90 flex items-center gap-2.5 mb-3">
                <span className="w-6 h-0.5 bg-brand-red inline-block" aria-hidden="true" />
                {eyebrow}
              </p>
            )}

            <h1 className="font-heading font-extrabold text-white text-3xl lg:text-[2.65rem] tracking-[-0.025em] leading-[1.08]">
              {title}
            </h1>

            {description && (
              <p className="mt-4 text-sm lg:text-[15.5px] text-sage/85 leading-relaxed">
                {description}
              </p>
            )}

            {children && <div className="mt-5">{children}</div>}
          </div>
        </div>
      </section>
    </>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Building2,
  Flame,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '@/assets/logo/BrandLogo';
import { COMPANY } from '@/data/company';
import { SERVICE_CATEGORIES, ALL_SERVICES } from '@/data/services';

const CATEGORY_ICONS = {
  security: ShieldCheck,
  facility: Building2,
  safety: Flame,
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMegaCat, setActiveMegaCat] = useState('security');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileServiceCat, setMobileServiceCat] = useState(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const megaRef = useRef(null);
  const moreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  // Body scroll lock for mobile drawer
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close mega/more menu on Escape or outside click
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClick = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClick);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClick);
    };
  }, []);

  const currentCat = SERVICE_CATEGORIES.find((c) => c.id === activeMegaCat) || SERVICE_CATEGORIES[0];
  const currentServices = ALL_SERVICES.filter((s) => s.category === activeMegaCat).slice(0, 8);

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive ? 'text-brand-green' : 'text-charcoal hover:text-brand-green'
    }`;

  return (
    <>
      {/* Slim dark-green top information bar */}
      <div className="bg-brand-forest text-sage/90 text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-site mx-auto px-4 sm:px-8 lg:px-10 h-9 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
              <span className="truncate">Serving {COMPANY.coverageSummary}</span>
            </span>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-sage/70 shrink-0" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <a
              href={COMPANY.phones[0].href}
              className="inline-flex items-center gap-1 sm:gap-1.5 font-medium text-white hover:text-sage transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-brand-red shrink-0" />
              <span>{COMPANY.phones[0].display}</span>
            </a>
            <Link
              to="/contact"
              className="hidden md:inline-block hover:text-white transition-colors border-l border-white/15 pl-5"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line transition-all duration-300 ${
          scrolled ? 'shadow-subtle' : ''
        }`}
      >
        <div
          className={`max-w-site mx-auto px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-3 sm:gap-4 transition-all duration-300 ${
            scrolled ? 'h-[68px]' : 'h-[80px]'
          }`}
        >
          <Link to="/" aria-label="NCR Guarding Solutions Home" className="shrink-0">
            <BrandLogo compact={scrolled} />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-7">
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand-green rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  About Us
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand-green rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Services Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  location.pathname.startsWith('/services') || location.pathname === '/housekeeping'
                    ? 'text-brand-green'
                    : 'text-charcoal hover:text-brand-green'
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            <NavLink to="/industries" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Industries
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand-green rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/training" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Training
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand-green rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/branches" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Our Network
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand-green rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* More Dropdown */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-charcoal hover:text-brand-green transition-colors whitespace-nowrap"
              >
                More
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-2 w-52 bg-white border border-line rounded-card shadow-elevated py-2 z-50"
                  >
                    {[
                      { to: '/clients', label: 'Our Clients' },
                      { to: '/certifications', label: 'Certifications' },
                      { to: '/housekeeping', label: 'Housekeeping' },
                      { to: '/careers', label: 'Careers' },
                      { to: '/contact', label: 'Contact Us' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block px-4 py-2 text-sm text-charcoal hover:bg-sage hover:text-brand-green transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              to="/get-quote"
              className="hidden sm:inline-flex items-center gap-2 bg-brand-red-dark hover:bg-brand-red text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap min-h-[42px]"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-brand-forest hover:bg-sage transition-colors"
            >
              <Menu className="w-6 h-6" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Flush Header-Attached Services Mega Menu (zero gap, centered, compact) */}
        <AnimatePresence>
          {megaOpen && (
            <div
              ref={megaRef}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
              className="hidden lg:flex absolute inset-x-0 top-full justify-center px-4 z-50 pointer-events-none"
            >
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="pointer-events-auto w-full max-w-[780px] bg-white border border-t-0 border-line rounded-b-xl rounded-t-none shadow-elevated overflow-hidden"
              >
                <div className="grid grid-cols-12">
                  {/* Left Categories */}
                  <div className="col-span-4 bg-ivory p-3 border-r border-line flex flex-col justify-between">
                    <div className="space-y-1">
                      <p className="eyebrow text-[10px] text-muted px-2.5 py-1.5">
                        Service Groups
                      </p>
                      {SERVICE_CATEGORIES.map((cat) => {
                        const Icon = CATEGORY_ICONS[cat.id] || ShieldCheck;
                        const active = activeMegaCat === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setActiveMegaCat(cat.id)}
                            onClick={() => setActiveMegaCat(cat.id)}
                            className={`w-full text-left px-2.5 py-2.5 rounded-lg flex items-center gap-2 transition-colors ${
                              active
                                ? 'bg-white text-brand-green shadow-subtle border border-line'
                                : 'text-charcoal hover:bg-sage/60 border border-transparent'
                            }`}
                          >
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                active ? 'text-brand-red-dark' : 'text-brand-secondary'
                              }`}
                            />
                            <span className="text-[13px] font-semibold leading-tight truncate">
                              {cat.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <Link
                      to="/services"
                      className="mt-3 mx-1 inline-flex items-center justify-between text-xs font-semibold text-brand-green hover:text-brand-red-dark transition-colors pt-2.5 border-t border-line"
                    >
                      View All Services
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Right Clean 2-Column Service Links */}
                  <div className="col-span-8 p-4 sm:p-5">
                    <p className="eyebrow text-[10px] text-muted mb-2.5 px-2">
                      {currentCat.title}
                    </p>
                    <ul className="grid grid-cols-2 gap-1.5">
                      {currentServices.map((svc) => (
                        <li key={svc.slug}>
                          <Link
                            to={svc.customRoute || `/services/${svc.slug}`}
                            className="group flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover:bg-sage/65 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="text-[13px] font-semibold text-charcoal group-hover:text-brand-green leading-snug">
                                {svc.title}
                              </div>
                              <div className="text-[11px] text-muted line-clamp-1 mt-0.5">
                                {svc.summary}
                              </div>
                            </div>
                            <ArrowRight className="w-3 h-3 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 h-[100dvh] z-[70] bg-brand-forest text-white flex flex-col overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between px-4 sm:px-5 h-[70px] border-b border-white/10 shrink-0">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo size="drawer" onLight={false} />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-3 text-[16px] font-heading font-bold border-b border-white/10 hover:text-sage"
                >
                  {item.label}
                </Link>
              ))}

              {/* Expandable Service Categories (collapsed by default so full menu fits!) */}
              <div className="border-b border-white/10">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full py-3 flex items-center justify-between text-[16px] font-heading font-bold"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-2"
                    >
                      <Link
                        to="/services"
                        className="flex items-center gap-1.5 py-3 text-xs font-semibold text-sage hover:text-white border-t border-white/10"
                      >
                        All Services Overview <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {SERVICE_CATEGORIES.map((cat) => {
                        const isCatOpen = mobileServiceCat === cat.id;
                        return (
                          <div key={cat.id} className="border-t border-white/10">
                            <button
                              type="button"
                              aria-expanded={isCatOpen}
                              onClick={() => setMobileServiceCat(isCatOpen ? null : cat.id)}
                              className="w-full py-3 flex items-center justify-between text-left text-[13px] font-semibold text-sage/95 hover:text-white"
                            >
                              <span>{cat.title}</span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                                  isCatOpen ? 'rotate-180 text-brand-red' : 'text-sage/70'
                                }`}
                              />
                            </button>
                            <AnimatePresence initial={false}>
                              {isCatOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.18 }}
                                  className="overflow-hidden"
                                >
                                  <div className="grid grid-cols-1 gap-0.5 pl-3 pb-3">
                                    {ALL_SERVICES.filter((s) => s.category === cat.id).map((svc) => (
                                      <Link
                                        key={svc.slug}
                                        to={svc.customRoute || `/services/${svc.slug}`}
                                        className="py-1.5 text-[13px] text-white/85 hover:text-white"
                                      >
                                        {svc.title}
                                      </Link>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { to: '/housekeeping', label: 'Housekeeping' },
                { to: '/industries', label: 'Industries' },
                { to: '/training', label: 'Selection & Training' },
                { to: '/clients', label: 'Our Clients' },
                { to: '/certifications', label: 'Certifications' },
                { to: '/branches', label: 'Our Network' },
                { to: '/careers', label: 'Careers' },
                { to: '/contact', label: 'Contact Us' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-3 text-[16px] font-heading font-bold border-b border-white/10 last:border-0 hover:text-sage"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div
              className="px-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5 shrink-0 bg-black/20"
              style={{ paddingBottom: 'calc(0.875rem + env(safe-area-inset-bottom, 0px))' }}
            >
              <a
                href={COMPANY.phones[0].href}
                className="inline-flex items-center justify-center gap-1.5 border border-white/25 text-white text-sm font-semibold py-2.5 rounded-lg min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                Call Now
              </a>
              <Link
                to="/get-quote"
                className="inline-flex items-center justify-center gap-1.5 bg-brand-red-dark text-white text-sm font-semibold py-2.5 rounded-lg min-h-[44px]"
              >
                Get Quote
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

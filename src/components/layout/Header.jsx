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
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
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
      <div className="bg-brand-forest text-sage/90 text-xs border-b border-white/10">
        <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-10 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
              <span className="truncate">Serving {COMPANY.coverageSummary}</span>
            </span>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-sage/70 shrink-0" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={COMPANY.phones[0].href}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-sage transition-colors"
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
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line transition-all duration-300 ${
          scrolled ? 'shadow-subtle' : ''
        }`}
      >
        <div
          className={`max-w-site mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'h-[66px]' : 'h-[78px]'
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
              ref={megaRef}
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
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

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="fixed left-1/2 -translate-x-1/2 top-[114px] w-[min(1060px,94vw)] bg-white border border-line rounded-panel shadow-elevated overflow-hidden z-50"
                  >
                    <div className="grid grid-cols-12">
                      {/* Left Categories */}
                      <div className="col-span-3 bg-ivory p-4 border-r border-line flex flex-col justify-between">
                        <div className="space-y-1">
                          <p className="eyebrow text-muted px-3 py-2">Service Groups</p>
                          {SERVICE_CATEGORIES.map((cat) => {
                            const Icon = CATEGORY_ICONS[cat.id] || ShieldCheck;
                            const active = activeMegaCat === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onMouseEnter={() => setActiveMegaCat(cat.id)}
                                onClick={() => setActiveMegaCat(cat.id)}
                                className={`w-full text-left px-3 py-3 rounded-lg flex items-start gap-2.5 transition-colors ${
                                  active
                                    ? 'bg-white text-brand-green shadow-subtle border border-line'
                                    : 'text-charcoal hover:bg-sage/60 border border-transparent'
                                }`}
                              >
                                <Icon
                                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                                    active ? 'text-brand-red-dark' : 'text-brand-secondary'
                                  }`}
                                />
                                <div>
                                  <div className="text-sm font-semibold leading-tight">{cat.title}</div>
                                  <div className="text-[11px] text-muted mt-0.5 line-clamp-2">
                                    {cat.description}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        <Link
                          to="/services"
                          className="mt-4 mx-2 inline-flex items-center justify-between text-xs font-semibold text-brand-green hover:text-brand-red-dark transition-colors pt-3 border-t border-line"
                        >
                          View All Services
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      {/* Middle Service Links */}
                      <div className="col-span-5 p-6">
                        <p className="eyebrow text-muted mb-3">{currentCat.title}</p>
                        <ul className="grid grid-cols-1 gap-1.5">
                          {currentServices.map((svc) => (
                            <li key={svc.slug}>
                              <Link
                                to={svc.customRoute || `/services/${svc.slug}`}
                                className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-sage/70 transition-colors"
                              >
                                <div>
                                  <div className="text-sm font-medium text-charcoal group-hover:text-brand-green">
                                    {svc.title}
                                  </div>
                                  <div className="text-[11px] text-muted line-clamp-1">
                                    {svc.summary}
                                  </div>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Right Contextual Photo */}
                      <div className="col-span-4 relative bg-brand-forest overflow-hidden min-h-[300px]">
                        <img
                          src={currentCat.image}
                          alt={currentCat.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/50 to-transparent" />
                        <div className="relative h-full p-6 flex flex-col justify-end text-white">
                          <p className="eyebrow text-sage/90 mb-1">Featured</p>
                          <h3 className="font-heading font-bold text-xl">{currentCat.title}</h3>
                          <p className="text-xs text-sage/85 mt-2 leading-relaxed">
                            {currentCat.description}
                          </p>
                          <Link
                            to={currentCat.id === 'facility' ? '/housekeeping' : '/services'}
                            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-sage"
                          >
                            {currentCat.id === 'facility' ? 'Explore Housekeeping' : 'Explore Category'}
                            <ArrowRight className="w-3.5 h-3.5 text-brand-red" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line text-charcoal hover:bg-sage transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-brand-forest text-white flex flex-col overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between px-5 h-[72px] border-b border-white/10 shrink-0">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo compact onLight={false} />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-lg border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 px-5 py-6 space-y-1">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-3.5 text-lg font-heading font-bold border-b border-white/10 hover:text-sage"
                >
                  {item.label}
                </Link>
              ))}

              {/* Expandable Service Categories */}
              <div className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full py-3.5 flex items-center justify-between text-lg font-heading font-bold"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pb-3 pl-2 space-y-3"
                    >
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage hover:text-white"
                      >
                        All Services Overview <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {SERVICE_CATEGORIES.map((cat) => (
                        <div key={cat.id} className="space-y-1.5">
                          <div className="text-[11px] uppercase tracking-[0.14em] text-sage/70 font-semibold">
                            {cat.title}
                          </div>
                          <div className="grid grid-cols-1 gap-1 pl-2">
                            {ALL_SERVICES.filter((s) => s.category === cat.id)
                              .slice(0, 5)
                              .map((svc) => (
                                <Link
                                  key={svc.slug}
                                  to={svc.customRoute || `/services/${svc.slug}`}
                                  className="py-1.5 text-sm text-white/90 hover:text-white"
                                >
                                  {svc.title}
                                </Link>
                              ))}
                          </div>
                        </div>
                      ))}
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
                  className="block py-3.5 text-lg font-heading font-bold border-b border-white/10 hover:text-sage"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="px-5 py-6 border-t border-white/10 space-y-3 shrink-0 bg-black/15">
              <Link
                to="/get-quote"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-red-dark text-white font-semibold py-3.5 rounded-lg min-h-[48px]"
              >
                Request a Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY.phones[0].href}
                className="w-full inline-flex items-center justify-center gap-2 border border-white/25 text-white font-medium py-3 rounded-lg min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-brand-red" />
                {COMPANY.phones[0].display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const ServicesPage = lazy(() => import('@/pages/Services/ServicesPage'));
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetails/ServiceDetailPage'));
const HousekeepingPage = lazy(() => import('@/pages/Housekeeping/HousekeepingPage'));
const TrainingPage = lazy(() => import('@/pages/Training/TrainingPage'));
const IndustriesPage = lazy(() => import('@/pages/Industries/IndustriesPage'));
const ClientsPage = lazy(() => import('@/pages/Clients/ClientsPage'));
const CertificationsPage = lazy(() => import('@/pages/Certifications/CertificationsPage'));
const BranchesPage = lazy(() => import('@/pages/Branches/BranchesPage'));
const CareersPage = lazy(() => import('@/pages/Careers/CareersPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const GetQuotePage = lazy(() => import('@/pages/GetQuote/GetQuotePage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-ivory">
      <div className="w-8 h-8 rounded-full border-2 border-brand-green border-t-transparent animate-spin" aria-label="Loading page" />
    </div>
  );
}

export function AppRoutes() {
  return (
    <Layout>
      <ErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/housekeeping" element={<HousekeepingPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/branches" element={<BranchesPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/get-quote" element={<GetQuotePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Layout>
  );
}

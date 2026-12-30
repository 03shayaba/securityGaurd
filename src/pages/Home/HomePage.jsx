import React from 'react';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/components/home/HeroSection';
import { AboutSection } from '@/components/home/AboutSection';
import { ServicesExplorer } from '@/components/home/ServicesExplorer';
import { IndustriesSection } from '@/components/home/IndustriesSection';
import { TrainingTimeline } from '@/components/home/TrainingTimeline';
import { PantryCommitment } from '@/components/home/PantryCommitment';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { ClientsSection } from '@/components/home/ClientsSection';
import { CertificationsSection } from '@/components/home/CertificationsSection';
import { BranchNetworkSection } from '@/components/home/BranchNetworkSection';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';

export default function HomePage() {
  return (
    <>
      <SEO
        path="/"
        includeBusinessSchema
        description="NCR Guarding Solutions provides trained, verified security guards, housekeeping, pantry services, event security and facility management across Delhi NCR, Jaipur and Agra."
      />
      <HeroSection />
      <AboutSection />
      <ServicesExplorer />
      <IndustriesSection />
      <TrainingTimeline />
      <PantryCommitment />
      <WhyChooseUs />
      <ClientsSection />
      <CertificationsSection />
      <BranchNetworkSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}

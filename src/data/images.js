// Centralized image registry — swap any import here to replace site photography.
import heroGuard from '@/assets/images/hero-guard.jpg';
import heroFacility from '@/assets/images/hero-facility.jpg';
import heroEvent from '@/assets/images/hero-event.jpg';
import aboutTeam from '@/assets/images/about-team.jpg';
import aboutFacility from '@/assets/images/about-facility.jpg';
import trainingSession from '@/assets/images/training-session.jpg';
import serviceHousekeeping from '@/assets/images/service-housekeeping.jpg';
import serviceFireSafety from '@/assets/images/service-fire-safety.jpg';
import servicePantry from '@/assets/images/service-pantry.jpg';
import serviceLadyGuard from '@/assets/images/service-lady-guard.jpg';
import industryCorporate from '@/assets/images/industry-corporate.jpg';

export const IMAGES = {
  heroGuard,
  heroFacility,
  heroEvent,
  aboutTeam,
  aboutFacility,
  trainingSession,
  // Contextual assignments using the cohesive generated editorial photo set
  supervisorInspection: heroGuard,
  serviceHousekeeping,
  serviceFireSafety,
  servicePantry,
  serviceFacade: aboutFacility,
  serviceLadyGuard,
  industryCorporate,
  industryManufacturing: serviceFireSafety,
  industryHealthcare: heroFacility,
  industryHospitality: servicePantry,
  industryConstruction: aboutTeam,
};

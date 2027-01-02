import { IMAGES } from './images';

export const SERVICE_CATEGORIES = [
  {
    id: 'security',
    title: 'Security Services',
    shortTitle: 'Security',
    description:
      'Disciplined, verified guarding manpower for corporate campuses, industrial sites, residential societies and live events.',
    image: IMAGES.serviceSecurityGuard,
  },
  {
    id: 'facility',
    title: 'Facility Management',
    shortTitle: 'Facility',
    description:
      'Housekeeping, pantry services, maintenance staff, facade cleaning, horticulture and general manpower support.',
    image: IMAGES.serviceHousekeeping,
  },
  {
    id: 'safety',
    title: 'Safety & Training',
    shortTitle: 'Safety & Training',
    description:
      'Fire safety readiness, security surveys, site audits and structured basic, refresher and supervisor courses.',
    image: IMAGES.serviceFireSafety,
  },
];

export const FEATURED_SERVICES = [
  {
    num: '01',
    slug: 'security-guarding',
    title: 'Security Guarding',
    category: 'security',
    image: IMAGES.serviceSecurityGuard,
    shortDescription:
      'Uniformed guards trained for access control, visitor management, patrolling, material movement logs and disciplined gate supervision.',
    benefits: [
      'Background and police verified personnel',
      'Shift handovers and visitor register discipline',
      'Regular supervisor inspections and briefings',
    ],
  },
  {
    num: '02',
    slug: 'housekeeping',
    title: 'Housekeeping',
    category: 'facility',
    customRoute: '/housekeeping',
    image: IMAGES.serviceHousekeeping,
    shortDescription:
      'Systematic commercial cleaning using Total Quality Management practices covering floors, carpets, restrooms, glass and custom site requests.',
    benefits: [
      'Floor stripping, waxing and wet/dry mopping',
      'Carpet cleaning, vacuuming and restroom sanitisation',
      'Scheduled checklists and supervisor sign-off',
    ],
  },
  {
    num: '03',
    slug: 'facility-management',
    title: 'Facility Management',
    category: 'facility',
    image: IMAGES.serviceFacilityMgmt,
    shortDescription:
      'Integrated workplace upkeep combining maintenance staff, lift operators, horticulture and housekeeping under coordinated supervision.',
    benefits: [
      'Single point of contact for soft facility needs',
      'Tailored schedules for corporate and commercial sites',
      'Ongoing quality reviews with client teams',
    ],
  },
  {
    num: '04',
    slug: 'event-security',
    title: 'Event Security',
    category: 'security',
    image: IMAGES.serviceEventSecurity,
    shortDescription:
      'Structured crowd guidance, entry screening, VIP lane support, parking attendants and traffic marshals for exhibitions and gatherings.',
    benefits: [
      'Coordinated entry and exit flow management',
      'Trained bouncers, marshals and lady guards',
      'Briefings aligned to event schedules and venues',
    ],
  },
  {
    num: '05',
    slug: 'fire-safety',
    title: 'Fire Safety',
    category: 'safety',
    image: IMAGES.serviceFireSafety,
    shortDescription:
      'Preventive fire safety awareness, extinguisher readiness checks, alarm response drills and emergency evacuation coordination.',
    benefits: [
      'Hands-on extinguisher and alarm procedure drills',
      'Hazard spotting during routine patrols',
      'Calm evacuation and assembly point guidance',
    ],
  },
  {
    num: '06',
    slug: 'pantry-services',
    title: 'Pantry Services',
    category: 'facility',
    image: IMAGES.servicePantry,
    shortDescription:
      'Courteous, hygienically presented pantry attendants for boardrooms and corporate offices — backed by a 30-minute substitute commitment.',
    benefits: [
      '30-minute substitute guarantee for unplanned absences',
      'Neat uniform, hygiene and hospitality etiquette',
      'Daily refreshment and boardroom readiness',
    ],
  },
  {
    num: '07',
    slug: 'facade-glass-cleaning',
    title: 'Facade & Glass Cleaning',
    category: 'facility',
    image: IMAGES.serviceFacade,
    shortDescription:
      'Trained commercial glass and exterior facade cleaning executed with safety harnesses and systematic quality inspection.',
    benefits: [
      'Streak-free interior and exterior glass care',
      'Safety-conscious work protocols and supervision',
      'Scheduled maintenance for commercial towers',
    ],
  },
  {
    num: '08',
    slug: 'manpower-supply',
    title: 'Manpower Supply',
    category: 'facility',
    image: IMAGES.serviceManpowerSupply,
    shortDescription:
      'Dependable staffing support across corporate, industrial, healthcare and commercial premises aligned with statutory registrations.',
    benefits: [
      'Screened candidates matching role requirements',
      'EPF, ESIC and GST compliant operations',
      'Local branch coordination across 7 cities',
    ],
  },
];

export const ALL_SERVICES = [
  // Security Services
  {
    slug: 'security-guarding',
    title: 'Uniformed Security Guards',
    category: 'security',
    icon: 'ShieldCheck',
    image: IMAGES.serviceSecurityGuard,
    summary: 'Disciplined uniformed guards for round-the-clock gate control, visitor logging, patrolling and asset protection.',
    overview:
      'Our uniformed security guards represent the first point of contact at your premises. Each guard is screened against defined physical, educational and verification standards before receiving site-specific briefing on post orders, entry registers, material movement documentation and escalation protocols.',
    scope: [
      'Main gate access control and visitor identification',
      'Vehicle entry logging and material pass verification',
      'Scheduled perimeter and floor patrolling',
      'Shift handover registers and incident reporting',
      'Courteous reception desk and lobby support',
    ],
    features: [
      'Education 10th pass, age 22–48 years, min height 5\'6", min weight 55 kg',
      'Document and police verification completed prior to posting',
      'Regular inspection visits by area supervisors',
      'Uniformed appearance aligned with corporate standards',
    ],
    industries: ['Corporate Offices', 'Manufacturing & Industries', 'Residential Societies', 'Banks & Financial Institutions', 'Schools & Colleges'],
    related: ['lady-guards', 'quick-response-team', 'security-audits'],
  },
  {
    slug: 'lady-guards',
    title: 'Lady Guards',
    category: 'security',
    icon: 'UserCheck',
    image: IMAGES.serviceLadyGuard,
    summary: 'Poised female security personnel for corporate receptions, hospitals, educational institutions, malls and events.',
    overview:
      'NCR Guarding Solutions deploys trained female security guards to support welcoming yet disciplined access control, frisking compliance, visitor guidance and safe environments in workplaces, healthcare facilities, retail malls and residential communities.',
    scope: [
      'Lobby and reception desk security',
      'Bag checking and entry screening for female visitors',
      'Assistance across hospitals, schools and colleges',
      'Event entry lanes and hospitality support',
    ],
    features: [
      'Background-verified and uniformed female personnel',
      'Communication etiquette and calm handling skills',
      'Trained in basic first aid and emergency escalation',
    ],
    industries: ['Hospitals & Healthcare', 'Shopping Malls', 'Schools & Colleges', 'Corporate Offices', 'Events & Exhibitions'],
    related: ['security-guarding', 'event-security', 'basic-training'],
  },
  {
    slug: 'personal-security-officers',
    title: 'Personal Security Officers',
    category: 'security',
    icon: 'Shield',
    image: IMAGES.supervisorInspection,
    summary: 'Discreet close-protection officers supporting executives, visiting delegates and high-profile individuals.',
    overview:
      'Our Personal Security Officers (PSOs) provide composed, attentive protection tailored for corporate leadership, official visits and scheduled travel. Emphasis is placed on route awareness, discreet positioning and calm incident prevention.',
    scope: [
      'Accompaniment during corporate travel and meetings',
      'Venue advance awareness and entry coordination',
      'Discreet crowd distancing and arrival management',
      'Direct coordination with event and site security teams',
    ],
    features: [
      'Selected for maturity, composure and field readiness',
      'Verified documentation and police clearance',
      'Trained in critical situation handling',
    ],
    industries: ['Corporate Offices', 'Hotels & Hospitality', 'Events & Exhibitions'],
    related: ['bouncers-bodyguards', 'gunmen-armed-guards', 'event-security'],
  },
  {
    slug: 'gunmen-armed-guards',
    title: 'Gunmen & Armed Guards',
    category: 'security',
    icon: 'ShieldAlert',
    image: IMAGES.heroGuard,
    summary: 'Licensed armed guarding support for banks, high-value premises and sensitive industrial sites where mandated.',
    overview:
      'For premises whose risk profile or institutional guidelines call for licensed armed presence, we provide verified guards deployed strictly in accordance with applicable statutory requirements and client post orders.',
    scope: [
      'Static guarding at banks and financial premises',
      'Support for sensitive industrial gates and vaults',
      'Escort duties for authorized movement as required',
      'Strict adherence to site command and reporting protocols',
    ],
    features: [
      'Statutory verification and document compliance checks',
      'Disciplined conduct and non-aggressive deterrence',
      'Oversight by experienced area supervisors',
    ],
    industries: ['Banking & Financial Institutions', 'Manufacturing & Industries', 'Corporate Offices'],
    related: ['security-guarding', 'quick-response-team', 'security-surveys'],
  },
  {
    slug: 'bouncers-bodyguards',
    title: 'Bouncers & Bodyguards',
    category: 'security',
    icon: 'Users',
    image: IMAGES.heroEvent,
    summary: 'Physically fit, composed personnel for controlled access, hospitality venues and organized public events.',
    overview:
      'Trained bouncers and bodyguards help preserve order at corporate gatherings, hospitality venues and exhibitions through visible discipline, polite firmness and coordinated team communication.',
    scope: [
      'Controlled entry screening and guest list verification',
      'VIP enclosure and stage perimeter management',
      'Conflict de-escalation without disruption',
      'Coordinated movement with event organizers',
    ],
    features: [
      'Disciplined presentation suited to corporate and hospitality venues',
      'Briefed on venue layout and emergency exits',
      'Available alongside lady guards and traffic marshals',
    ],
    industries: ['Events & Exhibitions', 'Hotels & Hospitality', 'Shopping Malls'],
    related: ['event-security', 'personal-security-officers', 'quick-response-team'],
  },
  {
    slug: 'quick-response-team',
    title: 'Quick Response Team',
    category: 'security',
    icon: 'Zap',
    image: IMAGES.supervisorInspection,
    summary: 'Rapid coordination team supporting multi-gate sites, unexpected incidents and urgent operational needs.',
    overview:
      'Our Quick Response Team (QRT) strengthens large campuses, industrial zones and residential townships by reinforcing routine post guards during emergencies, alarms or sudden crowd situations.',
    scope: [
      'Rapid on-site reinforcement during alerts',
      'Support for unplanned absence coverage coordination',
      'Night-time inspection and perimeter checks',
      'Liaison with local emergency services when directed',
    ],
    features: [
      'Trained in emergency response and critical situations',
      'Structured communication protocols with branch desks',
      'Disciplined team deployment across Delhi NCR, Jaipur & Agra',
    ],
    industries: ['Manufacturing & Industries', 'Corporate Offices', 'Residential Societies', 'Construction Sites'],
    related: ['security-guarding', 'fire-safety', 'security-audits'],
  },
  {
    slug: 'event-security',
    title: 'Event Security',
    category: 'security',
    icon: 'CalendarCheck',
    image: IMAGES.heroEvent,
    summary: 'Coordinated security teams covering entry points, crowd flow, backstage access and VIP movements at events.',
    overview:
      'Whether hosting corporate conferences, product launches, exhibitions or institutional gatherings, our event security personnel work from a pre-event briefing to maintain smooth guest movement and calm oversight.',
    scope: [
      'Pre-event venue walkthrough and post planning',
      'Registration desk, gate and badge access checks',
      'Stage, green room and VIP corridor management',
      'Coordination with parking attendants and traffic marshals',
    ],
    features: [
      'Flexible team sizes combining male and female guards',
      'Neat corporate blazers or uniform options per venue',
      'Calm crowd guidance and emergency exit awareness',
    ],
    industries: ['Events & Exhibitions', 'Hotels & Hospitality', 'Shopping Malls', 'Schools & Colleges'],
    related: ['bouncers-bodyguards', 'traffic-marshals', 'ticket-collectors'],
  },
  {
    slug: 'parking-attendants',
    title: 'Parking Attendants',
    category: 'security',
    icon: 'Car',
    image: IMAGES.industryCorporate,
    summary: 'Organized parking bay guidance, vehicle logging and smooth peak-hour entry and exit coordination.',
    overview:
      'Trained parking attendants keep corporate basements, hospital lots, mall bays and event grounds orderly—reducing congestion while documenting vehicle movement accurately.',
    scope: [
      'Guided vehicle parking and bay utilization',
      'Token/entry log management at boom barriers',
      'Assistance for visitors during peak arrival hours',
      'Reserved slot protection for leadership and emergency vehicles',
    ],
    features: [
      'High-visibility accessories and clear hand signals',
      'Polite visitor interaction',
      'Coordinated closely with gate security teams',
    ],
    industries: ['Corporate Offices', 'Shopping Malls', 'Hospitals & Healthcare', 'Events & Exhibitions'],
    related: ['traffic-marshals', 'security-guarding', 'event-security'],
  },
  {
    slug: 'traffic-marshals',
    title: 'Traffic Marshals',
    category: 'security',
    icon: 'TrafficCone',
    image: IMAGES.industryConstruction,
    summary: 'Structured vehicle and pedestrian flow management at busy gates, campuses, malls and construction zones.',
    overview:
      'Traffic marshals ensure safe pedestrian crossings and orderly movement of commercial vehicles, delivery trucks and visitor cars across active corporate and industrial sites.',
    scope: [
      'Peak-hour ingress and egress coordination',
      'Pedestrian crossing safety guidance',
      'Loading bay and heavy vehicle reversing support',
      'Temporary diversion guidance during events or maintenance',
    ],
    features: [
      'Clear signaling discipline and reflective gear',
      'Reduces gate bottlenecks and safety hazards',
      'Integrates directly with main gate guards',
    ],
    industries: ['Construction Sites', 'Manufacturing & Industries', 'Events & Exhibitions', 'Schools & Colleges'],
    related: ['parking-attendants', 'event-security', 'security-guarding'],
  },
  {
    slug: 'ticket-collectors',
    title: 'Ticket Collectors',
    category: 'security',
    icon: 'Ticket',
    image: IMAGES.heroEvent,
    summary: 'Courteous entry pass validation and queue management personnel for exhibitions, venues and managed gatherings.',
    overview:
      'Our ticket collectors manage entry validation smoothly so guests experience minimal wait times while organizers maintain accurate access control.',
    scope: [
      'Ticket, pass and invitation validation at entrances',
      'Queue formation and lane direction',
      'Handover of unapproved entries to supervisors',
      'Coordination with venue hospitality and security desks',
    ],
    features: [
      'Neat presentation and polite communication',
      'Reliable attendance for scheduled shifts',
      'Easy bundling with event security and marshals',
    ],
    industries: ['Events & Exhibitions', 'Shopping Malls', 'Hotels & Hospitality'],
    related: ['event-security', 'lady-guards', 'parking-attendants'],
  },

  // Facility Management
  {
    slug: 'housekeeping',
    title: 'Housekeeping',
    category: 'facility',
    icon: 'Sparkles',
    customRoute: '/housekeeping',
    image: IMAGES.serviceHousekeeping,
    summary: 'Comprehensive commercial cleaning following Total Quality Management principles for spotless workplaces.',
    overview:
      'Our housekeeping teams maintain offices, hospitals, malls, hotels and institutions through defined schedules, suitable equipment and supervisor checks.',
    scope: [
      'Floor stripping and waxing',
      'Wet and dry mopping',
      'Carpet cleaning and vacuuming',
      'Restroom sanitisation',
      'Window and glass cleaning',
      'Custom cleaning requests tailored to site needs',
    ],
    features: [
      'Total Quality Management approach',
      'Daily checklists and supervisor inspections',
      'Neat uniforms and trained housekeeping staff',
    ],
    industries: ['Corporate Offices', 'Hospitals & Healthcare', 'Shopping Malls', 'Hotels & Hospitality', 'Schools & Colleges'],
    related: ['pantry-services', 'facade-glass-cleaning', 'facility-management'],
  },
  {
    slug: 'pantry-services',
    title: 'Pantry Services',
    category: 'facility',
    icon: 'Coffee',
    image: IMAGES.servicePantry,
    summary: 'Hygienic, courteous pantry attendants with a guaranteed 30-minute substitute for unplanned absences.',
    overview:
      'Professional pantry attendants ensure seamless hospitality for employees, clients and executive boardrooms. Exclusively for pantry services, NCR Guarding Solutions provides a guaranteed substitute within 30 minutes in case of an unplanned absence.',
    scope: [
      'Tea, coffee and refreshment preparation and service',
      'Boardroom and meeting room setup and clearing',
      'Pantry hygiene, crockery upkeep and supply tracking',
      'Courteous support for guests and visiting executives',
    ],
    features: [
      'Guaranteed substitute within 30 minutes for unplanned absence',
      'Impeccable grooming and food-handling hygiene awareness',
      'Supervised attendance and shift discipline',
    ],
    industries: ['Corporate Offices', 'Banking & Financial Institutions', 'Hotels & Hospitality'],
    related: ['housekeeping', 'facility-management', 'manpower-supply'],
  },
  {
    slug: 'facility-management',
    title: 'Facility Management',
    category: 'facility',
    icon: 'Building2',
    image: IMAGES.aboutFacility,
    summary: 'Coordinated soft facility services unifying housekeeping, pantry, maintenance, lift operations and horticulture.',
    overview:
      'We bring together dependable on-site support staff so organizations can manage day-to-day premises upkeep smoothly under one accountable partner.',
    scope: [
      'Integrated housekeeping and deep-cleaning schedules',
      'Pantry and boardroom hospitality staffing',
      'Basic maintenance support staff coordination',
      'Lift operators and outdoor horticulture upkeep',
    ],
    features: [
      'Single point of operational coordination',
      'Flexible staffing scaled to site size',
      'Local branch supervision across 7 cities',
    ],
    industries: ['Corporate Offices', 'Shopping Malls', 'Hospitals & Healthcare', 'Residential Societies'],
    related: ['housekeeping', 'maintenance-staff', 'horticulture'],
  },
  {
    slug: 'maintenance-staff',
    title: 'Maintenance Staff',
    category: 'facility',
    icon: 'Wrench',
    image: IMAGES.aboutFacility,
    summary: 'General utility and facility maintenance personnel supporting smooth day-to-day building operations.',
    overview:
      'Reliable maintenance staff help identify minor issues early, assist with routine utility tasks and coordinate with specialist vendors to minimize operational disruption.',
    scope: [
      'Routine facility checks and upkeep assistance',
      'Support for office rearrangements and utility tasks',
      'Basic reporting of electrical, plumbing or civil needs',
      'Coordination with authorized technical contractors',
    ],
    features: [
      'Screened, dependable workforce',
      'Structured shift attendance and supervision',
      'Custom deployment for commercial and residential sites',
    ],
    industries: ['Corporate Offices', 'Manufacturing & Industries', 'Residential Societies', 'Hotels & Hospitality'],
    related: ['facility-management', 'lift-operators', 'housekeeping'],
  },
  {
    slug: 'facade-glass-cleaning',
    title: 'Facade & Glass Cleaning',
    category: 'facility',
    icon: 'PanelsTopLeft',
    image: IMAGES.serviceFacade,
    summary: 'Safe, streak-free exterior facade and interior glass cleaning for modern commercial towers and storefronts.',
    overview:
      'Clean glass and facades elevate corporate presentation and natural lighting. Our trained technicians carry out interior and exterior cleaning with careful safety practices and supervision.',
    scope: [
      'Exterior commercial building glass cleaning',
      'Lobby partitions, balustrades and interior glass panels',
      'Periodic scheduled facade maintenance',
      'Post-construction glass residue removal',
    ],
    features: [
      'Safety harness awareness and supervised execution',
      'Appropriate tools for streak-free finishes',
      'Scheduled around minimal disruption to office hours',
    ],
    industries: ['Corporate Offices', 'Shopping Malls', 'Hotels & Hospitality', 'Hospitals & Healthcare'],
    related: ['housekeeping', 'facility-management', 'maintenance-staff'],
  },
  {
    slug: 'horticulture',
    title: 'Horticulture',
    category: 'facility',
    icon: 'Leaf',
    image: IMAGES.industryCorporate,
    summary: 'Campus greenery maintenance, lawn care and indoor plant upkeep for welcoming business and residential environments.',
    overview:
      'Well-maintained green spaces reflect discipline and care. Our horticulture staff tend to lawns, hedges, planters and outdoor landscapes across corporate parks, societies and institutions.',
    scope: [
      'Regular watering, trimming and lawn upkeep',
      'Indoor corporate planter care and rotation',
      'Seasonal garden tidying and waste clearance',
      'Maintenance of entrance landscaping',
    ],
    features: [
      'Routine schedules tailored to season and campus size',
      'Coordinated alongside housekeeping and security teams',
      'Dependable, locally supervised staff',
    ],
    industries: ['Corporate Offices', 'Residential Societies', 'Schools & Colleges', 'Hotels & Hospitality'],
    related: ['facility-management', 'housekeeping', 'manpower-supply'],
  },
  {
    slug: 'lift-operators',
    title: 'Lift Operators',
    category: 'facility',
    icon: 'ArrowUpDown',
    image: IMAGES.serviceLadyGuard,
    summary: 'Attentive lift operators trained in smooth passenger handling, load discipline and emergency lift protocols.',
    overview:
      'Lift operators improve visitor flow and safety in multi-storey corporate buildings, hospitals and hotels while staying prepared for calm communication during power interruptions.',
    scope: [
      'Safe passenger and service lift operation',
      'Weight capacity awareness and polite boarding guidance',
      'Priority support for patients, guests and senior citizens',
      'Immediate escalation following emergency lift procedures',
    ],
    features: [
      'Lift-operating security covered in training curriculum',
      'Courteous, uniformed presence',
      'Shift continuity coordinated by site supervisors',
    ],
    industries: ['Hospitals & Healthcare', 'Corporate Offices', 'Hotels & Hospitality', 'Shopping Malls'],
    related: ['facility-management', 'security-guarding', 'basic-training'],
  },
  {
    slug: 'manpower-supply',
    title: 'Manpower Supply',
    category: 'facility',
    icon: 'UsersRound',
    image: IMAGES.aboutTeam,
    summary: 'Flexible, verified workforce deployment backed by EPF, ESIC, GST and Udyam MSME statutory registrations.',
    overview:
      'NCR Guarding Solutions supplies disciplined manpower matched to site operational requirements—supporting both short-term needs and ongoing corporate, industrial and institutional contracts.',
    scope: [
      'Requirement assessment and role matching',
      'Documented onboarding and verification checks',
      'Attendance monitoring and supervisor oversight',
      'Statutory documentation aligned to compliance standards',
    ],
    features: [
      'Udyam MSME, GST, EPF & ESIC registered',
      '7 branch locations for local candidate coordination',
      'Structured replacement and backup processes',
    ],
    industries: ['Manufacturing & Industries', 'Corporate Offices', 'Construction Sites', 'Schools & Colleges'],
    related: ['security-guarding', 'facility-management', 'maintenance-staff'],
  },

  // Safety & Training
  {
    slug: 'fire-safety',
    title: 'Fire Safety',
    category: 'safety',
    icon: 'Flame',
    image: IMAGES.serviceFireSafety,
    summary: 'Fire safety awareness, extinguisher readiness, evacuation drill support and preventive hazard checks.',
    overview:
      'Preparedness saves lives and reduces property loss. Our fire safety support prepares site personnel to recognize hazards early, respond calmly to alarms and assist organized evacuations.',
    scope: [
      'Fire extinguisher identification and readiness checks',
      'Alarm response and control room escalation routines',
      'Evacuation route and assembly point guidance',
      'Practical fire procedure refresher sessions',
    ],
    features: [
      'Hands-on orientation during induction and refreshers',
      'Aligned with ISO 45001:2018 occupational safety focus',
      'Integrated seamlessly with daily guard patrols',
    ],
    industries: ['Manufacturing & Industries', 'Corporate Offices', 'Hospitals & Healthcare', 'Shopping Malls', 'Construction Sites'],
    related: ['security-audits', 'basic-training', 'quick-response-team'],
  },
  {
    slug: 'security-surveys',
    title: 'Security Surveys',
    category: 'safety',
    icon: 'ClipboardList',
    image: IMAGES.supervisorInspection,
    summary: 'Structured on-site evaluations identifying entry vulnerabilities, blind spots and practical guarding recommendations.',
    overview:
      'Before or during deployment, a structured security survey helps organizations align manpower numbers, shift patterns and gate procedures to real site layout and daily movement.',
    scope: [
      'Perimeter, gate and access point assessment',
      'Visitor, contractor and material flow review',
      'Lighting, blind spot and signage observations',
      'Practical post-order and staffing recommendations',
    ],
    features: [
      'Conducted by experienced supervisory personnel',
      'Tailored to site operations without unnecessary overhead',
      'Forms the basis for clear site deployment plans',
    ],
    industries: ['Corporate Offices', 'Manufacturing & Industries', 'Banking & Financial Institutions', 'Construction Sites'],
    related: ['security-audits', 'security-guarding', 'fire-safety'],
  },
  {
    slug: 'security-audits',
    title: 'Security Audits',
    category: 'safety',
    icon: 'FileCheck2',
    image: IMAGES.supervisorInspection,
    summary: 'Ongoing site audits verifying post orders, register accuracy, uniform discipline and emergency readiness.',
    overview:
      'Consistent quality requires regular verification. Our security audits review day-to-day execution against agreed procedures so gaps are identified and corrected promptly.',
    scope: [
      'Surprise daytime and night-time post inspections',
      'Visitor, vehicle and material register accuracy checks',
      'Guard alertness, uniform and grooming review',
      'Emergency procedure and fire readiness recall checks',
    ],
    features: [
      'Actionable feedback shared with facility managers',
      'Linked directly to refresher training priorities',
      'Supports ISO 9001:2015 quality management focus',
    ],
    industries: ['Corporate Offices', 'Manufacturing & Industries', 'Hospitals & Healthcare', 'Residential Societies'],
    related: ['security-surveys', 'refresher-courses', 'supervisor-courses'],
  },
  {
    slug: 'basic-training',
    title: 'Basic Training',
    category: 'safety',
    icon: 'GraduationCap',
    image: IMAGES.trainingSession,
    summary: 'Foundational induction program covering duty conduct, first aid, fire procedures, lift safety and access control.',
    overview:
      'Every newly recruited guard completes foundational orientation designed to build confidence, alertness and courteous conduct before stepping onto a client site.',
    scope: [
      'Uniform standards, turnout and greeting etiquette',
      'Gate procedures, visitor logging and material checks',
      'First aid basics and emergency response steps',
      'Fire procedures and lift-operating security',
    ],
    features: [
      'Practical scenario-based instruction',
      'Clear understanding of critical situation escalation',
      'Delivered prior to active site deployment',
    ],
    industries: ['Corporate Offices', 'Manufacturing & Industries', 'Hospitals & Healthcare', 'Residential Societies'],
    related: ['refresher-courses', 'supervisor-courses', 'fire-safety'],
  },
  {
    slug: 'refresher-courses',
    title: 'Refresher Courses',
    category: 'safety',
    icon: 'RefreshCw',
    image: IMAGES.trainingSession,
    summary: 'Periodic on-site and classroom refreshers reinforcing discipline, safety drills and updated client protocols.',
    overview:
      'Over time, routine can reduce vigilance. Refresher courses keep deployed teams sharp, aligned with updated post orders and confident during uncommon incidents.',
    scope: [
      'Review of access control and register discipline',
      'Updated emergency and fire procedure drills',
      'Feedback from recent security audit observations',
      'Customer courtesy and communication reinforcement',
    ],
    features: [
      'Keeps long-term deployments consistent and alert',
      'Directly addresses site-specific challenges',
      'Coordinated without disrupting shift coverage',
    ],
    industries: ['Corporate Offices', 'Shopping Malls', 'Hotels & Hospitality', 'Schools & Colleges'],
    related: ['basic-training', 'supervisor-courses', 'security-audits'],
  },
  {
    slug: 'supervisor-courses',
    title: 'Supervisor Courses',
    category: 'safety',
    icon: 'Award',
    image: IMAGES.supervisorInspection,
    summary: 'Leadership training preparing graduate supervisors for shift management, audits and client coordination.',
    overview:
      'Strong sites are led by capable supervisors. Our supervisor courses prepare team leads to run disciplined handovers, conduct fair inspections and maintain clear communication with client managers.',
    scope: [
      'Shift rostering, attendance and relief coordination',
      'Conducting structured site audits and briefings',
      'Incident documentation and timely escalation',
      'Professional client communication and feedback handling',
    ],
    features: [
      'Designed for graduate-level verified supervisors',
      'Strengthens consistency across multi-shift sites',
      'Reinforces accountability and site morale',
    ],
    industries: ['Corporate Offices', 'Manufacturing & Industries', 'Hospitals & Healthcare', 'Residential Societies'],
    related: ['basic-training', 'refresher-courses', 'security-audits'],
  },
];

export const getServiceBySlug = (slug) => ALL_SERVICES.find((s) => s.slug === slug);
export const getServicesByCategory = (category) => ALL_SERVICES.filter((s) => s.category === category);

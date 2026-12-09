export type VisitorMode = 'recruiter' | 'designer' | 'explorer';

export interface ProjectCaseStudySection {
  id: string;
  label: string;
  title: string;
  type: 'verified' | 'hypothesis';
  summary: string;
  bullets: string[];
}

export interface StudioProject {
  id: 'tarang' | 'aurakshan' | 'repairo' | 'meridian' | 'drishti';
  index: string;
  title: string;
  subtitle: string;
  category: string;
  filterTags: Array<'Fintech' | 'AI' | 'Spatial UI' | 'Systems' | 'Accessibility'>;
  role: string;
  timeline: string;
  status: string;
  interactionHint: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  skills: string[];
  logoUrl?: string;
  caseStudyUrl?: string;
  prototypeUrl?: string;
  accentColor: string;
  caseStudySections?: ProjectCaseStudySection[];
}

export interface DecisionScenario {
  id: string;
  domain: string;
  title: string;
  context: string;
  prompt: string;
  options: Array<{
    id: string;
    label: string;
    approach: string;
    rationale: string;
    evidenceToGather: string[];
    uxTradeoffs: string[];
    metricsToMonitor: string[];
    implementationChallenges: string[];
  }>;
}

export interface FailureArchiveItem {
  id: string;
  project: string;
  title: string;
  initialHypothesis: string;
  whyItFailed: string;
  evidenceOrSignal: string;
  revisedDirection: string;
  takeaway: string;
}

export interface ComparisonExperiment {
  id: string;
  title: string;
  category: string;
  context: string;
  beforeTitle: string;
  afterTitle: string;
  whatsWrongBefore: string;
  whatChanged: string;
  whyItWorks: string;
  intendedImprovement: string;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  phase: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  skillsLinked: string[];
  type: 'education' | 'qa' | 'transition' | 'product';
}

export const RESUME_PDF_URL = '/assets/aistudio/vishal_rathod_2k26R_1204ed82.pdf';

export const PORTFOLIO_PROFILE = {
  name: 'Vishal Rathod',
  roleTitle: 'Product Designer (UI/UX)',
  positioning: 'Product Designer (UI/UX) designing structured, scalable digital experiences.',
  identity: 'From Quality Systems to Digital Products.',
  heroHeadline: 'Designing digital experiences with clarity, intent and purpose.',
  heroSupporting: 'I turn complex problems into structured, accessible and meaningful digital products.',
  targetRoles: 'Associate Product Designer / Junior Product Designer / Product Designer / UI/UX Designer',
  location: 'Hyderabad, India (Open to Onsite, Hybrid, and Remote)',
  availability: 'Available Immediately',
  email: 'vishaldev2401@gmail.com',
  phone: '+91 63032 04956',
  linkedin: 'https://linkedin.com/in/vishal-rathod-productdesigner',
  portfolioUrl: 'https://portfolio-26-azure-five.vercel.app',
  quote: "I don't just design what looks good. I design what doesn't break.",
  aiWorkflowNote:
    'I use Figma AI, Claude, and Lovable to speed up production, and I verify outputs against primary sources and recalculate numbers before publishing.',
  stats: [
    { label: 'End-to-End Product Design Case Studies', value: '3' },
    { label: 'System Screens Designed (Repairo)', value: '85' },
    { label: 'Lighthouse Accessibility (Aurakshan)', value: '98/100' },
    { label: 'Token-Referenced Fill Bindings', value: '2,244+' },
  ],
};

export const TARANG_14_SECTIONS: ProjectCaseStudySection[] = [
  {
    id: '01-overview',
    label: '01',
    title: 'Project Overview',
    type: 'verified',
    summary: 'Tarang is a mobile-first ethical social networking concept built around user intent rather than endless algorithmic retention.',
    bullets: [
      'Timeline: 2025 self-initiated end-to-end concept project.',
      'Scope: Mobile-first product strategy, UI/UX flows, interactive Figma prototype, and a 20+ screen, 80+ component design system.',
    ],
  },
  {
    id: '02-problem',
    label: '02',
    title: 'Problem Framing',
    type: 'hypothesis',
    summary: 'Conventional social feeds reward passive scrolling and reactive engagement, leaving users fatigued and disconnected from why they opened the app.',
    bullets: [
      'Design hypothesis: Frictionless infinite feeds erode deliberate attention and overwhelm users with unrequested notifications.',
      'Core framing question: How might a social feed serve specific user intent within clear time and content boundaries?',
    ],
  },
  {
    id: '03-research',
    label: '03',
    title: 'Discovery & Concept Rationale',
    type: 'hypothesis',
    summary: 'Grounded in structured heuristic review of mainstream social feeds and qualitative reflection on attention-trap patterns.',
    bullets: [
      'Identified common overload triggers: autoplay media, variable-reward badge counts, and opaque algorithmic recommendations.',
      'Note: Tarang is a self-initiated concept prototype; behavioral outcomes represent design hypotheses rather than production telemetry.',
    ],
  },
  {
    id: '04-pivot',
    label: '04',
    title: 'Documented Pivot',
    type: 'verified',
    summary: 'Shifted early social stream layouts away from engagement-optimised cards toward intent-led entry and explicit feed pacing.',
    bullets: [
      'Replaced passive "For You" discovery defaults with explicit intent modes (Learn, Connect, Reflect).',
      'Elevated Shield controls out of buried account settings directly into the primary navigation bar.',
    ],
  },
  {
    id: '05-shield',
    label: '05',
    title: 'The Shield Architecture',
    type: 'verified',
    summary: 'Shield serves as the user-controlled boundary layer governing content filters, session timers, and sensory intensity.',
    bullets: [
      'Content filtering toggles for political noise, sensational clips, and keyword muting.',
      'Explicit session pacing with gentle finish markers rather than infinite scroll.',
    ],
  },
  {
    id: '06-calm-eco',
    label: '06',
    title: 'Calm Mode & Eco Mode',
    type: 'verified',
    summary: 'Two first-class environmental states give users immediate control over visual density and media bandwidth.',
    bullets: [
      'Calm Mode strips unread counters, lowers visual contrast spikes, and pauses non-essential motion.',
      'Eco Mode defers heavy media embeds until requested, reducing visual clutter and mobile data load.',
    ],
  },
  {
    id: '07-ia',
    label: '07',
    title: 'Information Architecture',
    type: 'verified',
    summary: 'Flattened hierarchy organized around Intent Check-In, Curated Circles, Shield Controls, and Saved Reflections.',
    bullets: [
      'Intent Check-In anchors the opening session state before rendering any stream.',
      'Clear separation between high-signal peer updates and optional topic exploration.',
    ],
  },
  {
    id: '08-flows',
    label: '08',
    title: 'Core User Flows',
    type: 'verified',
    summary: 'End-to-end mobile flows covering onboarding preferences, Shield rule configuration, intent switching, and intentional exit.',
    bullets: [
      'Built explicit empty states and "Caught Up" endpoints so sessions have natural closure.',
      'Zero dark-pattern confirm-shaming on exit or notification opt-out screens.',
    ],
  },
  {
    id: '09-system',
    label: '09',
    title: 'Mobile-First Design System',
    type: 'verified',
    summary: 'Built from scratch with 20+ screens and 80+ reusable Figma components documented with spacing scales and motion guidelines.',
    bullets: [
      'Tokenized color roles, elevation tiers, and accessible typography pairs.',
      'Responsive component constraints engineered to scale cleanly from mobile to tablet breakpoints.',
    ],
  },
  {
    id: '10-motion',
    label: '10',
    title: 'Intentional Motion Language',
    type: 'verified',
    summary: 'Pacing and easing deliberately avoid hyperactive bounce curves that mimic slot-machine feedback.',
    bullets: [
      'Subtle settle curves reinforce calm transitions between Intent, Calm, and Shield panels.',
      'Motion intensity respects reduced-motion system preferences.',
    ],
  },
  {
    id: '11-accessibility',
    label: '11',
    title: 'Accessibility & Ergonomics',
    type: 'verified',
    summary: 'Designed around WCAG 2.2 AA contrast targets, predictable focus order, and comfortable one-handed mobile reach.',
    bullets: [
      'Primary Shield and Intent triggers sit within natural thumb reach zones.',
      'Readable line lengths and generous touch targets across filter controls.',
    ],
  },
  {
    id: '12-prototype',
    label: '12',
    title: 'Interactive Prototype & Validation Plan',
    type: 'hypothesis',
    summary: 'Interactive Figma Site prototype allows real task walkthroughs; formal longitudinal field testing remains the next validation step.',
    bullets: [
      'Prototype link verifies flow continuity across Intent setup and Shield toggles.',
      'Future validation hypothesis: Measure self-reported session clarity and reduced unintentional reopen rate.',
    ],
  },
  {
    id: '13-handoff',
    label: '13',
    title: 'Developer Handoff Readiness',
    type: 'verified',
    summary: 'Structured component APIs, clear state matrices (default, calm, filtered, empty), and documented spacing scales.',
    bullets: [
      'Specs clarify conditional UI behavior when Calm Mode and Eco Mode overlap.',
      'Consistent naming conventions align design tokens directly with CSS custom properties.',
    ],
  },
  {
    id: '14-reflection',
    label: '14',
    title: 'Reflection & Next Steps',
    type: 'verified',
    summary: 'Designing restraint is harder than designing features—every removed distraction required sharper typography and hierarchy.',
    bullets: [
      'Key takeaway: User agency must live in primary workflows, never hidden inside secondary preference menus.',
      'Next step: Usability testing with diverse age groups to validate Shield discoverability.',
    ],
  },
];

export const PROJECTS: StudioProject[] = [
  {
    id: 'tarang',
    index: '01',
    title: 'Tarang',
    subtitle: 'Ethical & Intentional Social Networking Platform',
    category: 'B2C Social · Concept Prototype',
    filterTags: ['Spatial UI', 'Systems', 'Accessibility'],
    role: 'End-to-End Product Designer',
    timeline: '2025',
    status: 'Full Design System · Documented Pivot',
    interactionHint: 'Interactive Sim + 14-Step Case Study',
    summary:
      'Mobile-first social concept putting digital wellbeing ahead of engagement traps, powered by user-controlled Shield filters, Calm Mode, and Eco Mode.',
    problem: 'Social media algorithms prioritize passive engagement over user intent and wellbeing.',
    solution: 'Built the Shield feature — intent-first control over content filtering, time limits, and feed preferences.',
    impact: '20+ mobile-first screens, 80+ reusable components, documented spacing scales & motion guidelines.',
    skills: ['Product Strategy', 'Design System', 'Mobile-First', 'Motion Design'],
    logoUrl: 'https://i.postimg.cc/8kJV8jhv/Adobe-Express-file-1.png',
    caseStudyUrl: 'https://tarang-case-study.vercel.app',
    prototypeUrl: 'https://revamp-shush-22720965.figma.site/',
    accentColor: '#2563EB',
    caseStudySections: TARANG_14_SECTIONS,
  },
  {
    id: 'aurakshan',
    index: '02',
    title: 'Aurakshan',
    subtitle: 'Consent-Gated Personal Safety & Empowerment Ecosystem',
    category: 'Safety Ecosystem · Mobile App',
    filterTags: ['AI', 'Accessibility'],
    role: 'Lead UX/UI Designer & Researcher',
    timeline: '2026',
    status: '32 High-Stress Screens · 8 Informal Interviews',
    interactionHint: 'Open Case Study & Safety Architecture',
    summary:
      'Designed with urban Indian women to replace invasive always-on AI surveillance with consent-gated safety interactions, a 12-second cancel SOS trigger, and digital abuse reporting (Drishti).',
    problem: 'Urban Indian women need a trustworthy safety ecosystem — without constant surveillance.',
    solution:
      'Redesigned the AI Guardian concept around consent-gated, tiered interactions across 32 high-stress screens, including an instant-alert button with a 12-second cancel window and guided digital abuse reporting.',
    impact: '98/100 Lighthouse accessibility score on the live prototype (automated check).',
    skills: ['User Research', 'Trauma-Informed UX', 'Accessibility', 'High-Stress UI'],
    logoUrl: 'https://i.postimg.cc/t4Vbh7g7/Whats-App-Image-2026-02-19-at-4-19-43-PM.jpg',
    caseStudyUrl: 'https://aurakshan-cs-safe.lovable.app/',
    prototypeUrl: 'https://memory-vary-27909173.figma.site/',
    accentColor: '#4F46E5',
  },
  {
    id: 'repairo',
    index: '03',
    title: 'Repairo',
    subtitle: 'Low-Literacy Local Repair Job Management',
    category: 'B2B SaaS · Field Operations',
    filterTags: ['AI', 'Systems', 'Accessibility'],
    role: 'Product & Design Systems Designer',
    timeline: '2026',
    status: '85 Screens · Complete Design System',
    interactionHint: 'Inspect Token Architecture & Photo Flows',
    summary:
      'An 85-screen workflow enabling local repair technicians with limited reading ability to log jobs through photo-first capture, numpad cost entry, and icon-driven navigation.',
    problem: 'Traditional text-heavy job tracking forms created high friction for low-literacy local repair workers.',
    solution:
      'Designed an 85-screen workflow with photo-first job documentation, numpad cost entry, and icon-based navigation so workers can record jobs without typing.',
    impact: '62 Figma variables, 175+ reusable assets, and 2,244+ token-referenced fill bindings structured for Figma Dev Mode handoff.',
    skills: ['Low-Literacy UX', 'Design Tokens', 'Auto Layout', 'Dev Handoff'],
    logoUrl: 'https://i.postimg.cc/43QfX9P5/Whats-App-Image-2026-07-06-at-12-37-08-PM.jpg',
    caseStudyUrl: 'https://repairo-case-showcase.lovable.app',
    prototypeUrl: 'https://action-flee-78878932.figma.site/',
    accentColor: '#0EA5E9',
  },
  {
    id: 'meridian',
    index: '04',
    title: 'Meridian',
    subtitle: 'Rapid Fintech Prototype — 15-Min Design-to-Code Sprint',
    category: 'Fintech · v0 → Vercel',
    filterTags: ['Fintech', 'AI'],
    role: 'Product Designer & Frontend Prototyper',
    timeline: '2026',
    status: 'Live Deployed Prototype',
    interactionHint: 'Open Live Fintech Prototype',
    summary:
      'Personal finance dashboard exploring daily spend tracking, category budgets, and transaction history, built to test AI-assisted design-to-code velocity for clean fintech interfaces.',
    problem: 'Testing how quickly structured fintech information architecture can move from concept to accessible deployed UI.',
    solution: 'Crafted daily spend, category budget, and transaction review patterns deployed rapidly via v0 to Vercel.',
    impact: 'Lighthouse: 98 Performance · 94 Accessibility · 100 Best Practices · 100 SEO.',
    skills: ['Fintech UX', 'Design-to-Code', 'Rapid Prototyping', 'Performance Testing'],
    prototypeUrl: 'https://meridian-sage-six.vercel.app/',
    accentColor: '#0D9488',
  },
  {
    id: 'drishti',
    index: '05',
    title: 'Drishti',
    subtitle: 'Deepfake Reporting & Digital Identity Protection Module',
    category: 'Digital Safety Flow · Aurakshan Ecosystem',
    filterTags: ['AI', 'Accessibility'],
    role: 'Product Designer (Ecosystem Flow)',
    timeline: '2026',
    status: 'Integrated Ecosystem Concept',
    interactionHint: 'Inspect Guided Evidence & Reporting Architecture',
    summary:
      'Guided digital abuse and deepfake reporting module integrated within the Aurakshan ecosystem, built to lower panic and preserve clear step-by-step evidence documentation.',
    problem: 'Victims of non-consensual synthetic media face fragmented, intimidating reporting forms during acute stress.',
    solution: 'Structured a calm, step-wise guided reporting flow with plain-language prompts, evidence checklist clarity, and privacy safeguards inside Aurakshan.',
    impact: 'Pairs digital identity protection directly with Aurakshan’s accessible 32-screen high-stress interaction framework.',
    skills: ['Guided Flows', 'Trauma-Informed Microcopy', 'Privacy UX', 'Accessibility'],
    caseStudyUrl: 'https://aurakshan-cs-safe.lovable.app/',
    prototypeUrl: 'https://memory-vary-27909173.figma.site/',
    accentColor: '#7C3AED',
  },
];

export const DECISION_SCENARIOS: DecisionScenario[] = [
  {
    id: 'low-literacy',
    domain: 'Field Service UX (Repairo Context)',
    title: 'Low-Literacy Job Logging Without Form Fatigue',
    context: 'Local appliance repair workers often abandon text-heavy mobile forms on busy job sites with cracked screens and bright sunlight.',
    prompt: 'How would you structure job intake so workers record accurate diagnostics without typing paragraphs?',
    options: [
      {
        id: 'photo-numpad',
        label: 'Photo-first capture + icon categories + numpad cost entry',
        approach: 'Replace open text fields with camera-first appliance capture, recognizable repair icons, and a large-key numeric pad for pricing.',
        rationale: 'Visual recognition demands less cognitive and literacy load than recall/spelling under shop-floor time pressure.',
        evidenceToGather: [
          'Field observation of how workers currently record jobs on paper slips or WhatsApp voice notes.',
          'Task completion timing across icon comprehension tests with real repair technicians.',
        ],
        uxTradeoffs: [
          'Fewer granular notes require structured icon taxonomy so edge-case repairs do not get misfiled.',
          'Offline image caching becomes mandatory if shop connectivity drops.',
        ],
        metricsToMonitor: ['Completed job logs per day', 'Error/edit rate on cost entry', 'Time to record first job'],
        implementationChallenges: ['Camera compression for low-end Android phones', 'Designing unambiguous hardware icons'],
      },
      {
        id: 'voice-first',
        label: 'Voice-to-text transcription across regional languages',
        approach: 'Allow workers to speak diagnostics while an automated transcript fills form fields.',
        rationale: 'Preserves detail richness without typing, though noisy workshops can challenge speech accuracy.',
        evidenceToGather: [
          'Ambient noise benchmark in street-facing repair workshops.',
          'Comfort testing: whether technicians trust voice capture in front of customers.',
        ],
        uxTradeoffs: [
          'Misheard part numbers or prices create silent billing errors unless verified.',
          'Regional dialects and code-switching increase transcription failure risk.',
        ],
        metricsToMonitor: ['Transcript correction rate', 'Fallback frequency to manual entry'],
        implementationChallenges: ['Multi-lingual ASR latency on budget devices', 'Graceful offline queue handling'],
      },
    ],
  },
  {
    id: 'safety-privacy',
    domain: 'Safety & Trust (Aurakshan Context)',
    title: 'Designing Personal Safety Without Always-On Surveillance',
    context: 'Informal user conversations with urban Indian women showed strong discomfort with continuous background AI tracking.',
    prompt: 'How do you balance rapid emergency response with user privacy and personal agency?',
    options: [
      {
        id: 'consent-tiered',
        label: 'Consent-gated check-ins + 12-second cancel SOS window',
        approach: 'Keep sensing opt-in by trip or situation, and pair instant SOS triggers with a clear 12-second cancellation buffer.',
        rationale: 'Users stay in control of when tracking runs, while accidental pocket triggers do not create false alarms for contacts.',
        evidenceToGather: [
          'Qualitative comfort scores around transparent state indicators ("Tracking Active" vs hidden background).',
          'High-stress usability walkthroughs testing thumb reach and cancel clarity.',
        ],
        uxTradeoffs: [
          'A 12-second cancel buffer slightly delays immediate dispatch unless overridden by an "Send Now" shortcut.',
          'Requires crystal-clear permission onboarding without dark patterns.',
        ],
        metricsToMonitor: ['False-trigger cancellation rate', 'Opt-in completion for trip check-ins', 'User trust perception'],
        implementationChallenges: ['High-contrast readability outdoors/night', 'Resilient local alert queueing on weak networks'],
      },
      {
        id: 'passive-ai',
        label: 'Passive background anomaly detection always running',
        approach: 'Monitor audio, motion, and location continuously to predict danger automatically.',
        rationale: 'Theoretically minimizes manual interaction during panic, but risks severe privacy distrust and battery drain.',
        evidenceToGather: [
          'Privacy concern interviews on microphone/location permissions.',
          'False-positive rate during daily commute scenarios (running for a bus, crowded metro).',
        ],
        uxTradeoffs: [
          'High false positives destroy user and emergency-contact trust rapidly.',
          'Users uninstall apps that feel like surveillance tools.',
        ],
        metricsToMonitor: ['Permission revocation rate', '7-day uninstall rate', 'False alarm frequency'],
        implementationChallenges: ['Severe battery impact', 'Sensitive data storage & regulatory exposure'],
      },
    ],
  },
  {
    id: 'social-overload',
    domain: 'Wellbeing & Attention (Tarang Context)',
    title: 'Curbing Cognitive Overload in Social Streams',
    context: 'Users arrive at social apps with mixed goals—learning, catching up with peers, or unwinding—but face one noisy, endless algorithmic stream.',
    prompt: 'Which feed intervention best restores user control without feeling empty or restrictive?',
    options: [
      {
        id: 'intent-shield',
        label: 'Intent-gated sessions + visible Shield & Calm Mode controls',
        approach: 'Let users pick a session focus and adjust Calm Mode (hide counters/motion) or Eco Mode directly from the top bar.',
        rationale: 'Respects varied user moods dynamically instead of enforcing a single rigid daily lock.',
        evidenceToGather: [
          'Prototype comprehension tests on Shield icons and Calm Mode state differences.',
          'Self-reported overwhelm rating before and after curated vs unbounded streams.',
        ],
        uxTradeoffs: [
          'Adding an upfront intent selector adds one extra tap before seeing content.',
          'Must make "Skip / Browse Freely" guilt-free so onboarding does not feel preachy.',
        ],
        metricsToMonitor: ['Intent mode adoption', 'Calm Mode retention', 'Session end satisfaction'],
        implementationChallenges: ['Consistent token switching between Standard and Calm surfaces', 'State persistence cleanly across tabs'],
      },
      {
        id: 'hard-lockout',
        label: 'Strict 10-minute timer lockout across the entire app',
        approach: 'Keep the conventional algorithmic feed unchanged, then block access once 10 minutes elapse.',
        rationale: 'Simple to engineer, yet leaves the underlying 10 minutes cluttered and punitive.',
        evidenceToGather: [
          'Measure whether users simply bypass timers or switch to competing apps.',
        ],
        uxTradeoffs: [
          'Feels patronizing when a user is mid-conversation or reading something genuinely helpful.',
          'Does not solve noisy notifications or visual overwhelm.',
        ],
        metricsToMonitor: ['Timer override rate', 'Incomplete message frustration'],
        implementationChallenges: ['Graceful exception handling for active DMs or saved reading'],
      },
    ],
  },
  {
    id: 'fintech-checkout',
    domain: 'Fintech & Transaction Clarity (Meridian Context)',
    title: 'Reducing Drop-off & Anxiety on High-Trust Actions',
    context: 'Users reviewing budgets or confirming financial transfers frequently hesitate when fees, category impact, or undo paths feel ambiguous.',
    prompt: 'What pattern builds maximum confidence right before a user commits a financial action?',
    options: [
      {
        id: 'transparent-preview',
        label: 'Inline budget-impact preview + itemized confirmation summary',
        approach: 'Show exactly how the transaction shifts the monthly category budget alongside plain-language timing and reversal rules.',
        rationale: 'Eliminates mental math and surprise hidden consequences right at the moment of commitment.',
        evidenceToGather: [
          'Comprehension checks on summary line items (Can users predict remaining balance after confirm?).',
          'Hesitation dwell time on the final confirmation step.',
        ],
        uxTradeoffs: [
          'Overcrowding the confirmation sheet with minor edge notes can reintroduce clutter.',
          'Requires progressive disclosure for secondary fee breakdowns.',
        ],
        metricsToMonitor: ['Review-to-confirm completion', 'Support tickets about unexpected charges', 'Time to verify details'],
        implementationChallenges: ['Real-time balance calculation latency', 'Accessible tabular numerals across screen widths'],
      },
      {
        id: 'one-tap',
        label: 'Zero-review 1-tap instant submit to optimize speed',
        approach: 'Remove confirmation summaries entirely so every swipe completes immediately.',
        rationale: 'Maximizes raw speed metrics, yet introduces costly error anxiety in money flows.',
        evidenceToGather: ['Post-transaction regret or accidental tap rates in usability sessions.'],
        uxTradeoffs: [
          'Accidental taps erode trust faster than an extra 2-second confirmation check.',
          'Accessibility risk for motor-impaired or screen-reader users.',
        ],
        metricsToMonitor: ['Reversal/refund requests', 'Accidental tap reports'],
        implementationChallenges: ['Undo grace periods and settlement locks'],
      },
    ],
  },
  {
    id: 'accessibility-audit',
    domain: 'Design Systems & WCAG 2.2 AA',
    title: 'Scaling Accessibility Across Multi-Brand UI Tokens',
    context: 'Teams often add accessibility checks late in QA, causing expensive contrast and focus regressions before release.',
    prompt: 'Where should accessibility guardrails live in a product design workflow?',
    options: [
      {
        id: 'token-baked',
        label: 'Semantic token pairs + component state contracts in Figma Dev Mode',
        approach: 'Pair background/foreground color tokens deliberately (4.5:1+ body, 3:1+ UI) and document focus rings inside component variants.',
        rationale: 'QA discipline applied early prevents downstream contrast defects across 80+ screens.',
        evidenceToGather: [
          'Automated Lighthouse & contrast checks across prototype builds.',
          'Keyboard-only tab traversal audits on interactive flows.',
        ],
        uxTradeoffs: [
          'Upfront token naming governance takes longer before rapid UI exploration begins.',
          'Requires designer-developer alignment on CSS custom property naming.',
        ],
        metricsToMonitor: ['Accessibility audit defects per release', 'Keyboard trap incidents', 'Token adoption coverage'],
        implementationChallenges: ['Maintaining contrast across user-customizable themes', 'Focus ring visibility on dark/saturated surfaces'],
      },
      {
        id: 'late-qa',
        label: 'Run a single accessibility audit right before launch',
        approach: 'Design freely first and patch contrast or tab order once engineering is code-complete.',
        rationale: 'Faster initial sprint velocity, but systemic rework costs multiply when structural hierarchy fails.',
        evidenceToGather: ['Track engineering rework hours spent retrofitting headings, labels, and contrast.'],
        uxTradeoffs: [
          'Late fixes compromise visual harmony and often get deferred to backlog.',
        ],
        metricsToMonitor: ['Deferred accessibility backlog size', 'QA bug reopen count'],
        implementationChallenges: ['Refactoring deeply nested non-semantic markup'],
      },
    ],
  },
  {
    id: 'onboarding-clarity',
    domain: 'Product Onboarding & First-Run Experience',
    title: 'Teaching Complex Product Controls Without Modal Fatigue',
    context: 'New users skip multi-slide carousels and forget tooltip tours before reaching the actual workspace.',
    prompt: 'How do you help first-time visitors understand specialized features like Shield or guided reporting?',
    options: [
      {
        id: 'progressive-context',
        label: 'Actionable empty states + contextual micro-prompts at point of use',
        approach: 'Let visitors enter the core screen immediately and offer crisp, dismissible contextual explanations right beside the real control.',
        rationale: 'Learning happens through direct manipulation rather than passive reading upfront.',
        evidenceToGather: ['Observe whether users notice and interact with core controls without prompting.'],
        uxTradeoffs: [
          'Empty screens require thoughtful copy so first-run clarity never feels stark or confusing.',
        ],
        metricsToMonitor: ['First meaningful action time', 'Feature discovery without help docs'],
        implementationChallenges: ['Coordinating dismiss state persistence cleanly across devices'],
      },
      {
        id: 'mandatory-tour',
        label: '6-step blocking spotlight walkthrough on initial load',
        approach: 'Dim the UI and force users to click "Next" through six sequential coachmarks.',
        rationale: 'Guarantees feature exposure on paper, though most users click through blindly to dismiss.',
        evidenceToGather: ['Measure skip rate and step-by-step dwell time under 1 second.'],
        uxTradeoffs: [
          'Creates immediate friction and blocks keyboard/screen-reader exploration.',
        ],
        metricsToMonitor: ['Walkthrough completion vs blind skip rate'],
        implementationChallenges: ['Spotlight positioning fragility across viewport breakpoints'],
      },
    ],
  },
];

export const FAILURE_ARCHIVE: FailureArchiveItem[] = [
  {
    id: 'aurakshan-ai-guardian',
    project: 'Aurakshan',
    title: 'Always-On "AI Guardian" Background Monitoring Concept',
    initialHypothesis:
      'Early concept assumed urban women would want continuous passive AI audio/location monitoring so alerts could fire automatically without manual taps.',
    whyItFailed:
      'During 8 informal conversations with urban Indian women, continuous tracking felt intrusive and raised immediate privacy and trust concerns.',
    evidenceOrSignal: 'Informal user feedback highlighted fear of constant surveillance, battery drain, and loss of personal control.',
    revisedDirection:
      'Pivoted completely to consent-gated, tiered check-ins plus an explicit high-stress SOS button with a 12-second cancel buffer.',
    takeaway: 'In safety products, user trust and consent matter more than clever automation.',
  },
  {
    id: 'tarang-buried-shield',
    project: 'Tarang',
    title: 'Burying Feed Boundaries Inside Account Settings',
    initialHypothesis:
      'First wireframes placed time limits, keyword muting, and feed intensity inside a traditional "Preferences" sub-menu to keep the feed header minimal.',
    whyItFailed:
      'When boundaries live three taps deep in Settings, people rarely adjust them in the moment when overwhelm actually hits.',
    evidenceOrSignal: 'Heuristic flow review showed zero visible cue reminding users they could reshape the feed dynamically.',
    revisedDirection:
      'Elevated Shield, Calm Mode, and Eco Mode directly into a transparent top control layer accessible in one tap.',
    takeaway: 'If digital wellbeing is core to the product promise, its controls belong in primary navigation—not a basement menu.',
  },
  {
    id: 'repairo-text-intake',
    project: 'Repairo',
    title: 'Structured Text Drop-Downs for Technician Job Intake',
    initialHypothesis:
      'Initial B2B SaaS layout mirrored standard desktop field-service forms with appliance model fields, written fault descriptions, and itemized text tables.',
    whyItFailed:
      'For local repair workers with limited reading comfort or dusty/wet hands on site, typing model names and symptom paragraphs broke workflow speed.',
    evidenceOrSignal: 'Persona and workflow audit revealed workers relied on quick photos and verbal quotes rather than typed logs.',
    revisedDirection:
      'Rebuilt the 85-screen workflow around photo-first job documentation, large visual appliance icons, and a calculator-style numpad for cost entry.',
    takeaway: 'Match input mechanics to the physical and literacy realities of the workplace—not desktop office assumptions.',
  },
];

export const COMPARISON_EXPERIMENTS: ComparisonExperiment[] = [
  {
    id: 'repairo-intake',
    title: 'Low-Literacy Job Capture vs Standard Form',
    category: 'Accessibility & Ergonomics · Repairo',
    context: 'Repair technician logging a malfunctioning washing machine on location.',
    beforeTitle: 'Legacy Text Form',
    afterTitle: 'Photo-First + Numpad UI',
    whatsWrongBefore: 'Dense text labels, tiny dropdowns, and mandatory written fault notes slow down technicians and cause skipped records.',
    whatChanged: 'Replaced text paragraphs with camera capture, recognizable icon tiles, and a tactile cost numpad.',
    whyItWorks: 'Recognition over recall lowers literacy barriers and keeps touch targets reliable on mobile screens in motion.',
    intendedImprovement: 'Designed to reduce entry hesitation and improve record completeness without typing.',
  },
  {
    id: 'tarang-feed',
    title: 'Intentional Feed Architecture vs Chaotic Algorithmic Stream',
    category: 'Cognitive Load · Tarang',
    context: 'Opening a social platform for 10 minutes of focused learning.',
    beforeTitle: 'Engagement-First Stream',
    afterTitle: 'Intent + Calm Mode Feed',
    whatsWrongBefore: 'Competing red badges, autoplay noise, and mixed trending baits pull attention away from the user’s original reason for opening the app.',
    whatChanged: 'Added an active Intent header, Calm Mode contrast softening, and natural "Session Complete" boundaries.',
    whyItWorks: 'Clear visual hierarchy and suppressed notification urgency give people breathing room to read deliberately.',
    intendedImprovement: 'Aims to lower sensory overload and help users end sessions intentionally.',
  },
  {
    id: 'aurakshan-sos',
    title: 'High-Stress Alert Trigger vs Cluttered Utility Dashboard',
    category: 'Crisis Clarity · Aurakshan',
    context: 'Confirming or cancelling an emergency signal while walking in low light.',
    beforeTitle: 'Dense Multi-Action Screen',
    afterTitle: 'Consent-Gated 12s Safety Flow',
    whatsWrongBefore: 'Too many equal-weight buttons, small hit areas, and unclear tracking status create hesitation during acute stress.',
    whatChanged: 'Focused primary viewport on one unmistakable SOS state, live 12-second cancel safety window, and explicit consent status.',
    whyItWorks: 'Strict hierarchy and high-contrast AA typography keep comprehension instantaneous under stress.',
    intendedImprovement: 'Intended to prevent accidental false alarms while keeping real emergency dispatch unambiguous.',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'rit-diploma',
    period: 'Feb 2019',
    phase: '01 · Structural Foundations',
    title: 'Diploma in Civil Engineering',
    organization: 'Ratnapuri Institutions of Technology (RIT-COP)',
    summary: 'Graduated First Class with Distinction (80%), building disciplined spatial reasoning, blueprint reading, and tolerance verification habits.',
    highlights: ['First Class with Distinction (80%)', 'Technical drawing, measurement precision, and structural safety awareness'],
    skillsLinked: ['Spatial Reasoning', 'Specification Discipline', 'Blueprint Systems'],
    type: 'education',
  },
  {
    id: 'radiant-qa',
    period: 'Jan 2020 — Mar 2023',
    phase: '02 · Quality Systems Leadership',
    title: 'QA Inspector & Sub-Leader',
    organization: 'Radiant Appliances & Electronics Pvt. Ltd. · Shamshabad',
    summary:
      'Progressed from top defect-finding inspector to Sub-Leader supervising 35+ inspectors across TV manufacturing lines for Samsung, Xiaomi, OnePlus, Nokia, Motorola, Panasonic, Itel, and Lloyd.',
    highlights: [
      'Brought defect rate down from ~30% to ~10% within one year (2021–2022) with team',
      'Tracked recurring defects across golden samples, production testing, rework, and customer feedback',
      'Trained 40+ inspectors on standardized testing patterns and quality workflows',
    ],
    skillsLinked: ['Root-Cause Analysis', 'Edge-Case Discipline', 'Cross-Team Training'],
    type: 'qa',
  },
  {
    id: 'transition-study',
    period: 'Mar 2023 — Dec 2025',
    phase: '03 · Career Transition & Front-End / UX Foundations',
    title: 'UX Design, Frontend Engineering & Systems Study',
    organization: 'Coursera · Skillshare · freeCodeCamp',
    summary:
      'Completed intensive UX design and foundational frontend certifications so design decisions translate smoothly into accessible, real-world web code.',
    highlights: [
      'Intermediate to Advanced: Professional Figma UI/UX Design — Skillshare (Oct 2025)',
      'Google UX Design Professional Certificate — Coursera (June 2025)',
      'Front End Development Libraries (Sept 2024), Responsive Web Design (July 2024), JS Algorithms & Data Structures (June 2024) — freeCodeCamp',
    ],
    skillsLinked: ['Figma Variables', 'WCAG 2.2 AA', 'React', 'HTML/CSS & Tailwind'],
    type: 'transition',
  },
  {
    id: 'product-studio',
    period: 'Oct 2025 — 2026',
    phase: '04 · End-to-End Product Design Case Studies',
    title: 'Independent Product Designer & Systems Builder',
    organization: 'Tarang · Aurakshan (with Drishti) · Repairo · Meridian',
    summary:
      'Designed end-to-end digital products combining user research, trauma-informed and low-literacy UX, Figma token architectures, and rapid AI-assisted prototyping.',
    highlights: [
      'Repairo: 85-screen low-literacy SaaS workflow with 62 variables & 2,244+ token bindings',
      'Aurakshan: 32 high-stress screens (98/100 Lighthouse Accessibility) + Drishti reporting module',
      'Tarang: Ethical social architecture (20+ screens, 80+ components) with documented pivot',
      'Meridian: 15-min v0 → Vercel fintech sprint (98 Perf / 94 A11y / 100 BP / 100 SEO)',
    ],
    skillsLinked: ['Design Systems', 'Token Handoff', 'AI-Assisted Workflows', 'Interactive Prototyping'],
    type: 'product',
  },
];

export const SKILLS_MATRIX = [
  {
    title: 'Design & Prototyping',
    items: ['Figma & FigJam', 'Figma AI (Agent, Make)', 'Design Systems & Variables', 'Auto Layout & Components', 'Prototyping & Motion', 'Spline (3D)'],
  },
  {
    title: 'UX Process & Research',
    items: ['User Research & Informal Interviews', 'Empathy Mapping', 'User Flows & Information Architecture', 'Wireframing', 'Usability Testing (Maze)', 'Design Documentation'],
  },
  {
    title: 'Systems & Accessibility',
    items: ['Design Tokens (62+ Vars / 2.2k+ Bindings)', 'WCAG 2.2 AA Practice', 'Lighthouse Audits', 'Figma Dev Mode Handoff', 'Annotation & Edge-Case Specs', 'Cross-functional Collaboration'],
  },
  {
    title: 'Frontend & AI Workflows',
    items: ['React.js', 'HTML / CSS / Tailwind CSS', 'JavaScript', 'GitHub', 'Claude AI · Lovable · Google AI Studio · Stitch', 'Google Analytics (Portfolio Tracking)'],
  },
];

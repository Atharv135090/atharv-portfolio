/**
 * Central portfolio data for Atharv Ramdas Shinde.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Only verified education, projects, certifications and achievements belong here.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Atharv Ramdas Shinde',
  displayName: 'Atharv Shinde',
  firstName: 'ATHARV',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'AN ATHARV ORIGINAL',
  originalMark: 'A',
  role: 'Java Backend / Full Stack Developer',
  tagline: 'I build clean, scalable Java backends.',
  intro:
    'I build clean, scalable Java backends. I am a B.E. Computer Engineering student at Smt. Kashibai Navale College of Engineering (SPPU), Pune, Maharashtra — CGPA 9.38 — focused on Java, Spring Boot, REST APIs, Hibernate/JPA, MySQL, software fundamentals and personal full-stack projects.',
  location: 'Pune, Maharashtra, India',
  email: 'atharvshinde13062005@gmail.com',
  phone: '+91 7588631064',
  links: {
    github: 'https://github.com/Atharv135090',
    linkedin: 'https://www.linkedin.com/in/atharv-shinde-13abc5090/',
    medium: 'https://medium.com/@atharvshinde13',
    leetcode: 'https://leetcode.com/u/Atharv5090/',
    freelancer: 'https://www.freelancer.com/u/atharvs356',
  },
  resumePdf: '/assets/atharv_shinde_java_fullstack_developer.pdf',
  resumeFileName: 'atharv_shinde_java_fullstack_developer.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Atharv Shinde',
  },
  interests: [
    'Java Backend',
    'Spring Boot',
    'REST APIs',
    'Hibernate / JPA',
    'MySQL',
    'Full-Stack Projects',
    'DSA',
    'Generative AI',
  ],
};

export type Education = {
  school: string;
  place: string;
  degree: string;
  board?: string;
  /** Short university label used in compact hero metadata. */
  universityShort?: string;
  period: string;
  score: string;
};

export const education: Education[] = [
  {
    school: 'Smt. Kashibai Navale College of Engineering',
    place: 'Pune, Maharashtra',
    degree: 'B.E. Computer Engineering',
    board: 'Savitribai Phule Pune University (SPPU)',
    universityShort: 'SPPU',
    period: '2023 – 2027',
    score: 'CGPA 9.38',
  },
  {
    school: 'Shri Siddheshwar Junior College',
    place: 'Baramati, Maharashtra',
    degree: 'HSC',
    board: 'Maharashtra State Board',
    period: '2023',
    score: '77.83%',
  },
  {
    school: 'Mudhoji High School & Jr. College',
    place: 'Phaltan, Maharashtra',
    degree: 'SSC',
    board: 'Maharashtra State Board',
    period: '2021',
    score: '89%',
  },
];

export type Experience = {
  company: string;
  role: string;
  place: string;
  period: string;
  points: string[];
};

/** No professional employment history is claimed on this portfolio. */
export const experience: Experience[] = [];

export type Metric = { value: string; label: string };

export type ProjectMotif = 'shield' | 'flow' | 'tenants' | 'market' | 'route' | 'wave' | 'ticket' | 'sketch';

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  /** Only include real, verified outcomes — omit when there are no verified metrics. */
  metrics?: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  /** Omit unless the live deployment is operational and verified. */
  live?: string;
  /** Important visitor-facing status, such as work-in-progress notices. */
  status?: string;
  /** Marks an upcoming project whose features and stack are planned, not shipped. */
  upcoming?: boolean;
  /** Optional grouped stack used when a planned stack spans several layers. */
  stackGroups?: { label: string; items: string[] }[];
  palette: Palette;
  motif: ProjectMotif;
};

export const projects: Project[] = [
  {
    id: 'meditrack',
    title: 'MediTrack — Healthcare Appointment Management System',
    year: '2026',
    genre: 'Healthcare • Java Backend • REST APIs',
    logline:
      'A clinic management system for patient records, doctor profiles and healthcare appointments, built with Java 21 and Spring Boot.',
    stack: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Redis', 'Docker', 'REST APIs'],
    build: [
      'Built a layered Spring Boot REST API with controllers, services and repositories for patient, doctor and appointment management.',
      'Implemented JPA persistence for patients, doctors and appointments in MySQL, with BOOKED, COMPLETED and CANCELLED appointment statuses.',
      'Integrated Redis caching for doctor queries with a database fallback when Redis is unavailable, and documented endpoints with Swagger / OpenAPI.',
      'Containerized the application with Docker and added JUnit 5 and Mockito tests.',
    ],
    features: [
      'Patient management — add, view, search, update and delete records',
      'Doctor management with specialization search and filters',
      'Appointment booking, status updates, cancellation and search',
      'Layered Controller–Service–Repository architecture',
      'Redis caching with database fallback',
      'Swagger / OpenAPI endpoint documentation',
      'Docker containerization',
      'JUnit 5 and Mockito tests',
    ],
    github: 'https://github.com/Atharv135090/MediTrack',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
  },
  {
    id: 'shopease',
    title: 'ShopEase — E-Commerce Application',
    year: '2026',
    genre: 'E-Commerce • Java Backend • Full Stack',
    logline:
      'A full-stack e-commerce application with Spring Boot REST APIs, MySQL persistence, and a JavaScript shopping cart and demo checkout.',
    stack: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate/JPA', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    build: [
      'Built REST APIs for user registration and login, products and orders using a layered Spring Boot architecture.',
      'Designed JPA entity relationships for users, products, orders and order items with MySQL persistence.',
      'Developed a JavaScript shopping cart and demo checkout with REST-based frontend/backend integration.',
      'Added a Dockerfile to package and deploy the Spring Boot backend.',
    ],
    features: [
      'Product listing and management',
      'User registration and login',
      'REST APIs for users, products and orders',
      'JavaScript shopping cart and demo checkout',
      'MySQL persistence with JPA entity relationships',
      'Frontend/backend REST integration',
      'Dockerized backend deployment',
    ],
    github: 'https://github.com/Atharv135090/shopify-ecommerce',
    live: 'https://shopify-ecommerce-gilt.vercel.app/',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'market',
  },
  {
    id: 'railops',
    title: 'RailOps — Train Management Backend',
    year: '2026',
    genre: 'Railways • Java Backend • REST APIs',
    logline:
      'A Spring Boot backend for managing trains, stations and schedules, with source-to-destination train search.',
    stack: ['Java 21', 'Spring Boot', 'REST APIs', 'Hibernate/JPA', 'MySQL'],
    build: [
      'Developed train management REST APIs using Spring Boot and a layered architecture.',
      'Implemented JPA entities and MySQL persistence for trains, stations and schedules.',
      'Built train search by source and destination using station codes or station names.',
      'Tested REST endpoints with Postman.',
    ],
    features: [
      'Train management REST APIs',
      'Source/destination search by station code or name',
      'JPA entities for trains, stations and schedules',
      'MySQL persistence with Hibernate/JPA',
      'Postman API testing',
    ],
    github: 'https://github.com/Atharv135090/RailOps-Train-Backend-Application',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'route',
  },
  {
    id: 'placement-hub',
    title: 'Placement Hub — Placement Preparation Platform',
    year: '2026',
    genre: 'Full Stack • Firebase • AI Assistant',
    logline:
      'A role-based placement preparation platform for exploring companies and jobs, tracking applications and getting AI-assisted placement support.',
    stack: ['React', 'Vite', 'Firebase', 'Firestore', 'Firebase Auth', 'Google GenAI'],
    build: [
      'Built a React single-page platform with student, admin and owner roles, protected admin routes and onboarding.',
      'Implemented Firestore-backed companies, jobs, applications and announcements collections.',
      'Integrated a Google GenAI-powered AI assistant with streaming responses for placement preparation.',
      'Built a responsive React interface for desktop and mobile.',
    ],
    features: [
      'Student, admin and owner roles with protected admin routes',
      'Companies, jobs, applications and announcements in Firestore',
      'Application tracking with statuses',
      'Onboarding flow',
      'Google GenAI assistant with streaming responses',
      'Responsive React interface',
    ],
    github: 'https://github.com/Atharv135090/placement-hub',
    live: 'https://placement-hub-beryl.vercel.app/',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
  {
    id: 'retrodrive-fm',
    title: 'RetroDrive FM — Retro Hindi Music Experience',
    year: '2026',
    genre: 'Music Player • Retro Interface • Web Audio',
    status: 'IN DEVELOPMENT — PENDING FIXES',
    logline:
      'A cinematic retro Hindi music experience that pairs classic cassette-style playback with a night-drive atmosphere.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Web Audio API', 'Canvas', 'Supabase'],
    build: [
      'Built a cinematic retro Hindi music player with a cassette-inspired dashboard and night-drive atmosphere.',
      'Implemented Supabase-backed playlist loading, a Web Audio visualizer, canvas effects, player controls, atmosphere modes and keyboard shortcuts.',
      'Still in development — known fixes are pending before the experience is polished or production-ready.',
    ],
    features: [
      'Retro Hindi music playback',
      'Cassette-inspired player interface',
      'Supabase-backed playlist',
      'Web Audio visualizer and canvas effects',
      'Night, Rain, Highway and Golden Hour atmosphere modes',
      'Play/pause, next/previous, shuffle, repeat, seek and volume controls',
      'Keyboard shortcuts',
    ],
    github: 'https://github.com/Atharv135090/retrodrive-fm',
    live: 'https://atharv135090.github.io/retrodrive-fm/',
    palette: { from: '#1a0620', via: '#7a1650', to: '#08050d', accent: '#ff5fa2' },
    motif: 'wave',
  },
  {
    id: 'bookmyshow',
    title: 'BookMyShow — Java Full Stack Application',
    year: '2026',
    genre: 'Java Full Stack • Ticketing • Spring Boot',
    logline:
      'A personal full-stack movie ticket booking application inspired by the BookMyShow experience — not affiliated with or endorsed by BookMyShow.',
    stack: ['Java 21', 'Spring Boot', 'REST APIs', 'Hibernate/JPA', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    build: [
      'Built a full-stack movie ticket booking application with user registration and login, movie listings and show timings.',
      'Implemented seat selection, ticket booking and booking management with MySQL persistence and REST APIs.',
      'Developed a responsive HTML, CSS and JavaScript frontend connected to the Spring Boot backend.',
    ],
    features: [
      'User registration and login',
      'Movie listings and show timings',
      'Seat selection and ticket booking',
      'Booking management',
      'MySQL CRUD operations and REST APIs',
      'Responsive frontend',
    ],
    github: 'https://github.com/Atharv135090/BookMyShow-Java-FullStack-App',
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'ticket',
  },
  {
    id: 'orasketch',
    title: 'OraSketch',
    year: '2026',
    genre: 'Final Year Project • AI-Powered Application',
    status: 'COMING SOON',
    upcoming: true,
    logline:
      'Turn Spoken Concepts into Visual Explanations. An upcoming AI-powered visual teaching assistant — a collaborative final-year project by a team of four.',
    stack: ['React', 'Next.js', 'Node.js', 'Express', 'Python', 'Deepgram Nova-3', 'Groq / Gemini', 'SERP API', 'WebSockets', 'MongoDB / PostgreSQL'],
    stackGroups: [
      { label: 'Frontend', items: ['React', 'Next.js'] },
      { label: 'Backend', items: ['Node.js', 'Express'] },
      { label: 'AI Processing', items: ['Python'] },
      { label: 'Speech Recognition', items: ['Deepgram Nova-3'] },
      { label: 'LLM', items: ['Groq / Gemini'] },
      { label: 'Visual Retrieval', items: ['SERP API'] },
      { label: 'Communication', items: ['WebSockets'] },
      { label: 'Database', items: ['MongoDB / PostgreSQL'] },
    ],
    build: [
      'OraSketch is a collaborative final-year academic project developed by a team of four. It is presented as an upcoming project — the features and technology stack below are planned, not completed.',
      'OraSketch is an AI-powered visual teaching assistant designed to transform live spoken explanations into relevant diagrams, images and educational visualisations.',
      'Planned workflow: capture a presenter\'s speech, convert it into text using speech recognition, and analyse the discussion with Large Language Models to identify important concepts and topics.',
      'Based on the context, the system is intended to suggest relevant visuals that presenters can select and arrange on an interactive whiteboard or presentation overlay.',
      'The goal is to make complex concepts easier to understand while reducing the need for manually preparing diagrams and visual materials.',
    ],
    features: [
      'Capture a presenter\'s live speech and convert it to text using speech recognition',
      'Analyse the discussion with Large Language Models to identify important concepts and topics',
      'Suggest context-relevant diagrams, images and educational visualisations',
      'Select and arrange visuals on an interactive whiteboard or presentation overlay',
      'Make complex concepts easier to understand and reduce manual diagram preparation',
    ],
    palette: { from: '#0a0f2b', via: '#3646b8', to: '#080914', accent: '#93c5fd' },
    motif: 'sketch',
  },
];

/** Completed Originals and upcoming work are tracked separately so counts never imply shipped features. */
export const completedProjects = projects.filter((p) => !p.upcoming);
export const upcomingProjects = projects.filter((p) => p.upcoming);
export const originalsSummary = `${completedProjects.length} Originals${upcomingProjects.length ? ` + ${upcomingProjects.length} Upcoming` : ''}`;

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

const forageCertificateUrl =
  'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_696fb95ad6254630481e3a99_1769103421445_completion_certificate.pdf';
const claudeVerificationUrl = 'https://academy.claude.com/verify/dfe3ad88d350ce3214ed655e875d48cf';

export const achievements: Achievement[] = [
  {
    id: 'academic-high',
    title: 'CGPA 9.38',
    org: 'B.E. Computer Engineering',
    detail:
      'Smt. Kashibai Navale College of Engineering, Pune · Savitribai Phule Pune University (SPPU) · 2023 – 2027.',
    laurel: 'Academic High',
  },
  {
    id: 'oracle-ai',
    title: 'OCI AI Foundations',
    org: 'Oracle University',
    detail:
      'Oracle Cloud Infrastructure Certified AI Foundations Associate (1Z0-1122-26) — PASSED with 98% · Dec 2026 – Dec 2028.',
    laurel: 'Oracle Certified',
  },
  {
    id: 'jpmorgan-simulation',
    title: 'Software Engineering Job Simulation',
    org: 'JPMorgan Chase & Co. · Forage',
    detail:
      'Completed Jan 2026 — integrated Kafka with Spring Boot, implemented transaction processing and REST API integration.',
    laurel: 'Job Simulation',
    link: forageCertificateUrl,
  },
  {
    id: 'java-fullstack-program',
    title: 'Java Full Stack Development Program',
    org: 'Code For Success',
    detail:
      'Completed May 2025 — hands-on training in Core Java, JDBC, Servlets, MySQL, React, Spring Core and Spring Boot.',
    laurel: 'Training Program',
  },
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in Action',
    org: 'Anthropic · Claude Academy',
    detail:
      'Completed Dec 2026 — AI-assisted software development, agentic workflows and Claude Code tools.',
    laurel: 'Claude Academy',
    link: claudeVerificationUrl,
  },
];

export type Certification = {
  issuer: string;
  name: string;
  date: string;
  /** Optional expiry shown beside the issue date. */
  expires?: string;
  provider?: string;
  /** Exam code or other compact credential identifier. */
  meta?: string;
  status?: string;
  summary: string;
  link?: string;
  linkLabel?: string;
};

const javaFullStackCredentialUrl =
  'https://www.linkedin.com/in/atharv-shinde-13abc5090/overlay/Certifications/2062190005/treasury?profileId=ACoAAGNHaRMBpmkHk_EtZvjliugM3_198E52ncE';

const oracleAiCredentialUrl =
  'https://www.linkedin.com/in/atharv-shinde-13abc5090/overlay/Certifications/1287356589/treasury?profileId=ACoAAGNHaRMBpmkHk_EtZvjliugM3_198E52ncE';

export const certifications: Certification[] = [
  {
    issuer: 'JPMorgan Chase & Co.',
    name: 'Software Engineering Job Simulation',
    provider: 'Forage',
    date: 'Jan 2026',
    summary:
      'Integrated Kafka with Spring Boot, implemented transaction processing and REST API integration.',
    link: forageCertificateUrl,
    linkLabel: 'View credential',
  },
  {
    issuer: 'Code For Success',
    name: 'Java Full Stack Development Program',
    date: 'May 2025',
    summary:
      'Hands-on training in Core Java, Exception Handling, Collections, Multithreading, JDBC, Servlets and MySQL; built applications with HTML, CSS, JavaScript, React, Spring Core and Spring Boot using Git and Maven.',
    link: javaFullStackCredentialUrl,
    linkLabel: 'View Credential',
  },
  {
    issuer: 'Anthropic',
    name: 'Claude Code in Action',
    provider: 'Claude Academy',
    date: 'Dec 2026',
    summary: 'AI-assisted software development, agentic workflows and Claude Code tools.',
    link: claudeVerificationUrl,
    linkLabel: 'Verify credential',
  },
  {
    issuer: 'Oracle University',
    name: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
    date: 'Dec 2026',
    expires: 'Dec 2028',
    meta: 'Exam 1Z0-1122-26',
    status: 'PASSED — 98%',
    summary:
      'Foundational knowledge of AI, Machine Learning (ML), Deep Learning (DL), Generative AI (GenAI), Large Language Models (LLMs), Retrieval-Augmented Generation (RAG) and Oracle Cloud Infrastructure (OCI) AI Services.',
    link: oracleAiCredentialUrl,
    linkLabel: 'View Credential',
  },
];

export type Publication = {
  title: string;
  label: string;
  pages: number;
  chapters: number;
  interviewQuestions: number;
  topics: string[];
  summary: string;
  /** Local public PDF path, e.g. /assets/spring-boot-masterclass.pdf. */
  pdf?: string;
  /** Public Gumroad product URL — never the seller dashboard. */
  gumroadUrl?: string;
};

export const publication: Publication = {
  title: 'Spring Boot Masterclass — Beginner-Friendly Notes & Java Backend Interview Preparation',
  label: 'Technical Publication',
  pages: 49,
  chapters: 14,
  interviewQuestions: 44,
  topics: ['Spring Boot', 'Spring Security', 'REST APIs', 'Hibernate/JPA', 'Spring AI'],
  summary:
    'Beginner-friendly Spring Boot notes and Java backend interview preparation, organised into 14 chapters with 44 interview questions.',
  // Deliberately left unset until an actual local PDF or public Gumroad product URL exists.
  // Never paste the Gumroad seller dashboard here.
  pdf: undefined,
  gumroadUrl: undefined,
};

const GUMROAD_DASHBOARD_HOSTS = new Set(['app.gumroad.com']);

/**
 * Returns a visitor-safe publication URL, or null while the publication is not yet available.
 * Rejects the Gumroad seller dashboard and anything that is not a public HTTPS Gumroad product.
 */
export function getPublicationUrl(pub: Publication = publication): string | null {
  const pdf = pub.pdf?.trim();
  if (pdf) return pdf;

  const raw = pub.gumroadUrl?.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    if (url.protocol !== 'https:') return null;
    if (GUMROAD_DASHBOARD_HOSTS.has(host)) return null;

    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (host === 'gumroad.com') {
      // Seller dashboard and generic product-management paths are never visitor links.
      if (path === '/products' || path.startsWith('/products/')) return null;
      if (path === '/') return null;
    }

    const isGumroad = host === 'gumroad.com' || host.endsWith('.gumroad.com');
    return isGumroad ? url.toString() : null;
  } catch {
    return null;
  }
}

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'core-skills',
    title: 'Core Skills',
    subtitle: 'Fundamentals behind the backend',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Primary' },
      { name: 'DSA', mono: 'Ds' },
      { name: 'OOP', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'OS', mono: 'Os' },
      { name: 'CN', mono: 'Cn' },
      { name: 'Basic Python', mono: 'Bp' },
    ],
  },
  {
    id: 'backend-technologies',
    title: 'Backend Technologies',
    subtitle: 'Java backend engineering',
    skills: [
      { name: 'Spring Boot', mono: 'Sb', note: 'Primary' },
      { name: 'Spring Security', mono: 'Ss' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Hibernate/JPA', mono: 'Hj' },
      { name: 'JDBC', mono: 'Jd' },
      { name: 'Servlets', mono: 'Sv' },
      { name: 'Kafka', mono: 'Kf' },
      { name: 'Redis', mono: 'Rd' },
      { name: 'Microservices', mono: 'Ms' },
      { name: 'Swagger', mono: 'Sw' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Web interfaces & client-side basics',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'React.js (Basic)', mono: 'Re', note: 'Basic' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational persistence',
    skills: [{ name: 'MySQL', mono: 'My', note: 'Primary' }],
  },
  {
    id: 'architecture-concepts',
    title: 'Architecture Concepts',
    subtitle: 'How the layers fit together',
    skills: [
      { name: 'Layered Architecture', mono: 'La' },
      { name: 'Controller-Service-Repository', mono: 'Cs' },
      { name: 'REST-based application design', mono: 'Rd' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Build, test & ship',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Postman', mono: 'Pm' },
      { name: 'Maven', mono: 'Mv' },
      { name: 'IntelliJ IDEA', mono: 'Ij' },
      { name: 'Eclipse', mono: 'Ec' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    subtitle: 'Confidence in every change',
    skills: [
      { name: 'JUnit', mono: 'Ju' },
      { name: 'Mockito', mono: 'Mo' },
    ],
  },
  {
    id: 'ai-technologies',
    title: 'AI Technologies',
    subtitle: 'Applied AI foundations',
    skills: [
      { name: 'Generative AI', mono: 'Ge' },
      { name: 'Large Language Models', mono: 'Ll' },
      { name: 'Retrieval-Augmented Generation', mono: 'Rg' },
      { name: 'Spring AI', mono: 'Sa' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the site.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['MediTrack', 'RailOps', 'BookMyShow', 'Code For Success — Java Full Stack Development Program'],
  DSA: ['Core Skills', 'LeetCode profile — @Atharv5090'],
  OOP: ['Core Skills', 'Java Full Stack Development Program'],
  DBMS: ['MediTrack', 'ShopEase', 'RailOps', 'BookMyShow'],
  'Spring Boot': ['MediTrack', 'ShopEase', 'RailOps', 'BookMyShow', 'JPMorgan simulation'],
  'REST APIs': ['MediTrack', 'ShopEase', 'RailOps', 'BookMyShow', 'JPMorgan simulation'],
  'Hibernate/JPA': ['MediTrack', 'ShopEase', 'RailOps', 'BookMyShow'],
  JDBC: ['Code For Success — Java Full Stack Development Program'],
  Servlets: ['Code For Success — Java Full Stack Development Program'],
  Kafka: ['JPMorgan Chase & Co. — Software Engineering Job Simulation'],
  Redis: ['MediTrack — Redis caching layer'],
  Swagger: ['MediTrack — Swagger / OpenAPI documentation'],
  HTML: ['ShopEase', 'BookMyShow', 'Code For Success'],
  CSS: ['ShopEase', 'BookMyShow', 'Code For Success'],
  JavaScript: ['ShopEase', 'BookMyShow', 'Code For Success'],
  'React.js (Basic)': ['Placement Hub', 'Code For Success — React basics'],
  MySQL: ['MediTrack', 'ShopEase', 'RailOps', 'BookMyShow'],
  'Layered Architecture': ['MediTrack', 'ShopEase', 'RailOps'],
  'Controller-Service-Repository': ['MediTrack — layered architecture', 'RailOps — controller/service/repository structure'],
  'REST-based application design': ['MediTrack', 'ShopEase', 'RailOps', 'BookMyShow', 'Placement Hub'],
  Git: ['Code For Success — Git & Maven', 'Public project repositories on GitHub'],
  GitHub: ['github.com/Atharv135090', 'Six public project repositories'],
  Postman: ['RailOps — REST API testing'],
  Maven: ['MediTrack', 'ShopEase', 'RailOps', 'BookMyShow', 'Code For Success'],
  JUnit: ['MediTrack — JUnit 5 unit tests'],
  Mockito: ['MediTrack — Mockito unit tests'],
  'Generative AI': ['OCI Certified AI Foundations Associate', 'Placement Hub - AI assistant'],
  'Large Language Models': ['OCI Certified AI Foundations Associate'],
  'Retrieval-Augmented Generation': ['OCI Certified AI Foundations Associate'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Foundations',
    period: '2021 – 2023',
    synopsis: 'School years in Phaltan and Baramati — building the academic base that led to Computer Engineering.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'SSC — 89%',
        description:
          'Completed the Secondary School Certificate at Mudhoji High School & Jr. College, Phaltan under the Maharashtra State Board.',
        tags: ['SSC', 'Maharashtra State Board', '89%'],
        runtime: '2021',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'HSC — 77.83%',
        description:
          'Completed the Higher Secondary Certificate at Shri Siddheshwar Junior College, Baramati under the Maharashtra State Board.',
        tags: ['HSC', 'Maharashtra State Board', '77.83%'],
        runtime: '2023',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Engineering',
    period: '2023 – 2027',
    synopsis:
      'B.E. Computer Engineering at Smt. Kashibai Navale College of Engineering, Pune (SPPU), alongside the Java Full Stack Development Program.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description:
          'Pursuing B.E. Computer Engineering at Smt. Kashibai Navale College of Engineering, Pune — Savitribai Phule Pune University (SPPU) — with CGPA 9.38.',
        tags: ['B.E. Computer Engineering', 'SPPU', 'CGPA 9.38'],
        runtime: '2023 – 2027',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Java Full Stack Program',
        description:
          'Completed the Java Full Stack Development Program at Code For Success — Core Java, JDBC, Servlets, MySQL, React, Spring Core and Spring Boot.',
        tags: ['Code For Success', 'Java', 'Spring Boot', 'MySQL'],
        runtime: 'May 2025',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Building and Learning',
    period: '2025 – 2026',
    synopsis:
      'Building Java backend and full-stack projects while earning certifications and creating a Spring Boot technical publication.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Java Backend Builder',
        description:
          'Building Spring Boot REST APIs and full-stack applications with Hibernate/JPA and MySQL — including MediTrack, ShopEase, RailOps, Placement Hub, RetroDrive FM and BookMyShow.',
        tags: ['Spring Boot', 'REST APIs', 'Hibernate/JPA', 'MySQL'],
        runtime: '2025 – 2026',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'The Certified Learner',
        description:
          'Completed the JPMorgan Chase & Co. Software Engineering Job Simulation (Forage), Claude Code in Action (Anthropic / Claude Academy) and Oracle Cloud Infrastructure Certified AI Foundations Associate (1Z0-1122-26).',
        tags: ['JPMorgan', 'Forage', 'Anthropic', 'Oracle'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Spring Boot Masterclass',
        description:
          'Created a beginner-friendly technical publication — 49 pages, 14 chapters and 44 interview questions for Java backend interview preparation.',
        tags: ['Technical Publication', 'Spring Boot', 'Interview Prep'],
        runtime: '2026',
        palette: amber,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary stack', title: 'Java + Spring Boot', detail: 'Backend focus • REST APIs & JPA', palette: amber },
  { label: 'The Healthcare Original', title: 'MediTrack', detail: 'Java 21 • Spring Boot • Redis • MySQL', palette: jade },
  { label: 'Full-Stack Original', title: 'ShopEase', detail: 'Spring Boot REST APIs • JavaScript cart', palette: amber },
  { label: 'Backend Original', title: 'RailOps', detail: 'Train management & station search APIs', palette: ocean },
  { label: 'Placement Original', title: 'Placement Hub', detail: 'React • Firebase • AI assistant', palette: violet },
  { label: 'Retro Music Original', title: 'RetroDrive FM', detail: 'Retro Hindi music player • in development', palette: crimson },
  { label: 'Ticketing Original', title: 'BookMyShow', detail: 'Java full-stack movie ticket booking', palette: ocean },
  { label: 'Academic high', title: 'CGPA 9.38', detail: 'B.E. Computer Engineering • SPPU', palette: violet },
  { label: 'Oracle credential', title: 'OCI AI Foundations', detail: '1Z0-1122-26 • PASSED — 98%', palette: amber },
  { label: 'Professional learning', title: 'Claude Code in Action', detail: 'Anthropic / Claude Academy • Dec 2026', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.E. Computer Engineering',
    lines: [
      'Smt. Kashibai Navale College of Engineering, Pune · SPPU',
      '2023 – 2027 · CGPA 9.38 · Pune, Maharashtra',
    ],
    chips: ['CGPA 9.38', 'SPPU', '2023 – 2027'],
  },
  {
    kicker: 'Java & Backend Skills',
    title: 'Backend-first. Full-stack too.',
    lines: [
      'Java · Spring Boot · Spring Security · REST APIs',
      'Hibernate/JPA · JDBC · Servlets · Kafka · Redis · MySQL',
      'Microservices · Swagger · JUnit · Mockito',
    ],
    chips: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate/JPA', 'MySQL', 'Redis'],
  },
  {
    kicker: 'Main Projects',
    title: 'Six Originals + One Upcoming',
    lines: [
      'MediTrack — healthcare appointment management in Java & Spring Boot',
      'ShopEase — full-stack e-commerce with REST APIs and MySQL',
      'RailOps · Placement Hub · RetroDrive FM · BookMyShow',
      'OraSketch — COMING SOON · AI-powered visual teaching assistant (team final-year project)',
    ],
    chips: ['MediTrack', 'ShopEase', 'RailOps', 'Placement Hub', 'RetroDrive FM', 'BookMyShow', 'OraSketch'],
  },
  {
    kicker: 'Certifications',
    title: 'Four Credentials',
    lines: [
      'JPMorgan Chase & Co. Software Engineering Job Simulation — Forage · Jan 2026',
      'Java Full Stack Development Program — Code For Success · May 2025',
      'Claude Code in Action — Anthropic / Claude Academy · Dec 2026',
      'Oracle Cloud Infrastructure Certified AI Foundations Associate — PASSED 98% · Dec 2026 – Dec 2028',
    ],
    chips: ['Forage', 'Code For Success', 'Anthropic', 'Oracle'],
  },
  {
    kicker: 'Spring Boot Masterclass',
    title: 'Technical Publication',
    lines: [
      'Spring Boot Masterclass — Beginner-Friendly Notes & Java Backend Interview Preparation',
      '49 pages · 14 chapters · 44 interview questions',
      'Spring Boot · Spring Security · REST APIs · Hibernate/JPA · Spring AI',
    ],
    chips: ['49 Pages', '14 Chapters', '44 Interview Questions'],
  },
  {
    kicker: 'Problem Solving',
    title: 'DSA & Core CS',
    lines: [
      'Data Structures & Algorithms · OOP · DBMS · Operating Systems · Computer Networks',
      'Practising consistently on LeetCode — leetcode.com/u/Atharv5090',
      'Focused on clean, well-documented code and strong software fundamentals',
    ],
    chips: ['DSA', 'OOP', 'DBMS', 'OS', 'CN'],
  },
  {
    kicker: 'Current Learning Focus',
    title: 'Spring AI & Applied AI',
    lines: [
      'Generative AI · Large Language Models · Retrieval-Augmented Generation · Spring AI',
      'Continuing Java backend and full-stack development with Spring Boot',
      'Exploring AI-assisted development workflows',
    ],
    chips: ['Generative AI', 'LLMs', 'RAG', 'Spring AI'],
  },
];

export type ProfileId = 'atharv' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'atharv',
    name: 'Atharv',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & focus', palette: violet },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${originalsSummary} • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `${topPicks.length} Highlights • projects & credentials`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: {
    nav: 'Moments',
    card: 'My Achievements',
    meta: `${achievements.length} Moments • ${certifications.length} Certifications`,
    palette: crimson,
  },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};

export interface ProjectColorTheme {
  id: string;
  label: string;
  lightBg: string;
  cardTint: string;
  badgeBg: string;
  textHex: string;
  accentHex: string;
  borderHex: string;
}

export const PROJECT_COLOR_THEMES: Record<string, ProjectColorTheme> = {
  green: {
    id: "green",
    label: "Emerald Green",
    lightBg: "#ECFDF5",
    cardTint: "#D1FAE5",
    badgeBg: "#D1FAE5",
    textHex: "#065F46",
    accentHex: "#059669",
    borderHex: "rgba(5, 150, 105, 0.28)",
  },
  amber: {
    id: "amber",
    label: "Warm Amber",
    lightBg: "#FFFBEB",
    cardTint: "#FEF3C7",
    badgeBg: "#FEF3C7",
    textHex: "#92400E",
    accentHex: "#D97706",
    borderHex: "rgba(217, 119, 6, 0.28)",
  },
  purple: {
    id: "purple",
    label: "Royal Purple",
    lightBg: "#F5F3FF",
    cardTint: "#EDE9FE",
    badgeBg: "#EDE9FE",
    textHex: "#4C1D95",
    accentHex: "#7C3AED",
    borderHex: "rgba(124, 58, 237, 0.28)",
  },
  blue: {
    id: "blue",
    label: "Ocean Blue",
    lightBg: "#EFF6FF",
    cardTint: "#DBEAFE",
    badgeBg: "#DBEAFE",
    textHex: "#1E3A8A",
    accentHex: "#2563EB",
    borderHex: "rgba(37, 99, 235, 0.28)",
  },
  rose: {
    id: "rose",
    label: "Crimson Rose",
    lightBg: "#FFF1F2",
    cardTint: "#FFE4E6",
    badgeBg: "#FFE4E6",
    textHex: "#9F1239",
    accentHex: "#E11D48",
    borderHex: "rgba(225, 29, 72, 0.28)",
  },
  teal: {
    id: "teal",
    label: "Teal Cyan",
    lightBg: "#F0FDFA",
    cardTint: "#CCFBF1",
    badgeBg: "#CCFBF1",
    textHex: "#115E59",
    accentHex: "#0D9488",
    borderHex: "rgba(13, 148, 136, 0.28)",
  },
  terracotta: {
    id: "terracotta",
    label: "Terracotta",
    lightBg: "#FFF7ED",
    cardTint: "#FFEDD5",
    badgeBg: "#FFEDD5",
    textHex: "#7C2D12",
    accentHex: "#EA580C",
    borderHex: "rgba(234, 88, 12, 0.28)",
  },
  slate: {
    id: "slate",
    label: "Classic Slate",
    lightBg: "#F8FAFC",
    cardTint: "#E2E8F0",
    badgeBg: "#E2E8F0",
    textHex: "#1E293B",
    accentHex: "#334155",
    borderHex: "rgba(51, 65, 85, 0.28)",
  },
};

export const PROJECT_COLOR_THEME_LIST: ProjectColorTheme[] =
  Object.values(PROJECT_COLOR_THEMES);

export function getProjectColorTheme(
  themeColor?: string,
  slug?: string,
  fallbackIndex = 0
): ProjectColorTheme {
  if (themeColor && PROJECT_COLOR_THEMES[themeColor]) {
    return PROJECT_COLOR_THEMES[themeColor];
  }
  const normalizedSlug = (slug || "").toLowerCase();
  if (normalizedSlug.includes("followpoint")) return PROJECT_COLOR_THEMES.green;
  if (normalizedSlug.includes("kollatunez")) return PROJECT_COLOR_THEMES.amber;
  if (normalizedSlug.includes("nogadata")) return PROJECT_COLOR_THEMES.purple;
  if (normalizedSlug.includes("techfasta")) return PROJECT_COLOR_THEMES.blue;

  return PROJECT_COLOR_THEME_LIST[
    fallbackIndex % PROJECT_COLOR_THEME_LIST.length
  ];
}

export interface PortfolioProject {
  _id?: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "Platform" | "Commerce & Booking" | "Enterprise Portal";
  year: string;
  status: string;
  summary: string;
  problem: string;
  architecture: string;
  outcome: string;
  metrics: string[];
  stack: string[];
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  themeColor?: string;
  featured: boolean;
  order: number;
}

export interface CapabilityGroup {
  slug: string;
  title: string;
  indexLabel: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
  order: number;
}

export interface PortfolioSiteSettings {
  heroDisplayWord: string;
  heroDescription?: string;
  dpImageUrl: string;
  dpCategory: string;
  dpTitle: string;
  dpSubtitle: string;
  secondaryImageUrl: string;
  secondaryCategory: string;
  secondaryTitle: string;
  secondarySubtitle: string;
  cvUrl?: string;
  cvFileName?: string;
  educationImageUrl?: string;
  educationCaption?: string;
  aboutProfileLead?: string;
  aboutProfileSub?: string;
  aboutEducationLead?: string;
  aboutEducationSecondary?: string;
  aboutEducationPrimary?: string;
  aboutExperienceLead?: string;
  aboutExperienceSub?: string;
  aboutCapabilitiesLead?: string;
  aboutToolsText?: string;
  aboutAchievementsLead?: string;
  aboutAchievementsSub?: string;
  contactPhone?: string;
  contactWhatsapp?: string;
  contactAddress?: string;
  contactEmail?: string;
  updatedAt?: number;
}

export const DEFAULT_SITE_SETTINGS: PortfolioSiteSettings = {
  heroDisplayWord: "chiedozie.",
  heroDescription:
    "I build digital experiences that turn ideas into useful products, combining creativity, technology, and a focus on solving real problems.",
  dpImageUrl: "",
  dpCategory: "PORTRAIT",
  dpTitle: "Chiedozie Onyekwelu",
  dpSubtitle: "— STYLE. /47°",
  secondaryImageUrl: "",
  secondaryCategory: "EDITORIAL",
  secondaryTitle: "Untitled Res",
  secondarySubtitle: "— PORT. GQ",
  cvUrl: "/chiedozie-onyekwelu-cv.pdf",
  cvFileName: "Chiedozie-Onyekwelu-CV.pdf",
  educationImageUrl: "",
  educationCaption: "Miva Open University — B.Sc. Computer Science",
  aboutProfileLead:
    "I’m Chiedozie Onyekwelu — a software developer building clean, fast, and reliable web and mobile products.",
  aboutProfileSub:
    "Focused on turning real-world ideas into simple digital experiences people enjoy using.",
  aboutEducationLead:
    "Studying B.Sc. Computer Science at Miva Open University.",
  aboutEducationSecondary:
    "Secondary School: Community High School, Enugu State.",
  aboutEducationPrimary:
    "Primary School: Community Primary School, Enugu State.",
  aboutExperienceLead:
    "2022 — Present · Building and shipping full-stack web apps, booking platforms, and management portals.",
  aboutExperienceSub:
    "Delivered KollaTunez Tours, Followpoint, NogaData JSAP, and TechFasta from idea to live production.",
  aboutCapabilitiesLead:
    "Full-stack web and mobile development — from clean interfaces to real-time databases and authentication.",
  aboutToolsText:
    "HTML, CSS, JavaScript, TypeScript, React, React Native, Next.js, Tailwind CSS, Convex, Firebase, Clerk, Git, GitHub, Node.js, Vercel",
  aboutAchievementsLead:
    "Engineered and shipped live production platforms serving real users across event bookings, CRM workflows, and academic portals.",
  aboutAchievementsSub:
    "95+ performance scores, fast QR ticket verification, and dependable full-stack delivery.",
  contactPhone: "09153251972",
  contactWhatsapp: "+234 915 325 1972",
  contactAddress: "20 Abeokuta, Owode Onirin, Lagos State, Nigeria",
  contactEmail: "chiedozieonyekwelu989@gmail.com",
};

export const INITIAL_PROJECTS: PortfolioProject[] = [
  {
    slug: "kollatunez-tours",
    title: "KollaTunez Tours",
    subtitle: "Real-time event booking, QR ticket verification & automated itinerary generation",
    category: "Commerce & Booking",
    year: "2026",
    status: "Production",
    summary:
      "End-to-end tour booking and experience platform with real-time seat inventory, BetterAuth session management, QR check-in scanning, and automated PDF receipt generation.",
    problem:
      "Manual tour reservations and spreadsheet guest lists caused double-bookings, slow venue check-ins, and delayed payment confirmations.",
    architecture:
      "Built on Next.js 16 App Router and Convex reactive queries/mutations for race-condition-free booking state, paired with BetterAuth, React-PDF ticket generation, and HTML5 QR verification.",
    outcome:
      "Eliminated booking conflicts with transactional Convex mutations and reduced event check-in verification time to under 3 seconds per guest.",
    metrics: [
      "Prevented double-bookings with real-time live seat availability",
      "Fast under-3-second QR ticket scanning at event entry",
      "Automatic PDF ticket and receipt emails sent right after booking",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Convex",
      "BetterAuth",
      "Tailwind CSS",
      "React-PDF",
      "Resend",
    ],
    liveUrl: "https://kollatunez.com/",
    themeColor: "amber",
    featured: true,
    order: 1,
  },
  {
    slug: "followpoint",
    title: "Followpoint",
    subtitle: "Reactive CRM workflow engine with automated follow-up scheduling and PDF reporting",
    category: "Full-Stack",
    year: "2026",
    status: "Production",
    summary:
      "Structured follow-up management system that tracks high-priority leads, schedules timed outreach sequences, and exports executive pipeline reports.",
    problem:
      "Distributed sales and operations teams were losing track of multi-stage client follow-ups across fragmented messaging apps and static spreadsheets.",
    architecture:
      "Engineered with Next.js 16, React 19, and Convex (`@convex-dev/auth` & `@convex-dev/migrations`) with Vitest + `convex-test` unit verification for deterministic state transitions.",
    outcome:
      "Centralized pipeline visibility with real-time multi-device sync and instant one-click PDF status briefings.",
    metrics: [
      "Live client updates synced instantly across desktop and mobile",
      "Reliable automated checks so follow-ups and lead records stay accurate",
      "One-click downloadable PDF client summaries and team reports",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "Convex",
      "Convex Auth",
      "Tailwind CSS v4",
      "Vitest",
      "jsPDF",
    ],
    liveUrl: "https://followpoint.site/",
    themeColor: "green",
    featured: true,
    order: 2,
  },
  {
    slug: "nogadata-jsap-portal",
    title: "NogaData JSAP",
    subtitle: "Multi-school candidate registration, roster validation & examination hall orchestration",
    category: "Enterprise Portal",
    year: "2026",
    status: "Production",
    summary:
      "Centralized academic registration and examination management portal handling multi-school candidate rosters, automated spreadsheet ingestion, and printable examination hall manifests.",
    problem:
      "Regional coordinators needed to ingest, normalize, and verify thousands of student registration records from dozens of participating schools without manual formatting errors.",
    architecture:
      "Next.js App Router portal backed by Firebase Admin verification, XLSX bulk roster parsing, automated candidate ID allocation, and jsPDF AutoTable manifest generation.",
    outcome:
      "Processed multi-school candidate cohorts with automated duplicate detection and instant PDF/Excel export for exam administrators.",
    metrics: [
      "Fast bulk student uploads from Excel spreadsheets with automatic error checks",
      "Instant printable PDF exam rosters and hall lists for each school",
      "Separate secure portals for school coordinators and exam admins",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Firebase Admin",
      "XLSX",
      "jsPDF AutoTable",
      "Nodemailer",
    ],
    liveUrl: "https://nogadata.vercel.app/",
    themeColor: "purple",
    featured: true,
    order: 4,
  },
  {
    slug: "techfasta",
    title: "TechFasta",
    subtitle: "Real-time publishing, media optimization & transactional notification pipeline",
    category: "Platform",
    year: "2026",
    status: "Production",
    summary:
      "Modern publishing and service platform engineered for sub-second page loads, Sharp image optimization pipelines, and reactive Convex backend storage.",
    problem:
      "Legacy content platforms suffered from slow dynamic queries, unoptimized media assets, and brittle webhook handling.",
    architecture:
      "Next.js + Convex real-time backend paired with Sharp server-side image processing and Resend transactional email workflows.",
    outcome:
      "Delivered consistent 95+ Lighthouse performance scores with zero-downtime content updates.",
    metrics: [
      "Super-fast page loading speeds scored 95+ for smooth browsing",
      "Instant live article and content updates without downtime",
      "Automatic image compression so photos stay crisp while loading fast",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Convex",
      "Sharp",
      "Resend",
      "Tailwind CSS",
    ],
    liveUrl: "https://techfasta.com/",
    themeColor: "blue",
    featured: true,
    order: 3,
  },
  {
    slug: "the-bridge",
    title: "The Bridge",
    subtitle:
      "Luxury hospitality & event coordination agency platform with B&W mosaic gallery, editorial blog & inquiry routing",
    category: "Full-Stack",
    year: "2026",
    status: "Production",
    summary:
      "Bespoke digital flagship for The Bridge hospitality and event coordination agency, featuring an animated B&W-to-color mosaic gallery with focused lightbox modals, Next.js 16 editorial blog, glassmorphic alerts, and automated email routing.",
    problem:
      "The agency needed an elevated hospitality presence capable of showcasing large visual event galleries smoothly across desktop and mobile without heading/CTA clipping or slow loads.",
    architecture:
      "Engineered on Next.js 16, React 19, TypeScript, Framer Motion, Firebase Auth, Sharp image optimization, Nodemailer, and Vercel Speed Insights.",
    outcome:
      "Elevated brand presence with fluid gallery interactions, crisp editorial typography, zero mobile layout clipping, and dependable inquiry delivery.",
    metrics: [
      "Built an animated black-and-white event gallery that opens into full color",
      "Fixed blog page loading issues and stopped mobile headlines and buttons from clipping",
      "Added smooth branded notifications, secure login, and direct email inquiry routing",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Framer Motion",
      "Firebase Auth",
      "Sharp",
      "Nodemailer",
    ],
    liveUrl: "https://bridge-zeta-dun.vercel.app/",
    themeColor: "rose",
    featured: true,
    order: 5,
  },
  {
    slug: "workason",
    title: "Workason",
    subtitle:
      "Modern talent marketplace redesign with interactive freelancer dashboard, escrow tracking & job application workflows",
    category: "Platform",
    year: "2026",
    status: "Production",
    summary:
      "Complete UI/UX and frontend engineering redesign for Workason's talent marketplace, featuring interactive talent search, multi-mode job applications (profile CV & manual entry), live SVG impact charts, escrow cards, and affiliate dashboards.",
    problem:
      "Freelancers and employers faced cluttered navigation, fragmented job discovery, and cramped mobile layouts across dashboard, escrow, and profile setup flows.",
    architecture:
      "Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP, and Motion — delivering smooth scroll choreography, dedicated sidebar screens, dynamic user auth modals, and responsive mobile-first layouts.",
    outcome:
      "Delivered a cohesive, high-conversion marketplace experience with seamless mobile usability, interactive escrow & fintech cards, and streamlined hiring workflows.",
    metrics: [
      "Built an interactive freelancer dashboard for escrow tracking, alerts, and settings",
      "Added easy job applications with profile CV upload, manual entry, and live charts",
      "Fixed mobile menus, escrow card spacing, and sign-in popups on smaller screens",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "GSAP",
      "Motion",
    ],
    liveUrl: "https://workason.vercel.app/",
    themeColor: "terracotta",
    featured: true,
    order: 6,
  },
  {
    slug: "bloomiesleekstyle",
    title: "BloomieSleekStyle",
    subtitle: "Bespoke womenswear digital catalog & mobile consultation storefront",
    category: "Commerce & Booking",
    year: "2026",
    status: "Live Production",
    summary:
      "An elegant digital fashion catalog for a womenswear brand, showcasing bespoke collections and enabling direct customer consultation through a fast mobile-optimized layout.",
    problem:
      "Shoppers browsing bespoke collections on phones struggled with slow galleries and unclear consultation inquiry flows.",
    architecture:
      "Built a responsive, mobile-first Next.js and Tailwind CSS storefront with optimized lookbook galleries and one-tap direct styling consultations.",
    outcome:
      "Delivered a clean, fast mobile shopping and consultation experience that makes browsing collections effortless.",
    metrics: [
      "Clean digital catalog showcasing bespoke womenswear collections",
      "Fast mobile-first layout built for smooth phone browsing",
      "One-tap direct customer consultation inquiries from any collection",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML5/CSS3",
      "Vercel",
    ],
    liveUrl: "https://www.bloomiejsleekstyle.com/",
    themeColor: "rose",
    featured: true,
    order: 7,
  },
];

export function normalizePortfolioProject(
  project: PortfolioProject
): PortfolioProject {
  let cleanTitle = project.title.trim();

  if (/^kollatunez/i.test(cleanTitle)) {
    cleanTitle = cleanTitle
      .replace(/\s*&\s*ticketing\s*platform/i, "")
      .replace(/\s*ticketing\s*platform/i, "")
      .trim();
  } else if (/^nogadata\s+jsap/i.test(cleanTitle)) {
    cleanTitle = "NogaData JSAP";
  } else if (
    cleanTitle === "Followpoint — Client Follow-Up & Pipeline Workspace"
  ) {
    cleanTitle = "Followpoint";
  } else if (
    cleanTitle === "TechFasta — High-Velocity Digital Product & Content Platform"
  ) {
    cleanTitle = "TechFasta";
  }

  let resolvedLiveUrl = project.liveUrl?.trim();
  if (resolvedLiveUrl) {
    // Fix common typos like echfasta.com -> techfasta.com
    if (/^(https?:\/\/)?echfasta\.com/i.test(resolvedLiveUrl)) {
      resolvedLiveUrl = "https://techfasta.com/";
    } else if (!/^https?:\/\//i.test(resolvedLiveUrl)) {
      resolvedLiveUrl = `https://${resolvedLiveUrl}`;
    }
  } else {
    const key = `${project.slug} ${cleanTitle}`.toLowerCase();
    if (key.includes("kollatunez")) resolvedLiveUrl = "https://kollatunez.com/";
    else if (key.includes("followpoint"))
      resolvedLiveUrl = "https://followpoint.site/";
    else if (key.includes("nogadata"))
      resolvedLiveUrl = "https://nogadata.vercel.app/";
    else if (key.includes("techfasta") || key.includes("echfasta"))
      resolvedLiveUrl = "https://techfasta.com/";
    else if (key.includes("workason"))
      resolvedLiveUrl = "https://workason.vercel.app/";
    else if (key.includes("bridge"))
      resolvedLiveUrl = "https://bridge-zeta-dun.vercel.app/";
    else if (key.includes("bloomie"))
      resolvedLiveUrl = "https://www.bloomiejsleekstyle.com/";
  }

  // Upgrade legacy overly-technical metric strings from Convex into clear plain-English impact lines
  const builtInMatch = INITIAL_PROJECTS.find(
    (p) =>
      p.slug.toLowerCase() === (project.slug || "").toLowerCase() ||
      p.title.toLowerCase() === cleanTitle.toLowerCase()
  );
  const hasTechnicalJargon = (project.metrics || []).some((m) =>
    /race conditions|transactional convex|schema-validated|xlsx template ingestion|convex-test|resend|sharp webp/i.test(
      m
    )
  );
  const resolvedMetrics =
    hasTechnicalJargon && builtInMatch
      ? builtInMatch.metrics
      : project.metrics;

  return {
    ...project,
    title: cleanTitle,
    liveUrl: resolvedLiveUrl,
    metrics: resolvedMetrics,
  };
}

export const INITIAL_CAPABILITIES: CapabilityGroup[] = [
  {
    slug: "frontend-engineering",
    title: "Frontend Engineering",
    indexLabel: "01",
    summary:
      "User-centric, high-speed web and mobile interfaces engineered with React, Next.js, React Native, TypeScript, and Web Vitals optimization.",
    deliverables: [
      "Responsive React.js, Next.js & React Native applications with TypeScript",
      "State and server-cache management with Redux Toolkit & React Query",
      "Design systems in Tailwind CSS & semantic HTML5/CSS3",
      "Core Web Vitals optimization & accessibility (a11y) compliance",
    ],
    technologies: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "React Native",
      "Redux Toolkit",
      "React Query",
      "Tailwind CSS",
      "HTML5/CSS3",
      "Web Vitals Optimization",
      "Accessibility (a11y)",
    ],
    order: 1,
  },
  {
    slug: "backend-cloud-infrastructure",
    title: "Backend & Cloud Infrastructure",
    indexLabel: "02",
    summary:
      "Scalable microservices, GraphQL/REST APIs, real-time backends, containerized cloud deployments, and secure payment workflows.",
    deliverables: [
      "Node.js, Express, RESTful APIs & GraphQL backend services",
      "PostgreSQL, MongoDB, Firebase, Convex & Redis data architecture",
      "Docker containerization & AWS cloud deployments (S3, EC2, CloudFront)",
      "OAuth/JWT authentication & Paystack / Stripe payment gateways",
    ],
    technologies: [
      "Node.js",
      "Express",
      "RESTful APIs",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Convex",
      "Docker",
      "AWS (S3, EC2, CloudFront)",
      "Redis",
      "Authentication (OAuth, JWT)",
      "Payment Gateways (Paystack, Stripe)",
    ],
    order: 2,
  },
  {
    slug: "devops-testing-tooling",
    title: "DevOps, Testing & Tooling",
    indexLabel: "03",
    summary:
      "Automated CI/CD pipelines, comprehensive unit and end-to-end test suites, and high-reliability edge deployments.",
    deliverables: [
      "Automated CI/CD deployment workflows with Git & GitHub Actions",
      "85%+ test coverage via Jest, React Testing Library & Cypress",
      "Modern build & bundler tuning with Vite & Webpack",
      "Zero-downtime edge hosting and API testing on Vercel, Cloudflare & Postman",
    ],
    technologies: [
      "Git",
      "GitHub Actions",
      "CI/CD Pipelines",
      "Jest",
      "React Testing Library",
      "Cypress",
      "Vite",
      "Webpack",
      "Vercel",
      "Cloudflare",
      "Postman",
    ],
    order: 3,
  },
];

export const DEVELOPER_PROFILE = {
  name: "Chiedozie Onyekwelu",
  shortName: "Dozie",
  role: "Full-Stack Software Engineer",
  location: "Lagos, Nigeria · Working Globally (UTC+1)",
  availability: "Available for select full-stack roles & product engagements",
  email: "chiedozieonyekwelu989@gmail.com",
  phone: "+234 915 325 1972",
  phoneRaw: "09153251972",
  whatsapp: "+234 915 325 1972",
  whatsappUrl: "https://wa.me/2349153251972",
  address: "20 Abeokuta, Owode Onirin, Lagos State, Nigeria",
  github: "https://github.com/chiedozie2468",
  linkedin: "https://www.linkedin.com/in/chiedozie-onyekwelu-618991303/",
  instagram: "https://www.instagram.com/chiedozie_onyekwelu/",
  headline: "Building calm, reliable software systems from database schema to interface.",
  subheadline:
    "I design and ship production web applications with Next.js, TypeScript, and Convex — turning complex operational workflows into fast, clear digital products.",
  thirtySecondSummary: [
    {
      label: "Focus",
      value: "Full-stack web apps, real-time backends & operational portals",
    },
    {
      label: "Core Stack",
      value: "Next.js 16, TypeScript, Convex, React 19, Tailwind CSS",
    },
    {
      label: "Track Record",
      value: "Shipped ticketing, CRM, and multi-school registration systems",
    },
    {
      label: "Deployment",
      value: "Europe (Ireland) Convex Cloud + Edge SSR",
    },
  ],
  experience: [
    {
      period: "Feb 2026 — Present",
      role: "Freelance Web Developer",
      organization: "Independent Projects · Lagos, Nigeria",
      description:
        "Architected and shipped scalable full-stack apps with Next.js, TypeScript & Node.js (cutting load times up to 35%), Docker + GitHub Actions + AWS deployments (99.9% uptime), GraphQL/REST services (-25% latency), and Jest/Cypress suites (85%+ coverage).",
    },
    {
      period: "Aug 2026 — Nov 2026",
      role: "Web Developer Intern",
      organization: "Mr Olayinka Ajike · Lagos, Nigeria",
      description:
        "Engineered core JSAP Access Portal features for 10,000+ candidates, built secure Paystack payment & PIN pipelines with zero security errors, designed dashboards saving staff ~15 hrs/week, and boosted page responsiveness by 40%.",
    },
    {
      period: "Feb 2022 — Jun 2026",
      role: "Sales Representative",
      organization: "PENG J&P / Longrich Stockist · Lagos, Nigeria",
      description:
        "Managed 20+ client communications daily with timely follow-ups and tailored product recommendations, contributing directly to a 10% increase in total revenue.",
    },
  ],
  principles: [
    {
      title: "Clarity in 30 Seconds",
      description:
        "Interfaces and codebases should communicate their structure immediately — no mystery navigation, decorative bloat, or fragile abstractions.",
    },
    {
      title: "End-to-End Type Safety",
      description:
        "From Convex database schemas and Zod validators to React 19 components, every boundary is validated before data reaches production.",
    },
    {
      title: "Restrained Motion & Speed",
      description:
        "Interactions guide attention rather than compete for it, with full support for reduced-motion preferences and sub-second page transitions.",
    },
  ],
};

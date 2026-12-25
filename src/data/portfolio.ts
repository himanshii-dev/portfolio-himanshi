export type ThemeId =
  | "porcelain"
  | "midnight"
  | "sage"
  | "lavender"
  | "ocean";

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  description: string;
  bgSwatch: string;
  accentSwatch: string;
  inkSwatch: string;
  isDark: boolean;
  stageBg: string;
  stageAccent: string;
  stageGlyph: string;
  stageDot: string;
  headphoneTint: string;
  rimLight: string;
  studioBgHex: string;
  screenGlow: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: "porcelain",
    name: "Sky Blue",
    description: "Pale sky blue, ivory & navy",
    bgSwatch: "#E7F0FA",
    accentSwatch: "#1D5BBF",
    inkSwatch: "#122338",
    isDark: false,
    stageBg: "#E7F0FA",
    stageAccent: "#1D5BBF",
    stageGlyph: "#FFFFFF",
    stageDot: "rgba(29,91,191,0.16)",
    headphoneTint: "#f2c6cf",
    rimLight: "#cfe0ff",
    studioBgHex: "#eef4fb",
    screenGlow: "#dceaff",
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Deep charcoal & electric blue",
    bgSwatch: "#0B0E16",
    accentSwatch: "#3B82F6",
    inkSwatch: "#F3F6FC",
    isDark: true,
    stageBg: "#05070B",
    stageAccent: "#0044FF",
    stageGlyph: "#E0EDFF",
    stageDot: "rgba(255,255,255,0.12)",
    headphoneTint: "#d5c6e8",
    rimLight: "#60a5fa",
    studioBgHex: "#101522",
    screenGlow: "#7ab3ff",
  },
  {
    id: "sage",
    name: "Sage",
    description: "Muted green & warm neutral",
    bgSwatch: "#EEF2EC",
    accentSwatch: "#2C6650",
    inkSwatch: "#18251D",
    isDark: false,
    stageBg: "#08100C",
    stageAccent: "#1B7355",
    stageGlyph: "#D7F7E8",
    stageDot: "rgba(208,236,220,0.13)",
    headphoneTint: "#edd0cd",
    rimLight: "#bce6d1",
    studioBgHex: "#e9efe7",
    screenGlow: "#d5f0e2",
  },
  {
    id: "lavender",
    name: "Lavender",
    description: "Soft lavender & subtle purple",
    bgSwatch: "#F3F0F9",
    accentSwatch: "#5E47AD",
    inkSwatch: "#1F1930",
    isDark: false,
    stageBg: "#0A0714",
    stageAccent: "#4E34B5",
    stageGlyph: "#ECE6FF",
    stageDot: "rgba(226,218,248,0.13)",
    headphoneTint: "#e9c5e0",
    rimLight: "#cfc2ff",
    studioBgHex: "#f1edf8",
    screenGlow: "#e7dcff",
  },
  {
    id: "ocean",
    name: "Ocean",
    description: "Pale blue & deep navy",
    bgSwatch: "#EEF4FA",
    accentSwatch: "#145694",
    inkSwatch: "#0E2236",
    isDark: false,
    stageBg: "#050D17",
    stageAccent: "#0052CC",
    stageGlyph: "#D8ECFF",
    stageDot: "rgba(200,224,248,0.13)",
    headphoneTint: "#e6cbd6",
    rimLight: "#98ccf8",
    studioBgHex: "#eaf2f9",
    screenGlow: "#cfe6fc",
  },
];

export const DEFAULT_THEME: ThemeId = "porcelain";

export const PROFILE = {
  name: "Himanshi Mehra",
  firstName: "HIMANSHI",
  initials: "HM",
  handle: "himanshii-dev",
  roleLine: "Full-Stack Developer",
  heroEyebrow: "Portfolio · Edition 2026",
  heroQuote:
    "I engineer dependable web platforms, real-time systems, and clear interfaces — pairing disciplined backend architecture with thoughtful visual craft.",
  location: "Jalandhar, Punjab",
  hometown: "Meerut, Uttar Pradesh",
  phone: "+91-9389753548",
  email: "himanshim.it.24@nitj.ac.in",
  github: "https://github.com/himanshii-dev",
  linkedin: "https://linkedin.com/in/himanshi-mehra",
  resumeUrl: "/HimanshiMehra_resume.pdf",
  statusLabel: "Available for Internships",
  aboutParagraphs: [
    "I study Information Technology at NIT Jalandhar and spend my energy closing the gap between how a piece of software works beneath the surface and how effortlessly it feels in someone's hands.",
    "Across full-stack marketplaces, live messaging tools, publishing platforms, and computer vision prototypes, I gravitate toward problems with real state — authentication boundaries, concurrent sockets, pagination under load, and clean role separation.",
    "Alongside product engineering, competitive problem-solving sharpens how I reason about trade-offs, memory, and clarity long before the first component renders.",
  ],
  facts: [
    { label: "Discipline", value: "Full-Stack Engineering" },
    { label: "Academic Home", value: "NIT Jalandhar" },
    { label: "Program", value: "B.Tech IT · 2024–2028" },
    { label: "Standing", value: "7.80 / 10.0 CGPA" },
    { label: "Location", value: "Jalandhar, India" },
  ],
  education: [
    {
      institution: "National Institute of Technology Jalandhar",
      degree: "B.Tech in Information Technology",
      location: "Jalandhar, Punjab",
      period: "Aug 2024 – May 2028",
      score: "CGPA: 7.80 / 10.0",
    },
    {
      institution: "Gargi Girls School",
      degree: "Class XII, CBSE",
      location: "Meerut, Uttar Pradesh",
      period: "2022 – 2023",
      score: "94.2%",
    },
  ],
};

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshot?: string;
  screenshotCaption: string;
  visualType: "image" | "swiftfix-ui" | "problog-ui";
  role: string;
  problem: string;
  solution: string;
  contributions: string[];
  features: {
    group: string;
    items: string[];
  }[];
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "swiftfix",
    index: "01",
    title: "SwiftFix",
    category: "Service Marketplace Platform",
    year: "2026",
    summary:
      "A three-sided local services marketplace uniting homeowners, independent professionals, and platform moderators inside one coordinated real-time system.",
    description:
      "Every interaction respects clear role boundaries — from discovery and live booking chat to availability controls, verification queues, and automated deployments across Vercel and Render.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT / RBAC",
      "Zustand",
      "TanStack Query",
      "Razorpay",
    ],
    githubUrl: "https://github.com/himanshii-dev/Swiftfix-Webdev",
    screenshotCaption: "Interactive preview — switch between Customer, Worker & Admin views",
    visualType: "swiftfix-ui",
    role: "Lead Full-Stack Developer",
    problem:
      "Booking a trusted local specialist breaks down when discovery, scheduling, messaging, and moderation live in disconnected channels without role-level guardrails.",
    solution:
      "A unified Next.js and Node.js architecture separating customer, worker, and administrator experiences behind JWT-protected APIs, location-aware search, live Socket.IO rooms, and Razorpay checkout flows.",
    contributions: [
      "Designed the end-to-end architecture across three isolated workspaces tailored to customers, service workers, and administrators.",
      "Modeled strict role-based authorization middleware and JWT session flows so privileged routes stay protected from the database layer up.",
      "Connected live booking notifications and direct messaging over Socket.IO alongside geospatial queries that surface nearby professionals.",
      "Crafted responsive layouts with fluid state transitions so complex dashboards remain clear on smaller screens.",
      "Established continuous delivery separating the Vercel frontend from the Render API service via GitHub CI/CD.",
    ],
    features: [
      {
        group: "For Customers",
        items: [
          "Profession, city, price, and rating filtering backed by live availability",
          "Standard and urgent booking flows with step-by-step status visibility",
          "Direct worker messaging, saved specialists, verified reviews & Razorpay checkout",
        ],
      },
      {
        group: "For Service Workers",
        items: [
          "Structured profiles with skills, work portfolios, and weekly open hours",
          "Instant online/offline presence toggle with live job dispatch alerts",
          "Earnings summaries and completion analytics",
        ],
      },
      {
        group: "For Administrators",
        items: [
          "Platform overview surfacing revenue and booking distribution charts",
          "Account moderation controls and worker verification approvals",
        ],
      },
    ],
    highlights: [
      "Three-role RBAC architecture",
      "Location-aware matching",
      "Real-time booking chat",
      "Automated Vercel / Render CI",
    ],
  },
  {
    id: "talk-a-tive",
    index: "02",
    title: "Talk-a-tive",
    category: "Real-Time Messaging Suite",
    year: "2026",
    summary:
      "A responsive messaging workspace engineered for fluid group conversations, accurate delivery states, resilient media handling, and scroll-safe message history.",
    description:
      "Built to move past minimal socket demos — bringing multi-device presence, threaded replies, keyboard navigation, synthesized audio cues, and automated end-to-end verification together.",
    techStack: [
      "React 18",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/himanshii-dev/talk-a-tive",
    liveUrl: "https://talk-a-tive-sooty.vercel.app",
    screenshot: "/projects/talk-a-tive.png",
    screenshotCaption: "Live interface capture — Talk-a-tive production build",
    visualType: "image",
    role: "Creator & Full-Stack Developer",
    problem:
      "Lightweight chat demos frequently stumble on history loading, multi-tab presence consistency, group permission changes, and third-party media outages.",
    solution:
      "Paired persistent Socket.IO room orchestration with compound MongoDB indexes, reverse cursor pagination in 30-message windows, rate-limited JWT routes, and a dual-path Cloudinary upload pipeline.",
    contributions: [
      "Structured the real-time event protocol supporting direct conversations, group rooms, debounced typing status, and three-state delivery/read indicators.",
      "Added expressive interaction patterns: threaded quote replies, aggregated reactions, inline editing, soft deletion, shareable invite links, and native Web Audio chimes.",
      "Engineered a resilient media layer combining Cloudinary cloud delivery with seamless local disk fallback.",
      "Tuned history retrieval via compound MongoDB indexes and cursor pagination so older batches prepend cleanly without losing scroll position.",
      "Hardened API routes with JWT authentication and rate limiting, verified by an eight-stage automated integration suite.",
    ],
    features: [
      {
        group: "Live Presence & Sync",
        items: [
          "Direct and group rooms with live debounced typing states",
          "Accurate sent, delivered, and read receipt progression",
          "Cross-device online presence and contextual last-seen updates",
        ],
      },
      {
        group: "Conversation Depth",
        items: [
          "Role-scoped group administration and one-click tokenized invites",
          "Threaded replies, emoji reactions, message edits, and clean deletions",
          "Lightbox image previews and downloadable document cards",
        ],
      },
      {
        group: "Interface & Speed",
        items: [
          "Keyboard command palette (Ctrl/Cmd + K) and in-thread search",
          "Cursor-based upward loading in calm 30-message slices",
          "Light, Dark, AMOLED, and Focus visual themes",
        ],
      },
    ],
    highlights: [
      "Reverse cursor pagination",
      "8-stage E2E test coverage",
      "Dual-path media pipeline",
      "Live on Vercel",
    ],
  },
  {
    id: "problog",
    index: "03",
    title: "ProBlog",
    category: "Editorial Publishing Platform",
    year: "2026",
    summary:
      "A modern writing and reading platform pairing a distraction-free TipTap editor with nested reader discussions, live notifications, and author analytics.",
    description:
      "Thought through from the first draft to publication — combining clean reading typography, dual OAuth/JWT authentication, Cloudinary media workflows, and contextual AI writing helpers.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TipTap",
      "Socket.IO",
      "Cloudinary",
      "OpenAI",
    ],
    githubUrl: "https://github.com/himanshii-dev/ProBlog",
    screenshotCaption: "Interface preview — rich-text authoring & reading workflow (repo lists Vercel demo; returned 404 on check)",
    visualType: "problog-ui",
    role: "Full-Stack Developer",
    problem:
      "Independent writers often juggle separate tools for structured authoring, reader engagement, media hosting, and audience insights.",
    solution:
      "Brought those workflows into a single Next.js 14 and Express platform centered on a TipTap editor, real-time Socket.IO notification feeds, nested discussions, and streamlined publishing controls.",
    contributions: [
      "Delivered cohesive App Router experiences covering the editorial feed, article reader, TipTap studio, writer dashboard, profiles, and moderation console.",
      "Integrated structured rich-text authoring with Cloudinary asset delivery and optional OpenAI drafting assistance.",
      "Supported frictionless sign-in across both Google OAuth and JWT credentials while syncing client state with Zustand and React Query.",
      "Built threaded comment discussions paired with live Socket.IO notification updates.",
    ],
    features: [
      {
        group: "Writing Experience",
        items: [
          "TipTap rich-text composition with dedicated slug-based reading routes",
          "Integrated Cloudinary image management and clean editorial cards",
          "Contextual OpenAI assistance for refining drafts",
        ],
      },
      {
        group: "Audience & Governance",
        items: [
          "Nested comment trees with real-time Socket.IO notifications",
          "Author performance dashboard and moderation panel",
          "JWT and Google OAuth authentication flows",
        ],
      },
    ],
    highlights: [
      "TipTap editorial studio",
      "OAuth + JWT sessions",
      "Live reader alerts",
      "Live on Vercel",
    ],
  },
  {
    id: "ai-cheating-surveillance",
    index: "04",
    title: "AI Cheating Surveillance",
    category: "Applied Computer Vision",
    year: "2026",
    summary:
      "A real-time exam monitoring interface combining YOLOv8 object detection, dlib facial landmarks, and Flask to surface potential integrity anomalies during online assessments.",
    description:
      "Translates continuous webcam frames into interpretable gaze, posture, presence, and device signals — backed by transparent scoring rules, snapshot capture, and an auditable SQLite log.",
    techStack: [
      "Python",
      "YOLOv8",
      "dlib",
      "OpenCV",
      "Flask",
      "SQLite",
    ],
    githubUrl: "https://github.com/himanshii-dev/AI-Cheating-Surveillance",
    screenshot: "/projects/surveillance-preview.jpg",
    screenshotCaption: "Concept interface — real-time landmark & device detection",
    visualType: "image",
    role: "Developer",
    problem:
      "Remote assessments need dependable, understandable cues for unusual activity without locking reviewers inside opaque black-box proctoring software.",
    solution:
      "Paired custom YOLOv8 mobile phone detection with dlib 68-point facial landmark analysis inside a Flask dashboard that calculates a rule-based risk score and records every flagged frame.",
    contributions: [
      "Connected custom-trained YOLOv8 weights for live mobile phone localization with confidence overlays.",
      "Applied PnP head-pose estimation and eye-aspect-ratio (EAR) tracking to detect sustained gaze shifts and closed eyes.",
      "Implemented single- vs. multi-face presence monitoring feeding a transparent threshold scoring engine.",
      "Built automated evidence snapshots and timestamped violation browsing backed by SQLite.",
    ],
    features: [
      {
        group: "Visual Analysis",
        items: [
          "Live YOLOv8 phone detection with bounding boxes and confidence labels",
          "Multi-axis head orientation tracking (left, right, up, down, straight)",
          "Eye-gaze and blink state inference via dlib EAR",
        ],
      },
      {
        group: "Review Workflow",
        items: [
          "Annotated Flask web dashboard with live detector readouts",
          "Automatic screenshot capture on rule-threshold triggers",
          "Searchable SQLite violation log with text export",
        ],
      },
    ],
    highlights: [
      "YOLOv8 device detection",
      "68-point facial tracking",
      "Transparent risk scoring",
      "SQLite audit history",
    ],
  },
];

export interface SkillGroup {
  index: string;
  title: string;
  note: string;
  items: { name: string; icon?: string; monochrome?: boolean }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Languages",
    note: "Systems, scripting & web code",
    items: [
      { name: "C", icon: "/icons/c.svg" },
      { name: "C++", icon: "/icons/cpp.svg" },
      { name: "Python", icon: "/icons/python.svg" },
      { name: "JavaScript", icon: "/icons/javascript.svg" },
      { name: "TypeScript", icon: "/icons/typescript.svg" },
    ],
  },
  {
    index: "02",
    title: "Frontend",
    note: "Interface architecture & motion",
    items: [
      { name: "React.js", icon: "/icons/react.svg" },
      { name: "Next.js", icon: "/icons/nextjs.svg", monochrome: true },
      { name: "HTML5", icon: "/icons/html5.svg" },
      { name: "CSS3", icon: "/icons/css3.svg" },
      { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
    ],
  },
  {
    index: "03",
    title: "Backend",
    note: "APIs, identity & real-time events",
    items: [
      { name: "Node.js", icon: "/icons/nodejs.svg" },
      { name: "Express.js", icon: "/icons/express.svg", monochrome: true },
      { name: "Socket.IO", icon: "/icons/socketio.svg", monochrome: true },
      { name: "RESTful API Design" },
      { name: "JWT Authentication" },
      { name: "RBAC" },
    ],
  },
  {
    index: "04",
    title: "Databases",
    note: "Schema design & query efficiency",
    items: [
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "SQL", icon: "/icons/mysql.svg" },
      { name: "SQLite", icon: "/icons/sqlite.svg" },
      { name: "DBMS" },
    ],
  },
  {
    index: "05",
    title: "Tools & Cloud",
    note: "Delivery, versioning & media",
    items: [
      { name: "Git", icon: "/icons/git.svg" },
      { name: "GitHub", icon: "/icons/github.svg", monochrome: true },
      { name: "VS Code", icon: "/icons/vscode.svg" },
      { name: "Vercel", icon: "/icons/vercel.svg", monochrome: true },
      { name: "Render" },
      { name: "Cloudinary" },
    ],
  },
  {
    index: "06",
    title: "Foundations",
    note: "Core computer science discipline",
    items: [
      { name: "Data Structures & Algorithms" },
      { name: "Object-Oriented Programming" },
      { name: "Operating Systems" },
      { name: "Computer Networks" },
      { name: "DBMS" },
    ],
  },
];

export interface TimelineItem {
  id: string;
  kind: string;
  title: string;
  organization: string;
  period: string;
  location?: string;
  points: string[];
  certificateImage?: string;
  certificateMeta?: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "crystaltech",
    kind: "Internship",
    title: "Web Developer Intern",
    organization: "Crystaltech Services Private Limited",
    period: "June – July 2026",
    points: [
      "Completed an intensive one-month web development internship, earning verified recognition for engineering contributions.",
      "Credential archived with verifiable issuer reference (ID: f52f5 · CIN: U72900MP2019PTC050487).",
    ],
    certificateImage: "/certificates/crystaltech-internship.jpg",
    certificateMeta: "Certificate ID: f52f5 · Issued 15 July 2026",
  },
  {
    id: "cybernauts",
    kind: "Community & Leadership",
    title: "Core Member",
    organization: "Cybernauts — Cybersecurity Society, NIT Jalandhar",
    period: "2024 – Present",
    location: "Jalandhar, Punjab",
    points: [
      "Curated and led hands-on cybersecurity awareness workshops bringing practical security literacy to over 100 peers.",
      "Partnered with a cross-functional student team of 10+ organizers to deliver three technical campus events.",
    ],
  },
  {
    id: "leetcode-biweekly",
    kind: "Competitive Coding",
    title: "Global Rank 888 — LeetCode Biweekly Contest 187",
    organization: "LeetCode · 39,000+ Participants",
    period: "1600+ Rating · 380+ Solved",
    points: [
      "Placed inside the top 2.3% globally during Biweekly Contest 187 across a field of more than 39,000 programmers.",
      "Maintain consistent algorithmic practice spanning dynamic programming, graph theory, greedy design, trees, and complexity trade-offs.",
    ],
  },
  {
    id: "academics",
    kind: "Education",
    title: "B.Tech in Information Technology",
    organization: "National Institute of Technology Jalandhar",
    period: "2024 – 2028",
    location: "Jalandhar, Punjab",
    points: [
      "Currently maintaining a 7.80 / 10.0 cumulative GPA across core IT coursework.",
      "Previously graduated Class XII (CBSE) from Gargi Girls School, Meerut with 94.2% (2022–2023).",
    ],
  },
];

export interface RepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  isTemplate?: boolean;
}

/* Verified snapshot fetched from https://api.github.com/users/himanshii-dev/repos */
export const FALLBACK_GITHUB_REPOS: RepoSummary[] = [
  {
    name: "talk-a-tive",
    description:
      "Full-stack real-time messaging platform with Socket.IO rooms, presence sync, read receipts, and cursor pagination.",
    language: "JavaScript",
    html_url: "https://github.com/himanshii-dev/talk-a-tive",
    homepage: "https://talk-a-tive-sooty.vercel.app",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-09-12T17:28:34Z",
  },
  {
    name: "Swiftfix-Webdev",
    description:
      "Hyperlocal service marketplace with role-based dashboards, booking workflows, live alerts, and location discovery.",
    language: "TypeScript",
    html_url: "https://github.com/himanshii-dev/Swiftfix-Webdev",
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-07-03T07:04:49Z",
  },
  {
    name: "AI-Cheating-Surveillance",
    description:
      "Real-time webcam integrity monitor built with YOLOv8, dlib facial landmarks, Flask, and SQLite logging.",
    language: "Python",
    html_url: "https://github.com/himanshii-dev/AI-Cheating-Surveillance",
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-06-27T14:00:31Z",
  },
  {
    name: "ProBlog",
    description:
      "Editorial publishing platform combining a TipTap editor, nested comments, real-time notifications, and authentication.",
    language: "TypeScript",
    html_url: "https://github.com/himanshii-dev/ProBlog",
    homepage: null,
    stargazers_count: 1,
    forks_count: 0,
    updated_at: "2026-05-01T20:49:21Z",
  },
  {
    name: "e-commerce",
    description: "Next.js Commerce x Medusa storefront starter template.",
    language: "TypeScript",
    html_url: "https://github.com/himanshii-dev/e-commerce",
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-09-08T16:25:06Z",
    isTemplate: true,
  },
];

export const BEYOND_CODE = [
  {
    title: "Algorithmic rigor",
    detail:
      "Regular problem-solving keeps my instincts sharp — turning brute-force intuition into clean, predictable solutions before writing production code.",
  },
  {
    title: "Teaching & security culture",
    detail:
      "Contributing inside Cybernauts taught me how to simplify intimidating technical ideas so peers walk away confident rather than overwhelmed.",
  },
  {
    title: "Calm product taste",
    detail:
      "Good software respects the person reading it. I care just as much about spacing, hierarchy, and responsiveness as I do about route latency.",
  },
];

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "workspace", label: "Workspace" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey" },
  { id: "dsa", label: "DSA" },
  { id: "contact", label: "Contact" },
];

export const VERIFIED_RESULTS = [
  {
    id: "cgpa",
    value: "7.80",
    label: "CGPA IN B.TECH IT AT\nNIT JALANDHAR (2024–2028)",
    corner: "tl" as const,
  },
  {
    id: "dsa",
    value: "380+",
    label: "DSA PROBLEMS SOLVED ON\nLEETCODE · 1600+ RATING",
    corner: "tr" as const,
  },
  {
    id: "systems",
    value: "4",
    label: "FEATURED FULL-STACK &\nAPPLIED AI SYSTEMS BUILT",
    corner: "bl" as const,
  },
  {
    id: "rank",
    value: "#888",
    label: "GLOBAL RANK / 39,000+ IN\nLEETCODE BIWEEKLY 187",
    corner: "br" as const,
  },
];

export interface PhysicsOrbItem {
  id: string;
  label: string;
  category: "Languages" | "Frontend" | "Backend" | "Databases" | "Tools" | "Core CS";
  tone: "dark" | "blue" | "ghost";
  size: number;
}

export const SKILL_ORBS: PhysicsOrbItem[] = [
  { id: "react", label: "React.js", category: "Frontend", tone: "blue", size: 84 },
  { id: "nextjs", label: "Next.js", category: "Frontend", tone: "dark", size: 88 },
  { id: "ts", label: "TypeScript", category: "Languages", tone: "dark", size: 92 },
  { id: "js", label: "JavaScript", category: "Languages", tone: "blue", size: 88 },
  { id: "node", label: "Node.js", category: "Backend", tone: "dark", size: 82 },
  { id: "express", label: "Express.js", category: "Backend", tone: "ghost", size: 84 },
  { id: "socket", label: "Socket.IO", category: "Backend", tone: "blue", size: 86 },
  { id: "mongo", label: "MongoDB", category: "Databases", tone: "dark", size: 90 },
  { id: "sql", label: "SQL", category: "Databases", tone: "blue", size: 70 },
  { id: "sqlite", label: "SQLite", category: "Databases", tone: "ghost", size: 72 },
  { id: "cpp", label: "C++", category: "Languages", tone: "dark", size: 74 },
  { id: "c", label: "C", category: "Languages", tone: "ghost", size: 62 },
  { id: "python", label: "Python", category: "Languages", tone: "blue", size: 82 },
  { id: "jwt", label: "JWT Auth", category: "Backend", tone: "dark", size: 82 },
  { id: "rbac", label: "RBAC", category: "Backend", tone: "blue", size: 68 },
  { id: "tailwind", label: "Tailwind", category: "Frontend", tone: "blue", size: 80 },
  { id: "html", label: "HTML5", category: "Frontend", tone: "ghost", size: 72 },
  { id: "css", label: "CSS3", category: "Frontend", tone: "ghost", size: 68 },
  { id: "git", label: "Git", category: "Tools", tone: "blue", size: 66 },
  { id: "github", label: "GitHub", category: "Tools", tone: "dark", size: 76 },
  { id: "flask", label: "Flask", category: "Backend", tone: "ghost", size: 70 },
  { id: "yolo", label: "YOLOv8", category: "Tools", tone: "dark", size: 78 },
  { id: "dsa", label: "DSA", category: "Core CS", tone: "blue", size: 68 },
  { id: "oop", label: "OOP", category: "Core CS", tone: "ghost", size: 64 },
  { id: "os", label: "OS", category: "Core CS", tone: "ghost", size: 62 },
  { id: "cn", label: "Networks", category: "Core CS", tone: "blue", size: 78 },
  { id: "dbms", label: "DBMS", category: "Core CS", tone: "dark", size: 72 },
  { id: "cloud", label: "Cloudinary", category: "Tools", tone: "ghost", size: 84 },
];

export const WORKSPACE_STATIONS = [
  {
    id: "backend",
    title: "API & RBAC Systems",
    eyebrow: "01 / Architecture",
    repo: "Swiftfix-Webdev",
    summary:
      "Role-gated Express APIs separating customer, worker, and administrator workflows with JWT verification and geospatial matching.",
    snippet: [
      "const guard = (...roles) => (req, res, next) => {",
      "  if (!roles.includes(req.user.role))",
      "    return res.status(403).end();",
      "  next();",
      "};",
    ],
    tags: ["Node.js", "Express", "JWT / RBAC", "MongoDB"],
    zoneLeft: 4,
    zoneWidth: 31,
    blockStyle: { top: "48%", left: "10%", size: 58 },
  },
  {
    id: "realtime",
    title: "Himanshi — Real-Time Craft",
    eyebrow: "02 / Live Systems",
    repo: "talk-a-tive",
    summary:
      "Persistent Socket.IO rooms powering typing status, delivery/read receipts, presence tracking, and cursor-paginated chat history.",
    snippet: [
      "socket.on('msg:read', ({ roomId, ids }) => {",
      "  io.to(roomId).emit('receipt:update', {",
      "    status: 'read', ids, at: Date.now()",
      "  });",
      "});",
    ],
    tags: ["React 18", "Next.js", "Socket.IO", "TypeScript"],
    zoneLeft: 35,
    zoneWidth: 32,
    blockStyle: { top: "24%", left: "44%", size: 68 },
  },
  {
    id: "vision",
    title: "Applied AI & Vision",
    eyebrow: "03 / Detection Pipeline",
    repo: "AI-Cheating-Surveillance",
    summary:
      "Live webcam proctoring combining YOLOv8 phone detection, dlib 68-point facial landmarks, head pose PnP, and SQLite audit logs.",
    snippet: [
      "if ear < 0.21 or yaw > 28:",
      "    score += WEIGHTS['gaze_shift']",
      "if phone_conf >= 0.55:",
      "    log_violation(frame, score)",
    ],
    tags: ["Python", "YOLOv8", "dlib", "OpenCV", "Flask"],
    zoneLeft: 67,
    zoneWidth: 29,
    blockStyle: { top: "28%", left: "73%", size: 84 },
  },
];

// Single source of truth for the Work pages.
//
// Every field below is grounded in Docs/04_CASE_STUDIES.md and the
// Docs/18_WORK_PAGE_SPEC.md copy deck. Do not invent clients, metrics,
// testimonials, screenshots, or outcomes — only the five real projects belong
// here, and any field a case study does not provide is omitted rather than
// replaced with placeholder copy.

export type ProjectStatus =
  | "Production"
  | "In Development"
  | "Competition Project"
  | "Prototype";

export const WORK_FILTERS = [
  "All",
  "Enterprise",
  "Web",
  "IoT",
  "Production",
] as const;

export type WorkFilter = (typeof WORK_FILTERS)[number];

/** Filters a project belongs to (the `All` filter always matches). */
export type ProjectFilter = Exclude<WorkFilter, "All">;

export type CaseStudyBlock = {
  heading: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  industry: string;
  status: ProjectStatus;
  /** Only present when the case study explicitly states a role. */
  role?: string;
  filters: ProjectFilter[];

  // Directory ( /work )
  summary: string;
  primaryTags: string[];

  // Detail ( /work/[slug] )
  heroDescription: string;
  overview: string;
  /** "Challenge" for projects with a Business Problem, "Monitoring Scope" otherwise. */
  challenge: CaseStudyBlock;
  approach: string;
  architecture: string;
  capabilities: string[];
  techStack: string[];
  outcomes: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ffi-hr-system",
    title: "FFI HR System",
    category: "Enterprise Software",
    industry: "Construction / Human Resources",
    status: "Production",
    role: "Full Product Development",
    filters: ["Enterprise", "Web", "Production"],
    summary:
      "A full-stack human resources platform centralizing employee administration, attendance, leave management, approvals, documents, announcements, onboarding, and HR communications.",
    primaryTags: [
      "Django",
      "Django REST Framework",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Nginx",
    ],
    heroDescription:
      "A full-stack human resources management platform built with Django REST API and React TypeScript, centralizing workforce operations behind secure role-based dashboards and API-driven workflows.",
    overview:
      "FFI HR System is a full-stack human resources management platform built with Django REST API and React TypeScript. The platform centralizes employee administration, attendance, leave management, payroll-related workflows, document management, announcements, invitations, and internal HR communications. The system supports secure role-based dashboards, structured approval chains, notifications, and API-driven workflows.",
    challenge: {
      heading: "Challenge",
      body: "Growing organizations often rely on spreadsheets and disconnected tools for workforce management, resulting in operational inefficiencies and approval delays.",
    },
    approach:
      "Nilo designed and developed a centralized HR platform for employee administration, attendance, leave management, payroll-related workflows, documents, announcements, invitations, onboarding, notifications, and structured approval chains.",
    architecture:
      "The system pairs a Django REST Framework API with a React TypeScript dashboard, PostgreSQL data storage, secure file upload workflows, role-based access, notification flows, Dockerized deployment, AWS infrastructure, and Nginx serving.",
    capabilities: [
      "Employee management",
      "Attendance management",
      "Leave requests",
      "Multi-level approval workflows",
      "Payroll workflows",
      "Internal announcements",
      "Document archive management",
      "Secure file uploads",
      "Invitations and onboarding",
      "Role-based dashboards",
      "Notifications",
    ],
    techStack: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Nginx",
    ],
    outcomes:
      "A production HR system with centralized employee operations, approval workflows, document management, internal communication, and secure dashboard access.",
  },
  {
    slug: "teamins",
    title: "TeamINS",
    category: "Workforce Intelligence",
    industry: "Business Operations",
    status: "Production",
    role: "Full Product Development",
    filters: ["Enterprise", "Web", "Production"],
    summary:
      "An on-premise workforce intelligence platform for small businesses, providing real-time visibility into activity, attendance, productivity trends, workload alerts, and private local deployment.",
    primaryTags: [
      "Django",
      "Django REST Framework",
      "React",
      "TypeScript",
      "Redis",
      "PostgreSQL",
      "Docker",
      "WebSockets",
      "Nginx",
      "Tailscale",
    ],
    heroDescription:
      "An on-premise workforce intelligence platform for small businesses, giving managers real-time visibility into employee activity, attendance, productivity trends, and workload alerts while keeping data private and local.",
    overview:
      "TeamINS is an on-premise workforce intelligence platform for small businesses. The system provides managers with real-time visibility into employee activity, attendance, productivity trends, and workload alerts while keeping all business data fully private and on-premise.",
    challenge: {
      heading: "Challenge",
      body: "Small businesses often lack visibility into employee activity and productivity while maintaining strict privacy requirements.",
    },
    approach:
      "Nilo built a local-network employee intelligence platform with real-time activity dashboards, attendance analytics, productivity scoring, workload insights, burnout alerts, idle-time alerts, application and website analytics, optional screenshot review, and local deployment.",
    architecture:
      "The platform uses Django REST Framework, React TypeScript, PostgreSQL, Redis, WebSockets, Docker, Nginx, and Tailscale to support local deployment, real-time dashboard updates, private network access, and on-premise data control.",
    capabilities: [
      "Real-time activity dashboard",
      "Attendance analytics",
      "Productivity scoring",
      "Workload insights",
      "Burnout alerts",
      "Idle-time alerts",
      "Application usage analytics",
      "Website analytics",
      "Optional screenshot review",
      "Local deployment",
    ],
    techStack: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "TypeScript",
      "Redis",
      "PostgreSQL",
      "Docker",
      "WebSockets",
      "Nginx",
      "Tailscale",
    ],
    outcomes:
      "A production on-premise workforce intelligence system with real-time visibility, analytics, workload alerts, optional screenshot review, and no cloud dependency.",
  },
  {
    slug: "tawlax",
    title: "Tawlax",
    category: "Restaurant Technology",
    industry: "Hospitality",
    status: "In Development",
    role: "Full Product Development",
    filters: ["Web"],
    summary:
      "A production-grade restaurant operating system for QR and NFC table ordering, connecting customers, kitchen staff, waiters, cashiers, and administrators in real time.",
    primaryTags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Django REST Framework",
      "Django Channels",
      "WebSockets",
      "PostgreSQL",
    ],
    heroDescription:
      "A restaurant operating system that allows customers to order directly from their tables using QR codes or NFC while synchronizing restaurant teams in real time.",
    overview:
      "Tawlax is a production-grade Restaurant Operating System that allows customers to order directly from their tables using QR codes or NFC. The platform connects customers, kitchen staff, waiters, cashiers, and administrators in real time.",
    challenge: {
      heading: "Challenge",
      body: "Traditional restaurant ordering introduces delays, communication issues, and operational inefficiencies.",
    },
    approach:
      "Nilo is building a multi-tenant restaurant operating platform connecting customers, kitchen display workflows, waiters, cashiers, restaurant administrators, menus, staff roles, table sessions, audit logging, and live order tracking.",
    architecture:
      "The platform combines Next.js, React, and Tailwind CSS on the front end with Django REST Framework, Django Channels, WebSockets, and PostgreSQL for API, real-time order flow, staff dashboards, and persistent restaurant data.",
    capabilities: [
      "QR ordering",
      "NFC ordering",
      "Kitchen display system",
      "Waiter dashboard",
      "Cashier dashboard",
      "Restaurant admin panel",
      "Live order tracking",
      "Menu management",
      "Staff roles",
      "Audit logging",
      "Secure table sessions",
      "Multi-tenant architecture",
    ],
    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Django REST Framework",
      "Django Channels",
      "WebSockets",
      "PostgreSQL",
    ],
    outcomes:
      "An in-development restaurant operating system with QR and NFC ordering, real-time order tracking, staff dashboards, menu management, secure table sessions, audit logging, and multi-tenant architecture.",
  },
  {
    slug: "iot-environmental-monitoring-system",
    title: "IoT Environmental Monitoring System",
    category: "IoT",
    industry: "Environmental Monitoring",
    status: "Competition Project",
    filters: ["IoT"],
    summary:
      "An IoT environmental monitoring platform using ESP32 devices, cloud dashboards, and machine learning to monitor air, water, soil, and light conditions in real time.",
    primaryTags: ["ESP32", "MQTT", "Django", "React", "Machine Learning"],
    heroDescription:
      "An IoT-based environmental monitoring platform using ESP32 devices, cloud dashboards, and machine learning to monitor environmental conditions in real time.",
    overview:
      "An IoT-based environmental monitoring platform that uses ESP32 devices, cloud dashboards, and machine learning to monitor environmental conditions in real time.",
    challenge: {
      heading: "Monitoring Scope",
      body: "The system monitors air quality, water quality, soil conditions, and light conditions through connected ESP32 devices and dashboard views.",
    },
    approach:
      "Nilo combined sensor devices, MQTT communication, Django, React, cloud dashboards, alerts, and machine learning capabilities into a real-time environmental monitoring platform.",
    architecture:
      "ESP32 devices collect environmental readings and communicate through MQTT. Django and React support the dashboard layer, while machine learning capabilities are included for environmental monitoring workflows.",
    capabilities: [
      "Air quality monitoring",
      "Water quality monitoring",
      "Soil monitoring",
      "Light monitoring",
      "Cloud dashboards",
      "Alerts",
      "Machine learning capabilities",
    ],
    techStack: ["ESP32", "MQTT", "Django", "React", "Machine Learning"],
    outcomes:
      "A competition project covering air, water, soil, and light monitoring with cloud dashboards, alerts, and machine learning capabilities.",
  },
  {
    slug: "greenhouse-monitoring-platform",
    title: "Greenhouse Monitoring Platform",
    category: "Smart Agriculture",
    industry: "Agriculture",
    status: "Prototype",
    filters: ["IoT"],
    summary:
      "A smart greenhouse monitoring platform combining IoT sensors, cloud dashboards, and automation for real-time monitoring, historical analytics, alerts, and remote visibility.",
    primaryTags: ["ESP32", "MQTT", "Django", "React"],
    heroDescription:
      "A smart greenhouse monitoring platform combining IoT sensors, cloud dashboards, and automation to monitor greenhouse conditions.",
    overview:
      "A smart greenhouse monitoring platform that combines IoT sensors, cloud dashboards, and automation to monitor greenhouse conditions.",
    challenge: {
      heading: "Monitoring Scope",
      body: "The platform supports real-time monitoring, historical analytics, sensor dashboards, email alerts, and remote monitoring for greenhouse environments.",
    },
    approach:
      "Nilo combined ESP32-based sensing, MQTT communication, Django, React, dashboards, alerts, and automation-oriented monitoring into a greenhouse prototype.",
    architecture:
      "ESP32 devices provide sensor inputs over MQTT. Django and React support the dashboard and monitoring layer for real-time readings, historical views, alerts, and remote access.",
    capabilities: [
      "Real-time monitoring",
      "Historical analytics",
      "Sensor dashboards",
      "Email alerts",
      "Remote monitoring",
    ],
    techStack: ["ESP32", "MQTT", "Django", "React"],
    outcomes:
      "A prototype greenhouse monitoring platform with real-time monitoring, historical analytics, sensor dashboards, email alerts, and remote monitoring.",
  },
];

/** Which projects each filter resolves to. `All` matches every project. */
export function filterCaseStudies(filter: WorkFilter): CaseStudy[] {
  if (filter === "All") return caseStudies;
  return caseStudies.filter((study) => study.filters.includes(filter));
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

/**
 * Previous / next project in directory order (non-wrapping). Used for the
 * "More work" navigation on the detail page.
 */
export function getAdjacentCaseStudies(slug: string): {
  prev: CaseStudy | null;
  next: CaseStudy | null;
} {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}

// Tech stack is rendered as grouped chips. Groups render in this order, and
// only groups with at least one matching technology appear for a project.
const TECH_GROUP_DEFINITIONS = [
  { name: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS"] },
  {
    name: "Backend",
    items: ["Python", "Django", "Django REST Framework", "Django Channels"],
  },
  { name: "Realtime", items: ["WebSockets", "Redis", "MQTT"] },
  { name: "Data", items: ["PostgreSQL"] },
  { name: "Devices", items: ["ESP32"] },
  { name: "Infrastructure", items: ["Docker", "AWS", "Nginx", "Tailscale"] },
  { name: "Intelligence", items: ["Machine Learning"] },
] as const;

export type TechGroup = {
  name: string;
  items: string[];
};

export function groupTechStack(stack: string[]): TechGroup[] {
  const remaining = new Set(stack);
  const groups: TechGroup[] = [];

  for (const group of TECH_GROUP_DEFINITIONS) {
    const items = group.items.filter((item) => remaining.has(item));
    items.forEach((item) => remaining.delete(item));
    if (items.length > 0) {
      groups.push({ name: group.name, items });
    }
  }

  // Surface anything not covered by a defined group rather than dropping it.
  if (remaining.size > 0) {
    groups.push({
      name: "Other",
      items: stack.filter((item) => remaining.has(item)),
    });
  }

  return groups;
}

/**
 * Ordered section index for the detail page left rail. The challenge label is
 * project-specific ("Challenge" vs "Monitoring Scope").
 */
export function getSectionIndex(
  caseStudy: CaseStudy,
): { id: string; label: string }[] {
  return [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: caseStudy.challenge.heading },
    { id: "approach", label: "Approach" },
    { id: "architecture", label: "Architecture" },
    { id: "capabilities", label: "Capabilities" },
    { id: "stack", label: "Stack" },
    { id: "outcomes", label: "Outcomes" },
  ];
}

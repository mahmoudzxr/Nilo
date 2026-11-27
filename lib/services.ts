// Single source of truth for the Services page.
//
// Four service domains only, aligned with the homepage Capabilities section and
// grounded in the real case studies (Docs/04_CASE_STUDIES.md). Every proof
// point references a real project and links to its /work/[slug] route — no
// pricing, tiers, packages, testimonials, or invented outcomes.

export type ServiceProofPoint = {
  /** Must match a case study slug in lib/work.ts. */
  slug: string;
  projectName: string;
  copy: string;
};

export type Service = {
  index: string;
  /** Anchor id used by the service index and the deep-dive section. */
  slug: string;
  title: string;
  shortLine: string;
  summary: string;
  whyItMatters: string;
  howNiloBuildsIt: string;
  capabilities: string[];
  proof: ServiceProofPoint;
};

export const services: Service[] = [
  {
    index: "01",
    slug: "custom-software",
    title: "Custom Software",
    shortLine: "Business systems built for the way your team works.",
    summary:
      "Custom software turns scattered operations into one system your team can trust. Nilo builds the dashboards, workflows, roles, data models, and APIs behind real business operations.",
    whyItMatters:
      "As businesses grow, spreadsheets and disconnected tools start slowing down approvals, reporting, communication, and day-to-day execution. Custom software gives the operation one shared source of truth.",
    howNiloBuildsIt:
      "Nilo starts from the workflow, then designs the product around roles, permissions, approvals, dashboards, notifications, data structure, and deployment. The result is software shaped around the business, not the other way around.",
    capabilities: [
      "Internal business platforms",
      "HR and workforce systems",
      "Operations dashboards",
      "Role-based access control",
      "Approval workflows",
      "Admin panels",
      "Document and file workflows",
      "Notifications",
      "API-driven architecture",
      "Full product development",
    ],
    proof: {
      slug: "ffi-hr-system",
      projectName: "FFI HR System",
      copy: "Nilo built a production HR platform with employee management, attendance, leave requests, payroll-related workflows, approvals, document archives, announcements, invitations, role-based dashboards, notifications, and secure file uploads.",
    },
  },
  {
    index: "02",
    slug: "ai-automation",
    title: "AI & Automation",
    shortLine: "Practical automation for workflows, insights, and alerts.",
    summary:
      "AI and automation should make real work easier: clearer alerts, faster decisions, fewer manual steps, and better visibility into what is happening across the business.",
    whyItMatters:
      "Many teams lose time repeating the same checks, moving information between tools, or spotting problems too late. Automation helps the business respond faster without adding more operational noise.",
    howNiloBuildsIt:
      "Nilo designs automation around existing workflows first. Then we connect data, dashboards, alerts, scoring logic, and machine learning capabilities where they serve a clear business purpose.",
    capabilities: [
      "Workflow automation",
      "Process automation",
      "Productivity insights",
      "Activity analytics",
      "Alerting systems",
      "Burnout and idle-time alerts",
      "Machine learning integration",
      "Anomaly-style monitoring workflows",
      "Dashboard-driven decision support",
      "Automation connected to real product data",
    ],
    proof: {
      slug: "teamins",
      projectName: "TeamINS",
      copy: "Nilo built an on-premise workforce intelligence platform with real-time activity dashboards, attendance analytics, productivity scoring, workload insights, burnout alerts, idle-time alerts, application analytics, website analytics, and optional screenshot review.",
    },
  },
  {
    index: "03",
    slug: "infrastructure-iot",
    title: "Infrastructure & IoT",
    shortLine: "Connected devices, deployment systems, and monitoring foundations.",
    summary:
      "Infrastructure and IoT connect the physical world, the network, and the product experience. Nilo builds systems that collect data, move it reliably, display it clearly, and support the deployment model the business needs.",
    whyItMatters:
      "Some businesses need more than a website or dashboard. They need devices, sensors, local networks, cloud dashboards, alerts, private deployments, or real-time data pipelines that work together.",
    howNiloBuildsIt:
      "Nilo designs the system from device to dashboard: sensor inputs, MQTT communication, APIs, real-time updates, storage, deployment, access, and monitoring. The architecture can support cloud-based or on-premise needs when the project requires it.",
    capabilities: [
      "ESP32-based systems",
      "MQTT communication",
      "Sensor dashboards",
      "Environmental monitoring",
      "Cloud dashboards",
      "On-premise deployment",
      "Dockerized services",
      "Nginx serving",
      "AWS deployment",
      "Tailscale private access",
      "Real-time data pipelines",
      "Alerts and monitoring",
    ],
    proof: {
      slug: "iot-environmental-monitoring-system",
      projectName: "IoT Environmental Monitoring System",
      copy: "Nilo built an IoT-based environmental monitoring platform using ESP32 devices, cloud dashboards, MQTT, Django, React, and machine learning capabilities to monitor air, water, soil, and light conditions in real time.",
    },
  },
  {
    index: "04",
    slug: "web-platforms",
    title: "Web Platforms",
    shortLine: "Modern web products for customers, teams, and operations.",
    summary:
      "Web platforms are where customers, teams, and operations meet. Nilo builds fast, modern interfaces connected to the APIs, dashboards, workflows, and real-time systems behind the product.",
    whyItMatters:
      "A business platform is only useful if people can actually use it. Clear web interfaces reduce friction for customers, staff, managers, and administrators.",
    howNiloBuildsIt:
      "Nilo builds responsive, accessible web products with clear information architecture, reusable components, API integration, real-time states, and clean interfaces designed for repeated daily use.",
    capabilities: [
      "Next.js applications",
      "React applications",
      "TypeScript interfaces",
      "Tailwind CSS implementation",
      "Responsive layouts",
      "Accessible UI patterns",
      "Customer-facing flows",
      "Internal dashboards",
      "Admin panels",
      "API-connected interfaces",
      "Real-time WebSocket interfaces",
      "Multi-role product experiences",
    ],
    proof: {
      slug: "tawlax",
      projectName: "Tawlax",
      copy: "Nilo is building a restaurant operating system with QR ordering, NFC ordering, a kitchen display system, waiter dashboard, cashier dashboard, restaurant admin panel, live order tracking, menu management, staff roles, audit logging, secure table sessions, and multi-tenant architecture.",
    },
  },
];

"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SplitText } from "@/components/ui/SplitText";
import { useTilt } from "@/hooks/useScrollMotion";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type CapabilityDomain = {
  index: string;
  title: string;
  statement: string;
  capabilities: string[];
};

const domains: CapabilityDomain[] = [
  {
    index: "01",
    title: "Custom Software",
    statement:
      "Enterprise platforms built end to end — the systems your operation runs on.",
    capabilities: [
      "HR & workforce platforms",
      "Operations & admin dashboards",
      "Role-based access & approval workflows",
      "Real-time, multi-tenant architecture",
    ],
  },
  {
    index: "02",
    title: "AI & Automation",
    statement:
      "Practical AI and automation that removes manual work from day-to-day operations.",
    capabilities: [
      "Machine learning integration",
      "Workflow & process automation",
      "Analytics & productivity insights",
      "Alerting & anomaly detection",
    ],
  },
  {
    index: "03",
    title: "Infrastructure & IoT",
    statement:
      "Connected hardware and reliable infrastructure — cloud or fully on-premise.",
    capabilities: [
      "ESP32 / MQTT sensor systems",
      "Cloud & on-premise deployment",
      "Real-time data pipelines",
      "Monitoring dashboards & alerts",
    ],
  },
  {
    index: "04",
    title: "Web Platforms",
    statement:
      "Fast, modern web products — from customer-facing apps to internal tools.",
    capabilities: [
      "Next.js & React applications",
      "Responsive, accessible interfaces",
      "Real-time interfaces",
      "API-driven product architecture",
    ],
  },
];

function CapabilityCard({ domain }: { domain: CapabilityDomain }) {
  const shouldReduceMotion = useReducedMotion();
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt({
    max: 5,
  });

  // Cursor-following brand spotlight (Glassmorphism / Dimensional Layering glow).
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${pointerX}px ${pointerY}px, rgb(16 185 145 / 12%), transparent 72%)`;

  const cardItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: EASE_OUT_EXPO },
        },
      };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    onPointerMove(event);
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  };

  return (
    <motion.li
      variants={cardItem}
      onPointerMove={handlePointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn(
        "group relative h-full overflow-hidden rounded-large border border-border bg-background p-7 transition-[background-color,border-color,box-shadow] duration-300 ease-out-expo md:p-10",
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-large after:opacity-0 after:shadow-[0_0_0_1px_rgb(16_185_145_/_20%),0_8px_24px_rgb(16_185_145_/_8%)]",
        "hover:border-[rgb(16_185_145_/_50%)] hover:shadow-elevation-3 focus-within:border-[rgb(16_185_145_/_50%)] focus-within:shadow-elevation-3",
        "motion-safe:after:transition-opacity motion-safe:after:duration-300 motion-safe:after:ease-out-expo motion-safe:hover:after:opacity-100 motion-safe:focus-within:after:opacity-100",
      )}
    >
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-large opacity-0 transition-opacity duration-300 ease-out-expo group-hover:opacity-100"
          style={{ background: spotlight }}
        />
      )}

      <span
        aria-hidden="true"
        className="relative z-10 block text-caption font-semibold leading-[1.4] text-brand-primary transition-colors duration-200 ease-out-expo group-hover:text-brand-hover"
      >
        {domain.index}
      </span>

      <h3 className="relative z-10 mt-4 text-heading-4 font-bold leading-[1.1] text-foreground md:mt-5">
        {domain.title}
      </h3>

      <p className="relative z-10 mt-2.5 text-body-small font-normal leading-[1.55] text-foreground-secondary md:mt-3">
        {domain.statement}
      </p>

      <ul className="relative z-10 mt-5 flex list-none flex-col gap-2.5 p-0 md:mt-6 md:gap-3">
        {domain.capabilities.map((capability) => (
          <li
            key={capability}
            className="flex text-body-small font-medium leading-[1.55] text-foreground before:mt-[0.62em] before:mr-3 before:block before:size-1.5 before:shrink-0 before:rounded-pill before:bg-brand-primary before:content-['']"
          >
            {capability}
          </li>
        ))}
      </ul>
    </motion.li>
  );
}

export function Capabilities() {
  const shouldReduceMotion = useReducedMotion();

  const headerGroup: Variants = shouldReduceMotion
    ? {
        hidden: {},
        show: {},
      }
    : {
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      };

  const headerItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: EASE_OUT_EXPO },
        },
      };

  const gridGroup: Variants = shouldReduceMotion
    ? {
        hidden: {},
        show: {},
      }
    : {
        hidden: {},
        show: {
          transition: {
            delayChildren: 0.1,
            staggerChildren: 0.1,
          },
        },
      };

  const footnoteVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { delay: 0.5, duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      id="capabilities"
      aria-labelledby="cap-heading"
      contained={false}
      className="bg-background-secondary px-0 py-20 md:py-32"
    >
      <PageContainer size="max" className="max-w-[72rem] px-6 md:px-8">
        <motion.header
          className="mx-auto max-w-[36rem] text-center"
          variants={headerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.p
            variants={headerItem}
            className="text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
          >
            Capabilities
          </motion.p>
          <SplitText
            as="h2"
            id="cap-heading"
            text="Built around your business."
            className="mt-4 text-[clamp(1.875rem,4vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          />
          <motion.p
            variants={headerItem}
            className="mt-5 text-body font-normal leading-[1.6] text-foreground-secondary"
          >
            Technology tailored to the way your business operates — from custom
            software to AI, infrastructure, and the web.
          </motion.p>
        </motion.header>

        <motion.ul
          className="mt-12 grid list-none grid-cols-1 items-stretch gap-5 p-0 md:mt-16 md:grid-cols-2 md:gap-6"
          variants={gridGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {domains.map((domain) => (
            <CapabilityCard key={domain.index} domain={domain} />
          ))}
        </motion.ul>

        <motion.p
          className="mt-10 text-center text-body font-medium leading-[1.6] text-foreground-muted md:mt-14"
          variants={footnoteVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          One partner, across the whole stack.
        </motion.p>
      </PageContainer>
    </SectionContainer>
  );
}

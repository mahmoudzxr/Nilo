"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SplitText } from "@/components/ui/SplitText";
import { useParallax, useTilt } from "@/hooks/useScrollMotion";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type ProjectStatus =
  | "Production"
  | "In Development"
  | "Competition Project"
  | "Prototype";

type SelectedProject = {
  slug: string;
  category: string;
  name: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  image: string;
};

const projects: SelectedProject[] = [
  {
    slug: "ffi-hr-system",
    category: "Enterprise Software · HR",
    name: "FFI HR System",
    status: "Production",
    description:
      "A full-stack HR platform that centralizes employee administration, attendance, approvals, and payroll workflows behind secure role-based dashboards.",
    tags: ["Django", "DRF", "React", "TypeScript", "PostgreSQL"],
    image: "/work/ffi-hr-system.png",
  },
  {
    slug: "teamins",
    category: "Workforce Intelligence",
    name: "TeamINS",
    status: "Production",
    description:
      "An on-premise workforce intelligence platform giving managers real-time visibility into activity, attendance, and productivity — with all data kept private and local.",
    tags: ["Django", "React", "Redis", "WebSockets", "Docker"],
    image: "/work/teamins.png",
  },
  {
    slug: "tawlax",
    category: "Restaurant Technology",
    name: "Tawlax",
    status: "In Development",
    description:
      "A production-grade Restaurant Operating System for QR and NFC table ordering — connecting customers, kitchen, waiters, and cashiers in real time.",
    tags: ["Next.js", "React", "Tailwind", "Django Channels", "WebSockets"],
    image: "/work/tawlax.png",
  },
  {
    slug: "iot-environmental-monitoring-system",
    category: "IoT · Environmental",
    name: "IoT Environmental Monitoring System",
    status: "Competition Project",
    description:
      "An IoT platform using ESP32 devices, cloud dashboards, and machine learning to monitor air, water, soil, and light conditions in real time.",
    tags: ["ESP32", "MQTT", "Django", "React", "Machine Learning"],
    image: "/work/iot-environmental-monitoring-system.png",
  },
  {
    slug: "greenhouse-monitoring-platform",
    category: "Smart Agriculture",
    name: "Greenhouse Monitoring Platform",
    status: "Prototype",
    description:
      "A smart greenhouse platform combining IoT sensors, cloud dashboards, and automation for real-time and historical environmental monitoring.",
    tags: ["ESP32", "MQTT", "Django", "React"],
    image: "/work/greenhouse-monitoring-platform.png",
  },
];

const statusClasses: Record<ProjectStatus, string> = {
  Production:
    "border-[rgb(34_197_94_/_20%)] bg-[rgb(34_197_94_/_8%)] text-success",
  "In Development":
    "border-[rgb(16_185_145_/_20%)] bg-brand-soft text-brand-primary",
  "Competition Project":
    "border-[rgb(71_85_105_/_20%)] bg-background-secondary text-foreground-secondary",
  Prototype:
    "border-[rgb(245_158_11_/_20%)] bg-[rgb(245_158_11_/_8%)] text-warning",
};

function ProjectRow({
  project,
  index,
}: {
  project: SelectedProject;
  index: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  // The row (li) is the stable scroll-measurement target; the parallax
  // transform is applied to the media cell inside it (never to the measured
  // element itself, which would create a feedback loop).
  const rowRef = useRef<HTMLLIElement>(null);
  const parallaxY = useParallax(rowRef, 36);
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt({
    max: 5,
  });

  const rowVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.6,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  const mediaVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, scale: 0.96, filter: "blur(6px)" },
        show: {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          transition: { delay: 0.05, duration: 0.8, ease: EASE_OUT_EXPO },
        },
      };

  const bodyGroup: Variants = shouldReduceMotion
    ? { hidden: {}, show: {} }
    : {
        hidden: {},
        show: {
          transition: {
            delayChildren: 0.18,
            staggerChildren: 0.08,
          },
        },
      };

  const bodyItem: Variants = shouldReduceMotion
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
          transition: { duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <motion.li
      ref={rowRef}
      variants={rowVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3, margin: "0px 0px -10% 0px" }}
    >
      <Link
        href={`/work/${project.slug}`}
        aria-label={`${project.name} - ${project.category}, view case study`}
        className={cn(
          "group grid gap-8 rounded-large transition-transform duration-300 ease-out-expo active:scale-[0.995] md:grid-cols-[58fr_42fr] md:gap-14",
          isReversed && "md:grid-cols-[42fr_58fr]",
        )}
      >
        {/* Media column — scroll-linked parallax lift wrapping a tilt-on-hover card */}
        <motion.div
          style={{ y: parallaxY }}
          className={cn("order-1 [perspective:1100px]", isReversed && "md:order-2")}
        >
          <motion.figure
            aria-hidden="true"
            variants={mediaVariants}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            style={{ rotateX, rotateY, transformPerspective: 1100 }}
            className="relative overflow-hidden rounded-large border border-border bg-background-secondary shadow-elevation-2 transition-shadow duration-300 ease-out-expo [transform-style:preserve-3d] group-hover:shadow-elevation-4 group-focus-visible:shadow-elevation-4"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-background-secondary transition-[filter,transform] duration-500 ease-out-expo brightness-[0.99] motion-safe:group-hover:scale-[1.03] motion-safe:group-hover:brightness-100 motion-safe:group-focus-visible:scale-[1.03] motion-safe:group-focus-visible:brightness-100">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover outline outline-1 -outline-offset-1 outline-black/10"
              />
            </div>
            {/* Glassy light sheen — fades in on hover for a premium depth cue */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-large bg-[linear-gradient(120deg,transparent_30%,rgb(255_255_255_/_28%)_50%,transparent_70%)] opacity-0 transition-opacity duration-500 ease-out-expo group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            {/* Brand-tinted edge glow on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-large opacity-0 shadow-[inset_0_0_0_1px_rgb(16_185_145_/_30%)] transition-opacity duration-300 ease-out-expo group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </motion.figure>
        </motion.div>

        <motion.div
          variants={bodyGroup}
          className={cn(
            "order-2 flex flex-col justify-center md:py-8",
            isReversed && "md:order-1",
          )}
        >
          <motion.div
            variants={bodyItem}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.06em] text-brand-primary">
              {project.category}
            </span>
            <span
              className={cn(
                "rounded-pill border px-2.5 py-1 text-[0.75rem] font-semibold leading-none",
                statusClasses[project.status],
              )}
            >
              {project.status}
            </span>
          </motion.div>

          <motion.h3
            variants={bodyItem}
            className="mt-3 text-heading-3 font-bold leading-[1.15] text-foreground transition-colors duration-200 ease-out-expo group-hover:text-brand-primary group-focus-visible:text-brand-primary md:mt-3.5"
          >
            {project.name}
          </motion.h3>

          <motion.p
            variants={bodyItem}
            className="mt-3 max-w-[46ch] text-body font-normal leading-[1.6] text-foreground-secondary md:mt-4"
          >
            {project.description}
          </motion.p>

          <motion.ul
            variants={bodyItem}
            className="mt-5 flex flex-wrap gap-2 md:mt-6"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-pill border border-border bg-white px-2.5 py-1 text-caption font-medium leading-[1.4] text-foreground-muted"
              >
                {tag}
              </li>
            ))}
          </motion.ul>

          <motion.span
            variants={bodyItem}
            className="relative mt-6 inline-flex w-fit items-center gap-2 text-body-small font-semibold leading-none text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-brand-primary after:transition-[width] after:duration-300 after:ease-out-expo group-hover:after:w-full group-focus-visible:after:w-full md:mt-7"
          >
            <span>View case study</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-250 ease-out-expo group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
            >
              →
            </span>
          </motion.span>
        </motion.div>
      </Link>
    </motion.li>
  );
}

export function SelectedWork() {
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

  return (
    <SectionContainer
      id="selected-work"
      aria-labelledby="work-heading"
      contained={false}
      className="bg-background px-0 py-20 md:py-32"
    >
      <PageContainer size="max" className="max-w-[72rem] px-6 md:px-8">
        <motion.header
          className="max-w-[42rem] text-left"
          variants={headerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3, margin: "0px 0px -10% 0px" }}
        >
          <motion.p
            variants={headerItem}
            className="text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
          >
            Selected Work
          </motion.p>
          <SplitText
            as="h2"
            id="work-heading"
            text="Real products. In production."
            className="mt-4 text-[clamp(2rem,4vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          />
          <motion.p
            variants={headerItem}
            className="mt-5 max-w-[42rem] text-body font-normal leading-[1.7] text-foreground-secondary"
          >
            A look at systems we&apos;ve designed, built, and shipped end to end.
          </motion.p>
        </motion.header>

        <ol className="mt-12 flex list-none flex-col gap-16 p-0 md:mt-16 md:gap-28">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </ol>
      </PageContainer>
    </SectionContainer>
  );
}

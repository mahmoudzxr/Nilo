"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { ProjectPlaceholder } from "@/components/work/ProjectPlaceholder";
import { StatusBadge } from "@/components/work/StatusBadge";
import {
  WORK_FILTERS,
  filterCaseStudies,
  type WorkFilter,
} from "@/lib/work";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function WorkDirectory() {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("All");

  const projects = useMemo(
    () => filterCaseStudies(activeFilter),
    [activeFilter],
  );

  // ----- Hero variants (run on mount) -----
  const heroGroup: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
    },
  };

  const heroItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.15 } },
      }
    : {
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: EASE_OUT_EXPO },
        },
      };

  // ----- Row variants (run on viewport entry, once) -----
  const rowVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.08 },
        },
        exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT_EXPO } },
      };

  const mediaVariants: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 32, scale: 0.98 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.8, ease: EASE_OUT_EXPO },
        },
      };

  const textGroup: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.07 },
    },
  };

  const textItem: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      aria-labelledby="work-heading"
      contained={false}
      className="bg-background px-0 py-20 lg:py-32"
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        {/* Hero */}
        <motion.header
          className="max-w-[768px] text-left"
          variants={heroGroup}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={heroItem}
            className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-brand-primary"
          >
            Work
          </motion.p>
          <motion.h1
            id="work-heading"
            variants={heroItem}
            className="mt-4 text-[clamp(2.625rem,5vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          >
            Real systems, built end to end.
          </motion.h1>
          <motion.p
            variants={heroItem}
            className="mt-5 max-w-[62ch] text-body font-normal leading-[1.7] text-foreground-secondary"
          >
            A focused archive of products Nilo has designed and developed across
            business software, restaurant operations, workforce intelligence, and
            IoT.
          </motion.p>

          {/* Filter row */}
          <motion.nav
            variants={heroItem}
            aria-label="Work filters"
            className="-mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-1 md:mt-12 md:mx-0 md:flex-wrap md:px-0"
          >
            {WORK_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center rounded-pill border px-4 text-body-small font-medium leading-none transition-colors duration-200 ease-out-expo",
                    isActive
                      ? "border-[color-mix(in_srgb,var(--brand-primary)_28%,transparent)] bg-brand-soft text-foreground"
                      : "border-border bg-white text-foreground-secondary hover:border-border-strong",
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </motion.nav>
        </motion.header>

        {/* Project list */}
        <ol className="mt-16 flex list-none flex-col gap-16 p-0 md:mt-24 md:gap-24">
          <AnimatePresence mode="popLayout" initial={false}>
            {projects.map((project, index) => {
              const isReversed = index % 2 === 1;

              return (
                <motion.li
                  key={project.slug}
                  layout={!shouldReduceMotion}
                  variants={rowVariants}
                  initial="hidden"
                  whileInView="show"
                  exit="exit"
                  viewport={{ once: true, amount: 0.25 }}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View ${project.title} case study`}
                    className={cn(
                      "group grid gap-6 rounded-large transition-transform duration-[250ms] ease-out-expo md:grid-cols-12 md:gap-12 lg:gap-16 motion-safe:hover:-translate-y-0.5",
                    )}
                  >
                    <motion.figure
                      aria-hidden="true"
                      variants={mediaVariants}
                      className={cn(
                        "order-1 overflow-hidden rounded-large border border-border shadow-soft transition-shadow duration-300 ease-out-expo group-hover:shadow-medium group-focus-visible:shadow-medium md:col-span-7",
                        isReversed && "md:order-2 md:col-start-6",
                      )}
                    >
                      <ProjectPlaceholder
                        title={project.title}
                        className="transition-transform duration-500 ease-out-expo motion-safe:group-hover:scale-[1.025] motion-safe:group-focus-visible:scale-[1.025]"
                      />
                    </motion.figure>

                    <motion.div
                      variants={textGroup}
                      className={cn(
                        "order-2 flex flex-col justify-center md:col-span-5",
                        isReversed && "md:order-1 md:col-start-1 md:row-start-1",
                      )}
                    >
                      <motion.div
                        variants={textItem}
                        className="flex flex-wrap items-center gap-3"
                      >
                        <span className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.06em] text-brand-primary">
                          {project.category}
                        </span>
                        <StatusBadge status={project.status} />
                      </motion.div>

                      <motion.h2
                        variants={textItem}
                        className="mt-3 text-[1.5rem] font-bold leading-[1.15] text-foreground transition-colors duration-200 ease-out-expo group-hover:text-brand-primary group-focus-visible:text-brand-primary md:text-[1.875rem]"
                      >
                        {project.title}
                      </motion.h2>

                      <motion.p
                        variants={textItem}
                        className="mt-3 max-w-[60ch] text-body font-normal leading-[1.6] text-foreground-secondary md:mt-4"
                      >
                        {project.summary}
                      </motion.p>

                      <motion.ul
                        variants={textItem}
                        className="mt-4 flex list-none flex-wrap gap-2 p-0 md:mt-5"
                      >
                        {project.primaryTags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-pill border border-border bg-white px-2.5 py-1 text-caption font-medium leading-[1.4] text-foreground-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </motion.ul>

                      <motion.span
                        variants={textItem}
                        className="mt-6 inline-flex w-fit items-center gap-2 text-body-small font-semibold leading-none text-foreground md:mt-7"
                      >
                        <span>View case study</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 ease-out-expo group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                        >
                          →
                        </span>
                      </motion.span>
                    </motion.div>
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
      </PageContainer>
    </SectionContainer>
  );
}

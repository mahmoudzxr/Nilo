"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { ProjectPlaceholder } from "@/components/work/ProjectPlaceholder";
import { StatusBadge } from "@/components/work/StatusBadge";
import {
  getSectionIndex,
  groupTechStack,
  type CaseStudy,
} from "@/lib/work";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type CaseStudyDetailProps = {
  caseStudy: CaseStudy;
  prev: CaseStudy | null;
  next: CaseStudy | null;
};

export function CaseStudyDetail({ caseStudy, prev, next }: CaseStudyDetailProps) {
  const shouldReduceMotion = useReducedMotion();

  const sections = getSectionIndex(caseStudy);
  const techGroups = groupTechStack(caseStudy.techStack);

  // ----- Hero sequence (runs on mount) -----
  const heroGroup: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
  };

  const heroItem: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EASE_OUT_EXPO },
        },
      };

  const heroMedia: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 24, scale: 0.99 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { delay: 0.08, duration: 0.8, ease: EASE_OUT_EXPO },
        },
      };

  // ----- Per-section reveal on scroll -----
  const sectionReveal: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EASE_OUT_EXPO },
        },
      };

  const sectionViewport = { once: true, amount: 0.2 } as const;

  // Tech chips enter as a subtle batch.
  const chipGroup: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.03 } },
  };
  const chipItem: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 8 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      contained={false}
      className="bg-background px-0 py-20 lg:py-32"
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        {/* Hero */}
        <motion.header
          className="max-w-[1024px]"
          variants={heroGroup}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={heroItem}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-body-small font-medium leading-none text-foreground-secondary transition-colors duration-200 ease-out-expo hover:text-foreground"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-200 ease-out-expo group-hover:-translate-x-1"
              >
                ←
              </span>
              <span>Work</span>
            </Link>
          </motion.div>

          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.06em] text-brand-primary">
              {caseStudy.category}
            </span>
            <StatusBadge status={caseStudy.status} />
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="mt-4 max-w-[1024px] text-[clamp(2.25rem,5vw,var(--text-display))] font-bold leading-[1.05] tracking-[-0.02em] text-foreground"
          >
            {caseStudy.title}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-6 max-w-[768px] text-body-large font-normal leading-[1.6] text-foreground-secondary"
          >
            {caseStudy.heroDescription}
          </motion.p>

          <motion.dl
            variants={heroItem}
            className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2 md:grid-cols-3"
          >
            <div>
              <dt className="text-caption font-medium uppercase leading-[1.4] tracking-[0.06em] text-foreground-muted">
                Status
              </dt>
              <dd className="mt-2 text-body-small font-semibold text-foreground">
                {caseStudy.status}
              </dd>
            </div>
            <div>
              <dt className="text-caption font-medium uppercase leading-[1.4] tracking-[0.06em] text-foreground-muted">
                Industry
              </dt>
              <dd className="mt-2 text-body-small font-semibold text-foreground">
                {caseStudy.industry}
              </dd>
            </div>
            {caseStudy.role ? (
              <div>
                <dt className="text-caption font-medium uppercase leading-[1.4] tracking-[0.06em] text-foreground-muted">
                  Role
                </dt>
                <dd className="mt-2 text-body-small font-semibold text-foreground">
                  {caseStudy.role}
                </dd>
              </div>
            ) : null}
          </motion.dl>
        </motion.header>

        {/* Screenshot placeholder */}
        <motion.figure
          variants={heroMedia}
          initial="hidden"
          animate="show"
          className="mt-12 overflow-hidden rounded-large border border-border shadow-soft md:mt-16"
        >
          <ProjectPlaceholder title={caseStudy.title} />
          <figcaption className="border-t border-border bg-background-secondary px-6 py-3 text-caption font-normal leading-[1.4] text-foreground-muted">
            Project visuals can be added here when final screenshots are
            available.
          </figcaption>
        </motion.figure>

        {/* Article grid */}
        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Left rail — sticky section index */}
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={sectionViewport}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.5,
              ease: EASE_OUT_EXPO,
            }}
            className="lg:col-span-3"
          >
            <div className="lg:sticky lg:top-32">
              <p className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted">
                Case study
              </p>
              <nav aria-label="Sections" className="mt-4">
                <ul className="flex list-none flex-row flex-wrap gap-x-4 gap-y-2 p-0 lg:flex-col lg:gap-y-2.5">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-body-small font-medium leading-none text-foreground-secondary transition-colors duration-200 ease-out-expo hover:text-brand-primary"
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </motion.aside>

          {/* Main reading column */}
          <div className="flex flex-col gap-16 lg:col-span-8 lg:gap-20 xl:col-span-7">
            <ArticleSection
              id="overview"
              heading="Overview"
              variants={sectionReveal}
              viewport={sectionViewport}
            >
              <p className="max-w-[68ch] text-body leading-[1.7] text-foreground-secondary">
                {caseStudy.overview}
              </p>
            </ArticleSection>

            <ArticleSection
              id="challenge"
              heading={caseStudy.challenge.heading}
              variants={sectionReveal}
              viewport={sectionViewport}
            >
              <p className="max-w-[68ch] text-body leading-[1.7] text-foreground-secondary">
                {caseStudy.challenge.body}
              </p>
            </ArticleSection>

            <ArticleSection
              id="approach"
              heading="Approach"
              variants={sectionReveal}
              viewport={sectionViewport}
            >
              <p className="max-w-[68ch] text-body leading-[1.7] text-foreground-secondary">
                {caseStudy.approach}
              </p>
            </ArticleSection>

            <ArticleSection
              id="architecture"
              heading="System Architecture"
              variants={sectionReveal}
              viewport={sectionViewport}
            >
              <p className="max-w-[68ch] text-body leading-[1.7] text-foreground-secondary">
                {caseStudy.architecture}
              </p>
            </ArticleSection>

            <ArticleSection
              id="capabilities"
              heading="Key Capabilities"
              variants={sectionReveal}
              viewport={sectionViewport}
            >
              <ul className="grid list-none grid-cols-1 gap-x-8 gap-y-3 p-0 sm:grid-cols-2">
                {caseStudy.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-start gap-3 text-body-small leading-[1.5] text-foreground-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 block size-1.5 shrink-0 rounded-pill bg-brand-primary"
                    />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </ArticleSection>

            <ArticleSection
              id="stack"
              heading="Tech Stack & Infrastructure"
              variants={sectionReveal}
              viewport={sectionViewport}
            >
              <div className="flex flex-col gap-6">
                {techGroups.map((group) => (
                  <div key={group.name}>
                    <p className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.06em] text-foreground-muted">
                      {group.name}
                    </p>
                    <motion.ul
                      variants={chipGroup}
                      initial="hidden"
                      whileInView="show"
                      viewport={sectionViewport}
                      className="mt-3 flex list-none flex-wrap gap-2 p-0"
                    >
                      {group.items.map((item) => (
                        <motion.li
                          key={item}
                          variants={chipItem}
                          className="rounded-pill border border-border bg-white px-3 py-1.5 text-caption font-medium leading-[1.4] text-foreground-muted"
                        >
                          {item}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                ))}
              </div>
            </ArticleSection>

            <ArticleSection
              id="outcomes"
              heading="Outcomes"
              variants={sectionReveal}
              viewport={sectionViewport}
            >
              <div className="rounded-medium border border-border bg-background-secondary p-6 md:p-8">
                <p className="max-w-[68ch] text-body leading-[1.7] text-foreground-secondary">
                  {caseStudy.outcomes}
                </p>
              </div>
            </ArticleSection>
          </div>
        </div>

        {/* More work */}
        {prev || next ? (
          <nav
            aria-label="More work"
            className="mt-20 border-t border-border pt-12 md:mt-24"
          >
            <p className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted">
              More work
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {prev ? (
                <MoreWorkLink caseStudy={prev} direction="prev" />
              ) : (
                <span className="hidden md:block" />
              )}
              {next ? (
                <MoreWorkLink caseStudy={next} direction="next" />
              ) : (
                <span className="hidden md:block" />
              )}
            </div>
          </nav>
        ) : null}
      </PageContainer>
    </SectionContainer>
  );
}

type ArticleSectionProps = {
  id: string;
  heading: string;
  variants: Variants;
  viewport: { once: boolean; amount: number };
  children: React.ReactNode;
};

function ArticleSection({
  id,
  heading,
  variants,
  viewport,
  children,
}: ArticleSectionProps) {
  return (
    <motion.section
      id={id}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="scroll-mt-32"
    >
      <h2 className="text-heading-4 font-bold leading-[1.2] text-foreground md:text-[1.875rem]">
        {heading}
      </h2>
      <div className="mt-4 md:mt-6">{children}</div>
    </motion.section>
  );
}

type MoreWorkLinkProps = {
  caseStudy: CaseStudy;
  direction: "prev" | "next";
};

function MoreWorkLink({ caseStudy, direction }: MoreWorkLinkProps) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      className={cn(
        "group flex flex-col gap-2 rounded-large border border-border p-6 transition-colors duration-200 ease-out-expo hover:border-border-strong",
        isNext && "md:items-end md:text-right",
      )}
    >
      <span className="text-caption font-medium uppercase leading-[1.4] tracking-[0.06em] text-foreground-muted">
        {isNext ? "Next" : "Previous"}
      </span>
      <span className="inline-flex items-center gap-2 text-body-small font-semibold leading-[1.3] text-foreground transition-colors duration-200 ease-out-expo group-hover:text-brand-primary">
        {!isNext && (
          <span
            aria-hidden="true"
            className="transition-transform duration-200 ease-out-expo group-hover:-translate-x-1"
          >
            ←
          </span>
        )}
        <span>{caseStudy.title}</span>
        {isNext && (
          <span
            aria-hidden="true"
            className="transition-transform duration-200 ease-out-expo group-hover:translate-x-1"
          >
            →
          </span>
        )}
      </span>
    </Link>
  );
}

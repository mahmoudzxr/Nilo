"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/services";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type ServiceDeepDiveProps = {
  service: Service;
  /** Even sections sit on --background, odd sections on --background-secondary. */
  alternate: boolean;
};

export function ServiceDeepDive({ service, alternate }: ServiceDeepDiveProps) {
  const shouldReduceMotion = useReducedMotion();
  const headingId = `${service.slug}-heading`;

  // The blocks live in two columns and across nested rows, so the staggered
  // sequence (intro → why → how → capabilities → proof) is driven by explicit
  // per-block delays rather than container staggerChildren.
  const makeItem = (delay: number, duration = 0.6): Variants =>
    shouldReduceMotion
      ? {
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.15 } },
        }
      : {
          hidden: { opacity: 0, y: 24 },
          show: {
            opacity: 1,
            y: 0,
            transition: { duration, ease: EASE_OUT_EXPO, delay },
          },
        };

  const introVariants = makeItem(0, 0.65);
  const whyVariants = makeItem(0.08);
  const howVariants = makeItem(0.16);
  const capabilitiesVariants = makeItem(0.24);
  const proofVariants = makeItem(0.32);

  const viewport = { once: true, amount: 0.2 } as const;
  // Content panels stay white on every section for contrast on the alternating
  // --background-secondary bands.
  const panelClass =
    "rounded-medium border border-border bg-background p-6 md:p-8";

  return (
    <SectionContainer
      id={service.slug}
      aria-labelledby={headingId}
      contained={false}
      className={cn(
        "scroll-mt-24 px-0 py-20 lg:py-32",
        alternate ? "bg-background-secondary" : "bg-background",
      )}
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16"
          variants={{ hidden: {}, show: {} }}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {/* Intro column (sticky on desktop) */}
          <motion.div
            variants={introVariants}
            className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start"
          >
            <p className="text-caption font-semibold leading-[1.4] text-brand-primary">
              {service.index}
            </p>
            <h2
              id={headingId}
              className="mt-4 text-heading-2 font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
            >
              {service.title}
            </h2>
            <p className="mt-5 max-w-[42ch] text-body font-normal leading-[1.7] text-foreground-secondary">
              {service.summary}
            </p>
          </motion.div>

          {/* Content column */}
          <div className="flex flex-col gap-5 md:gap-6 lg:col-span-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              <motion.article variants={whyVariants} className={panelClass}>
                <h3 className="text-heading-4 font-bold leading-[1.1] text-foreground">
                  Why it matters
                </h3>
                <p className="mt-4 max-w-[68ch] text-body font-normal leading-[1.7] text-foreground-secondary">
                  {service.whyItMatters}
                </p>
              </motion.article>

              <motion.article variants={howVariants} className={panelClass}>
                <h3 className="text-heading-4 font-bold leading-[1.1] text-foreground">
                  How Nilo builds it
                </h3>
                <p className="mt-4 max-w-[68ch] text-body font-normal leading-[1.7] text-foreground-secondary">
                  {service.howNiloBuildsIt}
                </p>
              </motion.article>
            </div>

            <motion.article variants={capabilitiesVariants} className={panelClass}>
              <h3 className="text-heading-4 font-bold leading-[1.1] text-foreground">
                Capabilities
              </h3>
              <ul className="mt-5 grid list-none grid-cols-1 gap-x-8 gap-y-3 p-0 sm:grid-cols-2">
                {service.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex text-body-small font-medium leading-[1.4] text-foreground before:mt-[0.55em] before:mr-3 before:block before:size-1.5 before:shrink-0 before:rounded-pill before:bg-brand-primary before:content-['']"
                  >
                    {capability}
                  </li>
                ))}
              </ul>
            </motion.article>

            <motion.aside
              variants={proofVariants}
              aria-label="Built by Nilo proof point"
              className={cn(
                "rounded-medium border border-border border-l-2 border-l-brand-primary p-6 md:p-8",
                alternate ? "bg-background" : "bg-background-secondary",
              )}
            >
              <p className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.06em] text-brand-primary">
                Built by Nilo
              </p>
              <h3 className="mt-3 text-heading-4 font-bold leading-[1.1] text-foreground">
                {service.proof.projectName}
              </h3>
              <p className="mt-3 max-w-[68ch] text-body-small font-normal leading-[1.6] text-foreground-secondary">
                {service.proof.copy}
              </p>
              <Link
                href={`/work/${service.proof.slug}`}
                className="group mt-5 inline-flex items-center gap-2 text-body-small font-semibold leading-none text-foreground"
              >
                <span className="relative inline-block after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-brand-primary after:transition-[width] after:duration-200 after:ease-out-expo group-hover:after:w-full group-focus-visible:after:w-full">
                  View case study
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-out-expo motion-safe:group-hover:translate-x-1.5 motion-safe:group-focus-visible:translate-x-1.5"
                >
                  →
                </span>
              </Link>
            </motion.aside>
          </div>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

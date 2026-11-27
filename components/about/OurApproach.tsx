"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const pillars = [
  {
    index: "01",
    title: "Direct Collaboration",
    description:
      "You work directly with the engineers designing and building your product. No account managers, no layers of communication, no translation errors.",
  },
  {
    index: "02",
    title: "Working Code First",
    description:
      "We believe the best way to design software is to put functional prototypes in your hands early. Real interfaces explain more than any wireframe.",
  },
  {
    index: "03",
    title: "Long-Term Architecture",
    description:
      "We build systems with clean code, clear documentation, and standard frameworks. Your software is designed to grow and be maintained easily.",
  },
] as const;

export function OurApproach() {
  const shouldReduceMotion = useReducedMotion();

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

  return (
    <SectionContainer
      id="approach"
      aria-labelledby="approach-heading"
      contained={false}
      className="scroll-mt-24 bg-background-secondary px-0 py-20 lg:py-32"
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Intro column */}
          <motion.div
            variants={introVariants}
            className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start"
          >
            <p className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted">
              How We Work
            </p>
            <h2
              id="approach-heading"
              className="mt-4 text-heading-2 font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
            >
              Pragmatic. Direct. Proven.
            </h2>
            <p className="mt-5 max-w-[42ch] text-body font-normal leading-[1.7] text-foreground-secondary">
              We don&apos;t build slides or write theoretical reports. We build
              working software that solves specific problems.
            </p>
          </motion.div>

          {/* Pillars column */}
          <div className="flex flex-col lg:col-span-8">
            {pillars.map((pillar, index) => (
              <Fragment key={pillar.index}>
                {index > 0 ? <hr className="my-8 border-border md:my-10" /> : null}
                <motion.article variants={makeItem(0.08 + index * 0.08)}>
                  <p className="text-caption font-semibold leading-[1.4] text-brand-primary">
                    {pillar.index} / {pillar.title}
                  </p>
                  <h3 className="mt-3 text-heading-4 font-bold leading-[1.1] text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-[68ch] text-body font-normal leading-[1.7] text-foreground-secondary">
                    {pillar.description}
                  </p>
                </motion.article>
              </Fragment>
            ))}
          </div>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

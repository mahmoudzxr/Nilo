"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const values = [
  {
    title: "Integrity",
    description:
      "We are honest about what can be built, what it will take, and where the risks lie. We do not over-promise, and we do not hide technical debt.",
  },
  {
    title: "Simplicity",
    description:
      "The best solution is the simplest one that works. We avoid unnecessary complexity in code, architecture, and user experience.",
  },
  {
    title: "Ownership",
    description:
      "We treat your product as if it were our own. We take responsibility for performance, security, and long-term stability.",
  },
] as const;

export function OurValues() {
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
      id="values"
      aria-labelledby="values-heading"
      contained={false}
      className="scroll-mt-24 bg-background px-0 py-20 lg:py-32"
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
              Values
            </p>
            <h2
              id="values-heading"
              className="mt-4 text-heading-2 font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
            >
              What guides our work.
            </h2>
          </motion.div>

          {/* Value panels */}
          <div className="flex flex-col gap-5 md:gap-6 lg:col-span-8">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                variants={makeItem(0.08 + index * 0.08)}
                className="rounded-medium border border-border bg-background-secondary p-6 shadow-soft transition duration-200 ease-out-expo hover:border-brand-primary hover:shadow-medium motion-safe:hover:-translate-y-[3px] md:p-8"
              >
                <h3 className="text-heading-4 font-bold leading-[1.1] text-foreground">
                  {value.title}
                </h3>
                <p className="mt-4 max-w-[68ch] text-body font-normal leading-[1.7] text-foreground-secondary">
                  {value.description}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

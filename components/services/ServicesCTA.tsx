"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ServicesCTA() {
  const shouldReduceMotion = useReducedMotion();

  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
  };

  const item: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      aria-labelledby="services-cta-heading"
      contained={false}
      className="bg-background px-0 py-20 lg:py-32"
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        <motion.div
          className="mx-auto flex max-w-[768px] flex-col items-center rounded-xl border border-border bg-background-secondary px-6 py-16 text-center md:px-12 md:py-20"
          variants={group}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={item}
            className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-brand-primary"
          >
            Next Step
          </motion.p>
          <motion.h2
            id="services-cta-heading"
            variants={item}
            className="mt-5 text-[clamp(2rem,4vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          >
            Tell us what you need to build.
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-5 max-w-[60ch] text-body-large font-normal leading-[1.6] text-foreground-secondary"
          >
            We will help shape the system, choose the right architecture, and turn
            it into a product your business can use.
          </motion.p>
          <motion.div
            variants={item}
            className="mt-10 flex flex-col gap-3 min-[30rem]:flex-row min-[30rem]:gap-4"
          >
            <Button href="/contact">Start a Project</Button>
            <Button href="/work" variant="secondary">
              View Work
            </Button>
          </motion.div>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

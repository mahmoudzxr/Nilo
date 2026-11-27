"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function AboutHero() {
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
      aria-labelledby="about-hero-heading"
      contained={false}
      className="relative isolate overflow-hidden bg-background px-0 pb-16 pt-20 lg:pb-24 lg:pt-32"
    >
      {/* Faint geometric brand texture; dissolves into the plain background
          at the bottom so the section edge stays clean. */}
      <Image
        src="/bg/about-texture.webp"
        alt=""
        aria-hidden
        fill
        className="pointer-events-none -z-10 object-cover opacity-[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-background"
      />
      <PageContainer size="large" className="px-6 lg:px-8">
        <motion.div
          className="flex max-w-[768px] flex-col gap-5 md:gap-6"
          variants={group}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={item}
            className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
          >
            About Nilo
          </motion.p>
          <motion.h1
            id="about-hero-heading"
            variants={item}
            className="text-[clamp(2.625rem,5vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          >
            Building what matters.
          </motion.h1>
          <motion.p
            variants={item}
            className="max-w-[68ch] text-body-large font-normal leading-[1.7] text-foreground-secondary"
          >
            Nilo is a technology partner for businesses that need high-quality
            digital systems. We design, build, and deploy the software,
            automation, and infrastructure our clients rely on to operate daily.
          </motion.p>
          <motion.div
            variants={item}
            className="mt-2 flex flex-col gap-3 min-[30rem]:flex-row min-[30rem]:gap-4"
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

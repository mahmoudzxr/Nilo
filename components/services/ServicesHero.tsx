"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ServicesHero() {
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
      aria-labelledby="services-heading"
      contained={false}
      className="relative isolate overflow-hidden bg-background px-0 pb-16 pt-20 lg:pb-24 lg:pt-32"
    >
      {/* Floating brand accent on wide screens. The outer div owns the
          centering translate so the motion transform doesn't override it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[max(2rem,calc((100vw-88rem)/2))] top-1/2 hidden -translate-y-1/2 xl:block"
      >
        <motion.figure
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24, filter: "blur(8px)" }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          transition={{ delay: 0.35, duration: 0.9, ease: EASE_OUT_EXPO }}
          className="w-[19rem] overflow-hidden rounded-[24px] shadow-elevation-4 2xl:w-[22rem]"
        >
          <Image
            src="/bg/services-accent.webp"
            alt=""
            width={800}
            height={1200}
            className="h-auto w-full object-cover outline outline-1 -outline-offset-1 outline-black/10"
          />
        </motion.figure>
      </div>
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
            Services
          </motion.p>
          <motion.h1
            id="services-heading"
            variants={item}
            className="text-[clamp(2.625rem,5vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          >
            Built around your business.
          </motion.h1>
          <motion.p
            variants={item}
            className="max-w-[68ch] text-body-large font-normal leading-[1.7] text-foreground-secondary"
          >
            Nilo designs and builds the systems businesses need to operate,
            automate, monitor, and grow. From internal platforms to AI workflows,
            IoT systems, and modern web products.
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

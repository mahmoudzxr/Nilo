"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked depth: content lifts and fades as the hero leaves the
  // viewport; the ambient aurora drifts downward at a slower rate (parallax).
  // All ranges collapse to a no-op when reduced motion is requested.
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -64],
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.7],
    shouldReduceMotion ? [1, 1] : [1, 0],
  );
  const auroraY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 110],
  );

  const containerVariants: Variants = shouldReduceMotion
    ? {
        hidden: {},
        show: {},
      }
    : {
        hidden: {},
        show: {
          transition: {
            delayChildren: 0.1,
            staggerChildren: 0.14,
          },
        },
      };

  const itemVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: EASE_OUT_EXPO },
        },
      };

  const eyebrowVariants: Variants = shouldReduceMotion
    ? itemVariants
    : {
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: EASE_OUT_EXPO },
        },
      };

  const actionsVariants: Variants = shouldReduceMotion
    ? itemVariants
    : {
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: EASE_OUT_EXPO },
        },
      };

  const scrollCueVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { delay: 0.9, duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      aria-label="Nilo introduction"
      contained={false}
      className="relative isolate flex min-h-[100svh] overflow-hidden bg-background px-0 pb-16 pt-28 md:pb-20 md:pt-[8.5rem]"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        style={{ y: auroraY }}
      >
        <motion.span
          className="aurora-blob left-[-12%] top-[-8%] h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgb(16_185_145_/_16%)_0%,transparent_70%)]"
          animate={shouldReduceMotion ? undefined : { opacity: [0.7, 1, 0.7] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 9, ease: "easeInOut", repeat: Infinity }
          }
        />
        <motion.span
          className="aurora-blob right-[-14%] top-[22%] h-[30rem] w-[30rem] bg-[radial-gradient(circle,rgb(52_211_153_/_13%)_0%,transparent_70%)]"
          animate={shouldReduceMotion ? undefined : { opacity: [0.6, 0.9, 0.6] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 11, ease: "easeInOut", repeat: Infinity, delay: 1.2 }
          }
        />
      </motion.div>

      <PageContainer
        size="max"
        className="flex max-w-[72rem] flex-1 flex-col px-6 md:px-8"
      >
        <div ref={heroRef} className="flex w-full flex-1 flex-col">
          <motion.div
            className="mx-auto flex w-full max-w-[58rem] flex-1 flex-col items-center justify-center text-center"
            style={{ y: contentY, opacity: contentOpacity }}
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
          <motion.p
            className="text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
            variants={eyebrowVariants}
          >
            All-in-one technology partner
          </motion.p>

          <motion.h1
            className="mt-5 max-w-[12ch] text-[clamp(2.75rem,7vw+0.5rem,4.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-foreground"
            variants={itemVariants}
          >
            We build businesses.
          </motion.h1>

          <motion.p
            className="mx-auto mt-7 max-w-[34rem] text-[clamp(1.125rem,1.2vw+0.9rem,1.25rem)] font-normal leading-[1.6] tracking-normal text-foreground-secondary md:mt-8"
            variants={itemVariants}
          >
            Custom software, AI solutions, and digital experiences designed
            around your business.
          </motion.p>

          <motion.div
            className="mt-10 flex w-full flex-col items-center justify-center gap-6 min-[30rem]:w-auto min-[30rem]:flex-row md:mt-12"
            variants={actionsVariants}
          >
            <Button
              href="/contact"
              className="min-h-0 w-full px-7 py-3.5 text-body-small transition-[transform,box-shadow,background-color,scale] duration-200 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 min-[30rem]:w-auto"
            >
              Start a Project
            </Button>

            <Link
              href="/work"
              className="group inline-flex min-h-11 items-center justify-center gap-2 px-2 py-3.5 text-body-small font-medium leading-none text-foreground-secondary transition-colors duration-200 ease-out-expo hover:text-foreground"
            >
              <span>View Work</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 ease-out-expo group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </motion.div>
          </motion.div>
        </div>

        <motion.div
          aria-hidden="true"
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.8125rem] font-medium uppercase leading-none tracking-[0.06em] text-foreground-muted"
          variants={scrollCueVariants}
          initial="hidden"
          animate="show"
        >
          <span>Scroll</span>
          <motion.span
            className="h-8 w-px bg-border-strong"
            animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 2,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }
            }
          />
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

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
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { siteConfig } from "@/config/site";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ["start end", "end start"],
  });
  // The ambient glow drifts on scroll for cinematic depth (transform-only).
  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-48, 88],
  );

  const glowVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, scale: 0.9 },
        show: {
          opacity: 1,
          scale: 1,
          transition: { duration: 1.2, ease: EASE_OUT_EXPO },
        },
      };

  const groupVariants: Variants = shouldReduceMotion
    ? {
        hidden: {},
        show: {},
      }
    : {
        hidden: {},
        show: {
          transition: {
            delayChildren: 0.15,
            staggerChildren: 0.1,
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
        hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.65, ease: EASE_OUT_EXPO },
        },
      };

  const eyebrowVariants: Variants = shouldReduceMotion
    ? itemVariants
    : {
        hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  const headlineVariants: Variants = shouldReduceMotion
    ? itemVariants
    : {
        hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      id="final-cta"
      aria-labelledby="cta-heading"
      data-theme="dark"
      contained={false}
      className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_50%_0%,var(--background-dark-secondary)_0%,var(--background-dark)_46%,var(--background-dark)_100%)] px-0 py-24 md:py-40"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgb(16_185_145_/_25%),transparent)]"
      />

      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-[26rem] w-[min(56rem,120vw)] rounded-full blur-2xl"
        style={{ x: "-50%", y: glowY }}
        variants={glowVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.div
          className="size-full rounded-full bg-[radial-gradient(circle,rgb(16_185_145_/_14%)_0%,transparent_68%)]"
          animate={shouldReduceMotion ? undefined : { opacity: [1, 0.85, 1] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 6, ease: "easeInOut", repeat: Infinity }
          }
        />
      </motion.div>

      <PageContainer size="small" className="relative z-10 max-w-[48rem] px-6 md:px-8">
        <motion.div
          ref={contentRef}
          className="mx-auto flex flex-col items-center text-center"
          variants={groupVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.p
            variants={eyebrowVariants}
            className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-brand-primary"
          >
            Let&apos;s build
          </motion.p>

          <motion.h2
            id="cta-heading"
            variants={headlineVariants}
            className="mt-5 text-[clamp(2.25rem,5vw,var(--text-display))] font-bold leading-[1.1] tracking-[-0.02em] text-white md:mt-6"
          >
            Ready to build something remarkable?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mt-5 text-body-large font-normal leading-[1.5] text-white/70 md:mt-6"
          >
            Let&apos;s discuss your next project.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex w-full flex-col items-center justify-center gap-4 min-[30rem]:w-auto min-[30rem]:flex-row min-[30rem]:gap-6 md:mt-12"
          >
            <MagneticButton className="w-full min-[30rem]:w-auto">
              <Link
                href="/contact"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-pill bg-brand-primary px-8 py-4 text-body-small font-semibold leading-none text-background-dark shadow-[0_8px_24px_rgb(16_185_145_/_20%)] transition-[background-color,box-shadow,scale] duration-200 ease-out-expo hover:bg-brand-hover hover:shadow-[0_12px_32px_rgb(16_185_145_/_30%)] active:scale-[0.96]"
              >
                Start a Project
              </Link>
            </MagneticButton>

            <Link
              href={siteConfig.whatsappUrl}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-pill border border-white/20 bg-transparent px-7 py-4 text-body-small font-medium leading-none text-white/85 transition-[background-color,border-color,color] duration-200 ease-out-expo hover:border-white/45 hover:bg-white/[0.06] hover:text-white min-[30rem]:w-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </Link>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-body-small font-normal leading-[1.6] text-white/55 md:mt-7"
          >
            or email us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="underline decoration-white/25 underline-offset-4 transition-[color,text-decoration-color] duration-200 ease-out-expo hover:text-white/85 hover:decoration-white/85"
            >
              {siteConfig.email}
            </a>
          </motion.p>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

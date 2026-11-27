"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { siteConfig } from "@/config/site";
import { ContactForm } from "./ContactForm";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  // Left column orchestrates a staggered reveal of its children
  // (eyebrow -> H1 -> subtext -> direct links).
  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
  };

  const item: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.1 } } }
    : {
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT_EXPO },
        },
      };

  // The form panel rises as a single unified group to avoid field-by-field jitter.
  const formContainer: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.1 } } }
    : {
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      aria-labelledby="contact-hero-heading"
      contained={false}
      className="bg-background px-0 pb-16 pt-20 lg:pb-24 lg:pt-32"
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
          initial="hidden"
          animate="show"
        >
          {/* Left column: copy + direct contact channels */}
          <motion.div variants={group} className="lg:col-span-5">
            <motion.p
              variants={item}
              className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
            >
              Contact
            </motion.p>
            <motion.h1
              id="contact-hero-heading"
              variants={item}
              className="mt-4 text-[clamp(2.625rem,5vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
            >
              Let&apos;s discuss your project.
            </motion.h1>
            <motion.p
              variants={item}
              className="mt-5 max-w-[44ch] text-body-large font-normal leading-[1.7] text-foreground-secondary"
            >
              Tell us what you need to build, or reach out directly.
            </motion.p>

            <motion.div variants={item} className="mt-10">
              <p className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted">
                Or reach us directly
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex w-fit items-center gap-3 text-body font-medium text-foreground transition-colors duration-200 hover:text-brand-primary"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-pill border border-border bg-background-secondary text-foreground-secondary transition-colors duration-200 group-hover:border-brand-primary group-hover:text-brand-primary"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-3 text-body font-medium text-foreground transition-colors duration-200 hover:text-brand-primary"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-pill border border-border bg-background-secondary text-foreground-secondary transition-colors duration-200 group-hover:border-brand-primary group-hover:text-brand-primary"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-4-1L3 20l1-5.5a8.5 8.5 0 0 1-1-4A8.38 8.38 0 0 1 11.5 2 8.5 8.5 0 0 1 21 11.5Z" />
                    </svg>
                  </span>
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column: interactive form */}
          <motion.div variants={formContainer} className="lg:col-span-7">
            <ContactForm />
          </motion.div>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { ServiceIndexCard } from "@/components/services/ServiceIndexCard";
import { services } from "@/lib/services";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ServiceIndex() {
  const shouldReduceMotion = useReducedMotion();

  const headerGroup: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
  };

  const headerItem: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EASE_OUT_EXPO },
        },
      };

  const gridGroup: Variants = {
    hidden: {},
    show: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.1,
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const cardItem: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.15 } } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      aria-labelledby="service-index-heading"
      contained={false}
      className="bg-background px-0 py-20 lg:py-32"
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.header
            className="lg:col-span-5"
            variants={headerGroup}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.p
              variants={headerItem}
              className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
            >
              What We Build
            </motion.p>
            <motion.h2
              id="service-index-heading"
              variants={headerItem}
              className="mt-4 text-heading-2 font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
            >
              Four ways we help.
            </motion.h2>
            <motion.p
              variants={headerItem}
              className="mt-5 max-w-[46ch] text-body font-normal leading-[1.7] text-foreground-secondary"
            >
              Each service connects strategy, design, engineering, deployment, and
              long-term product thinking.
            </motion.p>
          </motion.header>

          <motion.ul
            className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:col-span-7 md:gap-6"
            variants={gridGroup}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            {services.map((service) => (
              <ServiceIndexCard
                key={service.slug}
                service={service}
                variants={cardItem}
              />
            ))}
          </motion.ul>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}

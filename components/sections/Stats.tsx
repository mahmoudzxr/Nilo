"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

const stats: Stat[] = [
  { value: 5, suffix: "+", label: "Products in Production" },
  { value: 3, suffix: "", label: "Industries Served" },
  { value: 100, suffix: "%", label: "Custom Code" },
];

function CountUp({ stat, started }: { stat: Stat; started: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const rounded = useTransform(count, (value) => Math.round(value));

  useEffect(() => {
    if (!started || shouldReduceMotion) return;
    const controls = animate(count, stat.value, {
      duration: 1.8,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [started, shouldReduceMotion, count, stat.value]);

  return (
    <span className="tabular-nums">
      {shouldReduceMotion ? (
        stat.value
      ) : (
        <motion.span>{rounded}</motion.span>
      )}
      {stat.suffix}
    </span>
  );
}

export function Stats() {
  const shouldReduceMotion = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const inView = useInView(listRef, { once: true, amount: 0.4 });

  const gridGroup: Variants = shouldReduceMotion
    ? { hidden: {}, show: {} }
    : {
        hidden: {},
        show: {
          transition: { staggerChildren: 0.12 },
        },
      };

  const statItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      id="stats"
      aria-label="Nilo in numbers"
      data-theme="dark"
      contained={false}
      className="relative isolate overflow-hidden bg-background-dark px-0 py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgb(16_185_145_/_25%),transparent)]"
      />

      <PageContainer size="max" className="max-w-[72rem] px-6 md:px-8">
        <motion.ul
          ref={listRef}
          className="grid list-none grid-cols-1 gap-10 p-0 text-center sm:grid-cols-3 sm:gap-6"
          variants={gridGroup}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {stats.map((stat) => (
            <motion.li key={stat.label} variants={statItem}>
              <p className="text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-none tracking-[-0.02em] text-white">
                <CountUp stat={stat} started={inView} />
              </p>
              <p className="mt-3 text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-white/50">
                {stat.label}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </PageContainer>
    </SectionContainer>
  );
}

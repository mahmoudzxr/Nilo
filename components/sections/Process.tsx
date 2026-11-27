"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SplitText } from "@/components/ui/SplitText";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type ProcessStep = {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
};

const steps: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    description:
      "We start by understanding your business — how it works, where the friction is, and what success looks like.",
    deliverables: [
      "Goals & requirements",
      "Scope & timeline",
      "Technical approach",
    ],
  },
  {
    index: "02",
    title: "Collaborative Design",
    description:
      "We shape the solution together — structure, flows, and interface — so the build is aligned before a line of code.",
    deliverables: [
      "User flows & structure",
      "UI design & prototype",
      "Architecture plan",
    ],
  },
  {
    index: "03",
    title: "Implementation & Testing",
    description:
      "We build in focused iterations and test as we go, keeping you in the loop at every milestone.",
    deliverables: [
      "Iterative development",
      "Quality & testing",
      "Progress reviews",
    ],
  },
  {
    index: "04",
    title: "Deployment & Hand-off",
    description:
      "We ship to production and hand over a system you fully own — documented and ready to scale.",
    deliverables: [
      "Production deployment",
      "Documentation",
      "Support & handover",
    ],
  },
];

export function Process() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  // Scroll-linked progress: the connecting line fills as the timeline travels
  // through the viewport. Reduced motion keeps it fully drawn (no animation).
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const rawProgress = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0, 1],
  );
  const lineProgress = useSpring(rawProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  const headerGroup: Variants = shouldReduceMotion
    ? {
        hidden: {},
        show: {},
      }
    : {
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      };

  const headerItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: EASE_OUT_EXPO },
        },
      };

  const timelineGroup: Variants = shouldReduceMotion
    ? {
        hidden: {},
        show: {},
      }
    : {
        hidden: {},
        show: {
          transition: {
            delayChildren: 0.25,
            staggerChildren: 0.15,
          },
        },
      };

  const stepItem: Variants = shouldReduceMotion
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
          transition: { duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  const nodeDotVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        show: { opacity: 1 },
      }
    : {
        hidden: { scale: 0 },
        show: {
          scale: 1,
          transition: { duration: 0.4, ease: EASE_OUT_EXPO },
        },
      };

  const footnoteVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { delay: 0.8, duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      id="process"
      aria-labelledby="process-heading"
      contained={false}
      className="bg-background px-0 py-20 md:py-32"
    >
      <PageContainer size="max" className="max-w-[72rem] px-6 md:px-8">
        <motion.header
          className="mx-auto max-w-[36rem] text-center"
          variants={headerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={headerItem}
            className="text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
          >
            Process
          </motion.p>
          <SplitText
            as="h2"
            id="process-heading"
            text="From idea to impact."
            className="mt-4 text-[clamp(1.875rem,4vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          />
          <motion.p
            variants={headerItem}
            className="mt-5 text-body font-normal leading-[1.6] text-foreground-secondary"
          >
            We partner with businesses from discovery to deployment.
          </motion.p>
        </motion.header>

        <motion.div
          ref={timelineRef}
          className={[
            "relative mt-12 md:mt-[4.5rem]",
            "before:absolute before:left-[7px] before:top-2 before:bottom-[calc(2.5rem_+_8px)] before:w-0.5 before:bg-border md:before:hidden",
            "lg:before:block lg:before:left-[calc((100%_-_6rem)/8)] lg:before:right-[calc((100%_-_6rem)/8)] lg:before:top-2 lg:before:bottom-auto lg:before:h-0.5 lg:before:w-auto",
          ].join(" ")}
        >
          <motion.span
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-[calc(2.5rem_+_8px)] w-0.5 origin-top bg-brand-primary md:hidden"
            style={{ scaleY: lineProgress }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute top-2 left-[calc((100%_-_6rem)/8)] right-[calc((100%_-_6rem)/8)] hidden h-0.5 origin-left bg-brand-primary lg:block"
            style={{ scaleX: lineProgress }}
          />

          <motion.ol
            aria-label="How we work"
            className="relative grid list-none grid-cols-1 gap-10 p-0 md:grid-cols-2 md:gap-8 lg:grid-cols-4"
            variants={timelineGroup}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {steps.map((step) => (
              <motion.li
                key={step.index}
                variants={stepItem}
                tabIndex={0}
                className="group relative grid grid-cols-[1rem_1fr] gap-x-5 md:block"
              >
                <div
                aria-hidden="true"
                  className="relative z-10 flex size-4 items-center justify-center rounded-pill bg-background shadow-[0_0_0_1px_var(--border-strong)] transition-shadow duration-[250ms] ease-out-expo group-hover:shadow-[0_0_0_1px_var(--border-strong),0_0_0_4px_rgb(16_185_145_/_12%)] group-focus-within:shadow-[0_0_0_1px_var(--border-strong),0_0_0_4px_rgb(16_185_145_/_12%)] md:mx-auto"
                >
                  <motion.span variants={nodeDotVariants} className="block size-1.5">
                    <span className="block size-full rounded-pill bg-border-strong transition-[background-color,transform] duration-[250ms] ease-out-expo group-hover:scale-[1.333] group-hover:bg-brand-primary group-focus-within:scale-[1.333] group-focus-within:bg-brand-primary" />
                  </motion.span>
                </div>

                <div className="min-w-0 md:mt-5">
                  <span className="block text-caption font-semibold leading-[1.4] text-brand-primary transition-colors duration-200 ease-out-expo group-hover:text-brand-hover group-focus-within:text-brand-hover">
                    {step.index}
                  </span>

                  <h3 className="mt-2 text-heading-4 font-bold leading-[1.1] text-foreground md:mt-2.5">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-body-small font-normal leading-[1.55] text-foreground-secondary md:mt-3">
                    {step.description}
                  </p>

                  <ul className="mt-4 flex list-none flex-col gap-2 p-0 md:mt-5 md:gap-2.5">
                    {step.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex text-caption font-medium leading-[1.5] text-foreground-muted before:mt-[0.58em] before:mr-3 before:block before:size-1 before:shrink-0 before:rounded-pill before:bg-brand-primary before:transition-colors before:duration-200 before:content-[''] group-hover:before:bg-brand-hover group-focus-within:before:bg-brand-hover"
                      >
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </motion.div>

        <motion.p
          className="mt-10 text-center text-body font-medium leading-[1.6] text-foreground-muted md:mt-14"
          variants={footnoteVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          One partner, start to finish.
        </motion.p>
      </PageContainer>
    </SectionContainer>
  );
}

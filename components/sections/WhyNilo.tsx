"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SplitText } from "@/components/ui/SplitText";
import { useTilt } from "@/hooks/useScrollMotion";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type ValuePillar = {
  title: string;
  description: string;
  proof: string;
};

const pillars: ValuePillar[] = [
  {
    title: "Real code, clean architecture",
    description:
      "Every product is written by hand on solid foundations — no page builders, no bloated templates. Code you can read, extend, and own.",
    proof:
      "Built on Django, React & TypeScript — the same production stack behind every Nilo project.",
  },
  {
    title: "A direct line to your developers",
    description:
      "You talk to the people writing your code — not an account manager relaying messages. Decisions happen fast, in plain language.",
    proof:
      "One partner from discovery to deployment — the same team end to end.",
  },
  {
    title: "Secure by design, clear on price",
    description:
      "Security and privacy are built in from day one — including fully on-premise when your data can't leave the building. Pricing is agreed up front, with no surprises.",
    proof:
      "Role-based access, audit logging, and private on-premise deployment — already shipped.",
  },
];

function WhyNiloCard({ pillar }: { pillar: ValuePillar }) {
  const shouldReduceMotion = useReducedMotion();
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt({
    max: 4,
  });

  const cardItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: EASE_OUT_EXPO },
        },
      };

  const proofItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.2, ease: EASE_OUT_EXPO },
        },
      }
    : {
        hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { delay: 0.85, duration: 0.5, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <motion.li
      tabIndex={0}
      variants={cardItem}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cn(
        "group flex h-full flex-col rounded-large border border-border bg-background p-7 outline-offset-4 transition-[border-color,box-shadow] duration-300 ease-out-expo md:p-10",
        "hover:border-[rgb(16_185_145_/_50%)] hover:shadow-elevation-3 focus-within:border-[rgb(16_185_145_/_50%)] focus-within:shadow-elevation-3 focus-visible:border-[rgb(16_185_145_/_50%)] focus-visible:shadow-elevation-3",
      )}
    >
      <div className="flex flex-1 flex-col">
        <h3 className="text-heading-4 font-bold leading-[1.2] text-foreground">
          {pillar.title}
        </h3>

        <p className="mt-3.5 text-body-small font-normal leading-[1.55] text-foreground-secondary md:mt-4">
          {pillar.description}
        </p>
      </div>

      <hr
        aria-hidden="true"
        className="mt-6 h-px w-full border-0 bg-border transition-colors duration-0 motion-safe:duration-[350ms] motion-safe:ease-out-expo group-hover:bg-brand-primary group-focus-within:bg-brand-primary group-focus-visible:bg-brand-primary md:mt-7"
      />

      <motion.p
        variants={proofItem}
        className="mt-5 text-body-small font-semibold leading-[1.55] text-foreground md:mt-6"
      >
        <span className="mb-2 block text-[0.75rem] font-semibold uppercase leading-[1.4] tracking-[0.06em] text-brand-primary transition-colors duration-0 motion-safe:duration-200 motion-safe:ease-out-expo group-hover:text-brand-hover group-focus-within:text-brand-hover group-focus-visible:text-brand-hover">
          What that looks like
        </span>
        {pillar.proof}
      </motion.p>
    </motion.li>
  );
}

export function WhyNilo() {
  const shouldReduceMotion = useReducedMotion();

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

  const gridGroup: Variants = shouldReduceMotion
    ? {
        hidden: {},
        show: {},
      }
    : {
        hidden: {},
        show: {
          transition: {
            delayChildren: 0.15,
            staggerChildren: 0.12,
          },
        },
      };

  return (
    <SectionContainer
      id="why-nilo"
      aria-labelledby="why-heading"
      contained={false}
      className="bg-background px-0 py-20 md:py-32"
    >
      <PageContainer size="max" className="max-w-[72rem] px-6 md:px-8">
        <motion.header
          className="mx-auto max-w-[40rem] text-center"
          variants={headerGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={headerItem}
            className="text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted"
          >
            Why Nilo
          </motion.p>
          <SplitText
            as="h2"
            id="why-heading"
            text="Built properly. Built to last."
            className="mt-4 text-[clamp(1.875rem,4vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
          />
          <motion.p
            variants={headerItem}
            className="mt-5 text-body font-normal leading-[1.6] text-foreground-secondary"
          >
            No page builders, no black boxes, no surprises — just clean software
            and a direct line to the people building it.
          </motion.p>
        </motion.header>

        <motion.ul
          className="mt-12 grid list-none grid-cols-1 items-stretch gap-5 p-0 md:mt-16 md:gap-6 lg:grid-cols-3"
          variants={gridGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {pillars.map((pillar) => (
            <WhyNiloCard key={pillar.title} pillar={pillar} />
          ))}
        </motion.ul>
      </PageContainer>
    </SectionContainer>
  );
}

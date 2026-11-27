"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SplitText } from "@/components/ui/SplitText";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type Skill = {
  id: string;
  /** First word — sits before the reveal tile. */
  lead: string;
  /** Second word — sits after the reveal tile. */
  trail: string;
  image: string;
};

// Each skill is a clean two-word phrase so the image can split the words.
const skills: Skill[] = [
  { id: "creative-direction", lead: "Creative", trail: "Direction", image: "/skills/creative-direction-v2.png" },
  { id: "uiux-design", lead: "UI/UX", trail: "Design", image: "/skills/uiux-design-v2.png" },
  { id: "ai-automation", lead: "AI", trail: "Automation", image: "/skills/ai-automation-v2.png" },
  { id: "web-engineering", lead: "Web", trail: "Engineering", image: "/skills/web-engineering-v2.png" },
  { id: "motion-design", lead: "Motion", trail: "Design", image: "/skills/motion-design-v2.png" },
  { id: "digital-strategy", lead: "Digital", trail: "Strategy", image: "/skills/digital-strategy-v2.png" },
];

function SkillRow({ skill }: { skill: Skill }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);
  const isActive = shouldReduceMotion || active;

  // A row is "active" while it sits inside the middle band of the viewport.
  // Shrinking the observer root to a centre strip (rootMargin) means the tile
  // opens as the row scrolls through the centre and closes as it leaves — the
  // band sweeps the list top→bottom as you scroll, so ~1–2 rows glow at once.
  useEffect(() => {
    if (shouldReduceMotion) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "-38% 0px -38% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  return (
    <li
      ref={ref}
      aria-label={`${skill.lead} ${skill.trail}`}
      data-active={isActive ? "true" : "false"}
      className="flex items-center justify-center gap-[0.12em] text-center text-[clamp(1.5rem,6.2vw,5rem)] font-semibold leading-[1.02] tracking-[-0.02em]"
    >
      <span className="skill-word">{skill.lead}</span>
      <span className="skill-media" aria-hidden="true">
        <Image
          src={skill.image}
          alt=""
          fill
          sizes="140px"
          className="object-cover"
        />
      </span>
      <span className="skill-word">{skill.trail}</span>
    </li>
  );
}

export function CoreSkills() {
  const shouldReduceMotion = useReducedMotion();

  const captionGroup: Variants = shouldReduceMotion
    ? { hidden: {}, show: {} }
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.12 } },
      };

  const captionItem: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.2, ease: EASE_OUT_EXPO } },
      }
    : {
        hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.6, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <SectionContainer
      id="core-skills"
      aria-labelledby="core-skills-heading"
      data-theme="dark"
      contained={false}
      className="relative isolate overflow-hidden bg-background-dark px-0 py-24 md:py-36"
    >
      {/* Emerald hairline seam — same top divider the dark Stats section uses. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,rgb(16_185_145_/_25%),transparent)]"
      />
      {/* Soft brand aurora behind the list for depth. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(16_185_145_/_9%),transparent_68%)] blur-3xl"
      />

      <PageContainer size="max" className="max-w-[80rem] px-6 md:px-8">
        <SplitText
          as="h2"
          id="core-skills-heading"
          text="Our Core Skills"
          className="text-center text-[clamp(2.5rem,9vw,6.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.02em] !text-white"
        />

        <ul className="mx-auto mt-16 flex max-w-[64rem] list-none flex-col items-center gap-[clamp(1.5rem,6vh,4rem)] p-0 md:mt-24">
          {skills.map((skill) => (
            <SkillRow key={skill.id} skill={skill} />
          ))}
        </ul>

        <motion.div
          className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mt-28"
          variants={captionGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.p
            variants={captionItem}
            className="max-w-[24ch] text-caption font-medium uppercase leading-[1.5] tracking-[0.06em] text-white/45"
          >
            Custom software, AI, and digital experiences engineered around your
            business.
          </motion.p>
          <motion.p
            variants={captionItem}
            className="max-w-[24ch] text-caption font-medium uppercase leading-[1.5] tracking-[0.06em] text-white/45 sm:text-right"
          >
            One partner across the whole stack — from first idea to shipped
            product.
          </motion.p>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

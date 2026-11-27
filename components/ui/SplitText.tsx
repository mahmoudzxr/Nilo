"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type SplitTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  id?: string;
  className?: string;
  /** Initial delay in seconds before the first word starts. */
  delay?: number;
  /** Delay between words in seconds. */
  stagger?: number;
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: EASE_OUT_EXPO },
  },
};

/**
 * Splits a heading into words and reveals them with a staggered
 * blur/lift when scrolled into view. Screen readers get the intact
 * string via aria-label; reduced motion renders plain text.
 */
export function SplitText({
  text,
  as: Tag = "h2",
  id,
  className,
  delay = 0.08,
  stagger = 0.06,
}: SplitTextProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className} aria-label={text}>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        variants={{
          hidden: {},
          show: {
            transition: { delayChildren: delay, staggerChildren: stagger },
          },
        }}
      >
        {text.split(" ").map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            variants={wordVariants}
            className="inline-block [&:not(:last-child)]:mr-[0.25em]"
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}

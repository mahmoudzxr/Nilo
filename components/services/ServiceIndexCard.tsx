"use client";

import { motion, type Variants } from "framer-motion";
import type { Service } from "@/lib/services";

type ServiceIndexCardProps = {
  service: Service;
  variants: Variants;
};

// Summary card that links to its deep-dive anchor. Hover/focus state (lift,
// border tint, arrow nudge) is CSS-only and gated behind `motion-safe`.
export function ServiceIndexCard({ service, variants }: ServiceIndexCardProps) {
  return (
    <motion.li variants={variants} className="h-full">
      <a
        href={`#${service.slug}`}
        className="group flex h-full min-h-11 flex-col rounded-medium border border-border bg-background p-6 transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out-expo hover:border-[color-mix(in_srgb,var(--brand-primary)_45%,var(--border))] hover:bg-background-secondary hover:shadow-soft focus-visible:border-[color-mix(in_srgb,var(--brand-primary)_45%,var(--border))] focus-visible:bg-background-secondary motion-safe:hover:-translate-y-[3px] motion-safe:focus-visible:-translate-y-[3px] motion-safe:active:-translate-y-px md:p-8"
      >
        <span
          aria-hidden="true"
          className="text-caption font-semibold leading-[1.4] text-brand-primary transition-colors duration-200 ease-out-expo group-hover:text-brand-hover"
        >
          {service.index}
        </span>
        <h3 className="mt-4 text-heading-4 font-bold leading-[1.1] text-foreground">
          {service.title}
        </h3>
        <p className="mt-2.5 text-body-small font-normal leading-[1.6] text-foreground-secondary">
          {service.shortLine}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-body-small font-semibold leading-none text-foreground">
          <span>Explore</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 ease-out-expo motion-safe:group-hover:translate-x-1.5 motion-safe:group-focus-visible:translate-x-1.5"
          >
            →
          </span>
        </span>
      </a>
    </motion.li>
  );
}

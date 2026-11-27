"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionContainer } from "@/components/layout/SectionContainer";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const categories = [
  {
    title: "Web & Applications",
    description:
      "Fast, accessible interfaces and the application layer behind them.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Django",
      "Node.js",
    ],
  },
  {
    title: "Systems & IoT",
    description:
      "Firmware, device communication, and the services that connect hardware to the cloud.",
    technologies: ["Python", "C/C++", "MQTT", "ESP32", "Django REST Framework"],
  },
  {
    title: "Infrastructure & Operations",
    description:
      "Deployment, networking, and data platforms built to run reliably in production.",
    technologies: ["Docker", "Nginx", "AWS", "Tailscale", "Linux", "PostgreSQL"],
  },
] as const;

export function TechStack() {
  const shouldReduceMotion = useReducedMotion();

  const makeItem = (delay: number, duration = 0.6): Variants =>
    shouldReduceMotion
      ? {
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.15 } },
        }
      : {
          hidden: { opacity: 0, y: 24 },
          show: {
            opacity: 1,
            y: 0,
            transition: { duration, ease: EASE_OUT_EXPO, delay },
          },
        };

  const introVariants = makeItem(0, 0.65);

  return (
    <SectionContainer
      id="technologies"
      aria-labelledby="tech-heading"
      contained={false}
      className="scroll-mt-24 bg-background-secondary px-0 py-20 lg:py-32"
    >
      <PageContainer size="large" className="px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Intro column */}
          <motion.div
            variants={introVariants}
            className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start"
          >
            <p className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted">
              Our Stack
            </p>
            <h2
              id="tech-heading"
              className="mt-4 text-heading-2 font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
            >
              Built on solid foundations.
            </h2>
            <p className="mt-5 max-w-[42ch] text-body font-normal leading-[1.7] text-foreground-secondary">
              We choose stable, modern, and well-supported technologies to build
              systems that last.
            </p>
          </motion.div>

          {/* Category rows */}
          <div className="flex flex-col lg:col-span-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                variants={makeItem(0.08 + index * 0.08)}
                className="grid grid-cols-1 gap-4 border-t border-border py-8 first:pt-0 md:grid-cols-12 md:gap-8 lg:py-10"
              >
                <h3 className="text-heading-4 font-bold leading-[1.1] text-foreground md:col-span-4">
                  {category.title}
                </h3>
                <div className="md:col-span-8">
                  <p className="max-w-[60ch] text-body-small font-normal leading-[1.6] text-foreground-secondary">
                    {category.description}
                  </p>
                  <ul className="mt-5 flex list-none flex-wrap gap-2 p-0">
                    {category.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-pill border border-border bg-background px-3 py-1.5 text-caption font-medium leading-none text-foreground"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageContainer>
    </SectionContainer>
  );
}

"use client";

import Marquee from "react-fast-marquee";

// Two counter-scrolling rows on the dark brand navy — a kinetic breather
// between the 3D hero and the work directory. Decorative only (the same
// facts live in Capabilities/WhyNilo), hence aria-hidden.

const techItems = [
  "Custom Software",
  "AI & Automation",
  "IoT Systems",
  "Web Platforms",
  "Django",
  "React",
  "TypeScript",
  "PostgreSQL",
  "Docker",
  "Next.js",
  "WebSockets",
  "Machine Learning",
  "Redis",
  "ESP32",
  "MQTT",
];

const agencyItems = [
  "Enterprise Grade",
  "Clean Architecture",
  "No Page Builders",
  "Role-based Access",
  "Real-time Systems",
  "On-premise Deployment",
  "End-to-End Delivery",
  "Direct Developer Line",
];

export function TechMarquee() {
  return (
    <section
      aria-hidden="true"
      className="overflow-hidden border-y border-white/5 bg-background-dark py-8"
    >
      <Marquee gradient={false} speed={35} autoFill className="mb-3">
        {techItems.map((item) => (
          <span
            key={item}
            className="mx-8 text-caption font-semibold uppercase leading-none tracking-[0.1em] text-white/40"
          >
            {item}
            <span className="ml-8 text-brand-primary">·</span>
          </span>
        ))}
      </Marquee>
      <Marquee gradient={false} speed={28} direction="right" autoFill>
        {agencyItems.map((item) => (
          <span
            key={item}
            className="mx-8 text-caption font-medium uppercase leading-none tracking-[0.1em] text-white/25"
          >
            {item}
            <span className="ml-8 text-brand-primary/50">·</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

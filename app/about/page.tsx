import type { Metadata } from "next";
import {
  AboutCTA,
  AboutHero,
  OurApproach,
  OurValues,
  TechStack,
} from "@/components/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nilo is a direct, pragmatic engineering partner. We design, build, and deploy the software, automation, and infrastructure businesses rely on to operate every day.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About | Nilo",
    description:
      "How Nilo works: direct collaboration, working code first, and long-term architecture — engineering that respects your business.",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurApproach />
      <OurValues />
      <TechStack />
      <AboutCTA />
    </>
  );
}

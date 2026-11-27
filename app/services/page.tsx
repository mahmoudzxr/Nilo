import type { Metadata } from "next";
import { ServiceDeepDive } from "@/components/services/ServiceDeepDive";
import { ServiceIndex } from "@/components/services/ServiceIndex";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { ServicesHero } from "@/components/services/ServicesHero";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Nilo designs and builds the systems businesses need to operate, automate, monitor, and grow — custom software, AI workflows, IoT systems, and modern web products.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Services | Nilo",
    description:
      "Custom software, AI & automation, infrastructure & IoT, and modern web platforms — built around the way your business operates.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceIndex />
      {services.map((service, index) => (
        <ServiceDeepDive
          key={service.slug}
          service={service}
          alternate={index % 2 === 1}
        />
      ))}
      <ServicesCTA />
    </>
  );
}

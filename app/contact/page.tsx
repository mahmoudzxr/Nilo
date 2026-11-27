import type { Metadata } from "next";
import { ContactSection } from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a direct, consultative conversation with Nilo. Tell us what you need to build, or reach us by email or WhatsApp — you'll talk to the engineers who do the work.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact | Nilo",
    description:
      "Let's discuss your project. Reach out about custom software, AI workflows, IoT systems, or modern web products.",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}

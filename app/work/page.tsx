import type { Metadata } from "next";
import { WorkDirectory } from "@/components/work/WorkDirectory";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A focused archive of products Nilo has designed and developed across business software, restaurant operations, workforce intelligence, and IoT.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    type: "website",
    url: "/work",
    title: "Work | Nilo",
    description:
      "Real systems Nilo has built end to end across enterprise software, web, and IoT.",
  },
};

export default function WorkPage() {
  return <WorkDirectory />;
}

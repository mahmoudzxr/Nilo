import type { Metadata } from "next";
import { PipelineExperience } from "@/components/three/PipelineExperience";

/**
 * Internal preview route for the Idea→Shipped 3D hero (Phase 1 scaffold).
 * Not linked in navigation. Scroll to fly through the pipeline.
 * Fold into the homepage hero in Phase 3.
 */
export const metadata: Metadata = {
  title: "Lab — Idea to Shipped",
  robots: { index: false, follow: false },
};

export default function LabPage() {
  return (
    <main>
      <PipelineExperience />
    </main>
  );
}

import { PageTransition } from "@/components/layout/PageTransition";

// A `template.tsx` re-mounts on every navigation, so this runs the route-entry
// transition each time the user lands on /work or any /work/[slug], and when
// moving between case studies via the prev/next links. Per-item exit
// animations on the directory list are handled inside WorkDirectory.
export default function WorkTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}

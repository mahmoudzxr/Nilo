import { PageTransition } from "@/components/layout/PageTransition";

// Route-entry page transition for /about (see PageTransition).
export default function AboutTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}

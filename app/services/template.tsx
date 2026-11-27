import { PageTransition } from "@/components/layout/PageTransition";

// Route-entry page transition for /services (see PageTransition).
export default function ServicesTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}

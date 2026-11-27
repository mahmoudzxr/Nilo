import { PageTransition } from "@/components/layout/PageTransition";

// Route-entry page transition for /contact (see PageTransition).
export default function ContactTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}

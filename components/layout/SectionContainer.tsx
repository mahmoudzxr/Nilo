import { type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { PageContainer } from "./PageContainer";

type SectionContainerProps = ComponentPropsWithoutRef<"section"> & {
  containerSize?: "small" | "medium" | "large" | "max";
  contained?: boolean;
};

export function SectionContainer({
  children,
  className,
  containerSize = "large",
  contained = true,
  ...props
}: SectionContainerProps) {
  return (
    <section className={cn("py-20 lg:py-32", className)} {...props}>
      {contained ? (
        <PageContainer size={containerSize}>{children}</PageContainer>
      ) : (
        children
      )}
    </section>
  );
}

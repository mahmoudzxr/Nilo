import { type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type PageContainerProps = ComponentPropsWithoutRef<"div"> & {
  size?: "small" | "medium" | "large" | "max";
};

const sizes = {
  small: "max-w-[768px]",
  medium: "max-w-[1024px]",
  large: "max-w-[1280px]",
  max: "max-w-[1440px]",
};

export function PageContainer({
  className,
  size = "large",
  ...props
}: PageContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)}
      {...props}
    />
  );
}

import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/lib/work";

// Status is conveyed as text first; color only reinforces it (a11y: never
// color-only). Mirrors the status styling used on the homepage Selected Work.
const statusClasses: Record<ProjectStatus, string> = {
  Production:
    "border-[rgb(34_197_94_/_20%)] bg-[rgb(34_197_94_/_8%)] text-success",
  "In Development":
    "border-[rgb(16_185_145_/_20%)] bg-brand-soft text-brand-primary",
  "Competition Project":
    "border-[rgb(71_85_105_/_20%)] bg-background-secondary text-foreground-secondary",
  Prototype:
    "border-[rgb(245_158_11_/_20%)] bg-[rgb(245_158_11_/_8%)] text-warning",
};

type StatusBadgeProps = {
  status: ProjectStatus;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border px-2.5 py-1 text-caption font-semibold leading-none",
        statusClasses[status],
        className,
      )}
    >
      {status}
    </span>
  );
}

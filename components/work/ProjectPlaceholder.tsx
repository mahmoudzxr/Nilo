import { cn } from "@/lib/utils";

// Shared 16:10 visual placeholder used on both the directory and detail pages.
// No fake dashboards, charts, stock photography, or 3D — just a neutral frame
// that real screenshots can drop into later without layout shift.
//
// The owning <figure> carries the border, radius and shadow; this component
// renders the inner aspect-ratio surface and centered label so the directory
// card can layer hover transforms on top of it.

type ProjectPlaceholderProps = {
  title: string;
  className?: string;
};

export function ProjectPlaceholder({ title, className }: ProjectPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex aspect-[16/10] w-full items-center justify-center bg-background-secondary",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-3 px-6 text-center">
        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-pill border border-border-strong text-foreground-muted"
        >
          <span className="flex flex-col gap-1">
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
          </span>
        </span>
        <span className="text-caption font-medium leading-[1.4] text-foreground-muted">
          {title} visual placeholder
        </span>
      </div>
    </div>
  );
}

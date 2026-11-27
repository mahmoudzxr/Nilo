import Link from "next/link";
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
type ButtonSize = "small" | "medium" | "large";

type BaseButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkButtonProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = NativeButtonProps | LinkButtonProps;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-primary text-white shadow-soft hover:bg-brand-hover hover:shadow-medium",
  secondary:
    "border border-border bg-white text-foreground shadow-soft hover:border-border-strong hover:bg-background-secondary",
  ghost: "text-foreground hover:bg-background-secondary",
  link: "h-auto min-h-0 rounded-none px-0 text-brand-primary hover:text-brand-hover",
};

const sizes: Record<ButtonSize, string> = {
  small: "min-h-11 px-4 text-body-small",
  medium: "min-h-12 px-5 text-body-small",
  large: "min-h-14 px-6 text-body",
};

export function Button({
  children,
  className,
  disabled,
  isLoading = false,
  leftIcon,
  rightIcon,
  size = "medium",
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-pill font-semibold leading-none transition duration-200 ease-out-expo active:scale-[0.96]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    isLoading && "pointer-events-none opacity-70",
    className,
  );

  const content = (
    <>
      {isLoading ? (
        <span className="size-4 rounded-pill border-2 border-current border-r-transparent" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading ? rightIcon : null}
    </>
  );

  if (typeof props.href === "string") {
    const { href, ...linkProps } = props;

    return (
      <Link className={classes} href={href} aria-disabled={disabled} {...linkProps}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || isLoading} {...props}>
      {content}
    </button>
  );
}

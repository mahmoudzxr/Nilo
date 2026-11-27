"use client";

import { useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "./PageContainer";

type NavbarProps = {
  className?: string;
};

export function Navbar({ className }: NavbarProps) {
  // Transparent at the top of the page; becomes a frosted-glass bar once the
  // user scrolls past the hero's opening beat. CSS transitions (not springs)
  // keep the switch interruptible in both directions.
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 60));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[72px] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out-expo lg:h-20",
        scrolled
          ? "border-b border-border/50 bg-white/80 shadow-elevation-1 backdrop-blur-[20px]"
          : "border-b border-transparent bg-transparent",
        className,
      )}
    >
      <PageContainer size="max" className="flex h-full items-center justify-between">
        <Link
          href="/"
          className="text-heading-4 font-bold leading-none tracking-normal text-foreground"
          aria-label="Nilo home"
        >
          Nilo
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-8 rounded-pill px-6 py-3 text-caption font-medium text-foreground-secondary transition-[background-color,border-color,box-shadow] duration-300 ease-out-expo lg:flex",
            scrolled
              ? "border border-transparent bg-transparent shadow-none"
              : "border border-white/50 bg-white/70 shadow-soft backdrop-blur-[20px]",
          )}
          aria-label="Primary navigation"
        >
          {siteConfig.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/contact" size="small" className="hidden sm:inline-flex">
            Start a Project
          </Button>
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-pill border border-border bg-white px-4 text-caption font-semibold text-foreground lg:hidden"
            type="button"
            aria-label="Open navigation menu"
          >
            Menu
          </button>
        </div>
      </PageContainer>
    </header>
  );
}

"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis-powered inertial smooth scrolling.
 *
 * Drives the page's scroll with a gentle easing so scroll-linked motion
 * (parallax, the Process progress line, the Final CTA glow) reads as fluid and
 * "3D". It is fully gated on `prefers-reduced-motion`: motion-sensitive users
 * keep the browser's native scroll, satisfying ui-ux-pro-max UX #99.
 *
 * Renders nothing — it only manages the scroll lifecycle.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let frameId = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return null;
}

"use client";

import { type RefObject, useCallback } from "react";
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Scroll-linked vertical parallax.
 *
 * Returns a MotionValue (in px) that travels from `+distance` to `-distance`
 * as the target element passes through the viewport. The motion respects
 * `prefers-reduced-motion` — when reduced motion is requested the value stays
 * pinned at 0 so layout never shifts.
 *
 * Aligned with ui-ux-pro-max "Motion-Driven" / "Parallax Storytelling" styles:
 * transform-only (GPU friendly), with a reduced-motion fallback (UX #99).
 */
export function useParallax(
  ref: RefObject<HTMLElement | null>,
  distance = 60,
): MotionValue<number> {
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [distance, -distance],
  );
}

type TiltOptions = {
  /** Maximum tilt in degrees on each axis. */
  max?: number;
  /** Spring stiffness for the settle animation. */
  stiffness?: number;
  /** Spring damping for the settle animation. */
  damping?: number;
};

type TiltControls = {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  onPointerMove: (event: React.PointerEvent<HTMLElement>) => void;
  onPointerLeave: () => void;
  enabled: boolean;
};

/**
 * Pointer-driven 3D tilt for cards ("perspective tilt").
 *
 * Tracks the cursor over an element and maps its position to a small
 * rotateX/rotateY, smoothed with a spring. Only fine pointers (mouse) drive
 * the tilt — touch and reduced-motion users get a static, fully usable card
 * (UX #11 hover-vs-tap, UX #99 reduced motion).
 */
export function useTilt(options: TiltOptions = {}): TiltControls {
  const { max = 6, stiffness = 150, damping = 18 } = options;
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness, damping, mass: 0.1 };
  const rotateX = useSpring(rawX, springConfig);
  const rotateY = useSpring(rawY, springConfig);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (shouldReduceMotion || event.pointerType !== "mouse") return;

      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = (event.clientX - rect.left) / rect.width; // 0 → 1 (left → right)
      const py = (event.clientY - rect.top) / rect.height; // 0 → 1 (top → bottom)

      rawX.set((0.5 - py) * max * 2); // top tilts toward viewer
      rawY.set((px - 0.5) * max * 2); // right tilts away from viewer
    },
    [max, rawX, rawY, shouldReduceMotion],
  );

  const onPointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return {
    rotateX,
    rotateY,
    onPointerMove,
    onPointerLeave,
    enabled: !shouldReduceMotion,
  };
}

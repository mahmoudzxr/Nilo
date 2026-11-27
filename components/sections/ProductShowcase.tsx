"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { cn } from "@/lib/utils";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * The narrative that gives the rotating laptop a reason to exist. Each beat is
 * pinned to a slice of the scroll, so as the product turns, the copy explains
 * what you're looking at — "this is what we build, and here's why it's good."
 */
type Beat = {
  id: string;
  kicker: string;
  title: string;
  body: string;
};

const beats: Beat[] = [
  {
    id: "designed",
    kicker: "Designed",
    title: "One product, engineered end to end.",
    body: "Design, software, and infrastructure delivered by a single team — not stitched together from parts.",
  },
  {
    id: "built",
    kicker: "Built",
    title: "Real code on solid foundations.",
    body: "Written by hand on Django, React & TypeScript. No page builders, no black boxes, nothing to unpick later.",
  },
  {
    id: "shipped",
    kicker: "Shipped",
    title: "Shipped to production. Yours to own.",
    body: "Documented, secure, and ready to scale from the first day it goes live — the code is yours, for good.",
  },
];

const TOTAL = beats.length;

/**
 * A single narrative beat that crossfades in and out over its slice of the
 * scroll timeline. All beats are stacked in the same box, so only the active
 * one is visible at any scroll position.
 */
function ShowcaseBeat({
  progress,
  index,
  beat,
}: {
  progress: MotionValue<number>;
  index: number;
  beat: Beat;
}) {
  const isFirst = index === 0;
  const isLast = index === TOTAL - 1;

  const span = 1 / TOTAL;
  const fade = span * 0.28; // must stay < span / 2 to keep the input strictly increasing
  const start = index * span;
  const end = start + span;

  // Keyframe offsets MUST be inside [0, 1] and strictly increasing for WAAPI.
  const input = [start, start + fade, end - fade, end];

  // Edge beats stay lit at the timeline ends by adjusting the OUTPUT, never by
  // pushing the input past 0 or 1.
  const opacityOut = isFirst
    ? [1, 1, 1, 0]
    : isLast
      ? [0, 1, 1, 1]
      : [0, 1, 1, 0];
  const yOut = isFirst
    ? [0, 0, 0, -30]
    : isLast
      ? [30, 0, 0, 0]
      : [30, 0, 0, -30];

  const opacity = useTransform(progress, input, opacityOut);
  const y = useTransform(progress, input, yOut);

  const ref = useRef<HTMLDivElement>(null);

  // Write scroll-derived values straight to the DOM via a plain element instead
  // of a motion.div with style-bound MotionValues. This bypasses framer-motion
  // v12's WAAPI acceleration, which throws "Offsets must be monotonically
  // non-decreasing" when keyframe outputs repeat adjacent values (e.g. [0,1,1,0]).
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const apply = () => {
      node.style.opacity = String(opacity.get());
      node.style.transform = `translateY(${y.get()}px)`;
    };
    apply();
    const unsubscribe = [opacity.on("change", apply), y.on("change", apply)];
    return () => unsubscribe.forEach((u) => u());
  }, [opacity, y]);

  return (
    <div
      ref={ref}
      className="absolute inset-0 flex flex-col items-center justify-start text-center"
      aria-hidden="true"
    >
      <span className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-brand-primary">
        {beat.kicker}
      </span>
      <p className="mt-3 text-[clamp(1.5rem,3.2vw,2rem)] font-bold leading-[1.15] tracking-[-0.01em] text-foreground">
        {beat.title}
      </p>
      <p className="mx-auto mt-3 max-w-[38rem] text-body font-normal leading-[1.6] text-foreground-secondary">
        {beat.body}
      </p>
    </div>
  );
}

export function ProductShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smoothed progress drives the rail fill so it glides rather than snaps.
  const railFill = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  // The laptop grows subtly and its glow intensifies toward the final beat.
  const laptopScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.97, 1.03],
  );
  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0.4, 0.4, 0.4] : [0.2, 0.5, 0.9],
  );

  // Track which beat is active for the progress rail (state only flips on change).
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = clamp(Math.floor(value * TOTAL), 0, TOTAL - 1);
    setActiveBeat((prev) => (prev === next ? prev : next));
  });

  // Map scroll progress onto video.currentTime so scrolling rotates the laptop.
  // rAF lerp + `!seeking` guard keep the scrub smooth on a non-keyframe-dense
  // source; disabled entirely under reduced motion.
  useEffect(() => {
    if (shouldReduceMotion) return;
    const video = videoRef.current;
    if (!video) return;

    let raf = 0;
    let currentTime = 0;

    const tick = () => {
      const duration = video.duration;
      if (video.readyState >= 1 && Number.isFinite(duration) && duration > 0) {
        const progress = clamp(scrollYProgress.get(), 0, 1);
        const target = progress * (duration - 0.05);
        currentTime += (target - currentTime) * 0.15;
        if (!video.seeking && Math.abs(video.currentTime - currentTime) > 0.033) {
          video.currentTime = currentTime;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrollYProgress, shouldReduceMotion]);

  // ---- Reduced motion: a calm, static telling of the same story. ----------
  if (shouldReduceMotion) {
    return (
      <section
        aria-labelledby="showcase-heading"
        className="bg-background px-0 py-20 md:py-32"
      >
        <PageContainer size="max" className="max-w-[72rem] px-6 md:px-8">
          <header className="mx-auto max-w-[40rem] text-center">
            <p className="text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted">
              What we build
            </p>
            <h2
              id="showcase-heading"
              className="mt-4 text-[clamp(1.875rem,4vw,var(--text-heading-1))] font-bold leading-[1.1] tracking-[-0.02em] text-foreground"
            >
              Built to be experienced.
            </h2>
          </header>

          <div className="relative mx-auto mt-10 aspect-video w-full max-w-[60rem] md:mt-14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/laptop-poster.png"
              alt="A premium laptop displaying an emerald analytics dashboard"
              className="size-full rounded-large object-cover shadow-elevation-3"
            />
          </div>

          <ul className="mx-auto mt-12 grid max-w-[64rem] list-none grid-cols-1 gap-8 p-0 md:mt-16 md:grid-cols-3 md:gap-10">
            {beats.map((beat) => (
              <li key={beat.id}>
                <span className="text-caption font-semibold uppercase leading-[1.4] tracking-[0.08em] text-brand-primary">
                  {beat.kicker}
                </span>
                <h3 className="mt-3 text-heading-4 font-bold leading-[1.2] text-foreground">
                  {beat.title}
                </h3>
                <p className="mt-3 text-body-small font-normal leading-[1.6] text-foreground-secondary">
                  {beat.body}
                </p>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>
    );
  }

  // ---- Motion: pinned, scroll-scrubbed narrative. -------------------------
  return (
    <section
      ref={sectionRef}
      aria-labelledby="showcase-heading"
      className="relative bg-background md:h-[340vh]"
    >
      <div className="top-0 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-0 py-16 md:sticky md:h-screen md:py-0">
        <PageContainer size="max" className="max-w-[76rem] px-6 md:px-8">
          <div className="mx-auto flex max-w-[64rem] flex-col items-center">
            <p className="text-caption font-medium uppercase leading-[1.4] tracking-[0.08em] text-foreground-muted">
              What we build
            </p>
            <h2 id="showcase-heading" className="sr-only">
              What Nilo builds
            </h2>

            <motion.div
              className="relative mt-6 aspect-video w-full max-w-[52rem]"
              style={{ scale: laptopScale }}
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 bottom-2 top-8 -z-10 rounded-full bg-[radial-gradient(60%_60%_at_50%_55%,rgb(16_185_145_/_45%)_0%,transparent_70%)] blur-2xl"
                style={{ opacity: glowOpacity }}
              />
              <video
                ref={videoRef}
                className="size-full rounded-large object-cover shadow-elevation-3"
                poster="/showcase/laptop-poster.png"
                preload="auto"
                muted
                playsInline
                aria-hidden="true"
              >
                <source src="/showcase/laptop.mp4" type="video/mp4" />
              </video>
            </motion.div>

            {/* Narrative beats — crossfade in sync with the rotation. */}
            <div className="relative mt-9 h-[11rem] w-full max-w-[42rem] sm:h-[9.5rem] md:mt-10">
              {beats.map((beat, index) => (
                <ShowcaseBeat
                  key={beat.id}
                  progress={scrollYProgress}
                  index={index}
                  beat={beat}
                />
              ))}
            </div>

            {/* Progress rail — 3 chapters, current one lit. */}
            <div className="mt-2 flex w-full max-w-[24rem] items-center gap-4">
              <span className="text-caption font-semibold leading-none text-brand-primary tabular-nums">
                {`0${activeBeat + 1}`}
              </span>
              <div className="relative h-2 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-px w-full -translate-y-1/2 origin-left bg-brand-primary"
                  style={{ scaleX: railFill }}
                />
                {beats.map((beat, index) => (
                  <span
                    key={beat.id}
                    aria-hidden="true"
                    style={{ left: `${(index / (TOTAL - 1)) * 100}%` }}
                    className={cn(
                      "absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-pill transition-colors duration-300 ease-out-expo",
                      index <= activeBeat ? "bg-brand-primary" : "bg-border-strong",
                    )}
                  />
                ))}
              </div>
              <span className="text-caption font-medium leading-none text-foreground-muted tabular-nums">
                {`0${TOTAL}`}
              </span>
            </div>
          </div>
        </PageContainer>
      </div>
    </section>
  );
}

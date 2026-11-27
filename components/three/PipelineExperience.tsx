"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  cubicBezier,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const EXPAND_EASE = cubicBezier(0.65, 0, 0.35, 1);

/**
 * Framer Motion hardware-accelerates plain numeric opacity bindings through a
 * WAAPI ScrollTimeline that tracks *document* scroll, which mismeasures
 * element-target `useScroll` ranges inside this pinned section (fades ran at
 * ~⅓ speed and never completed). Routing the number through a string template
 * keeps the binding on the main thread, where the target-relative math is
 * correct. Transforms and clip-path/filter templates are unaffected.
 */
function useInlineOpacity(value: MotionValue<number>) {
  return useMotionTemplate`${value}`;
}

/* ----------------------------------------------------------------------------
   Timeline model (see .codex-research/x-axis-reference/fable-motion-storyboard.md)

   Normalized pinned progress P = 0 → 1 over a ~1000vh region.
     Act 1  Poster Hero       P 0.00–0.08
     Act 2  Media Expansion   P 0.08–0.22
     Act 3  Chapters 01–06    P 0.22–0.88  (each chapter owns 0.11 of P)
     Act 4  Handoff           P 0.88–1.00

   The horizontal track moves at constant speed. Chapter i sits exactly in
   place at the middle of its window (local p = 0.5); it drifts in from the
   right during entry and out to the left during exit. The clamp at both ends
   keeps chapter 01 stationary under the Act 2 expansion and chapter 06
   stationary under the Act 4 expansion, so neither seam ever shows track
   motion.
   ------------------------------------------------------------------------- */

const ACT2_START = 0.08;
const ACT3_START = 0.22;
const ACT3_END = 0.88;
const CHAPTER_COUNT = 6;
const CHAPTER_WINDOW = (ACT3_END - ACT3_START) / CHAPTER_COUNT; // 0.11
const STRIDE_VW = 88; // 84vw chapter + 4vw gap
const TRACK_TRAVEL_VW = STRIDE_VW * (CHAPTER_COUNT - 1); // 440vw

/** Global P at chapter `i`'s local progress `p` (0 → 1). */
const at = (i: number, p: number) => ACT3_START + CHAPTER_WINDOW * (i + p);

/* Act 1 media tile: 20vw × 24vh centered at (50vw, 50vh). The poster layer is
   always full-viewport; clip-path reveals only this rectangle until Act 2. */
const TILE_INSET_X = 40; // vw each side
const TILE_INSET_Y = 38; // vh each side

type ChapterLayout = "A" | "B";

type Chapter = {
  id: string;
  label: string;
  headline: string;
  sentence: string;
  chip: string;
  image: string;
  layout: ChapterLayout;
};

const chapters: Chapter[] = [
  {
    id: "problem",
    label: "01 / Problem",
    headline: "Every business has hidden systems.",
    sentence: "We map the scattered work, tools, approvals, and data behind the operation.",
    chip: "Workflows · roles · friction",
    image: "/pipeline/02-problem-v2.png",
    layout: "B",
  },
  {
    id: "blueprint",
    label: "02 / Blueprint",
    headline: "The mess becomes a build path.",
    sentence: "Screens, permissions, automations, and infrastructure become one clear plan.",
    chip: "Flows · data · architecture",
    image: "/pipeline/03-blueprint-v2.png",
    layout: "A",
  },
  {
    id: "build",
    label: "03 / Build",
    headline: "Real software starts taking shape.",
    sentence: "Interfaces, APIs, dashboards, and backend systems assemble into a product.",
    chip: "Custom code · no templates",
    image: "/pipeline/04-build-v2.png",
    layout: "B",
  },
  {
    id: "automate",
    label: "04 / Automate",
    headline: "The repetitive work starts to disappear.",
    sentence: "Signals connect across alerts, approvals, insights, and practical AI.",
    chip: "Events · alerts · decisions",
    image: "/pipeline/05-automate-v2.png",
    layout: "A",
  },
  {
    id: "launch",
    label: "05 / Launch",
    headline: "The system moves into production.",
    sentence: "Testing, security, deployment, monitoring, documentation, and handoff stay connected.",
    chip: "Secure · documented · owned",
    image: "/pipeline/06-launch-v2.png",
    layout: "B",
  },
  {
    id: "scale",
    label: "06 / Scale",
    headline: "A business operating system, ready to grow.",
    sentence: "The final product is polished, maintainable, and built around how your team works.",
    chip: "Operate · improve · scale",
    image: "/pipeline/07-scale-v2.png",
    layout: "B",
  },
];

const posterStats = [
  { value: "05+", label: "products in production" },
  { value: "03", label: "industries served" },
  { value: "100%", label: "custom code" },
];

/* ----------------------------------------------------------------------------
   Act 1 + Act 2 — poster media layer (below the track)
   ------------------------------------------------------------------------- */

function PosterExpansion({ progress }: { progress: MotionValue<number> }) {
  const insetX = useTransform(progress, [ACT2_START, 0.16], [TILE_INSET_X, 0], {
    ease: EXPAND_EASE,
  });
  const insetY = useTransform(progress, [ACT2_START, 0.16], [TILE_INSET_Y, 0], {
    ease: EXPAND_EASE,
  });
  const radius = useTransform(progress, [ACT2_START, 0.16], [10, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;

  // Act 1 micro-pan reads as a slow push-in; Act 2 counter-scales 1.18 → 1.00
  // so the content settles while the frame grows.
  const innerScale = useTransform(progress, [0, ACT2_START, 0.16], [1.15, 1.18, 1], {
    ease: [EXPAND_EASE, EXPAND_EASE],
  });
  const brightness = useTransform(progress, [0.16, 0.2], [1, 0.38]);
  const filter = useMotionTemplate`brightness(${brightness})`;
  // The dimmed full-bleed surface stays on as chapter 01's backdrop, then
  // quietly leaves while chapter 02 arrives — no seam between the acts.
  const opacity = useInlineOpacity(
    useTransform(progress, [at(0, 0.75), at(1, 0.15)], [1, 0]),
  );

  return (
    <motion.div aria-hidden="true" className="absolute inset-0 z-10" style={{ clipPath, opacity }}>
      <motion.div className="absolute inset-0" style={{ scale: innerScale, filter }}>
        <Image
          src="/pipeline/01-poster-hero-v2.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

/* Act 1 typographic poster: headline split around the tile, stats + paragraph
   in the corners. Sits above the media so the expansion grows beneath it. */
function PosterOverlay({ progress }: { progress: MotionValue<number> }) {
  const line1Y = useTransform(progress, [ACT2_START, 0.14], ["0vh", "-12vh"]);
  const line1Opacity = useInlineOpacity(useTransform(progress, [ACT2_START, 0.14], [1, 0]));
  const line2Y = useTransform(progress, [ACT2_START, 0.16], ["0vh", "12vh"]);
  const line2Opacity = useInlineOpacity(useTransform(progress, [ACT2_START, 0.16], [1, 0]));
  const metaOpacity = useInlineOpacity(useTransform(progress, [ACT2_START, 0.12], [1, 0]));
  const frameOpacity = useInlineOpacity(useTransform(progress, [ACT2_START, 0.11], [1, 0]));

  return (
    <div aria-hidden="false" className="pointer-events-none absolute inset-0 z-30">
      {/* Tile frame: 1px emerald-tinted border + corner ticks over the clipped media */}
      <motion.div
        aria-hidden="true"
        className="absolute border border-brand-primary/35"
        style={{
          left: `${TILE_INSET_X}vw`,
          right: `${TILE_INSET_X}vw`,
          top: `${TILE_INSET_Y}vh`,
          bottom: `${TILE_INSET_Y}vh`,
          opacity: frameOpacity,
        }}
      >
        <span className="absolute -left-px -top-px size-2.5 border-l border-t border-brand-primary/80" />
        <span className="absolute -right-px -top-px size-2.5 border-r border-t border-brand-primary/80" />
        <span className="absolute -bottom-px -left-px size-2.5 border-b border-l border-brand-primary/80" />
        <span className="absolute -bottom-px -right-px size-2.5 border-b border-r border-brand-primary/80" />
      </motion.div>

      <h1 className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          className="block text-[clamp(4.5rem,11vw,13rem)] font-bold leading-[0.86] tracking-normal !text-white"
          style={{ y: line1Y, opacity: line1Opacity }}
        >
          We build
        </motion.span>
        <span aria-hidden="true" className="block h-[26vh]" />
        <motion.span
          className="block text-[clamp(4.5rem,11vw,13rem)] font-bold leading-[0.86] tracking-normal !text-white"
          style={{ y: line2Y, opacity: line2Opacity }}
        >
          businesses.
        </motion.span>
      </h1>

      <motion.dl
        className="absolute bottom-[5vh] left-[3vw] flex gap-8 font-mono text-[0.75rem] leading-[1.5]"
        style={{ opacity: metaOpacity }}
      >
        {posterStats.map((stat) => (
          <div key={stat.label}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="m-0 text-white/85">{stat.value}</dd>
            <dd className="m-0 uppercase tracking-[0.08em] text-white/40">{stat.label}</dd>
          </div>
        ))}
      </motion.dl>

      <motion.p
        className="absolute bottom-[5vh] right-[3vw] max-w-[24rem] text-right !text-[0.9375rem] font-medium leading-[1.5] text-white/55"
        style={{ opacity: metaOpacity }}
      >
        We turn messy operations into software
        <br />
        your team can run on.
      </motion.p>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   Act 3 — chapter panels on the horizontal track
   ------------------------------------------------------------------------- */

function ChapterPanel({
  chapter,
  index,
  progress,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
}) {
  const isA = chapter.layout === "A";
  const isLast = index === CHAPTER_COUNT - 1;
  const entryEnd = at(index, 0.3);
  const holdEnd = at(index, 0.7);
  const end = at(index, 1);

  // Media: mask-reveal on entry, arrive-late / leave-late parallax against the
  // track, inner drift during hold, dim on exit. Chapter 06 never exits — its
  // panel is taken over by the Act 4 expansion at full brightness.
  const inset = useTransform(progress, [at(index, 0), entryEnd], [10, 0]);
  const clipPath = useMotionTemplate`inset(${inset}% round 8px)`;
  const lagX = useTransform(
    progress,
    isLast ? [at(index, 0), entryEnd] : [at(index, 0), entryEnd, holdEnd, end],
    isLast ? ["4vw", "0vw"] : ["4vw", "0vw", "0vw", "3vw"],
  );
  const panelScale = useTransform(progress, [at(index, 0), entryEnd], [0.96, 1]);
  const brightness = useTransform(
    progress,
    isLast ? [at(index, 0), entryEnd] : [at(index, 0), entryEnd, holdEnd, end],
    isLast ? [0.45, 1] : [0.45, 1, 1, 0.55],
  );
  const filter = useMotionTemplate`brightness(${brightness})`;
  const innerScale = useTransform(progress, [entryEnd, holdEnd], [1.04, 1]);

  // Text budget: 1 label + 1 headline + 1 sentence + 1 chip, all opacity-0
  // until entry (which is what structurally kills cropped neighbor headlines)
  // and 40% on exit. Chapter 06's text is faded out by Act 4 instead.
  const fade = (inStart: number, inEnd: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks -- fixed call count per render
    useInlineOpacity(
      // eslint-disable-next-line react-hooks/rules-of-hooks -- fixed call count per render
      useTransform(
        progress,
        isLast
          ? [at(index, inStart), at(index, inEnd), 0.885, 0.915]
          : [at(index, inStart), at(index, inEnd), holdEnd, end],
        isLast ? [0, 1, 1, 0] : [0, 1, 1, 0.4],
      ),
    );
  const rise = (inStart: number, inEnd: number, from: number) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks -- fixed call count per render
    useTransform(progress, [at(index, inStart), at(index, inEnd)], [from, 0]);

  const labelOpacity = fade(0.02, 0.18);
  const labelY = rise(0.02, 0.18, 16);
  const headlineOpacity = fade(0.08, 0.3);
  const headlineY = rise(0.08, 0.3, 28);
  const sentenceOpacity = fade(0.15, 0.35);
  const sentenceY = rise(0.15, 0.35, 16);
  const chipOpacity = fade(0.42, 0.55);
  const chipY = rise(0.42, 0.55, 12);

  return (
    <li className="relative h-full w-[84vw] shrink-0">
      {/* Dim chapter number near the left edge — the only thing (besides the
          media edge) allowed to show in the 12vw neighbor peek. */}
      <span
        aria-hidden="true"
        className="absolute bottom-[14vh] left-[2vw] font-mono text-xs leading-none text-white/30"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <motion.div
        aria-hidden="true"
        className={cn(
          "absolute overflow-hidden rounded-[8px] border border-white/12 bg-[#0a1322] shadow-[0_32px_120px_rgb(0_0_0_/_45%)]",
          isA
            ? "left-[35vw] top-[calc(50vh-15.75vw)] aspect-[4/3] w-[42vw]"
            : "left-[21vw] top-[15vh] h-[70vh] w-[62vw]",
        )}
        style={{ clipPath, x: lagX, scale: panelScale, filter }}
      >
        <motion.div className="absolute inset-0" style={{ scale: innerScale }}>
          <Image
            src={chapter.image}
            alt=""
            fill
            loading="eager"
            sizes={isA ? "42vw" : "62vw"}
            className="object-cover"
          />
        </motion.div>
        {!isA && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-[#05080f]/75 via-[#05080f]/25 to-transparent"
          />
        )}
      </motion.div>

      <div
        className={cn(
          "absolute left-[2vw] top-0 flex h-full flex-col justify-center pt-[6vh]",
          isA ? "w-[30vw]" : "w-[28vw]",
        )}
      >
        <motion.p
          className="font-mono !text-xs font-semibold uppercase leading-none tracking-[0.16em] text-brand-primary"
          style={{ opacity: labelOpacity, y: labelY }}
        >
          {chapter.label}
        </motion.p>
        <motion.h2
          className={cn(
            "mt-5 font-bold leading-[1.02] tracking-normal !text-white",
            isA ? "text-[5vw]" : "text-[4.2vw]",
          )}
          style={{ opacity: headlineOpacity, y: headlineY }}
        >
          {chapter.headline}
        </motion.h2>
        <motion.p
          className="mt-5 max-w-[24rem] !text-[clamp(1rem,1.1vw,1.35rem)] font-medium leading-[1.5] text-white/60"
          style={{ opacity: sentenceOpacity, y: sentenceY }}
        >
          {chapter.sentence}
        </motion.p>
        <motion.p
          className="mt-6 w-fit rounded-pill border border-white/15 px-3.5 py-2 font-mono !text-xs leading-none text-white/70"
          style={{ opacity: chipOpacity, y: chipY }}
        >
          {chapter.chip}
        </motion.p>
      </div>
    </li>
  );
}

/* ----------------------------------------------------------------------------
   Progress rail — desktop only, quiet: one 1px line, six ticks, mono numerals
   ------------------------------------------------------------------------- */

function ProgressRail({
  progress,
  active,
  interactive,
  onJump,
}: {
  progress: MotionValue<number>;
  active: number;
  interactive: boolean;
  onJump: (index: number) => void;
}) {
  const opacity = useInlineOpacity(
    useTransform(progress, [0.2, 0.23, 0.885, 0.91], [0, 1, 1, 0]),
  );
  const fill = useTransform(progress, [ACT3_START, ACT3_END], [0, 1]);

  return (
    <motion.nav
      aria-label="Pipeline chapters"
      className={cn(
        "absolute bottom-[4vh] left-1/2 z-50 w-[40vw] -translate-x-1/2",
        !interactive && "pointer-events-none",
      )}
      style={{ opacity }}
    >
      <div className="relative h-px w-full bg-white/15">
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full origin-left bg-brand-primary"
          style={{ scaleX: fill }}
        />
        {chapters.map((chapter, index) => (
          <span
            key={chapter.id}
            className="absolute top-1/2 -translate-x-1/2"
            style={{ left: `${((index + 0.5) / CHAPTER_COUNT) * 100}%` }}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-1/2 top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ease-out-expo",
                index <= active ? "bg-brand-primary" : "bg-white/30",
              )}
            />
            <button
              type="button"
              tabIndex={interactive ? 0 : -1}
              onClick={() => onJump(index)}
              aria-label={`Go to ${chapter.label}`}
              aria-current={index === active ? "step" : undefined}
              className={cn(
                "absolute left-1/2 top-2 -translate-x-1/2 px-2 py-1 font-mono !text-[0.625rem] leading-none transition-colors duration-300 ease-out-expo",
                index === active ? "text-brand-primary" : "text-white/35 hover:text-white/70",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          </span>
        ))}
      </div>
    </motion.nav>
  );
}

/* ----------------------------------------------------------------------------
   Act 4 — Scale expands to full bleed, states the thesis, compresses into a
   card as the section unpins into Selected Work
   ------------------------------------------------------------------------- */

function HandoffLayer({ progress }: { progress: MotionValue<number> }) {
  // Starts as an exact overlay of chapter 06's stationary panel
  // (top 15vh / right 17vw / bottom 15vh / left 21vw), same clip grammar as
  // Act 2, then compresses into a rounded card for the unpin.
  const opacity = useInlineOpacity(useTransform(progress, [0.874, 0.884], [0, 1]));
  const insetTop = useTransform(progress, [0.88, 0.93, 0.97, 1], [15, 0, 0, 7], {
    ease: EXPAND_EASE,
  });
  const insetRight = useTransform(progress, [0.88, 0.93, 0.97, 1], [17, 0, 0, 5], {
    ease: EXPAND_EASE,
  });
  const insetBottom = useTransform(progress, [0.88, 0.93, 0.97, 1], [15, 0, 0, 7], {
    ease: EXPAND_EASE,
  });
  const insetLeft = useTransform(progress, [0.88, 0.93, 0.97, 1], [21, 0, 0, 5], {
    ease: EXPAND_EASE,
  });
  const radius = useTransform(progress, [0.88, 0.93, 0.97, 1], [8, 0, 0, 24]);
  const clipPath = useMotionTemplate`inset(${insetTop}% ${insetRight}% ${insetBottom}% ${insetLeft}% round ${radius}px)`;
  const innerScale = useTransform(progress, [0.88, 0.93], [1.06, 1]);
  const brightness = useTransform(progress, [0.905, 0.935, 0.97, 1], [1, 0.62, 0.62, 0.5]);
  const filter = useMotionTemplate`brightness(${brightness})`;

  const processOpacity = useInlineOpacity(
    useTransform(progress, [0.93, 0.945, 0.952, 0.963], [0, 1, 1, 0]),
  );
  const processY = useTransform(progress, [0.93, 0.945], [14, 0]);
  const proofOpacity = useInlineOpacity(useTransform(progress, [0.957, 0.972], [0, 1]));
  const proofY = useTransform(progress, [0.957, 0.972], [14, 0]);

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-40" style={{ opacity }}>
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ clipPath }}>
        <motion.div className="absolute inset-0" style={{ scale: innerScale, filter }}>
          <Image
            src="/pipeline/07-scale-v2.png"
            alt=""
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <motion.p
          className="absolute !text-[clamp(2rem,4vw,4.5rem)] font-bold leading-[1.05] text-white"
          style={{ opacity: processOpacity, y: processY }}
        >
          That&apos;s the process.
        </motion.p>
        <motion.p
          className="absolute !text-[clamp(2rem,4vw,4.5rem)] font-bold leading-[1.05] text-white"
          style={{ opacity: proofOpacity, y: proofY }}
        >
          Here&apos;s the proof.
        </motion.p>
      </div>
    </motion.div>
  );
}

/* ----------------------------------------------------------------------------
   Vertical journey — mobile always; every breakpoint under reduced motion
   ------------------------------------------------------------------------- */

function MobileHero({ reduceMotion }: { reduceMotion: boolean }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  // 150vh miniature of the desktop expansion: the 86vw tile grows to a 92vw
  // rounded card and brightens. Reduced motion holds the final state.
  const scale = useTransform(scrollYProgress, [0.15, 0.85], [1, 1.07], { ease: EXPAND_EASE });
  const brightness = useTransform(scrollYProgress, [0.15, 0.85], [0.9, 1]);
  const filter = useMotionTemplate`brightness(${brightness})`;

  return (
    <div ref={heroRef} className={cn("relative", !reduceMotion && "h-[150vh]")}>
      <div
        className={cn(
          "flex h-screen flex-col justify-between px-6 pb-8 pt-24",
          !reduceMotion && "sticky top-0",
        )}
      >
        <h1 className="text-[clamp(3.25rem,13vw,5.5rem)] font-bold leading-[0.9] tracking-normal !text-white">
          We build
          <br />
          businesses.
        </h1>
        <motion.div
          aria-hidden="true"
          className="relative mx-auto aspect-[4/5] w-[min(86vw,26rem)] overflow-hidden rounded-medium border border-brand-primary/25"
          style={reduceMotion ? undefined : { scale, filter }}
        >
          <Image
            src="/pipeline/01-poster-hero-v2.png"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 26rem, 86vw"
            className="object-cover object-[62%_50%]"
          />
        </motion.div>
        <dl className="flex justify-between gap-4 font-mono text-[0.6875rem] leading-[1.5]">
          {posterStats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="m-0 text-white/85">{stat.value}</dd>
              <dd className="m-0 uppercase tracking-[0.06em] text-white/40">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function MobileChapter({
  chapter,
  index,
  reduceMotion,
}: {
  chapter: Chapter;
  index: number;
  reduceMotion: boolean;
}) {
  const isLast = index === CHAPTER_COUNT - 1;
  const mediaFirst = index % 2 === 0 && !isLast;
  const showChip = chapter.id === "blueprint" || chapter.id === "automate" || chapter.id === "scale";

  const reveal: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        hidden: { opacity: 0, y: 12, clipPath: "inset(8% 4% 8% 4% round 16px)" },
        show: {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          transition: { duration: 0.8, ease: EASE_OUT_EXPO },
        },
      };
  const textReveal: Variants = reduceMotion
    ? reveal
    : {
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
      };

  const media = isLast ? (
    // Mobile handoff: the only edge-to-edge moment, flowing into SelectedWork.
    <motion.div
      variants={reduceMotion ? reveal : { ...reveal, hidden: { ...reveal.hidden, clipPath: "inset(8% 0% 8% 0%)" }, show: { ...reveal.show, clipPath: "inset(0% 0% 0% 0%)" } }}
      className="relative left-1/2 aspect-[4/5] w-screen -translate-x-1/2 md:left-0 md:w-full md:translate-x-0 md:rounded-medium md:overflow-hidden"
    >
      <Image
        src={chapter.image}
        alt=""
        fill
        sizes="(min-width: 768px) 42rem, 100vw"
        className="object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgb(5_8_15_/_55%),rgb(5_8_15_/_20%)_70%)]"
      />
      <p className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-8 text-center !text-[clamp(1.75rem,7.5vw,2.75rem)] font-bold leading-[1.1] text-white">
        <span>That&apos;s the process.</span>
        <span>Here&apos;s the proof.</span>
      </p>
    </motion.div>
  ) : (
    <motion.div
      variants={reveal}
      className="relative mx-auto aspect-[4/5] w-[min(86vw,26rem)] overflow-hidden rounded-medium border border-white/10"
    >
      <Image
        src={chapter.image}
        alt=""
        fill
        sizes="(min-width: 768px) 26rem, 86vw"
        className="object-cover object-[62%_50%]"
      />
    </motion.div>
  );

  return (
    <motion.li
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      className="relative px-6 py-[7vh]"
    >
      <motion.span
        variants={textReveal}
        aria-hidden="true"
        className="absolute right-6 top-[7vh] font-mono text-[0.6875rem] leading-none text-white/35"
      >
        {String(index + 1).padStart(2, "0")} / 06
      </motion.span>

      {mediaFirst && <div className="mb-8">{media}</div>}

      <motion.p
        variants={textReveal}
        className="font-mono !text-xs font-semibold uppercase leading-none tracking-[0.16em] text-brand-primary"
      >
        {chapter.label}
      </motion.p>
      <motion.h2
        variants={textReveal}
        className="mt-4 max-w-[16ch] text-[clamp(2rem,9vw,3rem)] font-bold leading-[1.02] tracking-normal !text-white"
      >
        {chapter.headline}
      </motion.h2>

      {!mediaFirst && <div className="mt-8">{media}</div>}

      <motion.p
        variants={textReveal}
        className={cn("max-w-[36rem] !text-body-small font-medium leading-[1.6] text-white/60", mediaFirst ? "mt-5" : "mt-6")}
      >
        {chapter.sentence}
      </motion.p>
      {showChip && (
        <motion.p
          variants={textReveal}
          className="mt-5 w-fit rounded-pill border border-white/15 px-3.5 py-2 font-mono !text-xs leading-none text-white/70"
        >
          {chapter.chip}
        </motion.p>
      )}
    </motion.li>
  );
}

function VerticalJourney({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section
      aria-label="How Nilo builds — from problem to scale"
      className={cn(
        "relative overflow-hidden bg-[#070d18] text-white",
        !reduceMotion && "md:hidden",
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(16_185_145_/_14%),transparent_44%)]"
      />
      <div className="relative mx-auto max-w-3xl">
        <MobileHero reduceMotion={reduceMotion} />
        <ol className="list-none p-0 pb-0 pt-[4vh]">
          {chapters.map((chapter, index) => (
            <MobileChapter
              key={chapter.id}
              chapter={chapter}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
   Desktop pinned experience
   ------------------------------------------------------------------------- */

export function PipelineExperience() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [railInteractive, setRailInteractive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Constant conveyor: exact chapter alignment at each window's midpoint,
  // clamped so chapters 01 and 06 hold still under the Act 2 / Act 4 seams.
  const trackX = useTransform(
    scrollYProgress,
    [at(0, 0.5), at(CHAPTER_COUNT - 1, 0.5)],
    ["0vw", `-${TRACK_TRAVEL_VW}vw`],
  );
  const backdropX = useTransform(
    scrollYProgress,
    [at(0, 0.5), at(CHAPTER_COUNT - 1, 0.5)],
    ["0vw", `-${TRACK_TRAVEL_VW * 0.3}vw`],
  );
  const trackOpacity = useInlineOpacity(
    useTransform(scrollYProgress, [0.19, ACT3_START], [0, 1]),
  );
  const gradientOpacity = useInlineOpacity(
    useTransform(scrollYProgress, [0.16, 0.2, 0.885, 0.915], [0, 1, 1, 0]),
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      CHAPTER_COUNT - 1,
      Math.max(0, Math.floor((value - ACT3_START) / CHAPTER_WINDOW)),
    );
    setActive((prev) => (prev === next ? prev : next));
    const interactive = value > 0.21 && value < 0.9;
    setRailInteractive((prev) => (prev === interactive ? prev : interactive));
  });

  const jumpToChapter = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const target = sectionTop + at(index, 0.5) * (el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  if (reduceMotion) {
    return <VerticalJourney reduceMotion />;
  }

  return (
    <>
      <VerticalJourney reduceMotion={false} />
      <section
        ref={sectionRef}
        aria-label="How Nilo builds — from problem to scale"
        className="relative hidden h-[1000vh] bg-background-dark md:block"
      >
        <div className="sticky top-0 h-screen overflow-hidden bg-[#070d18] text-white">
          {/* Shared world: faint grid + guide line + deep-parallax glow field */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:72px_72px]"
          />
          <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: backdropX }}>
            <span className="absolute left-[30vw] top-[20vh] size-[46vw] rounded-pill bg-[radial-gradient(circle,rgb(16_185_145_/_10%),transparent_65%)]" />
            <span className="absolute left-[160vw] top-[40vh] size-[52vw] rounded-pill bg-[radial-gradient(circle,rgb(16_185_145_/_8%),transparent_65%)]" />
            <span className="absolute left-[300vw] top-[10vh] size-[48vw] rounded-pill bg-[radial-gradient(circle,rgb(52_211_153_/_7%),transparent_65%)]" />
          </motion.div>
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-[62vh] h-px w-full origin-left bg-white/8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
          />

          <PosterExpansion progress={scrollYProgress} />

          {/* Left-edge legibility gradient, born in Act 2's dim, retired at Act 4 */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 z-[15] bg-[linear-gradient(90deg,rgb(5_8_15_/_85%)_0%,rgb(5_8_15_/_40%)_18vw,transparent_38vw)]"
            style={{ opacity: gradientOpacity }}
          />

          <motion.ol
            className="relative z-20 flex h-full w-max list-none gap-[4vw] p-0 will-change-transform"
            style={{ x: trackX, opacity: trackOpacity }}
          >
            {chapters.map((chapter, index) => (
              <ChapterPanel
                key={chapter.id}
                chapter={chapter}
                index={index}
                progress={scrollYProgress}
              />
            ))}
          </motion.ol>

          <PosterOverlay progress={scrollYProgress} />
          <HandoffLayer progress={scrollYProgress} />
          <ProgressRail
            progress={scrollYProgress}
            active={active}
            interactive={railInteractive}
            onJump={jumpToChapter}
          />
        </div>
      </section>
    </>
  );
}

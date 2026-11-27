/**
 * Idea → Shipped — pipeline logic (data only, no Three.js).
 *
 * Purpose:
 *   Defines the *narrative* of the hero: a business owner's idea travels forward
 *   through Nilo's process (Idea → Design → Build → Deploy → Yours) and comes
 *   out a shipped product. The camera flies down a corridor past five
 *   recognizable stations; this file owns their positions, copy, and the pure
 *   math that maps scroll → camera position → which station is "present".
 *
 *   Nothing here is decorative. Each station is a real step with a real message,
 *   so the 3D *explains what Nilo does* (Docs/03_ANIMATION_SYSTEM.md: "3D must
 *   explain, support storytelling, improve perception").
 *
 * Dependencies: none (framework-agnostic; shared by the R3F scene and the DOM
 * caption overlay so both agree on the active stage).
 */

export type StageId = "idea" | "design" | "build" | "deploy" | "shipped";

export interface PipelineStage {
  id: StageId;
  index: number;
  /** Small step label, e.g. "02 — Design". */
  kicker: string;
  title: string;
  body: string;
  /** World position of the station. Camera flies along -Z past these. */
  position: [number, number, number];
}

/**
 * Five stations along a gently snaking corridor. `x`/`y` offsets put them on
 * alternating sides so they slide past the camera; the payoff (shipped) is
 * centered head-on at the end.
 */
export const STAGES: readonly PipelineStage[] = [
  {
    id: "idea",
    index: 0,
    kicker: "01 — Idea",
    title: "Start with your idea.",
    body: "A problem, a sketch, a conversation. That's all we need to begin.",
    position: [0, 0, 0],
  },
  {
    id: "design",
    index: 1,
    kicker: "02 — Design",
    title: "Designed around your business.",
    body: "We shape it into a clear, premium product — never a template.",
    position: [-2.2, 0.6, -9],
  },
  {
    id: "build",
    index: 2,
    kicker: "03 — Build",
    title: "Built by hand, real code.",
    body: "Django, React & TypeScript. No page builders, no black boxes.",
    position: [2.2, -0.5, -18],
  },
  {
    id: "deploy",
    index: 3,
    kicker: "04 — Deploy",
    title: "Shipped to production.",
    body: "Documented, secure, and ready to scale from day one.",
    position: [-2.0, 0.9, -27],
  },
  {
    id: "shipped",
    index: 4,
    kicker: "05 — Yours",
    title: "Yours to own.",
    body: "A working product your business runs on — the code is yours, for good.",
    position: [0, 0, -36],
  },
] as const;

export const STAGE_COUNT = STAGES.length;

/** Camera travels straight along Z from start (in front of idea) to near shipped. */
export const CAMERA_START_Z = 5;
export const CAMERA_END_Z = -31;

/** How far ahead of the camera a station reads as "active" for the caption. */
const LOOKAHEAD = 5;

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp01(x: number): number {
  return Math.min(1, Math.max(0, x));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/** Camera Z for a given scroll progress (0→1). */
export function cameraZAtProgress(progress: number): number {
  return lerp(CAMERA_START_Z, CAMERA_END_Z, clamp01(progress));
}

/**
 * 0→1 "presence" of a station given the camera's current Z: fully visible when
 * the camera is near it, faded when far. Drives fade-in/out as we fly past.
 */
export function stageVisibility(
  cameraZ: number,
  stageZ: number,
  range = 8,
): number {
  const d = Math.abs(cameraZ - stageZ);
  return 1 - smoothstep(range * 0.45, range, d);
}

/** Which station the caption should show at a given scroll progress. */
export function activeStageIndex(progress: number): number {
  const camZ = cameraZAtProgress(progress);
  let best = 0;
  let bestDistance = Infinity;
  for (const stage of STAGES) {
    const d = Math.abs(camZ - (stage.position[2] + LOOKAHEAD));
    if (d < bestDistance) {
      bestDistance = d;
      best = stage.index;
    }
  }
  return best;
}

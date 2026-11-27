# components/three — the "Idea → Shipped" 3D hero

A scroll-driven fly-through: the visitor's **idea travels forward through Nilo's
process** (Idea → Design → Build → Deploy → Yours) and comes out a **shipped
product**. The 3D has a job — it *explains what Nilo does* — it is not
decoration. Built on **React Three Fiber**, driven by **Lenis + framer-motion**
(no GSAP). Techniques adapted from the vendored `.claude/skills/3d-frontend`.

## Files

| File | Role |
|---|---|
| `pipeline.ts` | **The narrative + logic.** Data-only: the five stages (copy + world positions) and the pure math mapping scroll → camera Z → which station is "present". Shared by the scene and the caption overlay so they agree. |
| `PipelineScene.tsx` | The R3F `<Canvas>`. Camera flies down a corridor past five **recognizable** stations (spark, design frame, code slab, cloud deploy, finished device) with a light pulse flowing along the rail. Placeholder geometry (Phase 1). |
| `PipelineExperience.tsx` | `'use client'` wrapper — **the homepage hero**. Renders the server-rendered intro overlay (h1 "We build businesses." + CTAs) that lifts away on scroll, the **per-stage caption overlay**, gates on WebGL + `prefers-reduced-motion`, lazy-loads the canvas with `next/dynamic({ ssr:false })`, and shows a compact static hero on the Higgsfield brand backdrop otherwise. |

## Why it reads as purposeful (not random)

- Each station is a **real step with real copy** shown on-screen as you reach it.
- The caption's active stage comes from a scroll **event → state** (not
  `useTransform` keyframes) — cheap, and it sidesteps the framer-motion WAAPI
  "monotonic offsets" crash seen in `sections/ProductShowcase.tsx`.
- The final station is a **device running a live app** — the payoff a business
  owner cares about.

## Where it renders

- `/` — **the homepage hero** (replaces the old `HeroSection` + `ProductShowcase`
  pair; both files remain in `components/sections/` and can be restored with a
  one-line edit to `app/page.tsx`).
- `/lab` — isolated preview (noindex, unlinked).

## Roadmap

- **Phase 1** — pipeline choreography + captions with placeholder geometry. ✅
- **Phase 2** — real brand: procedural Nilo dashboard/app screen textures, navy
  bezels, Higgsfield brand backdrop for the fallback. ✅
- **Phase 3** — homepage hero integration: intro copy overlay (SSR'd h1 + CTAs)
  that lifts away into the fly-through, sr-only story for screen readers. ✅
- **Phase 4** — mobile tier tuning, Lighthouse/perf, a11y QA.

## Constraints (do not regress)

- Camera translates forward only — no spin/roll (keeps the visitor oriented).
- White environment, glassmorphism, emerald/teal accent `#10b991`, white fog for depth.
- 60fps desktop; lazy-load; graceful no-WebGL + reduced-motion fallback.

# Nilo Homepage — "Selected Work" Section Specification (Phase 1, DOM)

> **Scope:** Standard HTML/DOM + CSS/Tailwind v4 only. No 3D / WebGL / Canvas.
> **Section position:** Homepage section 2, immediately after the Hero (`12_HERO_SECTION_DOM_SPEC.md`).
> **Source of truth for content:** `Docs/04_CASE_STUDIES.md`. Every word below traces to that file — no invented features, metrics, outcomes, testimonials, or logos.
> **Asset note:** Per `PROJECT_STATUS.md`, final portfolio screenshots are an open item. This spec defines a **graceful placeholder treatment** so the section ships polished before real imagery lands, and upgrades in place when screenshots arrive.

---

## [COPY & CONTENT]

### Section framing

| Slot | Copy | Notes |
|---|---|---|
| Eyebrow | `Selected Work` | Uppercase, muted, tracked. Calm label, not a sentence. |
| Section headline | `Real products. In production.` | Short, memorable, on-brand (`BRAND_SYSTEM.md` copy rules). Communicates these are shipped, not concepts — the core trust signal. |
| Section sub-line (optional, one line) | `A look at systems we've designed, built, and shipped end to end.` | ≤ 70 chars. No buzzwords. Reinforces "Full Product Development" role without listing it. |

> Avoids fake metrics entirely. The persuasion comes from **"in production" + real tech stacks**, which are factual and verifiable from the case studies.

### Project entries (real data only)

Order is deliberate: lead with the two **Production** enterprise systems, then the in-development flagship, then the two IoT/agriculture builds. This shifts the page from "serious business software" → "emerging/innovative" as the visitor scrolls.

Each card exposes four copy fields: **Category** (eyebrow), **Name** (title), **Description** (1–2 lines, condensed from the case-study Overview — not invented), **Tags** (real tech stack, capped to keep cards clean), plus a **Status pill** and a per-card link label.

---

**1 — FFI HR System**
- Category: `Enterprise Software · HR`
- Status pill: `Production`
- Description: `A full-stack HR platform that centralizes employee administration, attendance, approvals, and payroll workflows behind secure role-based dashboards.`
- Tags (display max 5): `Django` · `DRF` · `React` · `TypeScript` · `PostgreSQL` *(full stack also includes Docker, AWS, Nginx)*
- Link label: `View case study →` (or `Coming soon` if no detail page yet)

**2 — TeamINS**
- Category: `Workforce Intelligence`
- Status pill: `Production`
- Description: `An on-premise workforce intelligence platform giving managers real-time visibility into activity, attendance, and productivity — with all data kept private and local.`
- Tags: `Django` · `React` · `Redis` · `WebSockets` · `Docker` *(also PostgreSQL, Nginx, Tailscale)*
- Link label: `View case study →`

**3 — Tawlax**
- Category: `Restaurant Technology`
- Status pill: `In Development`
- Description: `A production-grade Restaurant Operating System for QR and NFC table ordering — connecting customers, kitchen, waiters, and cashiers in real time.`
- Tags: `Next.js` · `React` · `Tailwind` · `Django Channels` · `WebSockets` *(also PostgreSQL, DRF)*
- Link label: `View case study →`

**4 — IoT Environmental Monitoring System**
- Category: `IoT · Environmental`
- Status pill: `Competition Project`
- Description: `An IoT platform using ESP32 devices, cloud dashboards, and machine learning to monitor air, water, soil, and light conditions in real time.`
- Tags: `ESP32` · `MQTT` · `Django` · `React` · `Machine Learning`
- Link label: `View case study →`

**5 — Greenhouse Monitoring Platform**
- Category: `Smart Agriculture`
- Status pill: `Prototype`
- Description: `A smart greenhouse platform combining IoT sensors, cloud dashboards, and automation for real-time and historical environmental monitoring.`
- Tags: `ESP32` · `MQTT` · `Django` · `React`
- Link label: `View case study →`

> **Project 6** is unresolved in `PROJECT_STATUS.md`. Do **not** fabricate a sixth entry. The layout below is defined for **5 items** and tolerates 6 with no structural change.

### Status pill vocabulary (factual, from case studies)
`Production` · `In Development` · `Competition Project` · `Prototype`. These are honest signals, not marketing — keep them.

### Honesty guardrails (hard constraints)
- No client logos (none provided / none are real-public).
- No testimonials, star ratings, "trusted by", or user counts.
- No performance/revenue/percentage metrics. "In production" is the only achievement claim, and it's true.

---

## [LAYOUT & GRID]

### Chosen layout: **Alternating editorial rows** (stacked, focus-shifting)

Rather than a uniform 3-column grid (reads like a generic agency), use **full-width alternating rows**: each project is a wide card whose media and text columns **swap sides** row to row. This is the Linear/Apple "scroll story" posture — each project gets a confident, standalone moment, and the alternation creates rhythm as focus moves down the page.

```
SECTION HEADER  (left-aligned, container-bound)
  Selected Work
  Real products. In production.
  A look at systems we've designed, built, and shipped end to end.

ROW 1  ┌──────────────────────┬───────────────────┐
       │       MEDIA          │   text  (right)   │   FFI HR System
       └──────────────────────┴───────────────────┘
ROW 2  ┌───────────────────┬──────────────────────┐
       │   text  (left)    │       MEDIA          │   TeamINS
       └───────────────────┴──────────────────────┘
ROW 3  ┌──────────────────────┬───────────────────┐
       │       MEDIA          │   text  (right)   │   Tawlax
       └──────────────────────┴───────────────────┘
ROW 4  ... text left / media right ...               IoT Environmental
ROW 5  ... media left / text right ...               Greenhouse
```

- Media column is the **dominant** column (≈ 58–60% width); text column ≈ 40–42%. Asymmetry, not a 50/50 split, keeps it editorial.
- On mobile (`< 48rem`) every row collapses to a **single column, media-on-top, text-below** — alternation is dropped (it doesn't read on narrow screens).

### Card / row component hierarchy

```
<section> SelectedWork                aria-labelledby="work-heading"
└── <div> work__container             (max-width wrapper)
    ├── <header> work__header
    │   ├── <p>  work__eyebrow         "Selected Work"
    │   ├── <h2 id="work-heading"> work__title   "Real products. In production."
    │   └── <p>  work__subtitle        one-line sub
    └── <ol> work__list                (ordered = ranked selection; list-style none)
        └── <li> work__row × 5
            └── <a> work__card          href=/work/[slug]  (whole row is the link)
                ├── <div> work__media           (figure / placeholder)
                │   └── <span> work__media-label (placeholder only)
                ├── <div> work__body
                │   ├── <div> work__meta
                │   │   ├── <span> work__category
                │   │   └── <span> work__status   (pill)
                │   ├── <h3>  work__name
                │   ├── <p>   work__desc
                │   ├── <ul>  work__tags  (li × ≤5)
                │   └── <span> work__cta  "View case study →"
```

Codex notes:
- Wrap the **entire row in one `<a>`** for one large, accessible target; mark the inner `→` and media as decorative (`aria-hidden`). The accessible name = project name + category.
- `<ol>`/`<li>` communicates a curated, ranked list semantically.
- Media is a `<figure>`; when a real screenshot exists use `next/image` with width/height to reserve space (no CLS). Until then, render the placeholder block (below).

### Media placeholder treatment (until real screenshots exist)
- A `--background-secondary` (`#f8fafc`) panel, `--radius-large` (24px), `1px solid --border`, `--shadow-soft`.
- Centered, muted micro-label: the project name in `--text-caption`, plus a small monochrome stack glyph. **No fake UI mockups, no stock images.** Honest emptiness reads as "polished, pending real art" rather than fake.
- Maintain a fixed **16:10 aspect-ratio** box so swapping in real imagery causes zero layout shift.

### Spacing system (Tailwind v4 tokens / `globals.css`)

| Property | Mobile | Desktop (≥ 768px) |
|---|---|---|
| Section `padding-block` | `5rem` | `8rem` |
| Section `padding-inline` | `1.5rem` | `2rem` |
| Container `max-width` | `72rem` (1152px) | `72rem` |
| Header → list gap | `3rem` | `4rem` |
| **Gap between rows** (`work__list` gap) | `4rem` | `7rem` |
| Media ↔ text column gap (within a row) | `2rem` (stacked) | `3.5rem` |
| `work__meta` → name | `0.75rem` | `0.875rem` |
| name → desc | `0.75rem` | `1rem` |
| desc → tags | `1.25rem` | `1.5rem` |
| tags → cta | `1.5rem` | `1.75rem` |
| Tag chip padding / gap | `0.25rem 0.625rem` / `0.5rem` | same |

- Generous **7rem row gap** on desktop is the whitespace that sells "premium." Don't compress it.
- Header is **left-aligned** (container-bound), contrasting the centered hero — signals "now we're getting specific."

### Typography (tokens)

| Element | Token | Weight | Color | Notes |
|---|---|---|---|---|
| `work__eyebrow` | `--text-caption` (0.875rem) | 500 | `--foreground-muted` | uppercase, `+0.08em` |
| `work__title` | `clamp(2rem, 4vw, --text-heading-1)` (→3rem) | 700 | `--foreground` | `-0.02em`, line-height 1.1 |
| `work__subtitle` | `--text-body` (1.125rem) | 400 | `--foreground-secondary` | max-width 42rem |
| `work__category` | `--text-caption` | 600 | `--brand-primary` | uppercase, `+0.06em` |
| `work__status` (pill) | `0.75rem` | 600 | per status (below) | pill, see states |
| `work__name` | `--text-heading-3` (1.875rem) | 700 | `--foreground` | line-height 1.15 |
| `work__desc` | `--text-body` (1.125rem) | 400 | `--foreground-secondary` | line-height 1.6, max ~46ch |
| `work__tags li` | `--text-caption` (0.875rem) | 500 | `--foreground-muted` | mono-ish optional |
| `work__cta` | `--text-body-small` (1rem) | 600 | `--foreground` | arrow animates (below) |

### Status pill colors (subtle, token-based)
| Status | Text / accent | Background |
|---|---|---|
| `Production` | `--success` (#22c55e) | `rgb(34 197 94 / 8%)` |
| `In Development` | `--brand-primary` (#10b991) | `--brand-soft` (#d1fae5) |
| `Competition Project` | `--foreground-secondary` | `--background-secondary` |
| `Prototype` | `--warning` (#f59e0b) | `rgb(245 158 11 / 8%)` |

All pills: `--radius-pill`, `0.25rem 0.625rem` padding, `1px` border in the matching accent at ~20% alpha.

---

## [INTERACTION & MOTION]

### A. Hover / focus states (per row, GPU-friendly: transform + opacity only)

Trigger on `:hover` **and** `:focus-visible` of the row `<a>` so keyboard users get the same affordances.

| Target | Rest → Hover | Transition |
|---|---|---|
| `work__media` image/placeholder | `scale(1.0) → scale(1.03)` (inner img scales; `overflow:hidden` on media so it crops cleanly) | `500ms var(--ease-out-expo)` |
| `work__media` container | shadow `--shadow-soft → --shadow-medium` | `300ms var(--ease-out-expo)` |
| `work__name` | color `--foreground` → `--brand-primary` *(subtle, optional)* | `200ms var(--ease-out-expo)` |
| `work__cta` arrow `→` | `translateX(0) → translateX(6px)` | `250ms var(--ease-out-expo)` |
| `work__cta` underline | width `0 → 100%` (animated `::after`, 1px, `--brand-primary`) | `300ms var(--ease-out-expo)` |
| whole row (optional) | `translateY(0 → -2px)` | `300ms var(--ease-out-expo)` |

- **Image reveal behavior:** the media starts at a slight `scale(1.0)` and `brightness(0.99)`; on hover it eases to `scale(1.03)` at full brightness — a calm "lean-in," not a flashy zoom (respects "no overloaded animations").
- Focus: rely on global `:focus-visible` (2px brand outline, 3px offset) on the row `<a>`; do not remove it.
- Press/active: row `scale(0.995)`, `120ms`.

### B. Scroll-triggered entry (Framer Motion)

Each row animates **once** as it enters the viewport. Within a row, the media and text stagger so the eye lands on the image, then the words.

**Shared easing:** `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

**Viewport trigger:** `whileInView` with `viewport={{ once: true, amount: 0.3 }}` (fire when ~30% of the row is visible). Margin `-10%` bottom so it triggers a touch before fully on screen.

| Element | Initial | Animate to | Duration | Delay |
|---|---|---|---|---|
| `work__row` (container) | `opacity 0` | `opacity 1` | `0.6s` | `0` |
| `work__media` | `opacity 0, y 32, scale 0.98` | `opacity 1, y 0, scale 1` | `0.8s` | `0.05s` |
| `work__body` (stagger parent) | — | — | — | `delayChildren 0.18s, staggerChildren 0.08s` |
| body children (meta, name, desc, tags, cta) | `opacity 0, y 16` | `opacity 1, y 0` | `0.6s` | staggered `0.08s` each |

**Section header** uses the same pattern: eyebrow → title → subtitle, `y 20 → 0`, `0.7s`, `staggerChildren 0.1s`, `once: true`.

**Implementation hint:**
```ts
const EASE = [0.16, 1, 0.3, 1] as const;

const media = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

const bodyGroup = {
  hidden: {},
  show:   { transition: { delayChildren: 0.18, staggerChildren: 0.08 } },
};

const bodyItem = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
// Row: whileInView="show" initial="hidden" viewport={{ once: true, amount: 0.3 }}
```

### C. Accessibility & reduced motion
- `prefers-reduced-motion: reduce` (enforced globally): **drop all entry transforms and hover scaling**; render final state, allow only a ≤200ms opacity fade. Gate Framer variants with `useReducedMotion()` → opacity-only / instant.
- Whole-row link has a descriptive accessible name (`"FFI HR System — Enterprise Software, view case study"`). Decorative media + arrow are `aria-hidden`.
- Tag list is a real `<ul>`; status pill text is readable (not color-only — the word carries meaning).
- Maintain AA contrast: descriptions use `--foreground-secondary` on white (passes for body size).

### D. Responsive interaction notes
- Touch devices: no hover; entry animations still run. CTA arrow + underline render in their rest state (visible affordance via the `→` glyph and link styling).
- `< 48rem`: rows stack (media top); row gap reduces to `4rem`; media keeps 16:10; column-swap alternation disabled.

---

## Tokens referenced (no new tokens introduced)
Colors: `--background`, `--background-secondary`, `--foreground`, `--foreground-secondary`, `--foreground-muted`, `--brand-primary`, `--brand-soft`, `--success`, `--warning`, `--border`.
Type: `--text-heading-1`, `--text-heading-3`, `--text-body`, `--text-body-small`, `--text-caption`.
Radius: `--radius-large`, `--radius-pill`. Shadow: `--shadow-soft`, `--shadow-medium`.
Easing: `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

> No 3D/Canvas. No new tokens. Five real projects only. Placeholder media is honest and CLS-safe, upgrading to real screenshots with zero layout change.

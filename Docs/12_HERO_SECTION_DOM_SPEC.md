# Nilo Hero Section — DOM Specification (Phase 1)

> **Scope:** Standard HTML/DOM + CSS/Tailwind only.
> **Explicitly out of scope for this phase:** 3D, WebGL, React Three Fiber, Canvas, particles.
> The 3D ecosystem described in `10_HERO_SCENE_SPEC.md` is layered in a later phase. This document defines the **static, accessible, content-first hero** that ships first and remains the reduced-motion fallback.

---

## 1. Purpose & Success Criteria

The hero is the first 100vh a visitor sees. With no imagery, the layout, type, and motion alone must say:

> "If this is their website, they can build something great for my business."

A visitor must, within one second, understand: **Nilo builds businesses through software, AI, and digital products** — and see one obvious way to act (**Start a Project**).

---

## 2. Layout Direction

**Chosen layout: Centered, vertically-stacked, single optical column.**

Rationale: For a one-line declarative headline ("We build businesses."), a centered axis reads as the most confident, Apple-keynote posture. Asymmetry is reserved for content-dense sections later (Selected Work, Capabilities). Premium feeling here comes from **whitespace and restraint**, not from layout complexity.

```
┌───────────────────────────────────────────────────────────┐
│                                                           │  ← top padding (nav clearance)
│                                                           │
│                  [ eyebrow / status pill ]                │  ← optional, muted
│                                                           │
│                  We build businesses.                     │  ← headline (hero size)
│                                                           │
│        Custom software, AI solutions, and digital         │  ← supporting (max ~58ch)
│        experiences designed around your business.         │
│                                                           │
│            [ Start a Project ]   View Work →              │  ← primary + secondary CTA
│                                                           │
│                                                           │
│                       ↓ scroll                            │  ← scroll cue (subtle)
└───────────────────────────────────────────────────────────┘
```

- **Section:** `min-height: 100svh` (use `svh`, not `vh`, to avoid mobile URL-bar jump). Full-bleed white background (`--background`).
- **Inner container:** centered, `max-width` clamp, horizontal auto margins.
- **Vertical alignment:** content optically centered, biased slightly upward (~45% from top) so the scroll cue and the section transition breathe at the bottom.
- **Text alignment:** centered for headline + supporting; CTA row centered.

---

## 3. Component Hierarchy

```
<section> HeroSection                aria-label="Nilo introduction"
└── <div> hero__container            (max-width wrapper, centered)
    └── <div> hero__content          (stacked flex column, gap-driven)
        ├── <p>   hero__eyebrow       (optional) "All-in-one technology partner"
        ├── <h1>  hero__headline       "We build businesses."
        ├── <p>   hero__support         supporting paragraph
        ├── <div> hero__actions        (CTA row)
        │   ├── <a> hero__cta-primary   "Start a Project"  → /contact
        │   └── <a> hero__cta-secondary "View Work →"      → /work
        └── <div> hero__scroll-cue     (subtle "scroll" affordance, bottom-anchored)
```

Notes for Codex:
- Exactly **one `<h1>` per page** — it lives here.
- `hero__eyebrow` is optional; ship it muted and small. It earns trust without a paragraph (respects "no long boring paragraphs").
- CTAs are anchors styled as buttons (real navigation, not JS-only handlers). Primary = filled; secondary = quiet text + arrow.
- `hero__scroll-cue` is decorative → `aria-hidden="true"`.

---

## 4. Typography

All values map to existing tokens in `globals.css`. Use `clamp()` for fluid scaling so the hero never overflows on small screens while keeping the desktop impact of `--text-hero` (4.5rem).

| Element | Token (desktop target) | Fluid size (`clamp`) | Weight | Line-height | Tracking | Color |
|---|---|---|---|---|---|---|
| `hero__eyebrow` | `--text-caption` (0.875rem) | `0.875rem` (fixed) | 500 | 1.4 | `+0.08em`, `uppercase` | `--foreground-muted` |
| `hero__headline` | `--text-hero` (4.5rem) | `clamp(2.75rem, 7vw + 0.5rem, 4.5rem)` | 700 | 1.05 | `-0.02em` | `--foreground` |
| `hero__support` | `--text-body-large` (1.25rem) | `clamp(1.125rem, 1.2vw + 0.9rem, 1.25rem)` | 400 | 1.6 | `0` | `--foreground-secondary` |
| `hero__cta-primary` (label) | `--text-body-small` (1rem) | `1rem` | 600 | 1 | `0` | `#ffffff` |
| `hero__cta-secondary` (label) | `--text-body-small` (1rem) | `1rem` | 500 | 1 | `0` | `--foreground-secondary` → `--foreground` on hover |
| `hero__scroll-cue` | `--text-caption` (0.875rem) | `0.8125rem` | 500 | 1 | `+0.06em`, `uppercase` | `--foreground-muted` |

**Headline treatment**
- Single line on desktop; allow natural wrap on mobile. Keep the period — it's the full stop that makes the statement feel finished and confident.
- Optional accent (subtle, on-brand): wrap "**businesses**" in a `<span class="hero__headline-accent">` colored `--brand-primary` (`#10b991`). Default recommendation: **keep it solid `--foreground`** for maximum Apple-restraint; the accent span is available as a toggle. Do **not** use gradients or glow.

**Supporting paragraph**
- `max-width: 34rem` (~52–58 characters) for ideal measure. Centered via `margin-inline: auto`.

---

## 5. Spacing System

Use the project's whitespace-forward rhythm. Values in `rem` (1rem = 16px).

### Section padding
| Property | Mobile | Desktop (≥768px) |
|---|---|---|
| `padding-top` | `7rem` (nav clearance) | `8.5rem` |
| `padding-bottom` | `4rem` | `5rem` |
| `padding-inline` | `1.5rem` | `2rem` |

### Container
- `max-width: 72rem` (1152px) outer; content column constrained tighter by element-level max-widths above.

### Vertical rhythm (gap between stacked children of `hero__content`)
| Gap | Value | Notes |
|---|---|---|
| eyebrow → headline | `1.25rem` | tight, grouped |
| headline → support | `1.75rem` (mobile) / `2rem` (desktop) | clear breath under the statement |
| support → actions | `2.5rem` (mobile) / `3rem` (desktop) | generous; lets CTA stand alone |
| content → scroll-cue | `auto` (push to bottom) | scroll cue absolutely/flex-pinned near section bottom, ~`2.5rem` from edge |

### CTA row
- `gap` between primary and secondary: `1.5rem`.
- Stack vertically (`flex-direction: column`, full-width primary) below `30rem` (`--breakpoint-xs`); row above it.

---

## 6. CTA Specifications

### Primary — "Start a Project"
| Property | Value |
|---|---|
| Background | `--brand-primary` (`#10b991`) |
| Hover background | `--brand-hover` (`#34d399`) |
| Text | `#ffffff`, weight 600, `--text-body-small` |
| Padding | `0.875rem 1.75rem` (14px / 28px) |
| Radius | `--radius-pill` (9999px) |
| Shadow (rest) | `--shadow-soft` |
| Shadow (hover) | `--shadow-medium` |
| Hover transform | `translateY(-2px)` |
| Transition | `200ms var(--ease-out-expo)` on `transform, box-shadow, background-color` |
| Focus | inherits global `:focus-visible` (2px brand outline, 3px offset) |

### Secondary — "View Work →"
| Property | Value |
|---|---|
| Background | transparent |
| Text | `--foreground-secondary` → `--foreground` on hover |
| Arrow | `→` glyph (or inline SVG), translates `+4px` on x on hover |
| Padding | `0.875rem 0.5rem` (keeps a tap target without a visible box) |
| Transition | `200ms var(--ease-out-expo)` on `color`; arrow `transform` same easing |

> Per `.agent/CLAUDE.md`: Primary CTA = **Start a Project**, Secondary = **View Work**. Both are real links (`/contact`, `/work`).

### Scroll cue
- Text label "Scroll" (uppercase, muted) above a 1px vertical line or small chevron.
- Continuous, very subtle loop: `translateY` 0 → 6px → 0 over `2s`, `ease-in-out`, infinite. Disabled under reduced-motion.

---

## 7. Motion Specification (Entry Timeline)

**Library:** Framer Motion (per tech stack). All entry motion is **opacity + transform only** (GPU-friendly, no layout properties animated).

### Shared easing (from tokens)
- Primary easing: **`cubic-bezier(0.16, 1, 0.3, 1)`** → `--ease-out-expo`. This is the signature "ease-out-expo" curve: fast start, long graceful settle. Use it for every entry tween.

### Entry values
- Initial: `opacity: 0`, `translateY: 24px`.
- Animate to: `opacity: 1`, `translateY: 0`.
- Per-element duration: **`0.8s`** (800ms).
- Trigger: on mount (above the fold → no scroll trigger needed). Begin after a `0.1s` mount settle delay.

### Staggered timeline (orchestrated)

| # | Element | Delay (from hero mount) | Duration | Transform | Easing |
|---|---|---|---|---|---|
| 1 | `hero__eyebrow` | `0.10s` | `0.8s` | y: 16px → 0 | `cubic-bezier(0.16,1,0.3,1)` |
| 2 | `hero__headline` | `0.20s` | `0.8s` | y: 24px → 0 | `cubic-bezier(0.16,1,0.3,1)` |
| 3 | `hero__support` | `0.34s` | `0.8s` | y: 24px → 0 | `cubic-bezier(0.16,1,0.3,1)` |
| 4 | `hero__actions` | `0.48s` | `0.8s` | y: 20px → 0 | `cubic-bezier(0.16,1,0.3,1)` |
| 5 | `hero__scroll-cue` | `0.90s` | `0.6s` | opacity only | `cubic-bezier(0.16,1,0.3,1)` |

- **Stagger interval:** ~`0.14s` between elements 1→4. This creates a smooth top-to-bottom "rise" rather than a single block fade.
- Total entry sequence resolves by ~`1.5s` (scroll cue finishes last at ~`1.5s`).

**Framer Motion implementation hint (orchestration):**
```ts
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: { delayChildren: 0.1, staggerChildren: 0.14 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT_EXPO },
  },
};
```
Apply `variants={container}` to `hero__content` with `initial="hidden" animate="show"`, and `variants={item}` to each child. (The scroll cue can use a longer `delay` or sit outside the stagger with its own `transition`.)

### Hover / micro-interactions (continuous, not entry)
| Element | Interaction | Spec |
|---|---|---|
| Primary CTA | hover | `translateY(-2px)` + shadow soft→medium, `200ms ease-out-expo` |
| Primary CTA | active/press | `translateY(0) scale(0.98)`, `120ms` |
| Secondary CTA | hover | arrow `translateX(+4px)`, color shift, `200ms ease-out-expo` |
| Scroll cue | idle loop | `y: 0→6→0`, `2s`, `ease-in-out`, infinite |

---

## 8. Accessibility

- **Reduced motion:** Respect `prefers-reduced-motion: reduce` (already enforced globally in `globals.css`). In reduced mode: **no slide/stagger, no idle scroll-cue loop** — render content at final state, optionally a single ≤200ms opacity fade. Framer Motion: gate variants with `useReducedMotion()` and fall back to `opacity`-only / instant.
- **Semantics:** one `<h1>`; CTAs are `<a>` with descriptive text (avoid "click here"). Secondary arrow is decorative (`aria-hidden`), the link text "View Work" carries meaning.
- **Contrast:** `--foreground` (#0f172a) on white and white on `--brand-primary` (#10b991) both pass AA for their sizes. `--foreground-muted` is for large/secondary text only.
- **Focus:** rely on global `:focus-visible` (2px `--brand-primary`, 3px offset). Do not remove outlines.
- **Decorative elements:** scroll cue `aria-hidden="true"`.

---

## 9. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| `< 30rem` (`--breakpoint-xs`) | Headline `clamp` floor ~2.75rem; CTAs stack full-width (primary on top); section `padding-top: 7rem`. |
| `30rem – 48rem` | CTAs become a centered row; headline scales via `clamp`. |
| `≥ 48rem` | Full vertical rhythm (desktop gaps); headline approaches `--text-hero` (4.5rem). |
| `≥ 72rem` | Container caps at `max-width: 72rem`; whitespace grows around the column. |

- Use `100svh` for the section min-height across all breakpoints to avoid mobile viewport jump.

---

## 10. Tokens Referenced (no new tokens introduced)

Colors: `--background`, `--foreground`, `--foreground-secondary`, `--foreground-muted`, `--brand-primary`, `--brand-hover`.
Type scale: `--text-hero`, `--text-body-large`, `--text-body-small`, `--text-caption`.
Radius: `--radius-pill`.
Shadow: `--shadow-soft`, `--shadow-medium`.
Easing: `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

> This phase introduces **no** new design tokens and **no** 3D/Canvas. It is intentionally implementable, performant, and serves as the permanent reduced-motion / no-WebGL fallback for the richer hero scene defined in `10_HERO_SCENE_SPEC.md`.

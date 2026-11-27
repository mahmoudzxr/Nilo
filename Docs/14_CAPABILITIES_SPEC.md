# Nilo Homepage — "Capabilities" Section Specification (Phase 1, DOM)

> **Scope:** Standard HTML/DOM + CSS/Tailwind v4 only. No 3D / WebGL / Canvas.
> **Section position:** Homepage section 3, after "Selected Work" (`13_SELECTED_WORK_SPEC.md`).
> **Sources of truth:** `BRAND_SYSTEM.md` (service list), `CONTENT_STRATEGY.md` (Services copy + SEO keywords), `04_CASE_STUDIES.md` (real tech actually shipped). Every capability below maps to work Nilo has demonstrably done — no invented services, no pricing, no client lists, no exaggerated claims.
> Narrative job: prove the **"all-in-one technology partner"** positioning by showing breadth that is real, not aspirational.

---

## [COPY & CONTENT]

### Section framing
(Aligns with the official Services messaging in `CONTENT_STRATEGY.md`.)

| Slot | Copy | Notes |
|---|---|---|
| Eyebrow | `Capabilities` | Uppercase, muted, tracked. |
| Section headline | `Built around your business.` | Official Services headline. ≤ 8 words, on-brand. |
| Description | `Technology tailored to the way your business operates — from custom software to AI, infrastructure, and the web.` | 1 sentence. Names the four domains so the grid feels promised, then delivered. No jargon. |

### Domain cards (4) — real capabilities only

Four domains, each grounded in shipped work. Each card carries: an **eyebrow index** (`01`–`04`), a **domain title**, a **one-line value statement** (≤ 2 short sentences), and a **list of 4 concrete capabilities** (real, traceable to case studies / declared services). No outcome claims, no metrics.

---

**01 — Custom Software**
- Statement: `Enterprise platforms built end to end — the systems your operation runs on.`
- Capabilities:
  - `HR & workforce platforms` *(FFI HR System, TeamINS)*
  - `Operations & admin dashboards`
  - `Role-based access & approval workflows`
  - `Real-time, multi-tenant architecture` *(Tawlax)*
- Grounding: FFI HR System, TeamINS, Tawlax — all "Full Product Development."

**02 — AI & Automation**
- Statement: `Practical AI and automation that removes manual work from day-to-day operations.`
- Capabilities:
  - `Machine learning integration` *(IoT Environmental Monitoring)*
  - `Workflow & process automation`
  - `Analytics & productivity insights` *(TeamINS)*
  - `Alerting & anomaly detection`
- Grounding: ML in the IoT platform; productivity scoring / burnout & idle alerts in TeamINS; AI automation is a declared core service.

**03 — Infrastructure & IoT**
- Statement: `Connected hardware and reliable infrastructure — cloud or fully on-premise.`
- Capabilities:
  - `ESP32 / MQTT sensor systems` *(IoT, Greenhouse)*
  - `Cloud & on-premise deployment` *(Docker, AWS, Nginx, Tailscale)*
  - `Real-time data pipelines` *(WebSockets, Redis)*
  - `Monitoring dashboards & alerts`
- Grounding: IoT Environmental Monitoring, Greenhouse Monitoring; deployment stacks across all projects.

**04 — Web Platforms**
- Statement: `Fast, modern web products — from customer-facing apps to internal tools.`
- Capabilities:
  - `Next.js & React applications` *(Tawlax)*
  - `Responsive, accessible interfaces`
  - `Real-time interfaces` *(Django Channels, WebSockets)*
  - `API-driven product architecture` *(Django REST Framework)*
- Grounding: Tawlax (Next.js), React/TS across the portfolio, DRF APIs everywhere.

### Honesty guardrails (hard constraints)
- No pricing, packages, or "starting from."
- No client names/logos beyond the real case-study projects (and those stay in "Selected Work").
- No "#1", "world-class", "industry-leading", or count claims.
- Capabilities are **categories of work Nilo has done or declared**, phrased as competencies — never invented features.

### Optional closing line (under the grid)
- `One partner, across the whole stack.` — reinforces all-in-one without a CTA (the section's CTA pressure belongs to the Final CTA section). Keep it muted, centered, single line.

---

## [LAYOUT & GRID]

### Chosen layout: **2×2 capability grid** (calm, symmetric, Linear-precise)

After the *asymmetric, scroll-shifting* "Selected Work" rows, this section resets to a **steady, symmetric 2×2 grid**. The contrast is intentional: Work = editorial storytelling; Capabilities = structured, scannable proof of breadth. Four equal cards say "complete, balanced, all-in-one" better than an off-kilter layout would.

```
SECTION HEADER  (centered)
   Capabilities
   Built around your business.
   Technology tailored to the way your business operates…

┌───────────────────────────┬───────────────────────────┐
│ 01  Custom Software        │ 02  AI & Automation        │
│ statement                  │ statement                  │
│ • capability               │ • capability               │
│ • capability               │ • capability               │
│ • capability • capability  │ • capability • capability  │
├───────────────────────────┼───────────────────────────┤
│ 03  Infrastructure & IoT   │ 04  Web Platforms          │
│ …                          │ …                          │
└───────────────────────────┴───────────────────────────┘

            One partner, across the whole stack.
```

- **Desktop (≥ 64rem):** 2 columns × 2 rows, equal-height cards (`align-items: stretch`).
- **Tablet (48–64rem):** 2 columns (cards may vary in height; fine).
- **Mobile (< 48rem):** single column, stacked, full-width cards.
- Header **centered** (the hero is centered, work is left-aligned; centering here keeps the section feeling like a balanced "menu" of services).

### Component hierarchy
```
<section> Capabilities                 aria-labelledby="cap-heading"
└── <div> cap__container                (max-width wrapper)
    ├── <header> cap__header             (centered)
    │   ├── <p>  cap__eyebrow            "Capabilities"
    │   ├── <h2 id="cap-heading"> cap__title   "Built around your business."
    │   └── <p>  cap__desc
    ├── <ul> cap__grid                   (role=list; 4 items)
    │   └── <li> cap__card × 4
    │       ├── <span> cap__index        "01"
    │       ├── <h3>   cap__name         "Custom Software"
    │       ├── <p>    cap__statement
    │       └── <ul>   cap__list         (li × 4 capabilities)
    │           └── <li> cap__item       (• label)
    └── <p> cap__footnote                "One partner, across the whole stack."
```

Codex notes:
- Cards are **not links** in this phase (no per-service detail pages yet) → render as `<li>`, not `<a>`. If/when `/services/[slug]` exists, promote the card to a link and the hover state already fits.
- Use a real nested `<ul>` for capabilities — semantic, screen-reader friendly. Bullet is a styled `::before` dot in `--brand-primary`, not a list-style image.
- `cap__index` is decorative numbering → `aria-hidden="true"`.

### Spacing system (Tailwind v4 tokens / `globals.css`)

| Property | Mobile | Desktop (≥ 768px) |
|---|---|---|
| Section `padding-block` | `5rem` | `8rem` |
| Section `padding-inline` | `1.5rem` | `2rem` |
| Container `max-width` | `72rem` (1152px) | `72rem` |
| Header → grid gap | `3rem` | `4rem` |
| **Grid gap** (between cards) | `1.25rem` | `1.5rem` |
| Card `padding` | `1.75rem` | `2.5rem` |
| index → name | `1rem` | `1.25rem` |
| name → statement | `0.625rem` | `0.75rem` |
| statement → list | `1.25rem` | `1.5rem` |
| `cap__list` item gap | `0.625rem` | `0.75rem` |
| grid → footnote | `2.5rem` | `3.5rem` |
| Header text max-width | — | `36rem` (centered) |

- Tight grid gap (1.5rem) + generous card padding (2.5rem) = cards read as one cohesive panel set, not scattered tiles. This is the Linear-precise feel.

### Card surface (rest state)
| Property | Value |
|---|---|
| Background | `--background` (#fff) |
| Border | `1px solid --border` (#e2e8f0) |
| Radius | `--radius-large` (24px) |
| Shadow | none at rest (flat, clean) |
| Min-height | equal via grid `stretch` |

### Typography (tokens)
| Element | Token | Weight | Color |
|---|---|---|---|
| `cap__eyebrow` | `--text-caption` (0.875rem) | 500 | `--foreground-muted`, uppercase `+0.08em` |
| `cap__title` | `clamp(1.875rem, 4vw, --text-heading-1)` (→3rem) | 700 | `--foreground`, `-0.02em` |
| `cap__desc` | `--text-body` (1.125rem) | 400 | `--foreground-secondary`, line-height 1.6 |
| `cap__index` | `--text-caption` (0.875rem) | 600 | `--brand-primary`, mono optional |
| `cap__name` | `--text-heading-4` (1.5rem) | 700 | `--foreground` |
| `cap__statement` | `--text-body-small` (1rem) | 400 | `--foreground-secondary`, line-height 1.55 |
| `cap__item` | `--text-body-small` (1rem) | 500 | `--foreground` (label) |
| `cap__footnote` | `--text-body` (1.125rem) | 500 | `--foreground-muted`, centered |

---

## [INTERACTION & MOTION]

### A. Hover states — premium, restrained (no random animation)

The brief is "subtle border glows or background changes." Cards lift gently and the brand accent breathes in. Transform/opacity/color only.

Trigger on `:hover` and `:focus-within` of the card.

| Target | Rest → Hover | Transition |
|---|---|---|
| `cap__card` border | `--border` → `--brand-primary` at ~50% (`rgb(16 185 145 / 50%)`) | `300ms var(--ease-out-expo)` |
| `cap__card` background | `#fff` → `--background-secondary` (#f8fafc) *(barely-there warmth)* | `300ms var(--ease-out-expo)` |
| `cap__card` shadow | none → `--shadow-soft` | `300ms var(--ease-out-expo)` |
| `cap__card` "glow" (`::after`) | `opacity 0` → `opacity 1` — a soft inset/outer ring: `box-shadow: 0 0 0 1px rgb(16 185 145 / 20%), 0 8px 24px rgb(16 185 145 / 8%)` | `300ms var(--ease-out-expo)` |
| `cap__index` | `--brand-primary` → `--brand-hover` (#34d399) | `200ms var(--ease-out-expo)` |
| `cap__card` lift | `translateY(0 → -3px)` | `300ms var(--ease-out-expo)` |

- The "glow" is a **single soft cyan ring + faint cyan shadow**, not a neon bloom (respects "avoid excessive glow / overloaded animations"). One change, eased once.
- No icon spin, no rotation, no scale on text. The whole card moves as one quiet unit.
- Active/press (if later made a link): `translateY(-1px)`, `120ms`.

### B. Scroll-triggered entry (Framer Motion)

The four cards rise and fade **in sequence** as the grid enters view — a left-to-right, top-to-bottom reveal that reads like the capabilities are "assembling."

**Easing:** `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.
**Trigger:** `whileInView`, `viewport={{ once: true, amount: 0.25 }}`.

| Element | Initial | Animate to | Duration | Delay / stagger |
|---|---|---|---|---|
| `cap__header` (stagger parent) | — | — | — | `staggerChildren 0.1s` |
| header children (eyebrow, title, desc) | `opacity 0, y 20` | `opacity 1, y 0` | `0.7s` | each `+0.1s` |
| `cap__grid` (stagger parent) | — | — | — | `delayChildren 0.1s, staggerChildren 0.1s` |
| `cap__card` | `opacity 0, y 28` | `opacity 1, y 0` | `0.7s` | staggered `0.1s` (order 01→04) |
| `cap__footnote` | `opacity 0, y 16` | `opacity 1, y 0` | `0.6s` | after cards |

**Implementation hint:**
```ts
const EASE = [0.16, 1, 0.3, 1] as const;

const grid = {
  hidden: {},
  show:   { transition: { delayChildren: 0.1, staggerChildren: 0.1 } },
};

const card = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
// <motion.ul variants={grid} initial="hidden" whileInView="show"
//            viewport={{ once: true, amount: 0.25 }}>
//   <motion.li variants={card} … /> × 4
```

- Inner capability bullets do **not** individually animate — that would be over-animated. They arrive with their card.

### C. Accessibility & reduced motion
- `prefers-reduced-motion: reduce` (global): no `y` transforms, no lift, no glow ring transition — render final state, allow ≤200ms opacity fade only. Gate Framer variants via `useReducedMotion()`.
- Headings nest correctly: section `<h2>`, card names `<h3>`. Decorative index numbers `aria-hidden`.
- Capability lists are real `<ul>`/`<li>`; bullet dots are CSS (`::before`), not content.
- Contrast: card text on `#fff` / `#f8fafc` hover bg all pass AA. Cyan border at 50% is decorative; it is **not** the only cue (the lift + shadow also signal hover).
- Keyboard: `:focus-within` mirrors `:hover` so tabbing through (once cards become links) shows identical feedback.

### D. Responsive notes
- Touch: no hover; entry animations run; cards render flat (rest state) with full readability.
- `< 48rem`: single column; grid gap `1.25rem`; card padding `1.75rem`; stagger reduces perceived to top-to-bottom.

---

## Tokens referenced (no new tokens introduced)
Colors: `--background`, `--background-secondary`, `--foreground`, `--foreground-secondary`, `--foreground-muted`, `--brand-primary`, `--brand-hover`, `--border`.
Type: `--text-heading-1`, `--text-heading-4`, `--text-body`, `--text-body-small`, `--text-caption`.
Radius: `--radius-large`. Shadow: `--shadow-soft`.
Easing: `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

> No 3D/Canvas. No new tokens. Four domains, every capability traceable to real shipped work or a declared core service. No pricing, no client lists, no exaggerated claims.

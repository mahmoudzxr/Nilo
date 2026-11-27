# Nilo Homepage — "Process" Section Specification (Phase 1, DOM)

> **Scope:** Standard HTML/DOM + CSS/Tailwind v4 only. No 3D / WebGL / Canvas.
> **Section position:** Homepage section 4, after "Capabilities" (`14_CAPABILITIES_SPEC.md`).
> **Sources of truth:** `CONTENT_STRATEGY.md` (Process copy), `BRAND_SYSTEM.md` (voice), `04_CASE_STUDIES.md` ("Full Product Development" role). Methodology is the real four-stage flow: **Discovery → Collaborative Design → Implementation & Testing → Deployment & Hand-off.** No invented client workflows, no agency buzzwords.
> Narrative job: show that Nilo is a **partner** (discovery to deployment), not a vendor — and that the process is calm, structured, and complete.

---

## [COPY & CONTENT]

### Section framing
(Uses the official Process messaging from `CONTENT_STRATEGY.md`.)

| Slot | Copy | Notes |
|---|---|---|
| Eyebrow | `Process` | Uppercase, muted, tracked. |
| Section headline | `From idea to impact.` | Official Process headline. ≤ 8 words, on-brand. |
| Description | `We partner with businesses from discovery to deployment.` | One line. States the span of the partnership. No jargon. |

### The four steps

Each step exposes: a **step number** (`01`–`04`), a **title**, a **short description** (1–2 sentences, plain language), and a small list of **concrete deliverables/inputs** (3 each) so the step feels real and specific — not a buzzword. Phrasing stays grounded in how a full product build actually runs; nothing fabricated about specific clients.

---

**01 — Discovery**
- Description: `We start by understanding your business — how it works, where the friction is, and what success looks like.`
- Inputs / deliverables:
  - `Goals & requirements`
  - `Scope & timeline`
  - `Technical approach`

**02 — Collaborative Design**
- Description: `We shape the solution together — structure, flows, and interface — so the build is aligned before a line of code.`
- Inputs / deliverables:
  - `User flows & structure`
  - `UI design & prototype`
  - `Architecture plan`

**03 — Implementation & Testing**
- Description: `We build in focused iterations and test as we go, keeping you in the loop at every milestone.`
- Inputs / deliverables:
  - `Iterative development`
  - `Quality & testing`
  - `Progress reviews`

**04 — Deployment & Hand-off**
- Description: `We ship to production and hand over a system you fully own — documented and ready to scale.`
- Inputs / deliverables:
  - `Production deployment`
  - `Documentation`
  - `Support & handover`

### Optional closing line (under the timeline)
- `One partner, start to finish.` — reinforces the partnership theme. Muted, centered, single line. No CTA here (CTA pressure belongs to the Final CTA section).

### Honesty guardrails (hard constraints)
- No fake client names, quotes, durations ("delivered in 2 weeks"), or success percentages.
- No buzzwords: avoid "synergy", "agile transformation", "end-to-end solutioning", "best-in-class". (Brand voice rules.)
- Deliverables are **categories of work that genuinely happen in a full product build** — phrased as competencies, not promises about a specific client.

---

## [LAYOUT & TIMELINE]

### Chosen layout: **Horizontal connected timeline (desktop) → vertical stepped stack (mobile)**

A single connecting line threads all four steps, with a node marker per step. This is the clearest possible expression of *sequence* — and the line itself becomes the animated "progress" element. After the symmetric 2×2 Capabilities grid, a horizontal flow re-introduces directional movement ("idea → impact").

**Desktop (≥ 64rem):** 4 columns in a row, a horizontal line running through the node markers near the top of each step, content below each node.

```
SECTION HEADER (centered)
   Process
   From idea to impact.
   We partner with businesses from discovery to deployment.

   ●━━━━━━━━━━●━━━━━━━━━━●━━━━━━━━━━●      ← connecting line + nodes
   01         02         03         04
   Discovery  Collab.    Impl. &    Deploy &
              Design     Testing    Hand-off
   desc       desc       desc       desc
   • input    • input    • input    • input
   • input    • input    • input    • input
   • input    • input    • input    • input
```

**Tablet (48–64rem):** 2×2 of steps; connecting line hidden (it doesn't read across a wrap) — node numbers carry the sequence.

**Mobile (< 48rem):** vertical stack; a **vertical** connecting line runs down the left through the node markers, content to the right of each node.

```
●  01  Discovery
│  desc
│  • input  • input  • input
●  02  Collaborative Design
│  …
●  03  Implementation & Testing
│  …
●  04  Deployment & Hand-off
   …
```

- Node markers: small circles (`16px`) on the line, brand-colored when "reached," neutral when ahead (see motion).
- The line sits **behind** the nodes (z-index) and is the progress-fill element.

### Component hierarchy
```
<section> Process                      aria-labelledby="process-heading"
└── <div> proc__container               (max-width wrapper)
    ├── <header> proc__header            (centered)
    │   ├── <p>  proc__eyebrow           "Process"
    │   ├── <h2 id="process-heading"> proc__title   "From idea to impact."
    │   └── <p>  proc__desc
    ├── <ol> proc__timeline              (ordered = sequence; aria-label="How we work")
    │   ├── <div> proc__line             (track + fill, aria-hidden)  ← absolutely positioned
    │   └── <li> proc__step × 4
    │       ├── <div> proc__node         (marker, aria-hidden) ├─ <span> proc__node-dot
    │       ├── <span> proc__index       "01"
    │       ├── <h3>   proc__step-title  "Discovery"
    │       ├── <p>    proc__step-desc
    │       └── <ul>   proc__deliverables (li × 3)
    └── <p> proc__footnote               "One partner, start to finish."
```

Codex notes:
- `<ol>`/`<li>` is the correct semantic for an ordered process; the visual numbers reinforce it but the list order carries meaning for assistive tech.
- `proc__line` (track + animated fill) and `proc__node` markers are **decorative** → `aria-hidden="true"`. The number + title convey order to screen readers.
- The connecting line is one element with a track (`--border`) and a fill (`--brand-primary`) overlay whose width/height animates.
- Steps are **not links** (no per-step detail page) → `<li>`, not `<a>`.

### Spacing system (Tailwind v4 tokens / `globals.css`)

| Property | Mobile | Desktop (≥ 768px) |
|---|---|---|
| Section `padding-block` | `5rem` | `8rem` |
| Section `padding-inline` | `1.5rem` | `2rem` |
| Container `max-width` | `72rem` (1152px) | `72rem` |
| Header → timeline gap | `3rem` | `4.5rem` |
| **Step gap** (between columns/rows) | `2.5rem` (vertical) | `2rem` (horizontal column gap) |
| Node diameter | `16px` | `16px` |
| Node dot (inner) | `6px` | `6px` |
| Line thickness | `2px` | `2px` |
| Node → index gap | `1rem` | `1.25rem` |
| index → step-title | `0.5rem` | `0.625rem` |
| step-title → desc | `0.625rem` | `0.75rem` |
| desc → deliverables | `1rem` | `1.25rem` |
| `proc__deliverables` item gap | `0.5rem` | `0.625rem` |
| Mobile vertical line inset (left) | `7px` (centers under 16px node) | — |
| Mobile node → content gap | `1.25rem` | — |
| timeline → footnote | `2.5rem` | `3.5rem` |

- Desktop line vertical position: aligned to the node center, ~`8px` from the top of each step block. Content flows beneath.
- Equal column widths via grid `repeat(4, 1fr)`; the line spans from the **center of step 01's node to the center of step 04's node** (not edge-to-edge) so it terminates cleanly on the markers.

### Typography (tokens)
| Element | Token | Weight | Color |
|---|---|---|---|
| `proc__eyebrow` | `--text-caption` (0.875rem) | 500 | `--foreground-muted`, uppercase `+0.08em` |
| `proc__title` | `clamp(1.875rem, 4vw, --text-heading-1)` (→3rem) | 700 | `--foreground`, `-0.02em` |
| `proc__desc` | `--text-body` (1.125rem) | 400 | `--foreground-secondary` |
| `proc__index` | `--text-caption` (0.875rem) | 600 | `--brand-primary` |
| `proc__step-title` | `--text-heading-4` (1.5rem) | 700 | `--foreground` |
| `proc__step-desc` | `--text-body-small` (1rem) | 400 | `--foreground-secondary`, line-height 1.55 |
| `proc__deliverables li` | `--text-caption` (0.875rem) | 500 | `--foreground-muted` |
| `proc__footnote` | `--text-body` (1.125rem) | 500 | `--foreground-muted`, centered |

- Deliverable bullets: small `::before` dot in `--brand-primary` (4px), `--foreground-muted` text — quiet, factual.

---

## [INTERACTION & MOTION]

### A. Hover / active states — restrained (highlight, not bounce)

Trigger on `:hover` / `:focus-within` of each `proc__step`.

| Target | Rest → Hover | Transition |
|---|---|---|
| `proc__node-dot` | `--border-strong` fill → `--brand-primary` fill, dot scales `6px → 8px` (inner) | `250ms var(--ease-out-expo)` |
| `proc__node` ring | `0 0 0 0` → `0 0 0 4px rgb(16 185 145 / 12%)` (soft halo) | `250ms var(--ease-out-expo)` |
| `proc__index` | `--brand-primary` → `--brand-hover` | `200ms var(--ease-out-expo)` |
| `proc__step-title` | `--foreground` (no color change; optional `translateY(-1px)` on whole step) | `250ms var(--ease-out-expo)` |
| `proc__deliverables` bullet dots | `--brand-primary` → `--brand-hover` | `200ms` |

- Hovering a step **lights its node** and softly halos it — communicating "this stage" without moving the layout around. No scaling of text blocks, no card lift (these aren't cards), no glow bloom.
- The connecting **line does not react to hover** — it belongs to scroll progress (below), keeping responsibilities separate and the motion purposeful.

### B. Scroll-triggered entrance + progress fill (Framer Motion)

Two coordinated motions: (1) steps fade/rise in sequence, (2) the connecting line **fills** as the section scrolls into view — visually "drawing" the path from idea to impact.

**Easing:** `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.
**Trigger:** `whileInView`, `viewport={{ once: true, amount: 0.3 }}`.

**B1. Step entrance (staggered)**
| Element | Initial | Animate to | Duration | Stagger |
|---|---|---|---|---|
| `proc__header` children | `opacity 0, y 20` | `opacity 1, y 0` | `0.7s` | `0.1s` |
| `proc__timeline` (parent) | — | — | — | `delayChildren 0.25s, staggerChildren 0.15s` |
| `proc__step` | `opacity 0, y 24` | `opacity 1, y 0` | `0.6s` | `0.15s` (01→04) |
| `proc__node-dot` | `scale 0` | `scale 1` | `0.4s` | fires with its step |

**B2. Line progress fill**
- Desktop: line fill animates **`scaleX: 0 → 1`** (transform-origin left). Mobile: **`scaleY: 0 → 1`** (origin top).
- Duration `1.2s`, `ease: EASE`, starting `0.25s` after the timeline enters (so it visibly threads through the nodes roughly in time with their stagger).
- The fill is a brand-colored overlay on the neutral track; as it passes each node, the node already sits "active" from its own entrance.
- **Option (premium upgrade, optional):** bind the fill to scroll position with `useScroll` + `useTransform` so the line fills *as the user scrolls through* the section rather than all at once. Use `offset: ["start 0.8", "end 0.4"]`. Keep it `once`-friendly (don't reverse on scroll-up to avoid distraction). Default to the simpler one-shot fill if scroll-binding adds risk.

**Implementation hint (one-shot version):**
```ts
const EASE = [0.16, 1, 0.3, 1] as const;

const timeline = {
  hidden: {},
  show:   { transition: { delayChildren: 0.25, staggerChildren: 0.15 } },
};
const step = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const lineFill = {
  hidden: { scaleX: 0 },
  show:   { scaleX: 1, transition: { duration: 1.2, ease: EASE, delay: 0.25 } },
};
// <motion.ol variants={timeline} initial="hidden" whileInView="show"
//            viewport={{ once: true, amount: 0.3 }}>
//   <motion.div className="proc__line-fill" variants={lineFill}  // transform-origin:left
//   <motion.li variants={step} … /> × 4
```

- Deliverable bullets do **not** animate individually — they arrive with their step (avoids over-animation).

### C. Accessibility & reduced motion
- `prefers-reduced-motion: reduce` (global): no `y`/scale transforms, **no line fill animation** — render line at full and content at final state; allow ≤200ms opacity fade only. Gate Framer variants with `useReducedMotion()`; for the line, render it pre-filled.
- Semantics: `<ol>` conveys order; section `<h2>`, step titles `<h3>`. Line + nodes `aria-hidden`. Deliverables are real `<ul>`/`<li>`.
- Color is never the only signal: each step's order is in its **number and position**, not just the node color.
- Contrast: all text on white passes AA at its size; muted deliverable text is caption-size on white (passes).
- Keyboard: `:focus-within` mirrors `:hover` so tabbing lights the corresponding node.

### D. Responsive notes
- Touch: no hover; entrance + line fill still run once. Nodes render in active color after entrance.
- `48–64rem`: 2×2 step layout, horizontal line hidden; numbers carry sequence; entrance stagger still 01→04.
- `< 48rem`: vertical line + nodes on the left, content right; line fill animates `scaleY`.

---

## Tokens referenced (no new tokens introduced)
Colors: `--background`, `--foreground`, `--foreground-secondary`, `--foreground-muted`, `--brand-primary`, `--brand-hover`, `--border`, `--border-strong`.
Type: `--text-heading-1`, `--text-heading-4`, `--text-body`, `--text-body-small`, `--text-caption`.
Easing: `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

> No 3D/Canvas. No new tokens. Four real methodology stages, plain-language deliverables, no fake clients, no buzzwords. The connecting line doubles as the "idea → impact" progress animation.

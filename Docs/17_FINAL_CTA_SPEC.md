# Nilo Homepage — "Final CTA" Section Specification (Phase 1, DOM)

> **Scope:** Standard HTML/DOM + CSS/Tailwind v4 only. No 3D / WebGL / Canvas. The "cinematic" feel is achieved with CSS gradients/glow on DOM elements — not WebGL.
> **Section position:** Homepage section 6 (final), after "Why Nilo" (`16_WHY_NILO_SPEC.md`). Closes the page, sits directly above the footer.
> **Sources of truth:** `CONTENT_STRATEGY.md` (Final CTA copy + CTA guidelines), `BRAND_SYSTEM.md` (dark colors), `PROJECT_STATUS.md` (dark cinematic sections approved; theme = "mostly white with occasional dark cinematic sections").
> **Job:** One last, low-friction, high-impact invitation to reach out. The whole-page restraint earns this single dark, confident moment.

---

## [COPY & CONTENT]

### Copy hierarchy
(Uses the official Final CTA messaging from `CONTENT_STRATEGY.md`.)

| Slot | Copy | Notes |
|---|---|---|
| Eyebrow | `Let's build` | Uppercase, tracked. Cyan accent on dark (small, calm). |
| Headline | `Ready to build something remarkable?` | Official Final CTA headline. The page's closing statement — give it the largest type on a dark field. |
| Sub-line | `Let's discuss your next project.` | Official supporting line. One sentence, warm and direct. |
| Primary CTA | `Start a Project` | The site's primary CTA (`CONTENT_STRATEGY.md`). → `/contact`. |
| Secondary action | `Chat on WhatsApp` | Low-friction alternative (approved additional CTA). → `https://wa.me/[CONFIRM]`. |
| Tertiary / quiet | `or email us at [CONFIRM email]` | Plain text link, muted. Gives a no-form escape hatch. |

> **Approved CTA vocabulary** (`CONTENT_STRATEGY.md`): primary `Start a Project`; additional `Chat on WhatsApp`, `Schedule a Call`, `Contact Us`. **Avoid** `Learn More`, `Submit`, `Click Here`.

### Contact details — **[CONFIRM] before launch**
`PROJECT_STATUS.md` lists "Final contact information" and "Final social links" as **open questions**. Do not invent them. Render these as `[CONFIRM]` tokens Codex wires to real values:
- WhatsApp number / `wa.me` link — **[CONFIRM]**
- Contact email — **[CONFIRM]**
- (Optional) "Schedule a Call" booking URL — **[CONFIRM]**; if no booker exists, **omit** this action rather than fake it.

### Honesty guardrails (hard constraints)
- No fake metrics ("join 200+ businesses"), no reviews/testimonials, no "limited spots", no urgency/scarcity theatre, no packages or pricing.
- No countdown timers, no fake "X people viewing".
- Just a clear, calm, true invitation.

### Microcopy notes
- Keep the headline a genuine question — it invites a yes. The sub-line answers *how* (a conversation, not a commitment).
- WhatsApp/email phrased as **lower-commitment** alternatives to the form, honoring "simple fast contact flow" (`GLOBAL_RULES.md`).

---

## [LAYOUT & VISUAL THEME]

### Chosen layout: **Centered, single column, on a dark cinematic panel with massive whitespace**

This is the one approved dark moment on the homepage. After five light sections, the page resolves into a deep navy field — the contrast itself creates impact, no animation gimmicks needed. Content is centered and surrounded by generous space so the headline and button dominate.

```
        (white page above)
┌───────────────────────────────────────────────────────────┐
│   dark navy panel (#091320), soft cyan glow top-center     │
│                                                           │
│                                                           │
│                    LET'S BUILD                            │  ← eyebrow (cyan, small)
│                                                           │
│           Ready to build something remarkable?            │  ← headline (large, white)
│                                                           │
│              Let's discuss your next project.             │  ← sub-line (muted light)
│                                                           │
│        [ Start a Project ]    Chat on WhatsApp            │  ← primary + secondary
│                                                           │
│                or email us at hello@…                     │  ← quiet tertiary
│                                                           │
└───────────────────────────────────────────────────────────┘
        (footer below)
```

### Two presentation options (pick one)
1. **Full-bleed dark band (recommended):** the dark panel spans the full viewport width, edge to edge — most cinematic, clearest "the page is closing." Footer continues the dark theme or returns to white below it.
2. **Inset dark card:** a `--radius-xl` (32px) rounded dark panel inset within the white page (container-bound, side margins). Softer, more "object-like." Use if you want white to frame the moment.

> Default: **Option 1 (full-bleed)** for maximum impact as the page's finale.

### Component hierarchy
```
<section> FinalCTA                      aria-labelledby="cta-heading"
  data-theme="dark"                     (scopes dark tokens / colors)
└── <div> cta__glow                     (decorative radial glow, aria-hidden)
└── <div> cta__container                (max-width, centered)
    ├── <p>   cta__eyebrow              "Let's build"
    ├── <h2 id="cta-heading"> cta__headline   "Ready to build something remarkable?"
    ├── <p>   cta__sub                  "Let's discuss your next project."
    ├── <div> cta__actions
    │   ├── <a> cta__primary            "Start a Project"   → /contact
    │   └── <a> cta__secondary          "Chat on WhatsApp"  → wa.me/[CONFIRM]
    └── <p>   cta__tertiary             "or email us at " <a>[CONFIRM]</a>
```

Codex notes:
- `cta__glow` is purely decorative → `aria-hidden="true"`. CSS radial-gradient, no Canvas.
- CTAs are real `<a>` links (navigation, not JS-only).
- Scope dark styling with a `data-theme="dark"` attribute (or a `.cta--dark` class) so the section overrides the global light tokens locally without affecting the rest of the page.

### Dark theme — colors & surface

| Element | Value | Source |
|---|---|---|
| Panel background (base) | `--background-dark` (#091320) | brand primary dark |
| Panel gradient (subtle depth) | linear/radial blend `#091320 → #0c1a2b`, nudging toward secondary dark `#1F2A44` near the glow | brand secondary dark |
| Top-center glow | radial-gradient, `rgb(16 185 145 / 14%)` → transparent, ~`900px` wide, sitting above the headline; very soft | brand accent `#10b991` |
| Optional hairline top border | `1px` top edge, `rgb(16 185 145 / 25%)` → fading to transparent at sides | accent |
| Eyebrow text | `--brand-primary` (#10b991) | accent |
| Headline text | `#ffffff` | — |
| Sub-line text | `rgb(255 255 255 / 70%)` | muted on dark |
| Tertiary text | `rgb(255 255 255 / 55%)`; link underline on hover | muted |

- Glow must stay **subtle** (`GLOBAL_RULES.md`: avoid excessive glow). One soft cyan bloom top-center, low opacity — atmosphere, not neon.
- No starfields, no particles, no random geometry (Phase 1 = DOM only anyway).

### Spacing system (Tailwind v4 tokens / `globals.css`)

| Property | Mobile | Desktop (≥ 768px) |
|---|---|---|
| Section `padding-block` | `6rem` | `10rem` *(largest on the page — this is the finale; massive whitespace)* |
| Section `padding-inline` | `1.5rem` | `2rem` |
| Container `max-width` | `48rem` (768px) | `48rem` *(narrow → centered, focused)* |
| eyebrow → headline | `1.25rem` | `1.5rem` |
| headline → sub-line | `1.25rem` | `1.5rem` |
| sub-line → actions | `2.5rem` | `3rem` |
| actions → tertiary | `1.5rem` | `1.75rem` |
| Primary ↔ secondary gap | `1rem` | `1.5rem` |
| (Option 2 inset) panel padding | `3rem 1.5rem` | `6rem 4rem` |

- Narrower container (`48rem`) than other sections (`72rem`) tightens focus on the single message.
- Content centered both axes; on tall viewports, vertically center within the band.

### Typography (tokens)
| Element | Token | Weight | Color |
|---|---|---|---|
| `cta__eyebrow` | `--text-caption` (0.875rem) | 600 | `--brand-primary`, uppercase `+0.08em` |
| `cta__headline` | `clamp(2.25rem, 5vw, --text-display)` (→3.75rem) | 700 | `#fff`, `-0.02em`, line-height 1.1 |
| `cta__sub` | `--text-body-large` (1.25rem) | 400 | `rgb(255 255 255 / 70%)`, line-height 1.5 |
| `cta__primary` label | `--text-body-small` (1rem) | 600 | `#fff` |
| `cta__secondary` label | `--text-body-small` (1rem) | 500 | `rgb(255 255 255 / 85%)` → `#fff` on hover |
| `cta__tertiary` | `--text-body-small` (1rem) | 400 | `rgb(255 255 255 / 55%)` |

- Headline uses `--text-display` (3.75rem) rather than `--text-hero` so it reads as a confident close, slightly under the hero's weight (the hero opens; this resolves).

---

## [INTERACTION & MOTION]

### A. Button styles & hover (on dark)

**Primary — "Start a Project"**
| Property | Value |
|---|---|
| Background | `--brand-primary` (#10b991) |
| Hover background | `--brand-hover` (#34d399) |
| Text | `#091320` *(dark text on cyan reads premium & high-contrast on dark)* — or `#fff`; **default dark** for AA punch |
| Padding | `1rem 2rem` (slightly larger than hero — final emphasis) |
| Radius | `--radius-pill` (9999px) |
| Shadow (rest) | `0 8px 24px rgb(16 185 145 / 20%)` (cyan-tinted glow shadow) |
| Hover | `translateY(-2px)`, shadow → `0 12px 32px rgb(16 185 145 / 30%)` |
| Transition | `200ms var(--ease-out-expo)` on transform, box-shadow, background |
| Active | `translateY(0) scale(0.98)`, `120ms` |

**Secondary — "Chat on WhatsApp"**
| Property | Value |
|---|---|
| Background | transparent |
| Border | `1px solid rgb(255 255 255 / 20%)` |
| Hover border | `rgb(255 255 255 / 45%)`, background `rgb(255 255 255 / 6%)` |
| Text | `rgb(255 255 255 / 85%)` → `#fff` |
| Padding | `1rem 1.75rem` |
| Radius | `--radius-pill` |
| Transition | `200ms var(--ease-out-expo)` |
| Optional icon | WhatsApp glyph (inline SVG), `aria-hidden`; label carries meaning |

**Tertiary — email link**
- Plain text; email word underlined on hover (`text-decoration` fade), `rgb(255 255 255 / 55%)` → `85%`.

- Stack primary + secondary vertically (full-width primary) below `30rem` (`--breakpoint-xs`); row above.
- Focus: global `:focus-visible` outline (`--brand-primary`, 3px offset) reads well on dark — keep it.

### B. Scroll-triggered entry (Framer Motion)

The closing line rises into view; the glow breathes up gently behind it for a cinematic "lights up" feel.

**Easing:** `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.
**Trigger:** `whileInView`, `viewport={{ once: true, amount: 0.4 }}` (fire when the band is well into view, so the reveal lands as the finale).

| Element | Initial | Animate to | Duration | Delay / stagger |
|---|---|---|---|---|
| `cta__glow` | `opacity 0, scale 0.9` | `opacity 1, scale 1` | `1.2s` | `0` (slow bloom behind text) |
| `cta__container` (parent) | — | — | — | `delayChildren 0.15s, staggerChildren 0.1s` |
| `cta__eyebrow` | `opacity 0, y 16` | `opacity 1, y 0` | `0.6s` | order 1 |
| `cta__headline` | `opacity 0, y 24` | `opacity 1, y 0` | `0.7s` | order 2 |
| `cta__sub` | `opacity 0, y 20` | `opacity 1, y 0` | `0.6s` | order 3 |
| `cta__actions` | `opacity 0, y 20` | `opacity 1, y 0` | `0.6s` | order 4 |
| `cta__tertiary` | `opacity 0` | `opacity 1` | `0.5s` | order 5 |

**Optional ambient idle (very subtle):** glow opacity drifts `1 → 0.85 → 1` over `6s` ease-in-out infinite — a faint "breathing" light. Disable under reduced-motion. Default: **on, but barely perceptible**; cut it if it draws the eye.

**Implementation hint:**
```ts
const EASE = [0.16, 1, 0.3, 1] as const;

const group = {
  hidden: {},
  show:   { transition: { delayChildren: 0.15, staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};
const glow = {
  hidden: { opacity: 0, scale: 0.9 },
  show:   { opacity: 1, scale: 1, transition: { duration: 1.2, ease: EASE } },
};
// <motion.section> with <motion.div variants={glow}/> +
// <motion.div variants={group} initial="hidden" whileInView="show"
//             viewport={{ once: true, amount: 0.4 }}> children variants={item}
```

### C. Accessibility & reduced motion
- `prefers-reduced-motion: reduce` (global): no `y`/scale transforms, **no glow bloom or breathing** — render glow static at final opacity, content at final state, ≤200ms opacity fade only. Gate Framer variants via `useReducedMotion()`.
- Contrast on dark: white headline on `#091320` far exceeds AA; sub-line at 70% white still passes for large/body text; tertiary at 55% is acceptable for a non-essential link but **ensure the email/WhatsApp are also reachable via the form/footer** (don't make 55% text the only path). Dark-text-on-cyan primary button passes AA strongly.
- Semantics: single `<h2>` (`cta__headline`); CTAs are descriptive `<a>` (no "click here"); decorative glow `aria-hidden`.
- WhatsApp/email links: real `href` (`https://wa.me/…`, `mailto:…`) — keyboard and screen-reader friendly. Icon `aria-hidden`, text label carries meaning.

### D. Responsive notes
- Touch: no hover; entry + glow bloom run once. Buttons render in rest state.
- `< 30rem`: actions stack, primary full-width on top; section padding `6rem` block; container fluid within `1.5rem` inset.
- Keep glow centered to the headline across breakpoints (anchor to container, not viewport, to stay behind the text).

---

## Tokens referenced (no new tokens introduced)
Colors: `--background-dark` (#091320), brand secondary dark `#1F2A44` (from `BRAND_SYSTEM.md`), `--brand-primary`, `--brand-hover`.
Type: `--text-display`, `--text-body-large`, `--text-body-small`, `--text-caption`.
Radius: `--radius-pill`, `--radius-xl` (Option 2 inset). Easing: `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

> No 3D/Canvas — the cinematic dark + cyan glow is pure CSS on DOM. No new tokens (secondary dark `#1F2A44` is documented in the brand system; consider promoting it to a CSS var, see note below). No fake metrics, reviews, packages, or urgency. Contact details are `[CONFIRM]` until finalized.

---

## Implementation note for Codex (token gap)
`globals.css` defines `--background-dark` (#091320) but **not** the brand's secondary dark `#1F2A44`. To build the gradient cleanly, add a token:
```css
--background-dark-secondary: #1f2a44;
```
This is the only place the homepage currently needs it. Add it to `:root` and `@theme inline` (as `--color-background-dark-secondary`) so the dark gradient and any future dark sections share one source of truth.

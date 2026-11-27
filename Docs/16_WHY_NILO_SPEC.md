# Nilo Homepage — "Why Nilo" Section Specification (Phase 1, DOM)

> **Scope:** Standard HTML/DOM + CSS/Tailwind v4 only. No 3D / WebGL / Canvas.
> **Section position:** Homepage section 5, after "Process" (`15_PROCESS_SPEC.md`), before Final CTA.
> **Sources of truth:** `BRAND_SYSTEM.md`, `CONTENT_STRATEGY.md` (trust-building rules), `04_CASE_STUDIES.md` (real evidence). Value props are grounded in Nilo's real operating principles: **custom hand-written code · clean architectures · direct developer lines · security-first · transparent pricing.**
> **Resolved tension:** The brief asks for a "trust metric / proof point" per pillar, but constraints forbid fake figures. → Every proof point here is a **verifiable structural fact** (real stacks, real security patterns, real ownership model), not an invented percentage. Items needing a real number you must confirm are marked **[CONFIRM]**.

---

## [COPY & CONTENT]

### Section framing

| Slot | Copy | Notes |
|---|---|---|
| Eyebrow | `Why Nilo` | Uppercase, muted, tracked. |
| Section headline | `Built properly. Built to last.` | ≤ 8 words, on-brand. Speaks to craft, not slogans. |
| Description | `No page builders, no black boxes, no surprises — just clean software and a direct line to the people building it.` | One sentence. States the differentiators plainly without naming/insulting competitors. |

### The three pillars

The five operating principles consolidate into **three pillars** (so the board stays clean and scannable — three is the Apple/Linear sweet spot). Each pillar exposes: a **title**, a **1–2 sentence description**, and a **proof point** (factual, verifiable — the honest substitute for a "metric").

---

**Pillar 1 — Real code, clean architecture**
*(folds: custom hand-written code, no bloated templates, clean architectures)*
- Description: `Every product is written by hand on solid foundations — no page builders, no bloated templates. Code you can read, extend, and own.`
- Proof point: `Built on Django, React & TypeScript — the same production stack behind every Nilo project.`
- Why it's true: `04_CASE_STUDIES.md` — Django/DRF + React/TS recur across FFI HR, TeamINS, Tawlax; "Full Product Development" role.

**Pillar 2 — A direct line to your developers**
*(folds: direct developer lines, partnership)*
- Description: `You talk to the people writing your code — not an account manager relaying messages. Decisions happen fast, in plain language.`
- Proof point: `One partner from discovery to deployment — the same team end to end.`
- Why it's true: brand positioning ("all-in-one technology partner"); Process section's discovery-to-deployment model.

**Pillar 3 — Secure by design, clear on price**
*(folds: security-first mindset, transparent pricing)*
- Description: `Security and privacy are built in from day one — including fully on-premise when your data can't leave the building. Pricing is agreed up front, with no surprises.`
- Proof point: `Role-based access, audit logging, and private on-premise deployment — already shipped.`
- Why it's true: `04_CASE_STUDIES.md` — FFI HR role-based dashboards/secure uploads/approval chains; TeamINS on-premise, local-network, Tailscale, "data fully private."

### Optional "the difference" micro-line per card (restrained contrast)
If the side-by-side contrast is wanted, add ONE muted line per card instead of a full comparison column — factual, never insulting:
- P1: `Most builds lean on templates. Ours don't.`
- P2: `No layers between you and the build.`
- P3: `Security and price, decided up front — not after.`
> Keep these subtle (caption size, `--foreground-muted`). Default recommendation: **ship without them** for maximum restraint; enable only if the section feels too quiet.

### Honesty guardrails (hard constraints)
- **No invented numbers:** no "99% satisfaction", "200+ projects", "10x faster", uptime %, NPS, star ratings.
- Proof points are **verifiable facts** (stacks, security patterns, ownership model) — not claims that need a citation we don't have.
- No competitor names. Contrast lines describe *industry defaults*, not specific firms, and never insult.
- **[CONFIRM] available upgrades** (use only if you give a real, true figure): years operating, exact count of production systems, languages/frameworks count. Until confirmed, keep the qualitative proof points above.

---

## [LAYOUT & GRID]

### Chosen layout: **3-column structured board** (not a vs-competitor table)

A clean, equal **3-column board** of pillar cards. I deliberately did **not** use a literal "Nilo vs Agency" two-column comparison table — that posture reads defensive/negative and risks the buzzword/trash-talk trap `GLOBAL_RULES.md` warns against. Instead, the *differentiation* lives inside confident, factual pillars (optionally with one muted contrast line each). Three equal columns communicate "balanced, deliberate, complete."

This also visually rhymes with the Capabilities 2×2 while staying distinct (3-up, taller cards, proof-point footer) so the page has variety without chaos.

```
SECTION HEADER (centered)
   Why Nilo
   Built properly. Built to last.
   No page builders, no black boxes, no surprises…

┌──────────────────┬──────────────────┬──────────────────┐
│ Real code,       │ A direct line to │ Secure by design,│
│ clean architecture│ your developers │ clear on price   │
│                  │                  │                  │
│ description      │ description      │ description      │
│                  │                  │                  │
│ ── proof point ──│ ── proof point ──│ ── proof point ──│  ← divider + factual proof
└──────────────────┴──────────────────┴──────────────────┘
```

- **Desktop (≥ 64rem):** 3 columns, equal-height (`stretch`).
- **Tablet (48–64rem):** 3 → stacked single column OR 1+2; default **single column** to preserve readable line length (cards are text-dense).
- **Mobile (< 48rem):** single column, stacked.
- Header **centered**.

### Component hierarchy
```
<section> WhyNilo                       aria-labelledby="why-heading"
└── <div> why__container                 (max-width wrapper)
    ├── <header> why__header             (centered)
    │   ├── <p>  why__eyebrow            "Why Nilo"
    │   ├── <h2 id="why-heading"> why__title   "Built properly. Built to last."
    │   └── <p>  why__desc
    └── <ul> why__grid                   (role=list; 3 items)
        └── <li> why__card × 3
            ├── <h3>  why__name          pillar title
            ├── <p>   why__body          description
            ├── <p>   why__contrast      (optional muted contrast line)
            ├── <hr>  why__divider       (aria-hidden)
            └── <p>   why__proof          proof point
                └── <span> why__proof-label  "What that looks like" (caption, optional)
```

Codex notes:
- Cards are **not links** (no detail pages) → `<li>`, not `<a>`.
- The proof point sits below a hairline divider as a distinct, factual "footer" of each card — visually separating *claim* (description) from *evidence* (proof).
- No icons required; if an accent mark is wanted, a single small `--brand-primary` square/dot before the title is enough — no icon zoo.

### Spacing system (Tailwind v4 tokens / `globals.css`)

| Property | Mobile | Desktop (≥ 768px) |
|---|---|---|
| Section `padding-block` | `5rem` | `8rem` |
| Section `padding-inline` | `1.5rem` | `2rem` |
| Container `max-width` | `72rem` (1152px) | `72rem` |
| Header → grid gap | `3rem` | `4rem` |
| **Grid gap** (between cards) | `1.25rem` | `1.5rem` |
| Card `padding` | `1.75rem` | `2.5rem` |
| name → body | `0.875rem` | `1rem` |
| body → contrast line | `0.75rem` | `0.875rem` |
| (content) → divider | `1.5rem` | `1.75rem` |
| divider → proof | `1.25rem` | `1.5rem` |
| Header text max-width | — | `40rem` (centered) |

- Cards are taller/text-denser than Capabilities cards → larger internal vertical gaps and a divider give breathing room and structure.

### Card surface (rest state)
| Property | Value |
|---|---|
| Background | `--background` (#fff) |
| Border | `1px solid --border` (#e2e8f0) |
| Radius | `--radius-large` (24px) |
| Shadow | none at rest |
| Divider (`why__divider`) | `1px`, `--border`, full card width, no margin collapse |

### Typography (tokens)
| Element | Token | Weight | Color |
|---|---|---|---|
| `why__eyebrow` | `--text-caption` (0.875rem) | 500 | `--foreground-muted`, uppercase `+0.08em` |
| `why__title` | `clamp(1.875rem, 4vw, --text-heading-1)` (→3rem) | 700 | `--foreground`, `-0.02em` |
| `why__desc` | `--text-body` (1.125rem) | 400 | `--foreground-secondary`, line-height 1.6 |
| `why__name` | `--text-heading-4` (1.5rem) | 700 | `--foreground`, line-height 1.2 |
| `why__body` | `--text-body-small` (1rem) | 400 | `--foreground-secondary`, line-height 1.55 |
| `why__contrast` | `--text-caption` (0.875rem) | 500 | `--foreground-muted`, optional italic |
| `why__proof-label` | `0.75rem` | 600 | `--brand-primary`, uppercase `+0.06em` |
| `why__proof` | `--text-body-small` (1rem) | 600 | `--foreground` (slightly bolder — it's the evidence) |

---

## [INTERACTION & MOTION]

### A. Hover / active states — premium, restrained

Trigger on `:hover` / `:focus-within` of the card. One coordinated, eased change — no bounce, no glow bloom.

| Target | Rest → Hover | Transition |
|---|---|---|
| `why__card` border | `--border` → `rgb(16 185 145 / 50%)` (cyan, 50%) | `300ms var(--ease-out-expo)` |
| `why__card` shadow | none → `--shadow-soft` | `300ms var(--ease-out-expo)` |
| `why__card` lift | `translateY(0 → -3px)` | `300ms var(--ease-out-expo)` |
| `why__divider` | `--border` → `--brand-primary` (line "activates"), optionally scaleX 0.96→1 from left | `350ms var(--ease-out-expo)` |
| `why__proof-label` | `--brand-primary` → `--brand-hover` | `200ms var(--ease-out-expo)` |

- Signature touch: on hover the **hairline divider lights cyan**, visually "underscoring" the proof point — reinforcing *evidence* as the payoff of hovering. Subtle and meaningful, not decorative.
- No text scaling, no icon motion. The card moves as one quiet unit.
- Consistent with Capabilities cards (border + lift + soft shadow) so the page feels coherent; the divider activation is the unique accent.

### B. Scroll-triggered entry (Framer Motion)

Three cards rise and fade in sequence; within each card, the proof point arrives a beat after its description (claim → evidence), reinforcing the meaning.

**Easing:** `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.
**Trigger:** `whileInView`, `viewport={{ once: true, amount: 0.3 }}`.

| Element | Initial | Animate to | Duration | Stagger / delay |
|---|---|---|---|---|
| `why__header` children | `opacity 0, y 20` | `opacity 1, y 0` | `0.7s` | `0.1s` |
| `why__grid` (parent) | — | — | — | `delayChildren 0.15s, staggerChildren 0.12s` |
| `why__card` | `opacity 0, y 28` | `opacity 1, y 0` | `0.7s` | `0.12s` (1→3) |
| `why__proof` (per card) | `opacity 0, y 8` | `opacity 1, y 0` | `0.5s` | `+0.15s` after its card settles |

**Implementation hint:**
```ts
const EASE = [0.16, 1, 0.3, 1] as const;

const grid = {
  hidden: {},
  show:   { transition: { delayChildren: 0.15, staggerChildren: 0.12 } },
};
const card = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const proof = {
  hidden: { opacity: 0, y: 8 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.15 } },
};
// <motion.ul variants={grid} initial="hidden" whileInView="show"
//            viewport={{ once: true, amount: 0.3 }}>
//   <motion.li variants={card}>… <motion.p variants={proof}/></motion.li> × 3
```

- Only the proof point gets the secondary in-card beat; the description/body arrive with the card (avoids over-animation).

### C. Accessibility & reduced motion
- `prefers-reduced-motion: reduce` (global): no `y` transforms, no lift, no divider scaleX — render final state, ≤200ms opacity fade only. Gate Framer variants via `useReducedMotion()`.
- Semantics: section `<h2>`, pillar titles `<h3>`; `<hr>` divider is decorative (`aria-hidden` or rely on native semantics — keep it out of the a11y tree if purely visual).
- Color never the only signal: divider activation is reinforced by the lift + shadow; proof point is bolder weight, not just colored.
- Contrast: all text on white passes AA; cyan 50% border is decorative, not sole hover cue.
- Keyboard: `:focus-within` mirrors `:hover`.

### D. Responsive notes
- Touch: no hover; entry animations run once; cards render flat/legible.
- `< 64rem`: single column for line-length comfort (cards are text-dense); grid gap `1.25rem`, card padding `1.75rem`.

---

## Tokens referenced (no new tokens introduced)
Colors: `--background`, `--foreground`, `--foreground-secondary`, `--foreground-muted`, `--brand-primary`, `--brand-hover`, `--border`.
Type: `--text-heading-1`, `--text-heading-4`, `--text-body`, `--text-body-small`, `--text-caption`.
Radius: `--radius-large`. Shadow: `--shadow-soft`.
Easing: `--ease-out-expo` = `cubic-bezier(0.16, 1, 0.3, 1)`.

> No 3D/Canvas. No new tokens. Three pillars grounded in real operating principles; proof points are verifiable facts, not invented metrics. No competitor table, no buzzwords, no fake percentages.

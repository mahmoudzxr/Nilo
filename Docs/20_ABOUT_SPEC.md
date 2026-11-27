# Nilo About Page Specification

Scope:

- `/about` page only.
- Standard HTML/DOM elements only.
- Confident engineering partner page, not a generic team page (no team member grid, bios, or headshots per PRD rules: "Prohibited Elements: Do not include Team page").

Do not add fake history, fake client counts, fake global offices, or unsupported claims. Keep it short, precise, and professional.

---

## [COPY & STRUCTURE]

### Page Purpose

The About page establishes Nilo's positioning as a direct, pragmatic engineering partner. It shows *how* we operate and the principles that guide our work.

Core message:

`Engineering that respects your business.`

Writing rules:

- Short paragraphs (1-2 sentences).
- No corporate fluff, empty buzzwords, or generic agency copy.
- Honest, direct, and developer-aligned tone.

### Page Structure

```html
<main>
  <section aria-labelledby="about-hero-heading">Hero</section>
  <section id="approach" aria-labelledby="approach-heading">Our Approach</section>
  <section id="values" aria-labelledby="values-heading">Our Core Values</section>
  <section id="technologies" aria-labelledby="tech-heading">Technology Stack</section>
  <section aria-labelledby="about-cta-heading">Closing CTA</section>
</main>
```

### Hero Copy

| Slot | Copy |
|---|---|
| Eyebrow | `About Nilo` |
| H1 | `Building what matters.` |
| Description | `Nilo is a technology partner for businesses that need high-quality digital systems. We design, build, and deploy the software, automation, and infrastructure our clients rely on to operate daily.` |
| Primary CTA | `Start a Project` |
| Secondary CTA | `View Work` |

Hero notes:
- Left aligned.
- Simple, spacious, clean typography.
- No stock photography or generic office images.

### Our Approach (How We Work)

Section copy:

| Slot | Copy |
|---|---|
| Eyebrow | `How We Work` |
| Heading | `Pragmatic. Direct. Proven.` |
| Description | `We don't build slides or write theoretical reports. We build working software that solves specific problems.` |

Pillars:

#### 01 / Direct Collaboration
`You work directly with the engineers designing and building your product. No account managers, no layers of communication, no translation errors.`

#### 02 / Working Code First
`We believe the best way to design software is to put functional prototypes in your hands early. Real interfaces explain more than any wireframe.`

#### 03 / Long-Term Architecture
`We build systems with clean code, clear documentation, and standard frameworks. Your software is designed to grow and be maintained easily.`

---

### Our Core Values

Section copy:

| Slot | Copy |
|---|---|
| Eyebrow | `Values` |
| Heading | `What guides our work.` |

Values details:

#### Integrity
`We are honest about what can be built, what it will take, and where the risks lie. We do not over-promise, and we do not hide technical debt.`

#### Simplicity
`The best solution is the simplest one that works. We avoid unnecessary complexity in code, architecture, and user experience.`

#### Ownership
`We treat your product as if it were our own. We take responsibility for performance, security, and long-term stability.`

---

### Technology Stack

Section copy:

| Slot | Copy |
|---|---|
| Eyebrow | `Our Stack` |
| Heading | `Built on solid foundations.` |
| Description | `We choose stable, modern, and well-supported technologies to build systems that last.` |

Stack categories:

#### Web & Applications
`Next.js, React, TypeScript, Tailwind CSS, Django, Node.js`

#### Systems & IoT
`Python, C/C++, MQTT, ESP32, Django REST Framework`

#### Infrastructure & Operations
`Docker, Nginx, AWS, Tailscale, Linux, PostgreSQL`

---

### Closing CTA

Copy:

| Slot | Copy |
|---|---|
| Eyebrow | `Partner With Us` |
| Heading | `Ready to build?` |
| Description | `Let's discuss your system architecture, workflow, and goals. We will help you turn your idea into production-grade software.` |
| Primary CTA | `Start a Project` |
| Secondary CTA | `View Work` |

---

## [LAYOUTS & RESPONSIVE]

### Overall Direction

A clean, text-driven editorial layout utilizing generous whitespace, structured asymmetric grids, and sharp line dividers. The page must feel authoritative, technical, and clean.

### Shared Page Shell

- `PageContainer` for max-width (`1280px`) and horizontal padding.
- `SectionContainer` for vertical spacing.
- Alternate sections using `--background` and `--background-secondary` for a clear rhythm.

### Page Spacing

| Area | Mobile | Desktop |
|---|---|---|
| Hero top padding | `pt-80` | `pt-128` |
| Hero bottom padding | `pb-64` | `pb-96` |
| Section padding block | `py-80` | `py-128` |
| Horizontal padding | `px-24` | `px-32` |
| Container max width | `max-w-[1280px]` | `max-w-[1280px]` |
| Text column gap | `gap-40` | `gap-64` |
| Card layout gaps | `gap-20` | `gap-24` |

### Hero Layout

Left aligned, single-column typography block layout:
- H1: `48px` desktop, `42px` mobile.
- Description: `20px` desktop, `18px` mobile. Max-width `768px`.
- CTA Button row: spacing `gap-16` desktop, `gap-12` mobile.

### Approach & Values Layouts

Desktop:
- 12-column grid.
- Left intro column spans 4 columns: eyebrow, section heading, and description.
- Right grid column spans 8 columns.
- Grid uses a structured layout:
  - For Approach: 3 horizontal columns or stacked rows with clean `<hr>` line dividers.
  - For Values: 3 distinct cards or panels with border borders, minimal shadow, and subtle brand accents.

Mobile:
- Collapse all grids to a single column.
- Left intro stacks on top of the content blocks.
- Spacing: `gap-32` between blocks.

### Technology Stack Layout

Desktop:
- 12-column grid.
- Left column (4 cols): stack information.
- Right column (8 cols): 3 structured tech category rows (Web & Applications, Systems & IoT, Infrastructure & Operations) showing tech lists.
- Each row has a clean top divider line, category title on the left, and description + list of technology badges on the right.

### Typography

| Element | Token | Weight | Line Height | Color |
|---|---|---|---|---|
| Eyebrow | `Caption / 14px` | `600` | `1.4` | `--foreground-muted` |
| Hero H1 | `Heading 1 / 48px`, mobile `42px` | `700` | `1.1` | `--foreground` |
| Hero description | `Body Large / 20px` | `400` | `1.7` | `--foreground-secondary` |
| Section H2 | `Heading 2 / 36px` | `700` | `1.1` | `--foreground` |
| Block H3 | `Heading 4 / 24px` | `700` | `1.1` | `--foreground` |
| Body | `Body / 18px` | `400` | `1.7` | `--foreground-secondary` |
| Small body | `Body Small / 16px` | `400` | `1.6` | `--foreground-secondary` |

### Interaction States

- Interactive elements (CTAs, links) follow existing styles.
- Approach/Value panels hover:
  - Soft lift (`translateY(-3px)`).
  - Border transitions to highlight brand primary color (`--brand-primary` / cyan).
  - Shadow transitions to soft shadow.

---

## [MOTION SPECIFICATION]

Use Framer Motion to coordinate entry states and transitions, and CSS transitions for micro-hovers.

### Shared Easing

```ts
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
```

### Page Entry

Initial: `{ opacity: 0, y: 12 }`
Animate: `{ opacity: 1, y: 0 }`
Transition: `{ duration: 0.3, ease: EASE_OUT_EXPO }`

### Hero Animation

Staggered text entry:
1. Eyebrow
2. H1
3. Description
4. CTAs
Using `staggerChildren: 0.08` and `y: 20 -> 0`.

### Section Reveal

Trigger: `viewport={{ once: true, amount: 0.2 }}`
Staggered reveal of intro column, followed by the content cards/rows from top-to-bottom.

### Reduced Motion

When `useReducedMotion()` is true:
- Disable all `y` translation offset properties.
- Transition using `opacity` only (duration `0.15s` or less).

---

## Implementation Guardrails

- No photos of generic office setups or teams.
- Keep the page structured, responsive, and performance-focused.
- Do not introduce arbitrary colors, shadows, or styling rules.

---

## [REUSABLE COMPONENTS REQUIRED]

Claude should keep the About page assembled from small page-section components, using existing shared layout and UI primitives wherever possible.

### Existing Shared Components

Use these existing components:

| Component | Path | Usage |
|---|---|---|
| `PageContainer` | `components/layout/PageContainer.tsx` | Outer max-width wrapper for all About sections. |
| `SectionContainer` | `components/layout/SectionContainer.tsx` | Semantic section spacing, ids, aria labels, and background rhythm. |
| `Button` | `components/ui/Button.tsx` | Hero and closing CTA links. |
| `PageTransition` / route template pattern | `components/layout/PageTransition.tsx`, `app/*/template.tsx` | Match existing page transition behavior if the route template is used. |

Do not create duplicate layout wrappers or a second button system.

### About Page Components

Use this component structure:

```txt
app/about/page.tsx
app/about/template.tsx
components/about/AboutHero.tsx
components/about/OurApproach.tsx
components/about/OurValues.tsx
components/about/TechStack.tsx
components/about/AboutCTA.tsx
components/about/index.ts
```

#### `AboutHero`

Responsibilities:
- Render the page hero only.
- Include eyebrow, H1, description, and two CTAs.
- Use the existing `Button` component.
- Keep layout left-aligned and text-first.
- Use `aria-labelledby="about-hero-heading"`.

Content:
- Eyebrow: `About Nilo`
- H1: `Building what matters.`
- Description: exact copy from the Hero Copy table.
- Primary CTA: `/contact`, label `Start a Project`
- Secondary CTA: `/work`, label `View Work`

#### `OurApproach`

Responsibilities:
- Render the "How We Work" section.
- Use a 12-column desktop grid.
- Use intro column plus three pillar rows/cards.
- Prefer line dividers over decorative cards for this section.
- Use `id="approach"` and `aria-labelledby="approach-heading"`.

Data shape:

```ts
const pillars = [
  { index: "01", title: "Direct Collaboration", description: "..." },
  { index: "02", title: "Working Code First", description: "..." },
  { index: "03", title: "Long-Term Architecture", description: "..." },
] as const;
```

#### `OurValues`

Responsibilities:
- Render the "Values" section.
- Use intro column plus three bordered value panels.
- Panels may have subtle hover lift and border transition.
- Use `id="values"` and `aria-labelledby="values-heading"`.

Data shape:

```ts
const values = [
  { title: "Integrity", description: "..." },
  { title: "Simplicity", description: "..." },
  { title: "Ownership", description: "..." },
] as const;
```

#### `TechStack`

Responsibilities:
- Render stack categories as structured rows.
- Use intro column plus three category rows.
- Each category row includes title, short description, and badge list.
- Use `id="technologies"` and `aria-labelledby="tech-heading"`.

Data shape:

```ts
const categories = [
  {
    title: "Web & Applications",
    description: "Fast, accessible interfaces and the application layer behind them.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Django", "Node.js"],
  },
  {
    title: "Systems & IoT",
    description: "Firmware, device communication, and the services that connect hardware to the cloud.",
    technologies: ["Python", "C/C++", "MQTT", "ESP32", "Django REST Framework"],
  },
  {
    title: "Infrastructure & Operations",
    description: "Deployment, networking, and data platforms built to run reliably in production.",
    technologies: ["Docker", "Nginx", "AWS", "Tailscale", "Linux", "PostgreSQL"],
  },
] as const;
```

#### `AboutCTA`

Responsibilities:
- Render the closing conversion section.
- Use the existing `Button` component.
- Keep the CTA visually quieter than the homepage final CTA; this page should remain editorial and technical.
- Use `aria-labelledby="about-cta-heading"`.

Content:
- Eyebrow: `Partner With Us`
- Heading: `Ready to build?`
- Description: exact copy from the Closing CTA table.
- Primary CTA: `/contact`, label `Start a Project`
- Secondary CTA: `/work`, label `View Work`

### Optional Local Helper Components

Claude may create local helper components only if they reduce repetition inside About components:

- `SectionIntro`: eyebrow, heading, optional description.
- `Reveal`: shared Framer Motion wrapper for reduced-motion-safe entry.
- `TechBadge`: single badge element for technology labels.

Keep helpers local to `components/about/` unless the same pattern is clearly needed by other pages. Do not introduce a new global component library for this page.

---

## [CLAUDE IMPLEMENTATION TASK BREAKDOWN]

This checklist is written for Claude as the implementation owner. Follow it in order.

### 1. Repository Orientation

- [ ] Read `Docs/20_ABOUT_SPEC.md` completely before editing code.
- [ ] Review existing shared components:
  - [ ] `components/layout/PageContainer.tsx`
  - [ ] `components/layout/SectionContainer.tsx`
  - [ ] `components/ui/Button.tsx`
  - [ ] `components/layout/PageTransition.tsx`
- [ ] Review implemented page patterns:
  - [ ] `app/services/page.tsx`
  - [ ] `app/services/template.tsx`
  - [ ] `components/services/*`
  - [ ] `app/work/page.tsx`
  - [ ] `components/work/*`
- [ ] Confirm Tailwind token names in `app/globals.css` before choosing classes.

### 2. Route Setup

- [ ] Ensure `app/about/page.tsx` exists.
- [ ] Export `metadata` from `app/about/page.tsx`:
  - [ ] `title: "About"`
  - [ ] Description aligned with Nilo's positioning as a direct engineering partner.
  - [ ] Canonical route set to `/about`.
  - [ ] Open Graph title and description included.
- [ ] Ensure the route renders this section order:

```tsx
<AboutHero />
<OurApproach />
<OurValues />
<TechStack />
<AboutCTA />
```

- [ ] Ensure `app/about/template.tsx` exists if other routes use page transitions.
- [ ] Do not add route-specific providers or new dependencies.

### 3. Component Scaffolding

- [ ] Create or verify `components/about/index.ts`.
- [ ] Export all About components from the index file.
- [ ] Keep static section data in the component file where it is rendered.
- [ ] Mark components with `"use client"` only when they use Framer Motion hooks or client-only animation behavior.
- [ ] Use `as const` for static arrays.

### 4. Hero Implementation

- [ ] Build `AboutHero` using `SectionContainer` and `PageContainer`.
- [ ] Set `aria-labelledby="about-hero-heading"`.
- [ ] Render exact approved copy.
- [ ] Use a max text width of roughly `768px`.
- [ ] Use a left-aligned single-column layout.
- [ ] Add CTA row with:
  - [ ] `Start a Project` -> `/contact`
  - [ ] `View Work` -> `/work`
- [ ] Use responsive CTA stacking on narrow mobile.
- [ ] Do not include imagery, statistics, team photos, or decorative hero artwork.

### 5. Approach Section Implementation

- [ ] Build `OurApproach` using `id="approach"` and `aria-labelledby="approach-heading"`.
- [ ] Use `bg-background-secondary` for section rhythm.
- [ ] Use a 12-column desktop grid:
  - [ ] Intro column spans 4 columns.
  - [ ] Content column spans 8 columns.
- [ ] Render exact approved intro copy.
- [ ] Render all three pillars with the approved titles and descriptions.
- [ ] Use line dividers between pillar rows.
- [ ] Keep mobile layout single-column.
- [ ] Avoid card-heavy styling in this section.

### 6. Values Section Implementation

- [ ] Build `OurValues` using `id="values"` and `aria-labelledby="values-heading"`.
- [ ] Use `bg-background`.
- [ ] Use the same 4-column intro / 8-column content layout on desktop.
- [ ] Render exact values copy.
- [ ] Render three bordered value panels:
  - [ ] Integrity
  - [ ] Simplicity
  - [ ] Ownership
- [ ] Add subtle hover state:
  - [ ] Border transitions toward `brand-primary`.
  - [ ] Soft shadow transition.
  - [ ] Motion-safe lift no more than `3px`.
- [ ] Keep panel radius aligned with existing tokenized radius, preferably `rounded-medium`.

### 7. Technology Stack Implementation

- [ ] Build `TechStack` using `id="technologies"` and `aria-labelledby="tech-heading"`.
- [ ] Use `bg-background-secondary`.
- [ ] Use the same 4-column intro / 8-column content layout on desktop.
- [ ] Render exact stack intro copy.
- [ ] Render three category rows:
  - [ ] Web & Applications
  - [ ] Systems & IoT
  - [ ] Infrastructure & Operations
- [ ] Each row must include:
  - [ ] Category title.
  - [ ] Short description.
  - [ ] Technology badge list.
- [ ] Use top border dividers for rows.
- [ ] Use semantic list markup for technology badges.
- [ ] Ensure long labels like `Django REST Framework` do not overflow on mobile.

### 8. Closing CTA Implementation

- [ ] Build `AboutCTA` using `aria-labelledby="about-cta-heading"`.
- [ ] Use exact approved copy.
- [ ] Add CTA buttons:
  - [ ] `Start a Project` -> `/contact`
  - [ ] `View Work` -> `/work`
- [ ] Keep CTA clean and premium.
- [ ] Do not over-darken the page or duplicate the homepage cinematic CTA unless Antigravity requests it.

### 9. Motion Implementation

- [ ] Use Framer Motion for section entry and staggered reveal.
- [ ] Use shared easing:

```ts
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
```

- [ ] Use `useReducedMotion()`.
- [ ] For reduced motion:
  - [ ] Remove y-axis translation.
  - [ ] Use opacity-only transitions.
  - [ ] Keep duration at or below `0.15s`.
- [ ] For normal motion:
  - [ ] Hero children reveal with `staggerChildren: 0.08`.
  - [ ] Section blocks reveal once with `viewport={{ once: true, amount: 0.2 }}`.
- [ ] Keep motion subtle and performance-safe.

### 10. Accessibility & Semantics

- [ ] The page must have one H1.
- [ ] Each section must have a valid `aria-labelledby` target.
- [ ] Preserve logical heading order:
  - [ ] H1 in hero.
  - [ ] H2 for section headings.
  - [ ] H3 for pillar, value, and stack category headings.
- [ ] Use semantic `<section>`, `<article>`, `<ul>`, and `<li>` where appropriate.
- [ ] Ensure focus states come from existing button/link styles.
- [ ] Ensure text contrast passes on both background rhythms.
- [ ] Do not use disabled links or fake interactive elements.

### 11. Responsive QA

- [ ] Test at mobile width around `375px`.
- [ ] Test at tablet width around `768px`.
- [ ] Test at desktop width around `1440px`.
- [ ] Confirm:
  - [ ] No text overlaps.
  - [ ] CTA buttons fit or stack cleanly.
  - [ ] Technology badges wrap cleanly.
  - [ ] Sticky intro columns do not create awkward gaps.
  - [ ] Section spacing feels consistent with Services and Work pages.

### 12. Final Verification

- [ ] Run lint:

```bash
npm run lint
```

- [ ] Run production build:

```bash
npm run build
```

- [ ] Start local server or dev server for visual review.
- [ ] Manually inspect `/about`.
- [ ] Verify navbar links to `/about` correctly.
- [ ] Verify CTA routes:
  - [ ] `/contact`
  - [ ] `/work`
- [ ] Check browser console for hydration, animation, or routing warnings.

### 13. Current Implementation Cleanup Notes

If the page already exists, Claude should treat the current code as a first pass and verify these points:

- [ ] Replace any mojibake in metadata descriptions, such as a broken em dash sequence, with a plain ASCII dash or clean punctuation.
- [ ] Confirm `app/about/template.tsx` matches the page transition pattern used by `/work` and `/services`.
- [ ] Confirm all About components are exported from `components/about/index.ts`.
- [ ] Confirm no styling drifts from tokenized colors, spacing, or typography.
- [ ] Confirm no fake claims, metrics, team members, client counts, or office locations appear.

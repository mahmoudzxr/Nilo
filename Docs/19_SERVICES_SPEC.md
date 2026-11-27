# Nilo Services Page Specification

Scope:

- `/services` page only.
- Standard HTML/DOM elements only.
- Four service domains only:
  - Custom Software
  - AI & Automation
  - Infrastructure & IoT
  - Web Platforms
- Content must align with the homepage Capabilities section and the real case studies in `Docs/04_CASE_STUDIES.md`.

Do not add pricing, tiers, packages, fake clients, fake testimonials, fake metrics, or unsupported outcomes.

---

## [COPY & STRUCTURE]

### Page Purpose

The Services page explains how Nilo helps businesses across the full product stack. It should feel like a confident engineering partner page, not a menu of generic agency offerings.

Core message:

`Technology built around the way your business operates.`

Writing rules:

- Short paragraphs.
- Clear business language.
- Concrete deliverables.
- Real project proof points.
- No exaggerated claims.
- No pricing language.

### Page Structure

```html
<main>
  <section aria-labelledby="services-heading">Hero</section>
  <section aria-labelledby="service-index-heading">Service index</section>
  <section id="custom-software" aria-labelledby="custom-software-heading">Custom Software</section>
  <section id="ai-automation" aria-labelledby="ai-automation-heading">AI & Automation</section>
  <section id="infrastructure-iot" aria-labelledby="infrastructure-iot-heading">Infrastructure & IoT</section>
  <section id="web-platforms" aria-labelledby="web-platforms-heading">Web Platforms</section>
  <section aria-labelledby="services-cta-heading">Closing CTA</section>
</main>
```

### Hero Copy

| Slot | Copy |
|---|---|
| Eyebrow | `Services` |
| H1 | `Built around your business.` |
| Description | `Nilo designs and builds the systems businesses need to operate, automate, monitor, and grow. From internal platforms to AI workflows, IoT systems, and modern web products.` |
| Primary CTA | `Start a Project` |
| Secondary CTA | `View Work` |

Hero notes:

- Left aligned.
- No hero card.
- No fake dashboard visual required.
- If a visual is used later, it should be a simple DOM-based system map showing the four domains, not a stock image or random 3D object.

### Service Index

Purpose:

Give visitors a fast overview before the deep dives.

Section copy:

| Slot | Copy |
|---|---|
| Eyebrow | `What We Build` |
| Heading | `Four ways we help.` |
| Description | `Each service connects strategy, design, engineering, deployment, and long-term product thinking.` |

Index cards:

#### 01 Custom Software

Short line:

`Business systems built for the way your team works.`

Anchor:

`#custom-software`

#### 02 AI & Automation

Short line:

`Practical automation for workflows, insights, and alerts.`

Anchor:

`#ai-automation`

#### 03 Infrastructure & IoT

Short line:

`Connected devices, deployment systems, and monitoring foundations.`

Anchor:

`#infrastructure-iot`

#### 04 Web Platforms

Short line:

`Modern web products for customers, teams, and operations.`

Anchor:

`#web-platforms`

### Deep-Dive Section Pattern

Each service section uses the same content architecture:

```html
<section id="{service-slug}">
  <div>
    <p>{index}</p>
    <h2>{service title}</h2>
    <p>{service summary}</p>
  </div>

  <div>
    <article>
      <h3>Why it matters</h3>
      <p>{business need}</p>
    </article>
    <article>
      <h3>How Nilo builds it</h3>
      <p>{build approach}</p>
    </article>
    <article>
      <h3>Capabilities</h3>
      <ul>{deliverables}</ul>
    </article>
    <aside>
      <p>Built by Nilo</p>
      <h3>{project name}</h3>
      <p>{proof copy}</p>
      <a href="/work/{slug}">View case study</a>
    </aside>
  </div>
</section>
```

Do not use testimonials. The proof point is a real project reference, not a quote.

### Service 01: Custom Software

Summary:

`Custom software turns scattered operations into one system your team can trust. Nilo builds the dashboards, workflows, roles, data models, and APIs behind real business operations.`

Why it matters:

`As businesses grow, spreadsheets and disconnected tools start slowing down approvals, reporting, communication, and day-to-day execution. Custom software gives the operation one shared source of truth.`

How Nilo builds it:

`Nilo starts from the workflow, then designs the product around roles, permissions, approvals, dashboards, notifications, data structure, and deployment. The result is software shaped around the business, not the other way around.`

Capabilities:

- `Internal business platforms`
- `HR and workforce systems`
- `Operations dashboards`
- `Role-based access control`
- `Approval workflows`
- `Admin panels`
- `Document and file workflows`
- `Notifications`
- `API-driven architecture`
- `Full product development`

Built by Nilo proof point:

Project:

`FFI HR System`

Proof copy:

`Nilo built a production HR platform with employee management, attendance, leave requests, payroll-related workflows, approvals, document archives, announcements, invitations, role-based dashboards, notifications, and secure file uploads.`

Secondary proof references:

- `TeamINS` for workforce intelligence.
- `Tawlax` for multi-tenant restaurant operations.

### Service 02: AI & Automation

Summary:

`AI and automation should make real work easier: clearer alerts, faster decisions, fewer manual steps, and better visibility into what is happening across the business.`

Why it matters:

`Many teams lose time repeating the same checks, moving information between tools, or spotting problems too late. Automation helps the business respond faster without adding more operational noise.`

How Nilo builds it:

`Nilo designs automation around existing workflows first. Then we connect data, dashboards, alerts, scoring logic, and machine learning capabilities where they serve a clear business purpose.`

Capabilities:

- `Workflow automation`
- `Process automation`
- `Productivity insights`
- `Activity analytics`
- `Alerting systems`
- `Burnout and idle-time alerts`
- `Machine learning integration`
- `Anomaly-style monitoring workflows`
- `Dashboard-driven decision support`
- `Automation connected to real product data`

Built by Nilo proof point:

Project:

`TeamINS`

Proof copy:

`Nilo built an on-premise workforce intelligence platform with real-time activity dashboards, attendance analytics, productivity scoring, workload insights, burnout alerts, idle-time alerts, application analytics, website analytics, and optional screenshot review.`

Secondary proof reference:

`IoT Environmental Monitoring System` includes machine learning capabilities for environmental monitoring.

Honesty note:

- Do not describe TeamINS as generative AI unless additional documentation provides that detail.
- Keep AI copy practical and operational.

### Service 03: Infrastructure & IoT

Summary:

`Infrastructure and IoT connect the physical world, the network, and the product experience. Nilo builds systems that collect data, move it reliably, display it clearly, and support the deployment model the business needs.`

Why it matters:

`Some businesses need more than a website or dashboard. They need devices, sensors, local networks, cloud dashboards, alerts, private deployments, or real-time data pipelines that work together.`

How Nilo builds it:

`Nilo designs the system from device to dashboard: sensor inputs, MQTT communication, APIs, real-time updates, storage, deployment, access, and monitoring. The architecture can support cloud-based or on-premise needs when the project requires it.`

Capabilities:

- `ESP32-based systems`
- `MQTT communication`
- `Sensor dashboards`
- `Environmental monitoring`
- `Cloud dashboards`
- `On-premise deployment`
- `Dockerized services`
- `Nginx serving`
- `AWS deployment`
- `Tailscale private access`
- `Real-time data pipelines`
- `Alerts and monitoring`

Built by Nilo proof point:

Project:

`IoT Environmental Monitoring System`

Proof copy:

`Nilo built an IoT-based environmental monitoring platform using ESP32 devices, cloud dashboards, MQTT, Django, React, and machine learning capabilities to monitor air, water, soil, and light conditions in real time.`

Secondary proof reference:

`Greenhouse Monitoring Platform` combines ESP32, MQTT, Django, React, sensor dashboards, historical analytics, email alerts, and remote monitoring.

### Service 04: Web Platforms

Summary:

`Web platforms are where customers, teams, and operations meet. Nilo builds fast, modern interfaces connected to the APIs, dashboards, workflows, and real-time systems behind the product.`

Why it matters:

`A business platform is only useful if people can actually use it. Clear web interfaces reduce friction for customers, staff, managers, and administrators.`

How Nilo builds it:

`Nilo builds responsive, accessible web products with clear information architecture, reusable components, API integration, real-time states, and clean interfaces designed for repeated daily use.`

Capabilities:

- `Next.js applications`
- `React applications`
- `TypeScript interfaces`
- `Tailwind CSS implementation`
- `Responsive layouts`
- `Accessible UI patterns`
- `Customer-facing flows`
- `Internal dashboards`
- `Admin panels`
- `API-connected interfaces`
- `Real-time WebSocket interfaces`
- `Multi-role product experiences`

Built by Nilo proof point:

Project:

`Tawlax`

Proof copy:

`Nilo is building a restaurant operating system with QR ordering, NFC ordering, a kitchen display system, waiter dashboard, cashier dashboard, restaurant admin panel, live order tracking, menu management, staff roles, audit logging, secure table sessions, and multi-tenant architecture.`

Secondary proof references:

- `FFI HR System` uses React TypeScript dashboards.
- `TeamINS` uses React TypeScript for workforce intelligence dashboards.

### Closing CTA

Purpose:

Close the page with a simple next step. No pricing table. No package selector.

Copy:

| Slot | Copy |
|---|---|
| Eyebrow | `Next Step` |
| Heading | `Tell us what you need to build.` |
| Description | `We will help shape the system, choose the right architecture, and turn it into a product your business can use.` |
| Primary CTA | `Start a Project` |
| Secondary CTA | `View Work` |

---

## [LAYOUTS & RESPONSIVE]

### Overall Direction

Aesthetic archetype:

Minimalist refined.

Differentiator:

A four-part service manual: each service feels like a precise operating chapter with the same `Why / How / Capabilities / Built by Nilo` structure.

The page should avoid a generic services grid. The index can be compact, but the real value is in the deep-dive sections.

### Shared Page Shell

Use existing page layout conventions where available:

- `PageContainer` for max-width and horizontal padding.
- `SectionContainer` for vertical rhythm.
- Existing `Button`, `Badge`, and `Card` styling where they match the spec.

Page background:

- Primary: `--background`.
- Alternating service bands may use `--background-secondary` on every other deep-dive section.
- Avoid dark sections unless a future visual asset justifies it.

Container widths:

- Page max: `1280px`.
- Hero text max: `768px`.
- Deep-dive body text max: `68ch`.
- Built-by proof card max: fill its grid column, not the whole page.

Spacing scale:

Use only the project scale:

`4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`, `64`, `80`, `96`, `128`, `160`.

Tailwind v4 equivalents should map to those values. Do not introduce arbitrary spacing.

### Page Spacing

| Area | Mobile | Desktop |
|---|---|---|
| Hero top padding | `pt-80` | `pt-128` |
| Hero bottom padding | `pb-64` | `pb-96` |
| Section padding block | `py-80` | `py-128` |
| Horizontal padding | `px-24` | `px-32` |
| Container max width | `max-w-[1280px]` | `max-w-[1280px]` |
| Hero text gap | `gap-20` | `gap-24` |
| Index header to grid | `gap-40` | `gap-64` |
| Service intro to content grid | `gap-40` | `gap-64` |
| Deep-dive card gap | `gap-20` | `gap-24` |
| CTA button gap | `gap-12` | `gap-16` |

### Hero Layout

Desktop:

```text
Container 1280px
┌──────────────────────────────────────────────┐
│ Services                                     │
│ Built around your business.                  │
│ Short description, max 68ch.                 │
│ [Start a Project] [View Work]                │
└──────────────────────────────────────────────┘
```

Rules:

- Left aligned.
- H1 uses `48px` desktop, `42px` mobile.
- Description uses `20px` desktop, `18px` mobile.
- CTA buttons use existing button variants.
- No centered hero treatment on this page; the left alignment makes the page feel direct and consultative.

### Service Index Layout

Desktop:

- 12-column grid.
- Header spans 5 columns.
- Index grid spans 7 columns.
- Index grid uses 2 columns x 2 rows.

Tablet:

- Header above grid.
- Grid 2 columns.

Mobile:

- Header above grid.
- Grid 1 column.

Index card style:

- Use `<a href="#service-id">`.
- Background: `--background`.
- Border: `1px solid --border`.
- Radius: `16px`.
- Padding: `24` mobile, `32` desktop.
- No heavy shadow at rest.
- Card content:
  - Index number.
  - Service name.
  - Short line.
  - Small text arrow `Explore`.

Index card typography:

| Element | Size | Weight | Color |
|---|---|---|---|
| Index number | `14px` | `600` | `--brand-primary` |
| Card title | `24px` | `700` | `--foreground` |
| Short line | `16px` | `400` | `--foreground-secondary` |
| Link label | `16px` | `600` | `--foreground` |

### Deep-Dive Section Layout

Desktop:

```text
12-column grid

Intro column: 4 columns
  01
  Custom Software
  Summary

Content column: 8 columns
  Why it matters
  How Nilo builds it
  Capabilities
  Built by Nilo
```

Content column layout:

- Top row: two equal articles for `Why it matters` and `How Nilo builds it`.
- Second row: capabilities list.
- Third row: `Built by Nilo` proof point.

Mobile:

- Single column.
- Intro appears first.
- Content blocks stack in order.

Section intro:

- Sticky on desktop only if implementation remains simple:
  - `position: sticky`
  - `top: 128px`
- If sticky causes visual issues near the footer or small laptops, use static positioning.

Deep-dive content blocks:

- Use flat panels, not nested cards.
- Background: `--background`.
- Border: `1px solid --border`.
- Radius: `16px`.
- Padding: `24` mobile, `32` desktop.
- On alternating `--background-secondary` sections, panels remain white for contrast.

Capabilities list:

- Use a real `<ul>`.
- Desktop: two columns.
- Mobile: one column.
- Item gap: `12` vertical.
- Each list item gets a small brand dot via CSS.
- Keep text short.

Built-by proof block:

- Use `<aside>` inside the service section.
- Label: `Built by Nilo`.
- Link: `/work/[slug]`.
- Background: `--background-secondary` on white sections, `--background` on secondary sections.
- Border-left or top accent: `2px solid --brand-primary`.
- Radius: `16px`.
- Padding: `24` mobile, `32` desktop.

Proof block structure:

```html
<aside aria-label="Built by Nilo proof point">
  <p>Built by Nilo</p>
  <h3>FFI HR System</h3>
  <p>...</p>
  <a href="/work/ffi-hr-system">View case study</a>
</aside>
```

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
| Capability item | `Body Small / 16px` | `500` | `1.4` | `--foreground` |

Letter spacing:

- Keep body letter spacing at `0`.
- Eyebrows may use uppercase with slight tracking.
- Do not use negative letter spacing in compact panels.

### Visual Placeholders

The services page does not require screenshots. If a future implementation adds visual panels:

- Use simple DOM panels only.
- Keep aspect ratio `16:10`.
- Use `--background-secondary`, `--border`, `--radius-large`.
- Visuals must explain the service domain.
- Do not use stock imagery, fake dashboards, fake charts, or random 3D objects.

### Interaction States

Index card hover and focus:

| Target | Rest | Hover / Focus |
|---|---|---|
| Card | `border: --border`, no shadow, `translateY(0)` | `border: color-mix(in srgb, var(--brand-primary) 45%, var(--border))`, `--shadow-soft`, `translateY(-3px)` |
| Background | `--background` | `--background-secondary` |
| Title | `--foreground` | `--foreground` |
| Index number | `--brand-primary` | `--brand-hover` |
| Arrow / Explore label | `translateX(0)` | `translateX(6px)` |

Deep-dive panel hover:

- Panels do not need hover if they are static content.
- If hover is added, keep it to border color and shadow only.
- Do not animate every capability item.

Built-by proof link hover:

- Underline animates from `0` to `100%`.
- Arrow moves `6px`.
- Duration: `200ms`.

Active states:

- Index card press: `translateY(-1px)`.
- Buttons follow existing global button active state.
- Anchor links should scroll smoothly only if global Lenis behavior supports reduced motion.

Focus states:

- Use visible `:focus-visible`.
- Brand outline: `2px solid --brand-primary`, offset `3px`.
- Do not remove browser focus without replacement.

### Responsive Rules

Mobile `< 768px`:

- All grids collapse to one column.
- Hero CTAs may stack if width is tight.
- Index cards keep minimum touch target above `44px`.
- Deep-dive blocks stack in order.
- Capabilities list is one column.
- Sticky intro disabled.

Tablet `768px - 1023px`:

- Index grid can use two columns.
- Deep-dive layout may remain single column for readability.
- Keep content max-width around `768px`.

Desktop `>= 1024px`:

- Use 12-column grids.
- Hero left aligned.
- Service intro column and content column sit side by side.
- Capabilities list uses two columns.

Wide desktop `>= 1280px`:

- Keep `1280px` max container.
- Do not stretch body copy.
- Use whitespace instead of larger panels.

---

## [MOTION SPECIFICATION]

Use Framer Motion for page entry, section entry, and card reveal. Use CSS transitions for hover states.

Motion principles:

- Explain structure.
- Guide scanning.
- Never distract from the service copy.
- No dramatic route transitions.
- No decorative particles, random floating shapes, or heavy parallax.

Shared easing:

```ts
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const EASE_IN_OUT_CUBIC = [0.65, 0, 0.35, 1] as const;
```

### Page Entry

Initial:

```ts
{ opacity: 0, y: 12 }
```

Animate:

```ts
{ opacity: 1, y: 0 }
```

Transition:

```ts
{ duration: 0.3, ease: EASE_OUT_EXPO }
```

Reduced motion:

- Opacity only.
- Duration: `0.15s`.

### Hero Animation

Hero children animate in order:

1. Eyebrow.
2. H1.
3. Description.
4. CTA row.

Variant:

```ts
const heroGroup = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT_EXPO }
  }
};
```

### Service Index Animation

Trigger:

```ts
viewport={{ once: true, amount: 0.25 }}
```

Behavior:

- Header fades up first.
- Four index cards reveal left-to-right, top-to-bottom.

Variant:

```ts
const grid = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.08
    }
  }
};

const card = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO }
  }
};
```

### Deep-Dive Section Animation

Each service section animates once as it enters the viewport.

Trigger:

```ts
viewport={{ once: true, amount: 0.2 }}
```

Sequence:

1. Intro column.
2. `Why it matters` panel.
3. `How Nilo builds it` panel.
4. Capabilities panel.
5. Built-by proof block.

Motion:

| Element | Initial | Animate | Duration | Delay |
|---|---|---|---|---|
| Intro column | `opacity 0, y 24` | `opacity 1, y 0` | `0.65s` | `0s` |
| Why panel | `opacity 0, y 24` | `opacity 1, y 0` | `0.6s` | `0.08s` |
| How panel | `opacity 0, y 24` | `opacity 1, y 0` | `0.6s` | `0.16s` |
| Capabilities | `opacity 0, y 24` | `opacity 1, y 0` | `0.6s` | `0.24s` |
| Proof block | `opacity 0, y 24` | `opacity 1, y 0` | `0.6s` | `0.32s` |

Variant:

```ts
const serviceGroup = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const serviceItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO }
  }
};
```

Do not individually animate every capability item. The list should arrive as a readable block.

### Hover Motion

Use CSS transitions:

```css
transition:
  transform 300ms var(--ease-out-expo),
  border-color 300ms var(--ease-out-expo),
  background-color 300ms var(--ease-out-expo),
  box-shadow 300ms var(--ease-out-expo),
  color 200ms var(--ease-out-expo);
```

Index cards:

- `translateY(-3px)` max.
- Arrow moves `6px`.
- Shadow uses `--shadow-soft`.

Buttons:

- Follow existing button motion.
- Max lift `-2px`.
- Duration `200ms`.

Proof links:

- Underline and arrow movement only.
- Duration `200ms`.

### Closing CTA Animation

CTA section enters once:

- Eyebrow, heading, description, buttons stagger.
- Initial: `opacity: 0`, `y: 20`.
- Duration: `0.65s`.
- Stagger: `0.08s`.

### Reduced Motion

When `useReducedMotion()` is true:

- Disable `y` transforms.
- Disable card lift.
- Disable arrow translation.
- Use opacity-only fades up to `150ms`.
- Anchor jumps should respect browser/default reduced motion behavior.

### Performance Notes

- No WebGL, canvas, video, or heavy scenes required.
- Animate only opacity and transform.
- Avoid animating layout, height, width, or large shadows in long lists.
- Keep service sections server-renderable where possible; only motion wrappers need client behavior.

---

## Implementation Guardrails

- Only four core domains.
- No pricing tables.
- No service tiers or packages.
- No testimonials.
- No fake metrics.
- Every proof point must reference a real project from `Docs/04_CASE_STUDIES.md`.
- Keep the page useful for business buyers and credible for technical readers.

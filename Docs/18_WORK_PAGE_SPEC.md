# Nilo Work Page Specification

Scope:

- `/work` case study directory page.
- `/work/[slug]` individual case study detail template.
- Standard HTML/DOM elements only.
- Content source: `Docs/04_CASE_STUDIES.md`.
- Visual source: Apple-clean, Linear-precise Nilo brand system.

Do not add fake clients, screenshots, metrics, testimonials, or outcomes. If a case study does not provide a field, the template must either omit that block or label it as a factual overview, never invent replacement copy.

---

## [COPY & STRUCTURE]

### Content Model

Use the five real case studies only:

| Slug | Title | Category | Industry | Status |
|---|---|---|---|---|
| `ffi-hr-system` | `FFI HR System` | `Enterprise Software` | `Construction / Human Resources` | `Production` |
| `tawlax` | `Tawlax` | `Restaurant Technology` | `Hospitality` | `In Development` |
| `teamins` | `TeamINS` | `Workforce Intelligence` | `Business Operations` | `Production` |
| `iot-environmental-monitoring-system` | `IoT Environmental Monitoring System` | `IoT` | `Environmental Monitoring` | `Competition Project` |
| `greenhouse-monitoring-platform` | `Greenhouse Monitoring Platform` | `Smart Agriculture` | `Agriculture` | `Prototype` |

Recommended directory order:

1. `FFI HR System`
2. `TeamINS`
3. `Tawlax`
4. `IoT Environmental Monitoring System`
5. `Greenhouse Monitoring Platform`

Reason: lead with production systems, then in-development restaurant operations, then IoT and smart agriculture builds.

### Directory Page: `/work`

Page purpose:

Show Nilo's real engineering range through factual project summaries, not a generic agency gallery.

Hero copy:

| Slot | Copy |
|---|---|
| Eyebrow | `Work` |
| H1 | `Real systems, built end to end.` |
| Intro | `A focused archive of products Nilo has designed and developed across business software, restaurant operations, workforce intelligence, and IoT.` |

Filter controls:

Use a single compact segmented control above the project list.

Filters:

- `All`
- `Enterprise`
- `Web`
- `IoT`
- `Production`

Filter mapping:

| Filter | Included projects |
|---|---|
| `All` | all five |
| `Enterprise` | `FFI HR System`, `TeamINS` |
| `Web` | `FFI HR System`, `Tawlax`, `TeamINS` |
| `IoT` | `IoT Environmental Monitoring System`, `Greenhouse Monitoring Platform` |
| `Production` | `FFI HR System`, `TeamINS` |

Filter behavior:

- Use `<button type="button">` controls inside a `<nav aria-label="Work filters">`.
- Active filter uses `aria-pressed="true"`.
- Filtering should be instant, no page reload required.
- Empty state is not needed because all defined filters have results.
- Keep the filter row horizontally scrollable on mobile, with no custom scrollbars required.

Directory project card structure:

Use one large linked row per project:

```html
<article>
  <a href="/work/ffi-hr-system" aria-label="View FFI HR System case study">
    <figure aria-hidden="true"></figure>
    <div>
      <p>Enterprise Software</p>
      <h2>FFI HR System</h2>
      <p>...</p>
      <ul>
        <li>Production</li>
        <li>Construction / Human Resources</li>
      </ul>
      <ul>
        <li>Django</li>
        <li>React</li>
      </ul>
      <span>View case study</span>
    </div>
  </a>
</article>
```

Directory project copy:

#### FFI HR System

Summary:

`A full-stack human resources platform centralizing employee administration, attendance, leave management, approvals, documents, announcements, onboarding, and HR communications.`

Primary tags:

`Django`, `Django REST Framework`, `React`, `TypeScript`, `PostgreSQL`, `Docker`, `AWS`, `Nginx`

#### TeamINS

Summary:

`An on-premise workforce intelligence platform for small businesses, providing real-time visibility into activity, attendance, productivity trends, workload alerts, and private local deployment.`

Primary tags:

`Django`, `Django REST Framework`, `React`, `TypeScript`, `Redis`, `PostgreSQL`, `Docker`, `WebSockets`, `Nginx`, `Tailscale`

#### Tawlax

Summary:

`A production-grade restaurant operating system for QR and NFC table ordering, connecting customers, kitchen staff, waiters, cashiers, and administrators in real time.`

Primary tags:

`Next.js`, `React`, `Tailwind CSS`, `Django REST Framework`, `Django Channels`, `WebSockets`, `PostgreSQL`

#### IoT Environmental Monitoring System

Summary:

`An IoT environmental monitoring platform using ESP32 devices, cloud dashboards, and machine learning to monitor air, water, soil, and light conditions in real time.`

Primary tags:

`ESP32`, `MQTT`, `Django`, `React`, `Machine Learning`

#### Greenhouse Monitoring Platform

Summary:

`A smart greenhouse monitoring platform combining IoT sensors, cloud dashboards, and automation for real-time monitoring, historical analytics, alerts, and remote visibility.`

Primary tags:

`ESP32`, `MQTT`, `Django`, `React`

### Detail Page Template: `/work/[slug]`

Page purpose:

Make each case study feel like a clear engineering write-up: what problem existed, what Nilo built, how the system was structured, and what factual capabilities were delivered.

Hero structure:

```html
<header>
  <a href="/work">Work</a>
  <p>{category}</p>
  <h1>{title}</h1>
  <p>{overview}</p>
  <ul>
    <li>{status}</li>
    <li>{industry}</li>
    <li>{role}</li>
  </ul>
</header>
```

Hero field rules:

- Always show title, category, status, and overview.
- Show industry when available.
- Show role when available.
- For projects without `Role`, omit the role item.
- Do not substitute `Full Product Development` unless the case study includes it.

Primary content blocks:

1. `Overview`
2. `Challenge`
3. `Approach`
4. `System Architecture`
5. `Key Capabilities`
6. `Tech Stack & Infrastructure`
7. `Outcomes`

Block behavior:

- `Overview`: use the provided Overview text.
- `Challenge`: use `Business Problem` where provided.
- `Approach`: use `Solution` where provided, then summarize the factual implementation shape from the key features.
- `System Architecture`: derive only from provided features and tech stack. Phrase as architecture patterns, not unverified infrastructure claims.
- `Key Capabilities`: render the real feature list.
- `Tech Stack & Infrastructure`: render the real tech stack as grouped chips.
- `Outcomes`: use factual shipped capabilities only. Do not add business metrics, revenue impact, performance improvements, or user claims.

Challenge fallback:

For the two studies without `Business Problem`:

- IoT Environmental Monitoring System: omit `Challenge`, or use the heading `Monitoring Scope` with feature-based copy.
- Greenhouse Monitoring Platform: omit `Challenge`, or use the heading `Monitoring Scope` with feature-based copy.

Outcomes copy rules:

- For `Production`: write `Production system` and list factual capabilities delivered.
- For `In Development`: write `In-development system` and list active platform capabilities.
- For `Competition Project`: write `Competition project` and list the monitoring scope.
- For `Prototype`: write `Prototype` and list prototype capabilities.

Do not write:

- `increased efficiency by...`
- `reduced costs`
- `improved productivity`
- `served thousands`
- `trusted by`
- any metric not present in the source case study.

### Detail Page Project Copy

#### FFI HR System

Hero description:

`A full-stack human resources management platform built with Django REST API and React TypeScript, centralizing workforce operations behind secure role-based dashboards and API-driven workflows.`

Challenge:

`Growing organizations often rely on spreadsheets and disconnected tools for workforce management, resulting in operational inefficiencies and approval delays.`

Approach:

`Nilo designed and developed a centralized HR platform for employee administration, attendance, leave management, payroll-related workflows, documents, announcements, invitations, onboarding, notifications, and structured approval chains.`

System Architecture:

`The system pairs a Django REST Framework API with a React TypeScript dashboard, PostgreSQL data storage, secure file upload workflows, role-based access, notification flows, Dockerized deployment, AWS infrastructure, and Nginx serving.`

Outcomes:

`A production HR system with centralized employee operations, approval workflows, document management, internal communication, and secure dashboard access.`

#### Tawlax

Hero description:

`A restaurant operating system that allows customers to order directly from their tables using QR codes or NFC while synchronizing restaurant teams in real time.`

Challenge:

`Traditional restaurant ordering introduces delays, communication issues, and operational inefficiencies.`

Approach:

`Nilo is building a multi-tenant restaurant operating platform connecting customers, kitchen display workflows, waiters, cashiers, restaurant administrators, menus, staff roles, table sessions, audit logging, and live order tracking.`

System Architecture:

`The platform combines Next.js, React, and Tailwind CSS on the front end with Django REST Framework, Django Channels, WebSockets, and PostgreSQL for API, real-time order flow, staff dashboards, and persistent restaurant data.`

Outcomes:

`An in-development restaurant operating system with QR and NFC ordering, real-time order tracking, staff dashboards, menu management, secure table sessions, audit logging, and multi-tenant architecture.`

#### TeamINS

Hero description:

`An on-premise workforce intelligence platform for small businesses, giving managers real-time visibility into employee activity, attendance, productivity trends, and workload alerts while keeping data private and local.`

Challenge:

`Small businesses often lack visibility into employee activity and productivity while maintaining strict privacy requirements.`

Approach:

`Nilo built a local-network employee intelligence platform with real-time activity dashboards, attendance analytics, productivity scoring, workload insights, burnout alerts, idle-time alerts, application and website analytics, optional screenshot review, and local deployment.`

System Architecture:

`The platform uses Django REST Framework, React TypeScript, PostgreSQL, Redis, WebSockets, Docker, Nginx, and Tailscale to support local deployment, real-time dashboard updates, private network access, and on-premise data control.`

Outcomes:

`A production on-premise workforce intelligence system with real-time visibility, analytics, workload alerts, optional screenshot review, and no cloud dependency.`

#### IoT Environmental Monitoring System

Hero description:

`An IoT-based environmental monitoring platform using ESP32 devices, cloud dashboards, and machine learning to monitor environmental conditions in real time.`

Monitoring Scope:

`The system monitors air quality, water quality, soil conditions, and light conditions through connected ESP32 devices and dashboard views.`

Approach:

`Nilo combined sensor devices, MQTT communication, Django, React, cloud dashboards, alerts, and machine learning capabilities into a real-time environmental monitoring platform.`

System Architecture:

`ESP32 devices collect environmental readings and communicate through MQTT. Django and React support the dashboard layer, while machine learning capabilities are included for environmental monitoring workflows.`

Outcomes:

`A competition project covering air, water, soil, and light monitoring with cloud dashboards, alerts, and machine learning capabilities.`

#### Greenhouse Monitoring Platform

Hero description:

`A smart greenhouse monitoring platform combining IoT sensors, cloud dashboards, and automation to monitor greenhouse conditions.`

Monitoring Scope:

`The platform supports real-time monitoring, historical analytics, sensor dashboards, email alerts, and remote monitoring for greenhouse environments.`

Approach:

`Nilo combined ESP32-based sensing, MQTT communication, Django, React, dashboards, alerts, and automation-oriented monitoring into a greenhouse prototype.`

System Architecture:

`ESP32 devices provide sensor inputs over MQTT. Django and React support the dashboard and monitoring layer for real-time readings, historical views, alerts, and remote access.`

Outcomes:

`A prototype greenhouse monitoring platform with real-time monitoring, historical analytics, sensor dashboards, email alerts, and remote monitoring.`

### Tech Stack Grouping

Group chips by type when possible:

| Group | Examples |
|---|---|
| Frontend | `React`, `TypeScript`, `Next.js`, `Tailwind CSS` |
| Backend | `Python`, `Django`, `Django REST Framework`, `Django Channels` |
| Realtime | `WebSockets`, `Redis`, `MQTT` |
| Data | `PostgreSQL` |
| Devices | `ESP32` |
| Infrastructure | `Docker`, `AWS`, `Nginx`, `Tailscale` |
| Intelligence | `Machine Learning` |

Only render groups that have matching technologies for the project.

---

## [LAYOUTS & RESPONSIVE]

### Overall Direction

Aesthetic archetype:

Minimalist refined.

Differentiator:

An engineering ledger layout: a calm, structured page that uses numbered sections, factual metadata, and precise content blocks instead of decorative portfolio theatrics.

### Shared Page Shell

Use existing `PageContainer` and `SectionContainer` conventions where implemented.

Page background:

- Default: `--background`.
- Alternating bands: `--background-secondary` only for large content separation, not every card.

Container widths:

- Directory page: `max-w-[1280px]`.
- Detail article: content grid `max-w-[1280px]`, reading column `max-w-[768px]`.
- Long paragraphs: target `60ch` to `68ch`.

Spacing using the project scale:

| Area | Mobile | Desktop |
|---|---|---|
| Page top after navbar | `pt-80` | `pt-128` |
| Page bottom | `pb-80` | `pb-128` |
| Horizontal padding | `px-24` | `px-32` |
| Hero bottom gap | `mb-64` | `mb-96` |
| Section gap | `gap-64` | `gap-96` |
| Card internal padding | `p-24` | `p-40` |
| Detail block padding | `py-48` | `py-80` |
| Detail heading to body | `mt-16` | `mt-24` |

Use Tailwind v4 token equivalents from the spacing scale:

- `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`, `64`, `80`, `96`, `128`, `160`.
- Do not introduce arbitrary spacing values.

### `/work` Directory Layout

Desktop structure:

```text
Hero
  left-aligned eyebrow, H1, intro

Filter row
  compact segmented controls

Project list
  five wide rows
  alternating media/text rhythm
  16:10 visual placeholder
  metadata, title, description, status, tech tags
```

Directory hero:

- Left aligned.
- Max text width: `768px`.
- H1 size: `48px` desktop, `42px` mobile if using direct tokens; otherwise `text-heading-1` with responsive clamp.
- Intro: `18px`, line-height `1.7`, max `62ch`.

Filter row:

- Position below hero, above list.
- Use `display: flex`, `gap-8`, `overflow-x-auto`.
- Button height: `44px` minimum.
- Border radius: `9999px`.
- Inactive: white background, `1px solid --border`, `--foreground-secondary`.
- Active: `--foreground`, soft `--brand-soft` background, `1px solid color-mix(in srgb, var(--brand-primary) 28%, transparent)`.
- Hover: border moves to `--border-strong`; active hover keeps brand accent.

Project row:

- Use `<article>` wrapping a single `<a>`.
- Desktop grid: 12 columns.
- Media: span 7 columns.
- Text: span 5 columns.
- Gap: `48` or `64`.
- Alternate rows by reversing media/text on even items.
- Mobile: single column, media first, text second, `gap-24`.

Project row visual treatment:

- No nested cards.
- Row link itself should not be a heavy card.
- Media panel carries the primary surface.
- Text sits on page background.
- Add a subtle top border between rows only when needed for scanability: `1px solid --border`.

Directory row typography:

| Element | Size | Weight | Color |
|---|---|---|---|
| Category | `14px` | `600` | `--brand-primary` |
| Status pill | `14px` | `600` | status-specific |
| Project title | `30px` desktop, `24px` mobile | `700` | `--foreground` |
| Description | `18px` | `400` | `--foreground-secondary` |
| Tech chip | `14px` | `500` | `--foreground-muted` |
| CTA | `16px` | `600` | `--foreground` |

### `/work/[slug]` Detail Layout

Desktop structure:

```text
Back link
Hero
  category
  title
  overview
  metadata row

16:10 screenshot placeholder

Article grid
  left rail: section index / project metadata
  main column: Overview, Challenge, Approach, Architecture, Capabilities, Tech Stack, Outcomes

More work
  previous / next project links
```

Hero layout:

- Left aligned, not centered.
- Max title width: `1024px`.
- Max description width: `768px`.
- Metadata row uses semantic `<dl>` on desktop and wraps on mobile.

Hero metadata:

```html
<dl>
  <div>
    <dt>Status</dt>
    <dd>Production</dd>
  </div>
  <div>
    <dt>Industry</dt>
    <dd>Construction / Human Resources</dd>
  </div>
  <div>
    <dt>Role</dt>
    <dd>Full Product Development</dd>
  </div>
</dl>
```

Article grid:

- Desktop: 12 columns.
- Left rail: 3 columns, sticky within article, `top: 128px`.
- Main column: 7 columns.
- Right margin: 2 columns open whitespace.
- Tablet/mobile: single column; left rail becomes a compact metadata block above article sections.

Left rail:

- Show a small `Case study` label.
- Show section index links:
  - `Overview`
  - `Challenge` or `Monitoring Scope`
  - `Approach`
  - `Architecture`
  - `Capabilities`
  - `Stack`
  - `Outcomes`
- Use normal anchor links to section IDs.
- Active section highlighting is optional; if added, keep it subtle.

Content blocks:

- Each major block uses `<section id="">`.
- Heading: `24px` or `30px`, weight `700`.
- Body: `18px`, line-height `1.7`.
- Use short paragraphs.
- Use lists for capabilities and tech stack.
- Avoid huge text walls.

Architecture block layout:

- Use a structured list, not a fake diagram.
- Example:

```html
<section id="architecture">
  <h2>System Architecture</h2>
  <ul>
    <li>
      <strong>Frontend</strong>
      <span>React TypeScript dashboards for role-based workflows.</span>
    </li>
    <li>
      <strong>Backend</strong>
      <span>Django REST Framework API for core business operations.</span>
    </li>
  </ul>
</section>
```

This keeps the template honest until real diagrams are designed.

Capabilities block:

- Use a responsive two-column list on desktop.
- Use one column on mobile.
- Every item must be copied from the real feature list.
- No icons required. If icons are used later, keep them decorative.

Tech Stack block:

- Use grouped chip lists.
- Each group heading is a small label.
- Chips use `Badge` styling, not heavy cards.
- Infrastructure tools get their own group.

Outcomes block:

- Use a restrained callout surface.
- Background: `--background-secondary`.
- Border: `1px solid --border`.
- Radius: `16px`.
- Copy must remain factual and non-metric.

### Screenshot Placeholders

Use the same placeholder component on directory and detail pages.

Rules:

- Aspect ratio: `16 / 10`.
- Use a real `<figure>`.
- Background: `--background-secondary`.
- Border: `1px solid --border`.
- Radius: `24px`.
- Shadow: `0 4px 12px rgba(0,0,0,0.05)`.
- Overflow hidden.
- Center a small label: `{Project title} visual placeholder`.
- Optional small caption below detail hero: `Project visuals can be added here when final screenshots are available.`

Do not:

- Mock fake dashboards.
- Add fake charts.
- Use stock photography.
- Use random 3D cubes or decorative tech shapes.

Replacement behavior:

- Real screenshots should drop into the same `16:10` box.
- Use fixed width/height or aspect-ratio to prevent layout shift.
- Use `object-fit: cover` for thumbnails and `object-fit: contain` for detailed product screenshots if preserving UI detail matters.

### Responsive Rules

Mobile `< 768px`:

- Single-column layout.
- Filters horizontally scroll.
- Project cards stack media above text.
- Detail page left rail is hidden or converted into a simple anchor row.
- Metadata `<dl>` wraps into one column.
- Section padding: `80px` vertical.

Tablet `768px - 1023px`:

- Directory rows may remain single-column if text feels compressed.
- Detail article uses single main column with max width `768px`.
- Keep screenshots full width.

Desktop `>= 1024px`:

- Directory rows use 12-column alternating layout.
- Detail article uses sticky left rail and main reading column.

Wide desktop `>= 1280px`:

- Keep max container at `1280px` or `1440px`.
- Do not stretch text beyond readable widths.
- Let whitespace carry the premium feeling.

### Accessibility

- Use real headings in order.
- Use `<main>`, `<section>`, `<article>`, `<figure>`, `<nav>`, `<dl>`, `<ul>`, and `<li>` appropriately.
- Filter buttons must be keyboard reachable.
- Whole project row links need clear accessible labels.
- Do not hide visible focus states.
- Status must be text, not color-only.
- Respect `prefers-reduced-motion`.

---

## [MOTION SPECIFICATION]

Use Framer Motion for entry and page transitions.

Motion character:

- Calm.
- Short.
- Directional.
- Purposeful.
- No parallax-heavy portfolio effects.
- No decorative particles.

Shared easing:

```ts
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const EASE_IN_OUT_CUBIC = [0.65, 0, 0.35, 1] as const;
```

### Page Transition

For route transitions into `/work` and `/work/[slug]`:

Initial:

```ts
{ opacity: 0, y: 12 }
```

Animate:

```ts
{ opacity: 1, y: 0 }
```

Exit:

```ts
{ opacity: 0, y: -8 }
```

Transition:

```ts
{ duration: 0.3, ease: EASE_OUT_EXPO }
```

Reduced motion:

- Use opacity only.
- Duration: `0.15s` maximum.

### Directory Entry Animation

Hero:

- Eyebrow, H1, intro, filters stagger in.
- Initial: `opacity: 0`, `y: 20`.
- Animate: `opacity: 1`, `y: 0`.
- Duration: `0.7s`.
- Stagger: `0.08s`.

Project rows:

- Animate once on viewport entry.
- Viewport: `{ once: true, amount: 0.25 }`.
- Row initial: `opacity: 0`.
- Media initial: `opacity: 0`, `y: 32`, `scale: 0.98`.
- Text children initial: `opacity: 0`, `y: 16`.
- Media duration: `0.8s`.
- Text duration: `0.55s`.
- Text stagger: `0.07s`.

Framer variants:

```ts
const row = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const media = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: EASE_OUT_EXPO }
  }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO }
  }
};
```

Filter transition:

- Filter buttons animate background, border, and color only.
- Duration: `200ms`.
- On filter change, project list uses a small opacity transition.
- Do not animate height aggressively.
- If using `AnimatePresence`, mode should avoid layout popping.

Project row hover:

| Target | Motion |
|---|---|
| Media inner | `scale(1)` to `scale(1.025)` |
| Row | `translateY(0)` to `translateY(-2px)` |
| CTA arrow | `translateX(0)` to `translateX(6px)` |
| Title | optional color shift to `--brand-primary` |

Durations:

- Row lift: `250ms`.
- Media scale: `500ms`.
- CTA arrow: `200ms`.

Use CSS transitions for hover where possible; Framer Motion is not required for simple hover states.

### Detail Page Entry Animation

Hero sequence:

1. Back link.
2. Category/status row.
3. H1.
4. Description.
5. Metadata row.
6. Screenshot placeholder.

Timing:

- Parent stagger: `0.08s`.
- Text item duration: `0.65s`.
- Screenshot duration: `0.8s`.
- Screenshot starts after metadata by `0.08s`.

Article sections:

- Each section fades up on entry.
- Initial: `opacity: 0`, `y: 24`.
- Animate: `opacity: 1`, `y: 0`.
- Duration: `0.65s`.
- Viewport: `{ once: true, amount: 0.2 }`.

Sticky left rail:

- Fade in with the article.
- Do not animate position while scrolling.
- Active anchor indicator, if implemented, may transition opacity and color over `200ms`.

Tech chips:

- Chip group enters as a batch.
- Individual chip stagger: `0.03s`.
- Keep this subtle; the stack should feel scannable, not playful.

### Reduced Motion

When `useReducedMotion()` is true:

- Disable transform-based entry animations.
- Disable media scale hover.
- Disable row lift.
- Keep only opacity transitions up to `150ms`.
- Filtering should update instantly.

### Performance Notes

- No WebGL, canvas, or heavy media required for these pages.
- Use CSS `aspect-ratio` for placeholders.
- Prefer transform and opacity for animated properties.
- Avoid animating layout, width, height, or box-shadow in repeated lists.
- Lazy-load real screenshots when they are added.

---

## Implementation Guardrails

- Five real projects only.
- No fake project thumbnails.
- No fake metrics.
- No testimonials.
- No client logos unless explicitly provided later.
- No generic AI agency copy.
- Keep the writing factual, concise, and engineering-focused.
- The strongest trust signal is the clarity of the systems, not exaggerated claims.

# Nilo Contact Page Specification

Scope:

- `/contact` page only.
- Standard HTML/DOM elements only (no external iframe embeds for form or calendar unless specifically configured; prefer native/semantic elements).
- Contact form must be low-friction, responsive, and fully validated.

Do not use multi-step wizard forms, complex budget range sliders, or arbitrary questionnaires. Keep the contact experience direct, clean, and professional.

---

## [COPY & STRUCTURE]

### Page Purpose

The Contact page is the primary conversion funnel. It should feel like starting a direct, consultative technical conversation, rather than submitting a ticket to an automated queue.

Core message:

`Let's build something remarkable.`

Writing rules:

- Short paragraphs.
- Plain, direct field labels.
- Clear error messages (e.g. "We need your email to reply", not "Invalid format").
- Configurable fallback methods (WhatsApp, Direct Email).

### Page Structure

```html
<main>
  <section aria-labelledby="contact-hero-heading">
    <div>
      <!-- Left Column: Copy & Direct Contact Info -->
      <h1 id="contact-hero-heading">Let's discuss your project.</h1>
      <p>Tell us what you need to build, or reach out directly.</p>
      
      <!-- Direct Channels -->
      <div>
        <a href="mailto:hello@nilo.tech">hello@nilo.tech</a>
        <a href="https://wa.me/...">Chat on WhatsApp</a>
      </div>
    </div>

    <div>
      <!-- Right Column: Interactive Form -->
      <form aria-label="Project inquiry form">
        <!-- Input fields -->
      </form>
    </div>
  </section>
</main>
```

### Direct Contact Copy & Fallbacks

Provide fallback links for form-averse users:

| Method | Value / Destination | Target Label |
|---|---|---|
| Direct Email | `hello@nilo.tech` (configurable via `siteConfig`) | `hello@nilo.tech` |
| WhatsApp | Link to WhatsApp chat (configurable) | `Chat on WhatsApp` |

---

### Form Fields

The form uses five semantic, low-friction fields:

1. **Name**
   - Type: `text`
   - Attribute: `required`, `autocomplete="name"`
   - Placeholder: `Your name`

2. **Company / Organization** (Optional)
   - Type: `text`
   - Attribute: `autocomplete="organization"`
   - Placeholder: `Company name`

3. **Email Address**
   - Type: `email`
   - Attribute: `required`, `autocomplete="email"`
   - Placeholder: `you@example.com`

4. **Phone / WhatsApp Number** (Optional)
   - Type: `tel`
   - Attribute: `autocomplete="tel"`
   - Placeholder: `+1 (555) 000-0000`

5. **Project Details**
   - Type: `textarea`
   - Attribute: `required`
   - Placeholder: `Tell us about what you want to build, your timeline, or any technical requirements...`

---

## [LAYOUTS & RESPONSIVE]

### Overall Direction

An asymmetric, split screen 12-column grid layout where the left column anchors the brand message and direct contact avenues, while the right column houses a precise, clean form container.

### Shared Page Shell

- `PageContainer` with a maximum width of `1280px`.
- Horizontal padding: `px-24` on mobile, `px-32` on desktop.
- Vertical padding: `pt-80` to `pt-128` to clear the floating navbar.

### Spacing & Grid Archetype

Desktop (`>= 1024px`):
- 12-column grid:
  - Left info panel: spans 5 columns.
  - Right form panel: spans 7 columns.
- Grid gap: `gap-64`.

Mobile (`< 1024px`):
- Columns stack vertically.
- Left info panel renders on top of the form panel.
- Spacing gap: `gap-48`.

---

### Input Design System

To maintain the "Apple clean / Linear precise" aesthetic, inputs must NOT use thick borders or heavy box-shadows.

Style definitions:
- Background: `--background-secondary` (light grey).
- Border: `1px solid --border`.
- Radius: `8px`.
- Padding: `py-12 px-16`.
- Typography: `Body Small / 16px` matching global text colors.
- Focus State:
  - Border transitions to `var(--brand-primary)` (cyan/green).
  - Outline: None (override browser default with brand-focused styling).
  - Transition duration: `150ms`.

Label style:
- Use clear, top-aligned text labels (`font-semibold`, `text-sm`, `--foreground-secondary`).
- Keep labels close to their inputs (`mb-8`).

---

## [MOTION SPECIFICATION]

### Form Entry Animation

When the page loads, the content animates cleanly into view:
- Splitting the left copy column and the right form column.
- Left column staggers: Eyebrow -> H1 -> Subtext -> Direct links.
- Right form panel rises as a unified group to prevent visual jitter.

```ts
const formContainerVariant = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};
```

### Interactive State Animations

1. **Focus Rings**: Smooth color transition on input focus (150ms).
2. **Submit Button**:
   - Hover: slight translateY lift (`-1px` or `-2px`).
   - Active/Press: scale `0.98` or `translateY(0)`.
   - Submitting/Loading State: Replace text with a spinning brand loader, disable input interaction, and opacity `0.7`.
3. **Success State**:
   - When the form is submitted successfully, the form scales down slightly and fades out, replaced by a success card.
   - Success card staggers in: check icon -> Heading ("Inquiry Received") -> Description.

### Reduced Motion

When `prefers-reduced-motion` is active:
- Disable all `y` translations.
- Instant or fast opacity transitions (`<= 100ms`).

---

## Implementation Guardrails

- Do not use third-party form-builder widgets or embeds (e.g. Typeform) unless explicitly requested.
- Ensure form labels are linked directly to input fields via semantic `id` and `htmlFor` attributes for accessibility.
- Keep contact configuration values in `@/config/site.ts` (email address, WhatsApp URL, etc.) so they are editable in a single place.

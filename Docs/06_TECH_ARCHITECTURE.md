# Nilo Website Technical Architecture

# Architecture Philosophy

The architecture must prioritize:

- Performance
- Scalability
- SEO
- Accessibility
- Maintainability
- Reusability
- Developer Experience

The website should feel premium while maintaining excellent Lighthouse scores.

Target Lighthouse score:

Performance: >90
Accessibility: >95
Best Practices: >95
SEO: >95

---

# Core Stack

## Framework

Next.js 15 (App Router)

Reason:

- Excellent SEO
- Server Components
- Streaming
- Performance
- Vercel optimization

---

# Language

TypeScript

Strict mode enabled.

No JavaScript files.

---

# Styling

Tailwind CSS v4

Guidelines:

- Utility-first approach.
- Design tokens.
- Reusable UI primitives.
- Avoid inline styles.

---

# UI Components

shadcn/ui

Requirements:

- Extend components instead of modifying source.
- Maintain accessibility.
- Preserve consistency.

---

# Animation Stack

## Primary

Framer Motion

Usage:

- Component entrances
- Micro interactions
- Hover states
- Shared layout animations

---

## Scroll Storytelling

GSAP + ScrollTrigger

Usage:

- Hero sequences
- Scroll timelines
- Scene synchronization

Do NOT use for simple fades.

---

## Smooth Scroll

Lenis

Requirements:

- Desktop smooth scrolling
- Native mobile behavior
- Respect reduced motion

---

# 3D Stack

React Three Fiber

Support libraries:

- Drei
- React Three Drei

Usage:

- Hero scene
- Product showcases
- Device mockups

Rules:

- Use 3D sparingly.
- Lazy load all scenes.
- Use fallbacks on mobile.

---

# Content Management

Content should be stored in MDX.

Suggested structure:

/content

/work
/services
/blog

Benefits:

- Version control
- Easy editing
- SEO friendly

---

# Image Strategy

Use:

- next/image
- Responsive images
- Blur placeholders

Formats:

- AVIF
- WebP

Avoid:

- Unoptimized PNGs
- Large videos

---

# Performance Rules

Always:

- Dynamic import heavy components.
- Lazy load 3D scenes.
- Optimize images.
- Use code splitting.
- Minimize bundle size.

Never:

- Load all 3D assets at startup.
- Block rendering with animations.

---

# Accessibility

Requirements:

- Keyboard navigation
- Focus states
- ARIA labels
- Semantic HTML
- Screen reader compatibility

Support:

prefers-reduced-motion

---

# SEO Architecture

Use App Router metadata API.

Each page must include:

- title
- description
- Open Graph
- Twitter metadata
- Canonical URL

Use structured data:

- Organization
- Website
- Service
- Breadcrumb
- Article

---

# Routing Structure

/app

/(marketing)
    page.tsx
    work/
    services/
    about/
    contact/

/work/[slug]

---

# Proposed Folder Structure

src/

components/
    ui/
    layout/
    home/
    work/
    services/
    about/
    contact/
    three/
    animations/

lib/
hooks/
types/
utils/

content/

public/

---

# State Management

Default:

React state.

If global state becomes necessary:

Zustand.

Avoid Redux.

---

# Forms

Use:

React Hook Form
Zod

Requirements:

- Client validation
- Server validation
- Spam protection

---

# Analytics

Recommended:

Google Analytics
Vercel Analytics

Optional:

PostHog

Track:

- CTA clicks
- Form submissions
- Project views

---

# Deployment

Platform:

Vercel

Environment strategy:

development
preview
production

---

# CI/CD

GitHub → Vercel

Automatic preview deployments required.

---

# Code Quality

Required:

ESLint
Prettier

Optional:

Husky
lint-staged

---

# Documentation

Every complex component must include:

- Purpose
- Dependencies
- Performance notes

Complex animations require separate documentation.

---

# Mobile Requirements

Mobile-first development.

Desktop enhancement strategy.

The website must function perfectly without WebGL.

Provide graceful degradation for:

- Low-end devices
- Reduced motion users
- Mobile devices
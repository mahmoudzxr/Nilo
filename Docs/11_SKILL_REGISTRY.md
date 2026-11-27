# Nilo Skill Registry

## Purpose

This document defines the skills used by Claude and Codex during the Nilo website project.

Skills must be used only when they improve quality.

Do not install or invoke unnecessary skills.

---

# Skill Usage Rule

Before using any skill, the agent must ask:

1. Does this skill directly improve the task?
2. Does it reduce mistakes?
3. Does it support the approved design or architecture?

If not, do not use it.

---

# Core Skills

## UI UX Pro Max

Owner:

Codex

Use for:

- Premium UI direction
- UX specifications
- Layout quality
- Visual hierarchy
- Interaction spec design
- Apple/Linear style planning

Use when:

- Authoring page specs
- Designing section copy
- Proposing UI structure

---

## Frontend Design

Owner:

Claude + Codex

Use for:

- Page layout
- Responsive design
- Component structure
- Design consistency

---

## React Best Practices

Owner:

Claude

Use for:

- Component implementation
- Hooks
- State management
- Performance
- Accessibility
- Clean React architecture

---

## Web Design Guidelines

Owner:

Claude + Codex

Use for:

- Accessibility
- Typography
- Spacing
- Mobile responsiveness
- Conversion-focused layout

---

## Vercel Composition Patterns

Owner:

Claude

Use for:

- Next.js App Router structure
- Server/client component decisions
- Composition patterns
- Performance optimization

---

## Deploy to Vercel

Owner:

Claude

Use for:

- Deployment setup
- Environment variables
- Preview deployments
- Production deployment

---

# Research Skills

## Browser Use

Owner:

Codex

Use for:

- Visual research
- Competitor analysis
- Screenshot comparison
- Apple / Linear / Stripe reference checks

Do not copy designs directly.

Use only for inspiration.

---

## Firecrawl Scraper

Owner:

Codex

Use for:

- Extracting page structures
- Competitor content analysis
- SEO research
- Inspiration gathering

---

# Quality Skills

## Code Review

Owner:

Antigravity

Use before:

- Pull requests
- Major merges
- Deployment

Check:

- Performance
- Accessibility
- SEO
- Type safety
- Security
- Maintainability

---

# Skill Matrix

| Skill | Owner | Priority | Main Use |
|---|---|---|---|
| UI UX Pro Max | Codex | Critical | UI/UX planning |
| Frontend Design | Claude + Codex | Critical | Layouts |
| React Best Practices | Claude | Critical | React code |
| Web Design Guidelines | Claude + Codex | Critical | Web quality |
| Vercel Composition Patterns | Claude | Critical | Next.js structure |
| Deploy to Vercel | Claude | Critical | Deployment |
| Browser Use | Codex | High | Visual research |
| Firecrawl Scraper | Codex | High | Content research |
| Code Review | Antigravity | High | Final review |

---

# Agent Rules

Claude must use skills mainly for:

- Implementation
- Next.js coding
- Styling & Components
- Animation
- Bug fixing
- Deployment

Codex must use skills mainly for:

- Planning & Design
- Product decisions
- Copy structure
- Page specs
- Technical planning
- Research & Scraped inspiration

---

# Forbidden Behavior

Agents must not:

- Use skills to override the approved PRD.
- Install random unrelated skills.
- Copy competitor websites directly.
- Add unnecessary dependencies.
- Change brand direction without approval.
- Invent project details.

---

# Current Required Skills

Install first:

1. UI UX Pro Max
2. Frontend Design
3. React Best Practices
4. Web Design Guidelines
5. Vercel Composition Patterns
6. Deploy to Vercel

Install second:

7. Browser Use
8. Firecrawl Scraper
9. Code Review
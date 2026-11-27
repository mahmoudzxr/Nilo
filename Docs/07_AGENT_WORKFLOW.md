# Nilo Agent Workflow

# Purpose

This document defines how Claude and Codex collaborate during development.

The objective is to maintain a handcrafted premium experience while ensuring clean implementation.

---

# General Rule

Codex owns:

PLANNING & DESIGN

Claude owns:

IMPLEMENTATION

Antigravity owns:

ORCHESTRATION & REVIEW

All agents must respect this division of labor.

---

# Codex Responsibilities

Codex is responsible for:

- Planning and product decisions
- Writing page and section specifications (page specs)
- Copy structure, copywriting guidelines, and headlines
- Technical planning, including state strategies and component specifications
- Architecture decisions and framework configurations
- Creating task breakdowns, implementation checklists, and TODO items

Codex must NOT:
- Implement/write source code directly (Next.js components, styling, animations).
- Refactor the code repository without coordination.
- Invent fake business info or project metadata.

---

# Claude Responsibilities

Claude is responsible for:

- Executing implementation tasks
- Next.js coding, page assembly, and routing configuration
- Component coding and styling (Tailwind CSS v4)
- Animation code implementation (Framer Motion, Lenis)
- Fixing bugs and addressing build or TypeScript errors

Claude must NOT:
- Unilaterally change page specifications, layout architecture, or copy structure.
- Deviate from approved designs or page specs written by Codex.
- Invent fake project details or placeholder pages.

---

# Antigravity Responsibilities

Antigravity is responsible for:

- Orchestration and overall project management
- Reviewing outputs of both Codex and Claude
- Formulating and issuing prompts for both Codex and Claude
- Checking source code for compliance, patterns, and bugs
- Enforcing documentation standards and updating project status
- Conducting final QA, verification, and visual regression checks

---

# Development Sequence

## Phase 1: Planning & Design Specs
- **Owner**: Codex
- **Deliverables**: Page specifications (e.g., `_SPEC.md` files), content strategy, copy structure, layout mockups/concepts, and task breakdowns.
- **Review**: Antigravity

## Phase 2: Technical Planning & Architecture
- **Owner**: Codex
- **Deliverables**: Software design, database/state design, integration plans.
- **Review**: Antigravity

## Phase 3: Coding & Component Implementation
- **Owner**: Claude
- **Deliverables**: Next.js components, page building, styling (Tailwind CSS v4).
- **Review**: Antigravity

## Phase 4: Animations & Motion Implementation
- **Owner**: Claude
- **Deliverables**: Motion coding (Framer Motion, Lenis).
- **Review**: Antigravity

## Phase 5: Verification & Bug Fixing
- **Owner**: Claude
- **Deliverables**: Troubleshooting compilation errors, visual regression fixes, final lint pass.
- **Review & QA**: Antigravity

---

# Design & Spec Approval Process

Before code implementation begins:
1. Codex must author the page/feature specifications and task breakdowns.
2. Antigravity must review and approve the specs and tasks.
3. Antigravity writes the prompt for Claude to begin coding.
4. Claude implements the spec exactly as designed.

---

# Higgsfield / Visual Workflow

- **Codex (Design)** defines:
  - Scene concepts and layout specifications
  - Visual prompts and reference ideas
  - Asset structure requirements
- **Claude (Implementation)** implements:
  - Next.js component setup
  - CSS styling and animation hooks
  - Framer Motion and interaction code

---

# Repository Context Workflow

When creating/updating case studies:
1. **Step 1 (Codex)**: Codex reads repository files, extracts correct engineering details (features, tech stack, business problem).
2. **Step 2 (Codex)**: Codex updates `Docs/04_CASE_STUDIES.md` and the relevant page specifications.
3. **Step 3 (Claude)**: Claude implements the pages, case study components, and styling based on Codex's specification.
4. **Step 4 (Antigravity)**: Antigravity reviews for technical alignment and final copywriting polish.

---

# Conflict Resolution

If planning/spec conflicts with implementation limitations:
1. Antigravity reviews the conflict.
2. Safety, performance, and accessibility must be prioritized.
3. Codex adjusts the planning spec, and Claude updates the implementation.

---

# Quality Gates

No feature is complete unless:

✓ Responsive

✓ Accessible

✓ Performance tested

✓ SEO optimized

✓ Motion reviewed

✓ Mobile tested

✓ Lighthouse tested

---

# Definition of Done

A feature is complete only if:

- It matches the approved design.
- It performs well.
- It is accessible.
- It works on mobile.
- It passes linting.
- It respects brand guidelines.
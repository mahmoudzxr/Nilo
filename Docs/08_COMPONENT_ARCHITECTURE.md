# Nilo Component Architecture

# Purpose

This document defines all reusable components used across the website.

Goals:

- Consistency
- Reusability
- Maintainability
- Performance
- Accessibility

---

# Component Hierarchy

## Layout Components

/components/layout

### Navbar

Responsibilities:

- Navigation
- CTA access
- Mobile navigation

Features:

- Floating glass effect
- Hide/reveal on scroll
- Mobile drawer
- Active route state

Variants:

Desktop
Mobile

---

### Footer

Responsibilities:

- Navigation links
- Contact links
- Social links

Features:

- Minimal layout
- Responsive

---

### PageContainer

Responsibilities:

- Width constraints
- Horizontal spacing

---

### SectionContainer

Responsibilities:

- Vertical rhythm
- Section spacing

---

# UI Components

/components/ui

## Button

Variants:

- Primary
- Secondary
- Ghost
- Link

Sizes:

- Small
- Medium
- Large

Features:

- Loading state
- Disabled state
- Icon support

---

## Badge

Usage:

- Technologies
- Categories
- Tags

Variants:

- Default
- Accent
- Outline

---

## Card

Base component.

Variants:

- ServiceCard
- ProjectCard
- ValueCard
- FeatureCard

---

## Input

Support:

- Text
- Email
- Phone

Requirements:

- Label
- Validation
- Error states

---

## Textarea

Requirements:

- Validation
- Character count

---

## Modal

Usage:

- Mobile navigation
- Media preview

---

# Home Components

/components/home

## HeroSection

Contains:

- Hero copy
- CTA buttons
- Hero scene

Dependencies:

HeroScene

---

## HeroScene

Responsibilities:

- 3D hero visualization

Technology:

React Three Fiber

Lazy loaded.

---

## SelectedWorkSection

Contains:

Featured projects.

---

## FeaturedProject

Props:

- Title
- Category
- Description
- Technologies
- Slug
- Visual

Variants:

Left visual
Right visual
Centered

---

## CapabilitiesSection

Contains:

Service cards.

---

## CapabilityCard

Props:

- Title
- Description
- Icon
- Animation

---

## ProcessSection

Contains:

Discover
Design
Build
Launch
Scale

---

## WhyNiloSection

Contains:

Value cards.

---

## CTASection

Reusable final CTA.

Used across all pages.

---

# Work Components

/components/work

## WorkHero

---

## ProjectFilter

Features:

- Filtering
- Active state

---

## ProjectGrid

Responsible for rendering projects.

---

## ProjectPreview

Large immersive project card.

Props:

- Project
- LayoutVariant

---

## CaseStudyHero

Used on:

/work/[slug]

Contains:

- Title
- Category
- Description
- Technologies

---

## ChallengeSection

---

## SolutionSection

---

## FeatureHighlights

---

## ArchitectureSection

Optional.

---

## ScreenshotGallery

Features:

- Lightbox
- Keyboard navigation

---

## TechStackSection

---

# Services Components

/components/services

## ServicesHero

---

## ServiceShowcase

Large animated service section.

Props:

- Service
- VisualType

---

## TechnologyMarquee

Infinite scrolling technologies.

---

# About Components

/components/about

## AboutHero

---

## ValuesSection

---

## TechnologiesSection

---

# Contact Components

/components/contact

## ContactHero

---

## ContactForm

Fields:

- Name
- Company
- Email
- Phone
- Message

Features:

- Validation
- Loading state
- Success state

---

## ContactMethods

Contains:

- WhatsApp
- Email
- Schedule Call

---

# Animation Components

/components/animations

## FadeIn

---

## Reveal

---

## Parallax

---

## StaggerContainer

---

## StaggerItem

---

## Floating

---

# Three Components

/components/three

## DeviceMockup

Variants:

- Laptop
- Phone
- Tablet

---

## DashboardScene

---

## MobileScene

---

## ArchitectureScene

---

## HeroEcosystemScene

---

# Shared Types

/types

project.ts
service.ts
navigation.ts

---

# Content Types

## Project

Fields:

slug
title
category
description
technologies
heroImage
status
industry

---

## Service

Fields:

title
description
icon
features

---

# Rules

Components must:

- Be reusable.
- Be typed.
- Be accessible.
- Be documented.
- Support dark sections.
- Be responsive.

Avoid page-specific hardcoding whenever possible.
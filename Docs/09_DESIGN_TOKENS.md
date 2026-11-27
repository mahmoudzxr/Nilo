# Nilo Design Tokens

# Purpose

This document defines the visual design system used across the Nilo website.

All UI must follow these tokens.

Do not introduce arbitrary values.

---

# Design Philosophy

Minimal.
Premium.
Elegant.
Modern.

Inspired by:

- Apple
- Linear
- Stripe

---

# Color Tokens

## Light Theme

### Background

--background: #FFFFFF

Primary page background.

---

--background-secondary: #F8FAFC

Used for alternating sections.

---

--background-dark: #091320

Used for cinematic sections.

---

### Text

--foreground: #0F172A

Primary text.

---

--foreground-secondary: #475569

Secondary text.

---

--foreground-muted: #64748B

Supporting text.

---

### Brand

--brand-primary: #10B991

Primary Nilo accent.

---

--brand-hover: #34D399

Hover state.

---

--brand-soft: #D1FAE5

Soft backgrounds.

---

### Borders

--border: #E2E8F0

---

--border-strong: #CBD5E1

---

### States

--success: #22C55E

--warning: #F59E0B

--error: #EF4444

---

# Typography

## Font Families

Primary:

Inter

Fallback:

system-ui

---

Optional display:

Geist

---

# Font Sizes

Hero:

72px

Desktop only.

Mobile:

42px

---

Display:

60px

---

Heading 1:

48px

---

Heading 2:

36px

---

Heading 3:

30px

---

Heading 4:

24px

---

Body Large:

20px

---

Body:

18px

---

Body Small:

16px

---

Caption:

14px

---

# Font Weights

Regular:

400

Medium:

500

Semibold:

600

Bold:

700

---

# Line Heights

Headings:

1.1

Body:

1.7

Compact:

1.4

---

# Spacing Scale

Use only these spacing values.

4
8
12
16
20
24
32
40
48
64
80
96
128
160

Tailwind equivalents preferred.

---

# Container Widths

Small:

768px

---

Medium:

1024px

---

Large:

1280px

---

Max:

1440px

---

# Border Radius

Small:

8px

---

Medium:

16px

---

Large:

24px

---

XL:

32px

---

Pill:

9999px

---

# Shadows

## Soft

0 4px 12px rgba(0,0,0,0.05)

---

## Medium

0 8px 24px rgba(0,0,0,0.08)

---

## Large

0 20px 40px rgba(0,0,0,0.12)

---

# Glass Effect

background:
rgba(255,255,255,0.7)

backdrop-filter:
blur(20px)

border:
1px solid rgba(255,255,255,0.5)

---

# Navbar

Height:

80px

Desktop.

Mobile:

72px

---

# Section Spacing

Desktop:

padding-top: 128px
padding-bottom: 128px

Mobile:

padding-top: 80px
padding-bottom: 80px

---

# Grid

Desktop:

12 columns

Tablet:

8 columns

Mobile:

4 columns

---

# Animation Tokens

Micro:

200ms

Component:

400ms

Section:

800ms

Hero scenes:

1500ms

---

# Animation Curves

easeOutExpo

easeInOutCubic

easeInOutQuart

---

# Z Index Scale

Navbar:

50

Modal:

100

Overlay:

90

Dropdown:

60

Toast:

110

---

# Image Ratios

Project Hero:

16:9

---

Project Thumbnail:

4:3

---

Mobile Mockup:

9:19.5

---

# Component Rules

Buttons:

Minimum height:
48px

---

Inputs:

Minimum height:
52px

---

Touch targets:

Minimum:
44px

---

# Accessibility Rules

Minimum contrast:

WCAG AA

Focus states required.

Keyboard navigation required.

Reduced motion supported.

---

# Dark Section Rules

Dark sections must:

- Preserve readability.
- Use lighter text.
- Maintain strong contrast.
- Avoid neon effects.

---

# Design Commandments

1. Use whitespace generously.
2. Remove unnecessary UI.
3. Prefer simplicity.
4. Motion must have purpose.
5. Never look like a template.
6. The website itself is the portfolio.
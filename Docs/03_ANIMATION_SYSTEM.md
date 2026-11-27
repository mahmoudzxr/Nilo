# Nilo Animation System

## Philosophy

Motion must serve a purpose.

Every animation should:

- Explain
- Guide
- Focus
- Delight

Never animate simply for decoration.

The website should feel premium, calm, and intentional.

---

# Design References

- Apple
- Linear
- Stripe
- Nothing.tech

---

# Global Motion Principles

## Motion Style

Smooth.
Elegant.
Subtle.
Purposeful.

Avoid:

- Aggressive animations
- Cyberpunk effects
- Random particles
- Excessive floating objects
- Flashy transitions

---

# Global Timing

Micro interactions:
150ms - 250ms

Component transitions:
300ms - 600ms

Large scene transitions:
800ms - 1500ms

Scroll storytelling:
1000ms - 2500ms

---

# Easing

Use premium easing curves.

Recommended:

easeOutExpo
easeInOutCubic
easeInOutQuart

Avoid:
linear animations.

---

# Smooth Scrolling

Use:

Lenis

Requirements:

- Smooth desktop scrolling
- Native feeling on mobile
- Respect prefers-reduced-motion

---

# Hero Animation

## Goal

Create immediate visual impact.

User reaction:

"Wow."

without overwhelming the visitor.

---

## Sequence

### Phase 1

Page loads.

White background.

Nilo logo softly fades in.

Duration:
0.5 seconds

---

### Phase 2

Headline appears.

"We build businesses."

Supporting text fades upward.

CTA buttons appear.

Duration:
0.8 seconds

---

### Phase 3

Subtle digital ecosystem begins assembling.

Objects:

- Dashboard card
- Mobile screen
- AI node
- Database cylinder
- Cloud node

Objects should move slowly.

No excessive movement.

---

# Scroll Storytelling

The hero should gently transform while scrolling.

Elements:

Logo
↓
Digital ecosystem
↓
Device showcase

---

# Selected Work Animation

Each project section enters independently.

Animation:

Fade
Translate Y
Scale

Duration:
700ms

---

# Project Mockups

Use:

- Floating laptops
- Floating phones
- Floating tablets

Movement:

Very subtle.

Maximum rotation:

5 degrees

---

# FFI HR Animation

Show:

Employee
↓
Approval
↓
HR
↓
Dashboard

---

# Tawlax Animation

Show:

Customer
↓
Order
↓
Kitchen
↓
Waiter
↓
Cashier

---

# TeamINS Animation

Show:

Windows Agent
↓
Backend
↓
Dashboard

---

# Service Card Animations

On hover:

- Slight lift
- Shadow increase
- Icon animation

Movement:

4px to 8px maximum.

---

# Navbar Animation

Top:

Transparent.

After scroll:

Glass blur.

Hide on downward scroll.

Reveal on upward scroll.

---

# Button Animations

Hover:

Translate Y:
-2px

Scale:
1.02

Duration:
200ms

---

# Page Transition Animation

Use subtle fade transitions.

Duration:

300ms

Avoid dramatic transitions.

---

# 3D Guidelines

Use 3D sparingly.

3D must:

- Explain products
- Support storytelling
- Improve perception

3D must not:

- Distract
- Hurt performance

---

# Performance Rules

Lazy load all heavy scenes.

Use compressed GLTF assets.

Provide static mobile fallbacks.

Disable heavy scenes on low-end devices.

Target:

Lighthouse Performance > 90

---

# Accessibility

Respect:

prefers-reduced-motion

Provide reduced animation mode.

No essential information may depend solely on animation.
# MOTION IMPLEMENTATION SPECIFICATION — LIPPO ESTÉTICA
**Document ID:** `docs/08-MOTION-IMPLEMENTATION.md`  
**Phase:** KDL V2 — Phase 06: Motion & Interaction Fidelity  
**Client:** Lippo Estética (São Bernardo do Campo - SP)  
**Reference Benchmark:** Houston Aesthetic Lab (`houstonaestheticlab.com`)  
**Date:** 2026-08-17  
**Status:** Implemented & Verified  

---

## 1. MOTION ARCHITECTURE & GUIDING PRINCIPLES

Motion in this design system is **editorial, rhythmic, and high-performance**. It serves clear structural and communicative goals:
1. **Guiding Narrative Focus:** Directing the visitor's eye sequentially from value proposition to proof, services, and team.
2. **Elevating Perceived Craft:** Using organic deceleration curves (`cubic-bezier(0.16, 1, 0.3, 1)`) that evoke quiet luxury.
3. **Zero Performance Cost:** 100% GPU-accelerated (`transform`, `opacity`, `backdrop-filter`), free of layout reflows and scroll jank.

---

## 2. INTERACTION MATRIX & MOTION GRAMMAR

| Trigger | Target Element | Animated Properties | Duration | Easing Curve | Scroll Relationship | Responsive Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Load** | Hero Headline (Lines 1 & 2) | `opacity`, `transform (translateY)` | 900ms / 950ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Static entrance upon initial paint | Simultaneous staggered entry on mobile |
| **Page Load** | Hero Profile Mask & Image | `transform (scale 1.06 → 1.0)`, `opacity` | 1400ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Self-contained viewport entrance | Fluid scaling below 768px |
| **Page Load** | Hero Mission & CTA Proof Strip | `opacity`, `transform (translateY 12px → 0)` | 800ms (delay 300ms/450ms) | `cubic-bezier(0.16, 1, 0.3, 1)` | Staged visual hierarchy | Full width CTA button on mobile |
| **Scroll Event** | Fixed Site Header (`.site-header`) | `background-color`, `border-color`, `box-shadow` | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Dynamic threshold at `scrollY > 50px` (via rAF) | Identical on mobile |
| **Continuous (Loop)** | SVG Circular Orbit Badges (Hero, Service, Team) | `transform (rotate 0deg → 360deg)` | 24s linear infinite | `linear` | Persistent kinetic indicator (`will-change: transform`) | Preserved across all viewports |
| **Continuous (Loop)** | Guarantee Gold Seal Badge | `transform (scale 1.0 → 1.04 → 1.0)` | 6s | `ease-in-out infinite` | Ambient trust pulsation | Preserved on mobile |
| **Intersection (15% Viewport)** | Section Titles & Ghost Watermarks | `opacity (0 → 1)`, `transform (translateY 24px → 0)` | 850ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Triggered once per section entry | Triggered with reduced offset (16px) |
| **Intersection (15% Viewport)** | Services Asymmetric Portals (3 Columns) | `opacity (0 → 1)`, `transform (translateY 30px → 0)` | 900ms (Staggered: 0ms, 120ms, 240ms) | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals as user reaches Scene 3 | Sequential reveal stacked vertically |
| **Intersection (15% Viewport)** | Team Staggered Cards (4 Columns) | `opacity (0 → 1)`, `transform (translateY 24px → 0)` | 800ms (Staggered: 0ms, 80ms, 160ms, 240ms) | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals as user reaches Scene 4 | 2x2 grid stagger on tablet/mobile |
| **Intersection (15% Viewport)** | Guarantee Arch & Centerpiece | `opacity (0 → 1)`, `transform (scale 0.96 → 1.0)` | 950ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Anchors institutional authority | Centered stack on mobile |
| **Hover Interaction** | Pill Buttons (`.hero-btn-pill`, `.btn-pill-dark`) | `transform (translateY -2px scale 1.01)`, `background-color`, `box-shadow` | 350ms | `cubic-bezier(0.16, 1, 0.3, 1)` | User cursor interaction | Immediate `:active` tactile touch response |
| **Hover Interaction** | Architectural Portals (`.service-portal`, `.team-portal`) | Image `transform (scale 1.0 → 1.04)` | 800ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Internal frame clipping zoom | Touch tap active feedback |
| **Hover Interaction** | Brand Mandala Emblem | `transform (rotate 0deg → 45deg)` | 600ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Logo cursor focus | Disabled on touch |
| **Click / Gesture** | Testimonial Carousel Cycling | `opacity (1 → 0 → 1)`, `transform (translateY -6px → 0)` | 350ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Prev/Next chevrons, Keyboard keys, Mobile touch swipe | Full touch swipe support |

---

## 3. PERFORMANCE & ACCESSIBILITY GUARANTEES

1. **Passive Event Listeners & RequestAnimationFrame:** Scroll monitoring utilizes passive listeners with `window.requestAnimationFrame` to avoid main-thread blocking.
2. **IntersectionObserver Strategy:** Replaces heavy continuous scroll listeners with efficient native `IntersectionObserver` observing thresholds once.
3. **Hardware Acceleration:** All animated properties are restricted to `transform` and `opacity` to run exclusively on the GPU compositor thread.
4. **Strict `prefers-reduced-motion` Support:** Automatically neutralizes all continuous rotations, loops, and transform offsets for users with motion sensitivity.

---

MOTION SYSTEM LOCKED.

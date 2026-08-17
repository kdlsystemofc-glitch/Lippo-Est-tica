# REFERENCE MOTION MAP — HOUSTON AESTHETIC LAB
**Document ID:** `docs/05-REFERENCE-MOTION-MAP.md`  
**Phase:** KDL V2 — Phase 02: Deep Reference Reverse Engineering  
**Reference Target:** `https://houstonaestheticlab.com/`  
**Date:** 2026-08-17  
**Status:** Ready for Human Review  

---

## 1. MOTION PHILOSOPHY: ARCHITECTURAL SUBTLETY & CONTINUOUS KINETICS

In accordance with the KDL Landing Manifesto V2 (Rule 13), motion is not decorative flourish — **motion is architecture**. 

The reference avoids aggressive entrance spam, bounce gimmicks, or generic whole-page slide-ups. Instead, it relies on:
1. **Continuous Orbit Badges (Kinetic Stamps):** Infinite slow-rotation circular typography acting as persistent eye anchors.
2. **Staggered Editorial Typography Reveals:** Smooth cubic-bezier upward reveals for monumental headlines.
3. **Internal Portal Hover Dynamics:** Image zoom constrained within rigid geometric masks (arches and circles).
4. **Frictionless Interactive Carousels:** Smooth opacity/transform transitions for client social proof quotes.

---

## 2. SCENE-BY-SCENE MOTION SPECIFICATION

```
+------------------------------------------------------------------------------------------------------------------------+
|                                           CHOREOGRAPHED MOTION TIMELINE                                                |
+-------------------+---------------------------------------------+--------------------+---------------------------------+
| SCENE             | TRIGGER                                     | DURATION & EASING  | PROPERTIES ANIMATED             |
+-------------------+---------------------------------------------+--------------------+---------------------------------+
| 0. Header         | Page Load & Scroll > 50px                   | 0.4s ease-out      | background-color, backdrop-blur |
| 1. Hero Entrance  | Page Load (Staggered 0.1s - 0.5s)           | 0.9s cubic-bezier  | opacity, transform: translateY  |
| 2. Orbit Badges   | Continuous (Autonomous loop)                | 24s linear loop    | transform: rotate(360deg)       |
| 3. Testimonials   | Next/Prev Arrow Click                       | 0.5s ease-in-out   | opacity, transform: translateX  |
| 4. Portal Gallery | Mouse Hover on Image Arch                   | 0.6s cubic-bezier  | transform: scale(1.04)          |
| 5. Ambient Circle | Scroll IntersectionObserver (threshold 0.1) | 1.0s ease-out      | opacity, transform: scale(0.98) |
| 6. CTA Buttons    | Mouse Hover / Pointer Enter                 | 0.3s ease-out      | transform: translateY(-2px)     |
+-------------------+---------------------------------------------+--------------------+---------------------------------+
```

---

### 2.1. Signature Kinetic Device: Rotating Orbit Badges (SVG Text Stamps)

The most distinctive kinetic signature of the reference website is the **Continuous Rotating Circular Text Stamp**.

```html
<!-- Architectural Reference Mechanism -->
<div class="orbit-badge" aria-hidden="true">
  <svg viewBox="0 0 100 100" class="orbit-svg">
    <path id="circle-path-1" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="none" />
    <text class="orbit-text">
      <textPath href="#circle-path-1" startOffset="0%">
        RESULTADOS REAIS COMPROVADOS • LIPPO ESTÉTICA •
      </textPath>
    </text>
  </svg>
</div>
```

* **Animation Rules:**
  * Property: `transform: rotate(360deg)`;
  * Timing: `24s linear infinite`;
  * Hardware Acceleration: `will-change: transform; transform: translateZ(0);`;
  * Hover Modulation: On pointer hover over parent card, speed smoothly slows down to `48s` or pauses gracefully (`animation-play-state: paused`).

---

### 2.2. Hero Entrance Sequence

When the page loads, elements materialize in strict narrative order without layout shifting:
1. **T + 0.0s:** Navbar links fade in cleanly (`opacity: 0 -> 1`, `duration: 0.6s`).
2. **T + 0.15s:** Monumental headline words slide up from clip container (`transform: translateY(24px) -> translateY(0)`, `opacity: 0 -> 1`, `duration: 0.8s`, `cubic-bezier(0.16, 1, 0.3, 1)`).
3. **T + 0.35s:** Subtitle mission paragraph and CTA button fade in (`opacity: 0 -> 1`, `duration: 0.6s`).
4. **T + 0.50s:** Hero organic imagery smoothly gains full contrast (`opacity: 0.4 -> 1`, `duration: 1.0s`).

---

### 2.3. Social Proof Testimonial Carousel Transitions

* **Trigger:** Click on minimal chevron buttons (`<` or `>`) or swipe on mobile touchscreens.
* **Transition Logic:**
  * Active quote transitions out: `opacity: 1 -> 0`, `transform: translateX(-15px)`, `duration: 0.25s`.
  * New quote transitions in: `opacity: 0 -> 1`, `transform: translateX(15px) -> translateX(0)`, `duration: 0.35s`, `easing: ease-out`.
  * Author label crossfades simultaneously.
  * The central vertical portrait remains fixed as an anchor while the quote content cycles smoothly.

---

### 2.4. Image Portal Hover Physics

In both the **Services (Scene 3)** and **Team Lineup (Scene 4)**:
* Each image is enclosed inside an `overflow: hidden` container with distinct geometric border-radii (Arch: `border-radius: 140px 140px 0 0`; Circle: `border-radius: 50%`).
* **Hover Interaction:**
  * Inner `<img>` scales smoothly: `transform: scale(1.0) -> scale(1.04)`, `duration: 0.6s`, `cubic-bezier(0.25, 1, 0.5, 1)`.
  * Overlay brightness subtly brightens by +5%.
  * Structural label beneath the image shifts color subtly to primary teal `#008C99`.

---

### 2.5. Hairline Architectural Guide Lines

* Fine 1px guide lines (`#E2F4F6` / `#B8E2E6`) separate scenes and connect images to their corresponding textual captions.
* When scrolled into view, lines expand progressively via CSS `transform: scaleY(0) -> scaleY(1)` with `transform-origin: top` to reinforce the architectural blueprint feeling.

---

### 2.6. Performance & Accessibility Guardrails

1. **`prefers-reduced-motion` Enforcement:**
   * When user has reduced motion enabled in their OS, continuous rotation is disabled (`animation: none`), and all transitions snap instantly without transform delays.
2. **GPU Isolation:**
   * All animated elements utilize CSS transforms (`translate3d`, `rotate`, `scale`) and `opacity` exclusively to prevent browser CPU layout recalculation or reflow bottlenecks.

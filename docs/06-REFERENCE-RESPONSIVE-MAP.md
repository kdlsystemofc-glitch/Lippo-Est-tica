# REFERENCE RESPONSIVE MAP — HOUSTON AESTHETIC LAB
**Document ID:** `docs/06-REFERENCE-RESPONSIVE-MAP.md`  
**Phase:** KDL V2 — Phase 02: Deep Reference Reverse Engineering  
**Reference Target:** `https://houstonaestheticlab.com/`  
**Date:** 2026-08-17  
**Status:** Ready for Human Review  

---

## 1. RESPONSIVE PHILOSOPHY: ARCHITECTURAL ADAPTATION, NOT LAZY STACKING

In accordance with the KDL Landing Manifesto V2 (Rule 14):
> *"Mobile is not: desktop columns → flex-direction: column. Study how the reference changes hierarchy on smaller screens. Preserve narrative order, dominant visual element, typography importance, interaction clarity, image impact, and spacing rhythm."*

This document defines the exact geometric and spatial transformations across the four standard viewport breakpoints:
* **Large Desktop:** `1440px+` (Master reference benchmark)
* **Standard Desktop / Laptop:** `1024px – 1439px`
* **Tablet / Hybrid:** `768px – 1023px`
* **Mobile Viewport:** `390px – 767px` (Tested at `390 × 844` iPhone benchmark)

---

## 2. BREAKPOINT TRANSFORMATION MATRIX

```
+------------------------------------------------------------------------------------------------------------------------+
|                                           RESPONSIVE SCENE RESTRUCTURING                                               |
+-------------------+-----------------------------+-----------------------------+----------------------------------------+
| SCENE             | DESKTOP (1440px+)           | TABLET (768px - 1023px)     | MOBILE (390px - 767px)                 |
+-------------------+-----------------------------+-----------------------------+----------------------------------------+
| 0. Header         | Full horizontal nav (8 link)| Compact bar + mini CTA      | Logo left + Mobile Drawer toggle       |
| 1. Hero           | Monumental type + wide crop | Balanced split headline/img | Stacked: Typo top -> Organic img curve |
| 2. Testimonial    | Central vertical portrait   | Portrait + quote side-by-side| Portrait top + full-width quote swipe  |
| 3. Ambient Circle | Giant 50% radius macro-disk | Scaled circular boundary    | Sweeping organic pill container        |
| 4. Services Grid  | 3-col staggered asymmetric  | 3-col adjusted aspect ratios| 1-col editorial cards with arch frames |
| 5. Team Lineup    | 4-col staggered arches/disks| 2x2 asymmetric matrix       | 2-col staggered arch/circle gallery    |
| 6. Guarantee Arch | Centered downward arch      | Scaled downward arch        | Full-width curved guarantee sanctuary  |
| 7. Footer         | 3-column strict horizontal  | 2-column + bottom copyright | 1-column clean stack + thumb CTA bar   |
+-------------------+-----------------------------+-----------------------------+----------------------------------------+
```

---

## 3. SCENE-BY-SCENE RESPONSIVE SPECIFICATION

### 3.1. Scene 0: Header & Navigation
* **Desktop (1440px+):**
  * Spaced container `max-width: 1360px`, brand logo on left, full horizontal text links on right, minimal padding (`padding: 24px 48px`).
* **Tablet (768px – 1023px):**
  * Primary links (*Início, Protocolos, Resultados, WhatsApp*) visible, secondary links grouped into dropdown or drawer.
* **Mobile (390px – 767px):**
  * Fixed height `64px`, backdrop blur `12px`, solid white/ice-teal background tint on scroll.
  * Left: Crisp SVG mandala emblem + *LippoEstetica* logotype (`height: 28px`).
  * Right: Compact pill CTA (*"Avaliação"*) triggering direct WhatsApp chat + hamburger trigger.

---

### 3.2. Scene 1: Hero Experience
* **Desktop (1440px+):**
  * Monumental display font (`font-size: clamp(3.2rem, 5vw, 4.8rem); line-height: 1.1`).
  * Left-aligned text column overlapping the organic beauty/wellness portrait mask on the right.
  * Massive negative space allowing the headline to breathe.
* **Tablet (768px – 1023px):**
  * Headline scales to `clamp(2.4rem, 4vw, 3.2rem)`. Image maintains organic right-hand mask.
* **Mobile (390px – 767px):**
  * Headline occupies full width (`font-size: 2.1rem; line-height: 1.15; padding: 0 20px`).
  * Organic image crop rests directly beneath the CTA button with an inverted bottom curve that effortlessly flows into the Testimonials scene.
  * Primary CTA button spans full width with thumb-friendly tap target (`min-height: 52px; font-size: 1rem`).

---

### 3.3. Scene 2: Social Proof & Testimonials Anchor ("Eles Comprovam")
* **Desktop (1440px+):**
  * Central portrait width `480px`, height `640px` (3:4 ratio), framed by centered section header above and quote carousel below.
  * Overlapping rotating orbit badge on top-left (`width: 120px; height: 120px; top: -30px; left: -30px`).
* **Tablet (768px – 1023px):**
  * Portrait width `380px`, height `500px`. Orbit badge scaled to `90px`.
* **Mobile (390px – 767px):**
  * Portrait width `100%` (`max-width: 330px; height: 420px; margin: 0 auto`).
  * Rotating orbit badge positioned on top-right corner (`width: 80px; height: 80px; top: -15px; right: -10px`) so it does not block the patient's face.
  * Quote typography optimized for mobile reading (`font-size: 1.05rem; line-height: 1.5; text-align: center; padding: 16px 12px`).
  * Chevron arrows enlarged for 44px tap targets.

---

### 3.4. Scene 3 & 4: The Great Ambient Circle (Services + Team)
* **Desktop (1440px+):**
  * A colossal continuous ambient shape (`background: #F0F9FA; border-radius: 50% / 12% 12% 12% 12%; padding: 120px 0`).
  * **Services (Scene 3):** 3-column asymmetric layout with staggered top offsets (`Column 1: translateY(40px)`, `Column 2: translateY(0)`, `Column 3: translateY(60px)`). Arch-top frames with `border-radius: 160px 160px 0 0`.
  * **Team (Scene 4):** 4-column staggered layout with mixed geometry (Arches, Circles, Rectangles).
* **Tablet (768px – 1023px):**
  * Ambient container transitions to a wide rounded pill container (`border-radius: 60px`).
  * Services adapt to 3 columns with reduced offsets; Team transitions to a 2×2 asymmetric grid.
* **Mobile (390px – 767px):**
  * Ambient container becomes a continuous soft ice-teal background section with smooth curved top and bottom dividers (`border-radius: 40px`).
  * **Services:** Vertical editorial stack where each treatment protocol receives a distinct architectural arch frame (`width: 100%; max-width: 320px; margin: 0 auto 36px`).
  * **Team:** 2-column staggered photo gallery preserving arch and circle framing (`sabrina` & `vanessa` top row, `kariana` & `kristie` bottom row), each with 1-tap WhatsApp consultation triggers.

---

### 3.5. Scene 5: Institutional Authority & Guarantee Arch
* **Desktop (1440px+):**
  * Downward expanding half-circle arch (`border-radius: 0 0 50% 50%`).
  * Centered circular gold guarantee seal (`width: 110px; height: 110px`).
  * Centered arch-shaped portrait (`width: 240px; height: 320px; border-radius: 120px 120px 0 0`).
* **Mobile (390px – 767px):**
  * Arch scales gracefully (`border-radius: 0 0 100px 100px; padding: 48px 20px 80px`).
  * Guarantee seal centered above portrait (`width: 90px; height: 90px`).
  * Clear, prominent guarantee terms displayed in high-contrast typography.

---

### 3.6. Scene 6: Architectural Footer Grid
* **Desktop (1440px+):**
  * 3 equal horizontal columns with hairline top border (`border-top: 1px solid #E2F4F6`).
  * Strict vertical alignment, balanced line heights, refined copyright line.
* **Mobile (390px – 767px):**
  * Reorganizes into a clean, hierarchical vertical stack:
    1. Brand Wordmark & 16-Petal Mandala Symbol;
    2. Click-to-Call & Click-to-WhatsApp direct touch cards;
    3. Physical Address & Parking guidance (with direct Google Maps navigation link);
    4. Opening Hours & Legal Copyright disclaimer.
  * Floating bottom mobile action bar (Sticky Mobile Bar) with direct 1-tap WhatsApp consultation booking.

---

## 4. RESPONSIVE TOUCH & ERGONOMICS RULES

1. **Tap Target Minimums:** All interactive controls (buttons, links, carousel chevrons, WhatsApp triggers) enforce a minimum touch bounding box of `48px × 48px`.
2. **Horizontal Overflow Prevention:** `overflow-x: hidden` enforced at `html, body, and main container` levels to eliminate inadvertent lateral scroll on iOS Safari and Android Chrome.
3. **Typography Scaling via Fluid Clamps:** Headings and body copy utilize `clamp()` formulas to scale smoothly between 390px and 1920px without sudden breakpoint jumps.

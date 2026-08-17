# CLIENT DESIGN SYSTEM — LIPPO ESTÉTICA
**Document ID:** `docs/07-CLIENT-DESIGN-SYSTEM.md`  
**Phase:** KDL V2 — Phase 04: Client Design System Translation  
**Client:** Lippo Estética (São Bernardo do Campo - SP)  
**Reference DNA Target:** Houston Aesthetic Lab (`houstonaestheticlab.com`)  
**Date:** 2026-08-17  
**Status:** Ready for Human Review  

---

## 1. DESIGN SYSTEM FOUNDATION & CLIENT ESSENCE

The Lippo Estética design system bridges **Clinical High-End Aesthetics** with **Warm Human Accessibility**. It translates verified physical and digital brand evidence into a rigorous, production-grade token architecture without borrowing arbitrary SaaS stereotypes.

```
+---------------------------------------------------------------------------------------------------+
|                                     DESIGN SYSTEM CORE FORMULA                                    |
+------------------------------------+--------------------------------------------------------------+
| REFERENCE DNA (Architecture)       | Monumental typography, macro-disks, asymmetric arch portals, |
|                                    | rotating orbit badges, hairline guidelines, generous space.  |
+------------------------------------+--------------------------------------------------------------+
| CLIENT DNA (Identity & Evidence)   | Clinical Deep Teal, Soft Ice Mint, 16-petal mandala emblem,  |
|                                    | real whiteboard milestone proofs, Certificado de Garantia.   |
+------------------------------------+--------------------------------------------------------------+
```

---

## 2. COLOR SYSTEM (COMPLETE TOKEN DICTIONARY)

Every token in this system originates from documented client evidence:

| Token Name | CSS Variable | Hex / HSL / RGB | Source | Role | Rationale |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Brand Primary** | `--color-brand-primary` | `#008C99`<br>`hsl(186, 100%, 30%)` | Physical reception acrylic wall sign & digital avatar `imgi_2` | Primary brand anchor, vector mandala emblem, active nav links, orbit stamps | Establishes clinical credibility, hygiene, and medical elegance. |
| **Brand Secondary (Deep Petrol)** | `--color-brand-secondary` | `#062226`<br>`hsl(187, 72%, 9%)` | Dark gradient undertones in physical clinic signage and text | Monumental headlines, primary action buttons, footer surface | Delivers high-contrast editorial weight without the harsh flatness of pure `#000000`. |
| **Brand Accent (Vibrant Cyan-Teal)** | `--color-brand-accent` | `#00A8B8`<br>`hsl(185, 100%, 36%)` | Highlight tones in treatment collateral (`imgi_22`, `imgi_23`) | Interactive hover states, focus rings, badge accents | Provides vibrant visual feedback and interactive energy. |
| **Background Primary** | `--color-bg-primary` | `#FFFFFF`<br>`hsl(0, 0%, 100%)` | White clinic reception walls and clean studio backgrounds | Primary canvas for Hero and high-contrast editorial scenes | Ensures maximum luminosity and editorial breathing room. |
| **Background Secondary (Soft Ice Mint)** | `--color-bg-secondary` | `#F0F9FA`<br>`hsl(187, 45%, 96%)` | Consultant scrubs fabric (`imgi_30`) and soft flyer backgrounds | Surface for the Great Ambient Macro-Disk (Scenes 3 & 4) | Replaces the reference's warm beige with Lippo's soothing clinical ice-mint. |
| **Surface (Card & Frame Fill)** | `--color-surface` | `#FFFFFF`<br>`hsl(0, 0%, 100%)` | Clinic treatment room aesthetic | Container fill for arch portals, testimonials, and modals | Crisp, sterile, elevated container surface. |
| **Text Primary (Deep Slate Charcoal)** | `--color-text-primary` | `#0E1B1D`<br>`hsl(189, 35%, 8%)` | Body typography in treatment ad collaterals | All major headlines, section titles, and quote text | Optimal WCAG AAA contrast (16.2:1 against `#FFFFFF`). |
| **Text Secondary (Muted Clinical Slate)** | `--color-text-secondary` | `#485D61`<br>`hsl(189, 15%, 33%)` | Subtitles and descriptive paragraphs in ads | Mission paragraphs, body copy, and testimonial metadata | Clear legibility with refined editorial restraint (6.8:1 contrast). |
| **Interactive (Button & Link Default)** | `--color-interactive` | `#062226`<br>`hsl(187, 72%, 9%)` | Primary button style in approved Hero | Primary pill CTA buttons and interactive anchors | Authoritative, grounding call-to-action presence. |
| **Interactive Hover** | `--color-interactive-hover` | `#008C99`<br>`hsl(186, 100%, 30%)` | Primary brand color transition | Button hover state, text link underline expansions | Immediate, delightful feedback on user interaction. |
| **Border Hairline** | `--color-border-hairline` | `rgba(0, 140, 153, 0.16)` | Reception plaque chrome mount perimeter | 1px architectural guide lines, card dividers, header border | Structural alignment without visual clutter. |
| **Trust Accent (Gold Guarantee)** | `--color-accent-gold` | `#D99F26`<br>`hsl(40, 71%, 50%)` | Gold guarantee seal ribbon badge (`imgi_64`) & Google star rating | 4.6★ star badges, Certificado de Garantia seal | High-salience trust trigger reinforcing risk reversal. |

---

## 3. TYPOGRAPHY SYSTEM

Preserving the reference's monumental scale relationships while anchoring the voice in Lippo's clinical authority:

```
+---------------------------------------------------------------------------------------------------+
|                                    TYPOGRAPHY SCALE & ROLE MAPPING                                |
+------------+----------------------+--------------------+--------------------+---------------------+
| LEVEL      | FONT FAMILY          | SIZE (DESKTOP)     | SIZE (MOBILE)      | TRACKING / WEIGHT   |
+------------+----------------------+--------------------+--------------------+---------------------+
| DISPLAY    | Cormorant Garamond   | clamp(3.0rem,4.6vw)| 2.15rem            | -0.015em / 400      |
| HEADING    | Cormorant Garamond   | clamp(2.2rem,3.2vw)| 1.85rem            | -0.01em / 400       |
| BODY       | Plus Jakarta Sans    | clamp(0.95rem,1.1vw| 0.95rem            | 0.00em / 400        |
| META       | Plus Jakarta Sans    | 0.80rem            | 0.75rem            | 0.08em / 600 UPPER  |
| CTA        | Plus Jakarta Sans    | 0.82rem            | 0.82rem            | 0.14em / 600 UPPER  |
+------------+----------------------+--------------------+--------------------+---------------------+
```

### Rationale for Typography Choices:
* **Display & Heading (*Cormorant Garamond*):** A traditional humanist serif with graceful italic ligatures, razor-sharp terminals, and high stroke contrast. It evokes the prestige of luxury dermatological institutes while honoring the reference's editorial geometry.
* **Body, Meta & CTA (*Plus Jakarta Sans*):** A geometric, modern sans-serif with open apertures and clean structural clarity. It ensures effortless legibility on screens of all sizes and communicates clinical precision.

---

## 4. IMAGE LANGUAGE & GEOMETRIC RULES

1. **Architectural Arch Geometry:**
   * Arch-top portals: `border-radius: 160px 160px 0 0` (Desktop) / `border-radius: 100px 100px 0 0` (Mobile).
   * Used for treatment spotlights and provider bio cards.
2. **Circular Crop Geometry:**
   * Radial portals: `border-radius: 50%`.
   * Used for focal portraits and certification seals.
3. **Aspect Ratios:**
   * Social Proof Portraits: `3:4` vertical aspect ratio (`aspect-ratio: 3 / 4`).
   * Service Portals: `4:5` and `3:4` asymmetric vertical orientations.
   * Macro Backgrounds: Organic radial masks (`radial-gradient(circle at 75% 45%, ...)`).
4. **Image Treatment & Color Grading:**
   * Natural, luminous clinical tones; slight contrast boost (+2%), subtle warmth (+1%), avoiding oversaturated Instagram filters.
   * All images must feature `object-fit: cover` with explicit `object-position` coordinates.

---

## 5. GRAPHIC LANGUAGE & BRAND MOTIFS

1. **The 16-Petal Mandala Emblem:**
   * Vector SVG icon rendered in `--color-brand-primary` with concentric petals and subtle dashed orbit ring.
   * Scalable from 24px (favicon/header) to 480px (ambient watermark).
2. **Rotating Kinetic Orbit Badges (Text Stamps):**
   * SVG circular path `<textPath>` continuously revolving at 24s linear loop.
   * Copy: *"RESULTADOS REAIS COMPROVADOS • LIPPO ESTÉTICA •"*, *"TECNOLOGIA AVANÇADA • LIPPO •"*.
3. **Hairline Structural Blueprint Axis:**
   * 1px solid or gradient divider lines (`rgba(0, 140, 153, 0.16)`) guiding vertical scroll narrative.
4. **Certificado de Garantia Seal:**
   * Scalloped gold/teal circular emblem anchoring the money-back guarantee.

---

## 6. UI COMPONENT LANGUAGE

* **Pill Buttons (`.btn-pill`):**
  * `border-radius: 9999px; padding: 15px 38px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.14em;`
  * Default: `--color-cta-dark` (`#062226`) background, white text, subtle elevation shadow (`0 8px 24px rgba(6, 34, 38, 0.18)`).
  * Hover: Transitions to `--color-brand-primary` (`#008C99`), transforms `translateY(-2px) scale(1.01)`, shadow expands (`0 12px 28px rgba(0, 140, 153, 0.32)`).
* **Navigation Links (`.nav-link`):**
  * Uppercase sans-serif with animated 1.5px bottom underline expanding from left to right on hover.
* **Chevron Carousel Arrows (`.arrow-btn`):**
  * Minimalist 18px hairline SVG icons with 48px tap targets, scaling +15% on hover.

---

## 7. MOTION PERSONALITY

* **Timing & Curves:**
  * Master Editorial Curve: `cubic-bezier(0.16, 1, 0.3, 1)` (snappy acceleration with extended, elegant deceleration).
  * Smooth Hover Curve: `cubic-bezier(0.4, 0, 0.2, 1)` (0.3s duration).
* **Kinetic Intensity:**
  * Gentle, prestigious, persistent. No sudden shakes, no distracting popups.
  * Orbit Badge rotation: `24s linear infinite` (`will-change: transform`).
* **Accessibility (`prefers-reduced-motion`):**
  * Automatically disables continuous rotations and sets transitions to `0.01ms`.

---

CLIENT DESIGN SYSTEM LOCKED.

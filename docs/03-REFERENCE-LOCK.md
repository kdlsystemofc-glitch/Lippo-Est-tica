# REFERENCE LOCK — HOUSTON AESTHETIC LAB
**Document ID:** `docs/03-REFERENCE-LOCK.md`  
**Phase:** KDL V2 — Phase 02: Deep Reference Reverse Engineering  
**Reference Target:** `https://houstonaestheticlab.com/` (`referencia/reference-full.png.png`)  
**Date:** 2026-08-17  
**Status:** Ready for Human Review  

---

## 1. ARCHITECTURAL IDENTITY OF THE REFERENCE

The reference website (`houstonaestheticlab.com`) is a masterclass in **Editorial Luxury Minimalism + Organic Architectural Geometry**. It breaks free from generic card-based SaaS templates through five core spatial characteristics:

1. **Monumental Macro-Disks & Organic Backdrops:** Vast, low-contrast circular/oval ambient surfaces (soft warm cream `#F7F4EF` against pure white `#FFFFFF`) that group multiple content tiers (Services + Team) into singular sculptural visual zones.
2. **Asymmetric Arch & Portal Image Geometry:** Images are framed within distinctive architectural silhouettes — classical Roman arches (flat bottom, arched top), perfect circles, and asymmetric vertical rectangles — creating high-end magazine cadence.
3. **Rotating Radial Typographic Stamps (Orbit Badges):** 360-degree rotating circular text badges (*"WHAT OUR CLIENTS SAY"*, *"AESTHETIC LAB QUALITY"*, *"DISCOVER BEAUTY"*, *"PLASTIC SURGEONS BOARD CERTIFIED"*) anchored to image corners, generating subtle kinetic prestige without intrusive animations.
4. **Hairline Structural Guide Lines:** Continuous, ultra-fine 1px vertical and horizontal architectural alignment lines that stitch disparate sections together into a coherent blueprint.
5. **Ghost / Watermark Display Typography:** Layered typography featuring oversized, ultra-low opacity ghost words behind high-contrast editorial headlines, creating spatial depth without visual noise.

---

## 2. REFERENCE LOCK MATRIX

```
+---------------------------------------------------------------------------------------------------+
|                                      REFERENCE LOCK CLASSIFICATION                                |
+------------------------------------+--------------------------------------------------------------+
| [1] MUST PRESERVE                  | Core DNA & spatial mechanisms that define the experience     |
| [2] SHOULD PRESERVE                | High-value stylistic patterns to be maintained if assets fit |
| [3] MAY ADAPT                      | Elements where client reality dictates custom refinement     |
| [4] MUST NOT COPY                  | Proprietary brand identity, copy, and medical credentials    |
+------------------------------------+--------------------------------------------------------------+
```

---

### 2.1. [MUST PRESERVE] — Structural & Experiential Invariants

These architectural mechanisms **MUST** be faithfully reproduced in the implementation:

1. **Scene Silhouette & Proportions:**
   * **Hero:** Monumental top-aligned editorial headline paired with an organic crop / close-up portrait occupying the upper canvas, leading into a pill-shaped solid CTA.
   * **Social Proof / Testimonial Anchor:** High-focus central vertical portrait with an overlapping top-left rotating circular stamp, followed by an elegant centered quote and horizontal navigation arrows (`<` `>`).
   * **The Great Ambient Circle (Sections 3 & 4):** A colossal curved ambient container (`border-radius: 50%` / massive pill curve) housing both the Services breakdown and the Team/Consultant lineup on a soft contrast surface.
   * **Asymmetric 3-Column Services Layout:** Staggered vertical heights with mixed geometry (arch-top left, tall dominant center with rotating badge, arch-top right).
   * **Asymmetric 4-Column Team Layout:** Alternating vertical offsets, featuring arch-top frames, circular crops, and direct consultation booking CTAs.
   * **Authority / Medical Partnership Arch (Section 5):** Half-circle downward expansion featuring an institutional certification seal, professional portrait, and monumental tracked name.
   * **Architectural 3-Column Footer:** Strict horizontal distribution (Location/Contact Left — Brand/Copyright Center — Hours/Direct Channel Right).
2. **Typographic Geometry & Hierarchy:**
   * High-contrast editorial display font with prominent scale disparity (monumental headlines vs. delicate, tracked body copy).
   * Layered watermark / ghost text behind section headers (*"Services"*, *"Meet the Team"*, *"We work with..."*).
   * All-caps tracked sub-headers and button labels.
3. **Signature Kinetic Devices:**
   * **Continuous CSS keyframe rotating circular text stamps** at specific anchor points.
   * Pill-shaped solid action buttons with subtle scale/fill inversion on hover.
   * Hairline 1px connecting guidelines traversing between scenes.

---

### 2.2. [SHOULD PRESERVE] — Editorial Details

1. **Image Masking Geometry:**
   * Arch-top masks (`border-radius: 160px 160px 0 0` or equivalent SVG clip-paths);
   * Circular portrait cutouts (`border-radius: 50%`);
   * High-contrast editorial crops focusing on specific anatomical / procedural details.
2. **Minimalist Arrow Carousel Navigation:**
   * Delicate hairline chevron arrows (`<` `>`) without heavy circular button backdrops for quote cycling.
3. **Clean Horizontal Fixed Navigation:**
   * Uncluttered top bar with tracked brand wordmark on left and spaced navigation links on right.

---

### 2.3. [MAY ADAPT] — Client DNA Harmonization

1. **Color Token Translation:**
   * *Reference:* Warm alabaster / cream `#F7F4EF`, muted stone `#EAE6DF`, deep charcoal `#1A1A1A`.
   * *Client Adaptation:* Deep Clinical Teal (`#008C99` / `#0294A6`), Ice Teal / Soft Mint ambient surfaces (`#F0F9FA` / `#E2F4F6`), Pure White (`#FFFFFF`), Slate Charcoal (`#16242C`), and warm gold/sunlight accents derived from verified client evidence.
2. **Service Content Adaptation:**
   * *Reference:* Medical Spa / Fillers / Botox.
   * *Client Adaptation:* Combos de Emagrecimento Rápido (10kg to 40kg targets), 32-session combined non-invasive technology protocols (Hidrolipo, Cellutec, Enzimas, Carbox, Plataforma, Infravermelho), and Facial Aesthetics (Botox, Melasma).
3. **Social Proof & Authority Adaptation:**
   * *Reference:* Surgeon partnership (Dr. Jung).
   * *Client Adaptation:* The official **"Certificado de Garantia — Ou você emagrece ou seu dinheiro de volta"** and Technical Direction / Specialist evaluation, paired with real whiteboard weight-loss transformation milestones (-4kg to -18kg).

---

### 2.4. [MUST NOT COPY] — Forbidden Identity Transfer

1. **Brand Identity:**
   * Do NOT use "Aesthetic Lab", "AL", or Houston references.
   * Do NOT use Dr. Jung's name, likeness, or external clinic URL (`premieresurgicalarts.com`).
   * Do NOT use Houston addresses (`1624 Airline Dr, Houston TX`) or Texas phone numbers (`832.810.7210`).
2. **Reference Photography:**
   * Do NOT use the proprietary model portraits or provider photos from Houston Aesthetic Lab.
   * All imagery must come from the client's verified assets in `c:\cli\Lippo Estética\imagens` or faithful client-owned adaptations.
3. **Generic AI Compromises:**
   * Do NOT replace the giant ambient circle with square bootstrap cards.
   * Do NOT remove the rotating stamps.
   * Do NOT flatten the asymmetric arch geometry into equal-height boxes.

---

## 3. SIGNATURE REFERENCE MECHANISMS SUMMARY

| # | Signature Mechanism | Architectural Role | Client Translation |
| :-: | :--- | :--- | :--- |
| **01** | **The Monumental Ambient Circle** | Unifies Services + Team into one continuous sculptural macro-container. | Preserved with client soft ice-teal/alabaster backdrop `#F0F9FA`. |
| **02** | **Rotating Orbit Badges (Text Stamps)** | Circular kinetic micro-animation on image corners. | Customized with Lippo Estética copy (*"RESULTADOS REAIS COMPROVADOS"*, *"SAÚDE E BELEZA SBC"*). |
| **03** | **Asymmetric Arch Portal Gallery** | Breaks generic grids with classical arch-top framing. | Houses treatment and transformation showcases with client photos. |
| **04** | **Ghost Watermark Typography** | Creates deep editorial layering behind section headings. | Applied to *"Protocolos"*, *"Nossa Equipe"*, *"Garantia"*. |
| **05** | **Continuous Hairline Alignment Axis** | Vertical 1px line guiding user eye across narrative chapters. | Maintained in teal-tinted hairline divider `#B8E2E6`. |

---

REFERENCE DNA LOCKED.

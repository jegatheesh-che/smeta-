# SESPL Website — Final Visual & Transitions Pass
### Addendum to sespl-website-build-spec.md — supersedes all color/motion instructions given in chat so far. Use this as the single source of truth for the final pass.

This is the last visual pass before the build is considered complete. It consolidates: full light theme, final color system (with red added), industrial/technical execution, motion intensity increase, and — new in this pass — **distinct, varied transitions at each section boundary** instead of one repeated effect.

---

## 1. FINAL COLOR SYSTEM
Replace all previous color variables with this exact set:

```css
--color-primary: #0984e3;   /* electric blue */
--color-accent: #00cec9;    /* teal */
--color-alert: #d63031;     /* red — accent only, see usage rules below */
--color-dark: #1e272e;      /* charcoal — text/borders/lines only */
--color-base: #f5f6fa;      /* off-white — dominant background */
```

**Usage rules:**
- `--color-base` is the default background for every section. No dark section backgrounds anywhere in the site.
- `--color-primary` and `--color-accent` are used as **solid, full-saturation section backgrounds** for alternating color-block sections (not gradients pretending to be depth). Assign: "Why SESPL" = solid blue background, off-white text. "Industries Served" = solid teal background, off-white text. All other sections stay off-white background with charcoal text.
- `--color-dark` is used only for text, borders, icons, and thin line/grid textures. Never as a large background fill.
- `--color-alert` (red) is an accent used sparingly and specifically:
  - WhatsApp CTA button's pulse/glow ring
  - One angular polygon shape among the hero's floating shapes (the others stay blue/teal)
  - A thin red diagonal "redline" strike-through accent near the 3 stat numbers in "Why SESPL" (engineering-blueprint-markup motif)
  - Nav link underline-on-hover
  - Do NOT use red as a section background or large fill anywhere.

## 2. INDUSTRIAL EXECUTION RULES (keeps bright colors from reading soft)
- 2-3px charcoal border/outline on all cards, buttons, and major shape elements.
- All decorative shapes (hero floating shapes, "Why SESPL" background shapes, heading blobs) use **hard-edged angular polygons**, not soft blurred circles/blobs. Reuse the existing SMIL morph technique but with angular path targets instead of organic curves.
- Discipline card hover corner-radius stays in the `8-12px` range max — do not use the earlier `24px` value.
- Heading font-weight 800-900 on all `<h1>`/`<h2>`, slightly tighter letter-spacing than body text.
- Add a faint technical grid-line texture (very low opacity charcoal lines) as a background layer in the hero and in both solid-color sections (Why SESPL, Industries Served) — reinforces the engineering feel against the bright flat color.

## 3. MOTION INTENSITY (applies site-wide, on top of section-specific transitions below)
- All scroll-reveal translate distances: 60-100px (not 20-30px).
- Every major `<h2>` splits into individual words (wrap each in a `<span>`), staggers in with slight rotation/skew per word, rather than fading as one block.
- Hero background parallax speed: `0.15x` (stronger separation from foreground wordmark than the original `0.3x`).
- Stat rings and the WhatsApp CTA button get a continuous slow scale-pulse loop (`1 → 1.02 → 1`, ~3s, infinite yoyo) so they feel alive at rest.

## 4. SECTION TRANSITIONS — each boundary gets a DIFFERENT effect
This is the key addition for this pass. Do not reuse the same wipe/fade at every boundary — each transition below is distinct, so the scroll experience varies and surprises the viewer as they move through the page. All are GSAP ScrollTrigger `scrub: true`, tied to scroll progress across the boundary zone (roughly 50-80vh of scroll distance per transition).

### 4.1 Hero → Services: "Angled Curtain Reveal"
A charcoal-bordered off-white panel sweeps up from the bottom at a 6-degree angle (`clip-path: polygon()` animated), covering the hero's exit and pulling back to reveal Services underneath as if a physical panel is being lifted away.

### 4.2 Services → Why SESPL: "Color Block Push"
The solid-blue "Why SESPL" section background enters as a full-bleed color block that pushes upward from the bottom edge of the viewport, visually "shoving" the Services section content upward and out of view faster than normal scroll speed (a subtle speed differential, not a hard cut) — like a card being slid over another card.

### 4.3 Why SESPL → Industries Served: "Iris/Circular Reveal"
A circular mask (`clip-path: circle()`) starts as a small circle centered on the viewport and expands outward, revealing the solid-teal Industries section from the center outward as the user scrolls — like an aperture opening.

### 4.4 Industries Served → Projects: "Diagonal Split Slide"
The viewport splits into two diagonal halves (angled dividing line, `clip-path: polygon()`); the top-left half slides off toward the upper-left while the bottom-right half slides off toward the lower-right, revealing the Projects section (back to off-white/charcoal-dark section styling) underneath in the gap.

### 4.5 Projects → Contact: "Scale & Fade Depth Pull"
Simpler than the others intentionally (Projects section is already the most visually intense — let the transition out of it breathe): Projects content scales down to `0.9` and fades slightly while Contact scales up from `1.05 → 1`, both crossfading — a depth-pull rather than a hard directional wipe.

**Implementation note:** build each transition as its own function/module in a new `transitions.js` file (e.g. `curtainReveal()`, `colorBlockPush()`, `irisReveal()`, `diagonalSplit()`, `scaleFadePull()`), each taking the two adjacent section elements and their shared ScrollTrigger config, so they're independently tunable and debuggable rather than one monolithic transition function with conditionals.

## 5. ACCESSIBILITY — CRITICAL, DO NOT SKIP
All five transitions above must collapse to a simple opacity crossfade (no clip-path animation, no scale, no split) when `prefers-reduced-motion: reduce` is set. This is more important than usual on this pass specifically because several of these transitions (iris reveal, diagonal split) involve significant screen-covering motion that could be genuinely disorienting for motion-sensitive users if not properly disabled.

## 6. FINAL VERIFICATION PASS
After implementing everything above, go back through the original build spec's sections 17 (SEO), 18 (Accessibility), and 20 (Performance) and confirm nothing broke — new borders, shapes, grid textures, and five new transition modules were added on top of already-completed work in those areas. Specifically re-check:
- Lighthouse performance score still ≥85 mobile (new transitions add scroll-tied work, worth re-measuring)
- `prefers-reduced-motion` genuinely disables all 5 new transitions, not just the ones that happen to reuse existing patterns
- Color contrast on the new solid-blue and solid-teal section backgrounds with off-white text still meets WCAG AA

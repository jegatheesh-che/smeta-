# SESPL Website — Production Build Prompt
### For use in Antigravity (Gemini Pro) — paste this entire document as the build instruction.

You are building a complete, production-grade, single-page (or lightly multi-page) marketing website for **Smeta Engineering Services Pvt Ltd (SESPL)**, an engineering process outsourcing firm. Build using **vanilla HTML, CSS, and JavaScript only** — no React, no build tools, no framework. Use **GSAP** (with ScrollTrigger) and **Lenis** for smooth scroll, loaded via CDN. Do not use Three.js. Follow every spec below exactly — do not substitute your own defaults for anything with a concrete value given.

Banned words in your output copy and code comments: "modern," "cool," "premium," "sleek," "cutting-edge" — describe things by what they actually do instead.

---

## 1. PROJECT GOAL
Replace SESPL's outdated corporate WordPress site with an Awwwards-quality, parallax-driven, scroll-animated site that builds immediate trust with international EPC contractors, consultancies, and architects, and converts visitors into WhatsApp inquiries.

## 2. BUSINESS OBJECTIVES
- Communicate technical credibility (ISO 9001:2015, US$350M+ bids handled, multi-continent project execution).
- Make the real project portfolio (currently hidden in an unused document) the centerpiece, not an afterthought.
- Drive WhatsApp contact as the primary conversion action.
- Fix the current site's failures: no SEO metadata, no images in content flow, empty projects page, non-functional contact form.

## 3. TARGET AUDIENCE
Construction contractors, EPC consultancies, and architects in Middle East, Africa, Australia/NZ, USA, Canada, CIS, and Europe evaluating outsourced bidding support and multi-discipline design/engineering partners. Audience is professional, skeptical of generic outsourcing pitches, and responds to specificity (real project names, real numbers) over marketing language.

## 4. DESIGN SYSTEM

### Color System (strict 2-color discipline — do not add a third color)
- `--color-primary: #0B3D5C` (steel blue — dominant brand color, headers, key backgrounds)
- `--color-primary-dark: #072A40` (darker steel blue — hero background, footer)
- `--color-base: #FFFFFF` (white — primary background, reversed text)
- `--color-text: #10151A` (near-black — body text on white)
- `--color-text-inverse: #F5F8FA` (off-white — body text on dark sections)
- `--color-border: #D8E1E8` (light steel-blue-tinted gray — dividers, card borders)
- `--color-state-hover: #124F73` (hover state, slightly lighter than primary)
- Usage rule: each full-viewport section is assigned EITHER a white background (dark text) OR a steel-blue background (light text) — never mixed within one section. Alternate sections to create the "zone" scroll-color-shift effect.

### Typography System
- Display/headline font: **"Neue Haas Grotesk Display"** fallback stack `"Inter", "Helvetica Neue", Arial, sans-serif` — weight 700–900 for hero and section headers.
- Body font: `"Inter", -apple-system, sans-serif` — weight 400/500.
- Type scale (desktop, px, use `clamp()` for responsive fluidity):
  - Hero wordmark (company name): `clamp(64px, 14vw, 220px)`, weight 800, letter-spacing -0.02em, line-height 0.9
  - H1 (section titles): `clamp(36px, 5vw, 72px)`, weight 700, line-height 1.05
  - H2 (subsection): `28px`, weight 600, line-height 1.2
  - Body large: `19px`, weight 400, line-height 1.6
  - Body: `16px`, weight 400, line-height 1.6
  - Kicker/label: `13px`, weight 600, letter-spacing 0.12em, uppercase

### Spacing System
- Base unit: `8px`. Scale: 8, 16, 24, 32, 48, 64, 96, 128, 192px.
- Section vertical padding: `128px` desktop, `64px` mobile.

### Grid System
- Max-width container: `1400px`, centered, side padding `48px` desktop / `20px` mobile.
- 12-column grid, `24px` gutters.
- Breakpoints: mobile `<640px`, tablet `640–1024px`, desktop `1024–1920px`, ultrawide `>1920px` (cap content max-width at 1400px, let background elements extend full-bleed).

## 5. COMPONENT ARCHITECTURE
Reusable components: `NavBar`, `HeroWordmark`, `KickerLabel`, `SectionHeading`, `ServiceCard`, `IndustryChip`, `ProjectFolderCard`, `RegionGroup`, `StatBlock`, `WhatsAppButton`, `RegionalContactCard`, `Footer`. Build each as an isolated HTML partial/section with its own scoped CSS class prefix (e.g. `.pf-card` for project folder card) to avoid style collisions.

## 6. NAVIGATION ARCHITECTURE
- Fixed navbar, auto-hide behavior: hides on scroll down past 100px, reappears on scroll up (GSAP + scroll direction detection, 0.3s ease transition on `transform: translateY()`).
- Transparent over hero, becomes `--color-primary-dark` solid background with `--color-text-inverse` links once scrolled past hero (trigger via ScrollTrigger at hero bottom).
- Links: Home, Services, Industries Served, Projects, Contact — smooth-scroll to anchor via Lenis.
- Mobile: hamburger icon opens full-screen overlay menu, links stagger-fade in (GSAP timeline, 0.08s stagger).

## 7. HERO ARCHITECTURE
- Full viewport height (`100svh`).
- Background: `--color-primary-dark`, with a subtle looping SVG line-drawing animation of an isometric pipeline/plant schematic, opacity 0.15, drawn via `stroke-dasharray`/`stroke-dashoffset` animation on page load (3s duration) then idle.
- Kicker label fades/slides up first (0.6s, delay 0.2s): "ENGINEERING PROCESS OUTSOURCING — BIDDING SUPPORT & MULTI-DISCIPLINE DESIGN"
- Trust strip (small text row) fades in after kicker (delay 0.5s): "ISO 9001:2015 CERTIFIED · US$350M+ BIDS HANDLED · MIDDLE EAST · AFRICA · AUSTRALIA · USA · CIS"
- Massive wordmark "SESPL" pinned to bottom edge of viewport (`position: absolute; bottom: -0.05em`), letters may clip slightly off the bottom edge intentionally. Animates in with a clip-path reveal (left to right, 1s, ease `power4.out`, delay 0.4s) and then stays static.
- Parallax: background SVG layer moves at `0.3x` scroll speed relative to foreground (GSAP `yPercent` tied to ScrollTrigger `scrub: true`), wordmark stays pinned at `1x` (no parallax offset) until hero exit.
- Hero exit: as user scrolls past 100vh, wordmark scales down to 0.4x and fades to opacity 0 (`scrub: true` tied to scroll progress 0–1 across next 50vh), while next section's background color crossfades in beneath it.

## 8. SECTION ARCHITECTURE

### 8.1 Services (`#services`)
- Section background: white. Kicker: "WHAT WE DO."
- Two-pillar layout: **Bidding Support** and **Design & Engineering**, connected by a single SVG line that draws itself as the section scrolls into view (ScrollTrigger `scrub: true`, path length animation).
- Bidding Support: list the 8 steps (Quantity Survey, Bid Clarification, RFQ Preparation, Scope of Work Review, Quotation Evaluation, Estimation & Costing, Resource Planning, Contract Review) as a vertical connected timeline, each item fades/slides in with `stagger: 0.08`.
- Design & Engineering: grid of 11 discipline cards (Civil/Structural, Architecture, HVAC, Plumbing, Electrical, Fire Protection, Process, Piping, Instrumentation & Control, Telecommunication) — 4 columns desktop / 2 tablet / 1 mobile. Each card: icon (simple line-icon, steel blue), discipline name, one-line description. Magnetic hover effect (cursor-follow displacement up to 12px, `power2.out`, reset on mouse leave).

### 8.2 Why SESPL / Quality Policy (`#why-sespl`)
- Section background: `--color-primary-dark` (color-shift zone). Kicker: "WHY SESPL."
- Three `StatBlock` components, count-up animated numbers on scroll-into-view (GSAP `+=` counter over 1.5s): "$350M+ Bids Handled", "9 Engineering Disciplines", "6+ Countries Served".
- Below stats: condensed Quality Policy commitment list (from ISO 9001:2015 policy) as a 2-column reveal list, ending with the line "Customer's Success Is Our Progress" set large as a standalone statement (H2 scale, centered).

### 8.3 Industries Served (`#industries`)
- Section background: white. Kicker: "WHERE WE WORK."
- Horizontal-scroll strip (scroll-jacked horizontally within a pinned vertical section, GSAP ScrollTrigger `pin: true` + horizontal `xPercent` tween tied to vertical scroll progress).
- 5 `IndustryChip` panels: Buildings (Commercial, Villas, Hotels), Infrastructure (Roads, Bridges, Utilities), Utilities (Substations, Water Treatment), Oil & Gas (Onshore & Offshore), Petrochemical / Power / Aluminium / Fertilizer. Each panel: large numeral index (01–05), industry name, short description, generous whitespace.

### 8.4 Projects (`#projects`)
- Section background: `--color-primary-dark` (color-shift zone). Kicker: "PROJECTS."
- This is the signature interaction: **folder/stack cards grouped by region.**
- Region groups (in this order): Middle East, Russia, Kazakhstan, Azerbaijan, Bangladesh, India.
- Each `RegionGroup` renders as a stacked deck of cards (each card offset `-8px` translateY and `2deg` rotate from the one below, `z-index` increasing) — on scroll into view, cards fan out into a loose stack (GSAP stagger, 0.05s). On click/tap, a card expands (`scale` + `z-index` boost + backdrop dim) to reveal full project name, location, and scale/description.
- Populate with the real project list provided (Middle East: Maaden Phosphate III, BO Steel air separation unit, Kuwait airport terminal building, KOC/KIPIC pigging station, Mina Al Ahmadi refinery gas train 5, RIU hotels Dubai, etc. — use the full list from the source document for all six regions).
- Mobile: stack becomes a swipeable horizontal card carousel per region instead of a click-to-expand deck.

### 8.5 Contact (`#contact`)
- Section background: white. Kicker: "GET IN TOUCH."
- Primary CTA: large `WhatsAppButton` (steel blue fill, white icon+text, magnetic hover, pulses subtly via `scale` loop `1 → 1.03 → 1` every 2.5s when in view) linking to SESPL's WhatsApp number.
- Secondary: "Download Company Profile" button linking to the existing PDF.
- Three `RegionalContactCard` components: Middle East & Africa, Australia & New Zealand, USA/Canada/CIS — each with name, phone, email.
- No contact form (explicitly excluded per project decision).

## 9. THREE.JS SYSTEMS
Not used in this build. Skip entirely.

## 10. ANIME.JS SYSTEMS
Not used — all animation handled via GSAP for consistency of easing/timeline control.

## 11. GSAP SYSTEMS
- Load GSAP core + ScrollTrigger from CDN: `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` and `.../ScrollTrigger.min.js`.
- Global defaults: `gsap.defaults({ ease: "power3.out", duration: 0.8 })`.
- Register ScrollTrigger and sync with Lenis via `lenis.on('scroll', ScrollTrigger.update)` and a `gsap.ticker` RAF loop (avoid the double-scroll-loop bug: only one RAF driver should call `lenis.raf()`, do not also call it inside `requestAnimationFrame` separately elsewhere in the codebase).
- Every scroll-triggered animation must use `scrollTrigger: { trigger, start: "top 80%", toggleActions: "play none none reverse" }` as the default pattern unless a scrub/pin effect is explicitly specified above.

## 12. SCROLL SYSTEM
- Lenis smooth scroll, `lerp: 0.1`, `duration: 1.2`.
- Parallax layers (minimum required, per section):
  - Hero: background SVG at `0.3x` scroll speed (scrub).
  - Industries: horizontal pin-scroll (scrub, as specified in 8.3).
  - Projects: card stack fan-out tied to scroll progress within each region group (scrub).
- Section color-shift: background-color and text-color both crossfade via GSAP `.to()` on a wrapping div's CSS custom properties as each section's ScrollTrigger crosses 50% viewport, `duration: 0.6`.

## 13. MOTION SYSTEM
- Global easing: `power3.out` for entrances, `power2.inOut` for state changes, `power4.out` for hero reveal.
- Durations: micro-interactions 0.2–0.3s, section reveals 0.6–0.8s, hero sequence 1–3s, page-load SVG draw 3s.
- Stagger default: `0.08s` between sibling elements.

## 14. INTERACTION SYSTEM
- Custom cursor: small circle that scales 2.5x and inverts color when hovering any clickable element (button, card, link).
- Magnetic buttons: WhatsApp CTA, discipline cards, nav links — cursor-proximity displacement within 40px radius, `power2.out`, max displacement 12px.
- Image/card hover: subtle `scale(1.02)` + shadow lift, 0.3s.
- Project cards: hover lifts card `translateY(-6px)`, click/tap expands per 8.4.

## 15. CONTENT SYSTEM
Use the real SESPL content provided: tagline "Customer's Success Is Our Progress", all 8 bidding-support steps, all 11 engineering disciplines, all 5 industries, and the full real project list grouped by the 6 regions. Do not invent placeholder project names — use only real entries from the source data. If a region's data is sparse (e.g., India has only 4 short entries), keep that group visually smaller rather than padding with invented content.

## 16. CONVERSION SYSTEM
Primary: WhatsApp click-to-chat link (`https://wa.me/[NUMBER]`) — use `+91 770 879 8228` as primary. Secondary: Download Profile PDF link. No form fields anywhere on the site.

## 17. SEO SYSTEM
- Per-page `<title>` and meta description (unique, under 160 chars).
- Open Graph tags: `og:title`, `og:description`, `og:image` (use a hero screenshot), `og:type=website`.
- JSON-LD structured data: `Organization` schema with name, ISO certification, address, contact points for all 3 regional contacts.
- `sitemap.xml` and `robots.txt` at root.
- Semantic heading hierarchy: one `<h1>` (hero wordmark), `<h2>` per major section, `<h3>` for sub-items.

## 18. ACCESSIBILITY SYSTEM
- Respect `prefers-reduced-motion: reduce` — when set, disable all scroll-scrub parallax, cursor-follow effects, and auto-playing SVG draw animations; replace with simple opacity fades only.
- All interactive elements keyboard-focusable with visible focus rings (`outline: 2px solid var(--color-state-hover); outline-offset: 2px`).
- ARIA labels on icon-only buttons (WhatsApp button, hamburger menu, expand/collapse project cards).
- Color contrast: verify all text/background pairs meet WCAG AA (steel blue `#0B3D5C` on white passes; white text on `#072A40` passes).

## 19. RESPONSIVE SYSTEM
Mobile-first CSS. Disable horizontal scroll-jacking and card-stack fan-out on touch devices under 768px — replace with native swipeable carousels (CSS scroll-snap) for both Industries and Projects sections, since scroll-jacking is unreliable on mobile browsers.

## 20. PERFORMANCE SYSTEM
- Total initial JS payload (excluding GSAP/Lenis CDN) under 150KB.
- Lazy-load the Projects section's region groups (only render/animate a region once it's within 200px of viewport).
- SVG animations use `will-change: transform` sparingly, removed after animation completes.
- Images: WebP with JPEG fallback, `loading="lazy"` on all below-the-fold images.
- Target Lighthouse Performance score ≥85 on mobile.

## 21. STATE MANAGEMENT
Vanilla JS — use a simple module pattern (IIFE or ES modules) per component. Track: nav scroll-direction state, active mobile menu state, expanded project card state (one at a time per region), reduced-motion preference (read once on load).

## 22. ASSET REQUIREMENTS
Icons: simple single-line/stroke icon set for the 11 engineering disciplines and 5 industries (self-drawn SVG line icons, steel-blue stroke, no filled icon packs that clash with the palette).

## 23. VIDEO REQUIREMENTS
Optional: a muted, looping background video or animated SVG (whichever is lighter-weight) behind the hero SVG schematic — subtle motion only, no audio, `autoplay muted loop playsinline`.

## 24. IMAGE REQUIREMENTS
Real project photography if available from SESPL; otherwise use abstracted line-art/blueprint-style illustrations per region (not stock photos) to keep the visual language consistent with the schematic motif established in the hero.

## 25. ANIMATION REQUIREMENTS
All animations must be interruptible (scrolling back up reverses `toggleActions`) and must not block scroll input at any point — no full scroll-jacking outside the two explicitly pinned sections (Industries horizontal strip, Projects card stack).

## 26. IMPLEMENTATION CONSTRAINTS
- No frameworks, no build step required — must run by opening `index.html` directly or via a simple static server.
- Single CSS file using CSS custom properties for the color/spacing/type system defined above (no Tailwind).
- Split JS into logical files: `scroll.js` (Lenis + ScrollTrigger setup), `hero.js`, `projects.js`, `nav.js`, `cursor.js`.

## 27. EDGE CASES
- If `prefers-reduced-motion` is set, hero wordmark should still appear (just without the clip-path reveal — instant fade-in instead).
- If JavaScript fails to load, all content must still be readable in a plain unstyled-but-legible fallback (no `opacity: 0` states set via CSS alone without a JS-added class to reveal them).
- Very long project names (some entries are long) must not break the card layout — truncate with ellipsis in collapsed state, full text shown on expand.

## 28. MOBILE EXPERIENCE
Single column, swipeable carousels replace pin-scroll sections, hero wordmark scales down to fit width without clipping illegibly, WhatsApp button becomes a fixed floating action button bottom-right after scrolling past hero.

## 29. TABLET EXPERIENCE
2-column grids where desktop uses 4, horizontal scroll sections retain pin-scroll behavior (tablets handle it better than phones) but with increased touch-swipe sensitivity.

## 30. DESKTOP EXPERIENCE
Full experience as specified above, all effects enabled.

## 31. ULTRAWIDE EXPERIENCE
Content stays capped at 1400px max-width and centered; background parallax layers and section background colors extend full-bleed to viewport edges so the page doesn't feel like a narrow column floating in empty space.

---

## Build Order (for Antigravity to follow step by step)
1. Scaffold `index.html` with semantic section structure for all 5 sections + nav + footer.
2. Build the CSS design system file first (custom properties, type scale, grid) before any component styling.
3. Build static (non-animated) layout for every section, fully responsive, before adding any GSAP.
4. Wire up Lenis + GSAP ScrollTrigger core setup (`scroll.js`).
5. Implement hero sequence and parallax.
6. Implement Services SVG line-draw and card grid.
7. Implement Industries horizontal pin-scroll.
8. Implement Projects folder/stack system with the real regional project data.
9. Implement nav auto-hide, custom cursor, magnetic buttons.
10. Add SEO metadata, JSON-LD, sitemap, robots.txt.
11. Add `prefers-reduced-motion` handling and full accessibility pass.
12. Test and adjust mobile/tablet breakpoints last.

Do not skip step 3 (static layout before animation) — get the content structure right first, then layer motion on top.

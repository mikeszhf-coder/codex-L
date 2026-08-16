# Design QA

- Source visual: `C:\Users\86134\.codex\generated_images\01a0040f-4808-74b0-843c-1c849586903d\exec-212d239d-17c3-4b75-90a8-2d7dbd1381c2.png`
- Source dimensions: 828 × 1900 px
- Implementation URL: `http://localhost:4173/`
- Desktop viewport: 1440 × 900 px at 1× density
- Mobile viewport: 390 × 844 px at 1× density
- Desktop evidence: `qa-top.png`, `qa-mid.png`, `qa-lower.png`, `qa-bottom.png`
- Mobile evidence: `qa-mobile.png`
- Mega-menu evidence: `qa-mega-nav.png`, `qa-mega-menu-open.png`, `qa-mega-mobile.png`
- Full-view comparison evidence: `design-comparison.png` (source beside four non-overlapping desktop viewport captures)
- State checked: default homepage, expanded FAQ, completed local inquiry form

## Findings and fix history

1. P1 — The hero headline originally wrapped to three lines at 1440 px instead of the reference's two-line composition. Reduced the desktop display size and adjusted line-height; verified at 79.2 px / 69.7 px with a two-line, 139 px text block.
2. P2 — The original logo treatment cropped the supplied square mark. Changed the header lockup to display the complete mark on desktop and mobile.
3. P2 — Browser console reported a missing favicon. Added the supplied Forever Time logo as the page icon.
4. Responsive pass — Confirmed the 390 px layout has no horizontal overflow and preserves the editorial hierarchy, readable CTAs, and hero imagery.
5. Navigation refinement — Replaced the flat desktop navigation with a centered frosted-glass pill and a four-part mega menu. Verified the closed and expanded desktop states at 1440 × 900 and the compact mobile breakpoint at 390 × 844.

## Interaction verification

- FAQ button changes `aria-expanded` to `true` and reveals its answer.
- Required inquiry fields accept input and local submit transitions to the “Project brief received” success state.
- Desktop document width matches the viewport (`scrollWidth: 1440`, `clientWidth: 1440`).
- Navigation, CTA links, and section anchors are implemented as real controls rather than static artwork.

## Product detail template QA

- Implementation URL: `http://localhost:4173/products/stainless-steel-watch/`
- Source visual truth: the selected editorial homepage concept above, used as the established design system for this new product template.
- Desktop evidence: `qa-product-top.png`, `qa-product-custom.png`, `qa-product-specs.png` at 1440 × 900 CSS pixels and 1× density.
- Mobile evidence: `qa-product-mobile.png` at 390 × 844 CSS pixels and 1× density.
- Full-view comparison evidence: `product-design-comparison.png`, with the source design beside the desktop product-template captures.
- Focused evidence: the hero, customization system and specification/process transition are captured separately because their typography, image crops and table density are not legible in a single reduced full-page view.
- State checked: default product gallery, second gallery image selected, second FAQ expanded, and locally completed inquiry form.

### Product template findings and comparison history

1. P2 — Section anchors initially placed headings under the sticky header. Added an 88 px `scroll-margin-top` to product sections and recaptured the anchored views.
2. Typography — Cormorant Garamond remains the display face and Inter the UI/body face; headline scale, compact uppercase labels and line-height match the selected editorial system.
3. Spacing and layout — The 1440 px hero uses a balanced gallery/summary split, followed by the same compact section rhythm as the homepage. The 390 px layout stacks content without horizontal overflow and keeps a persistent quote action.
4. Colors and tokens — The existing cobalt, warm ivory, white and near-black tokens are reused without introducing a competing palette.
5. Image quality — Two project-local, high-resolution product assets were generated and visually inspected; existing real factory imagery is reused for manufacturing proof. No placeholder boxes, CSS drawings or invented certification graphics remain.
6. Copy and content — All claims remain B2B-specific. Unknown MOQ, water resistance, timing, movement and material details are explicitly framed as project-dependent rather than invented.
7. Interaction verification — Gallery selection sets `aria-pressed=true`, the FAQ sets `aria-expanded=true`, and the required local inquiry flow reaches “Project brief received”. Browser console error log is empty.

No actionable P0, P1 or P2 findings remain. Product-specific photography and confirmed engineering specifications are a future content replacement, not a template defect.

## B2B inquiry page QA

- Implementation URL: `http://localhost:4173/contact/`
- Accepted visual system: `C:\Users\86134\.codex\generated_images\01a0040f-4808-74b0-843c-1c849586903d\exec-212d239d-17c3-4b75-90a8-2d7dbd1381c2.png`
- Browser evidence: `qa-inquiry-desktop.png`, `qa-inquiry-validation.png`, `qa-inquiry-success.png`, `qa-inquiry-mobile.png`, `qa-inquiry-mobile-form.png`
- Viewports: 1440 × 900 and 390 × 844 CSS pixels at 1× density.
- Render method: Codex in-app Browser with viewport overrides and browser-rendered screenshots; source and implementation were also inspected together with `view_image`.

### Fidelity ledger

1. Layout — Preserves the source's split editorial inquiry treatment, expanding it into a dedicated dark brand panel and white form surface. No desktop or mobile overflow observed.
2. Typography — Reuses Cormorant Garamond display type and Inter form chrome; control text, labels, placeholders and validation messages are explicitly sized.
3. Palette — Reuses near-black, true white, warm page background and cobalt CTA from the accepted site design.
4. Form anatomy — Includes exactly the requested seven lead fields, explicit required markers, placeholders, inline errors, status feedback and privacy/spam reassurance.
5. Interaction — Empty-submit, malformed email, malformed international phone, loading, simulated success and simulated failure states were exercised in the in-app Browser.
6. Responsive behavior — The brand panel and form stack cleanly at 390 px; the form anchor was given sticky-header scroll offset.
7. Browser console — No errors were reported after desktop and mobile interaction passes.
8. Above-the-fold copy — All visible copy supports the user-requested B2B inquiry task; no unrelated claims, certifications, testimonials or metrics were introduced.

Intentional deviation: local Vite preview simulates delivery so it cannot send real mail accidentally. Production delivery uses the validated `/api/inquiry` worker endpoint after Resend environment variables are configured.

No actionable P0, P1 or P2 findings remain for the inquiry page.

## Final result

passed

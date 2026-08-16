# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

## Selected design direction

- Source: the second displayed Product Design concept, `exec-212d239d-17c3-4b75-90a8-2d7dbd1381c2.png`.
- Preserve its warm-white editorial layout, Cormorant-style display typography, black customization chapter, cobalt inquiry band, founder trust section, and compact full-homepage rhythm.
- The homepage Watch Collections feature intentionally shows only Quartz and Mechanical watches as two larger cards; do not restore the removed Stainless Steel card in this section.
- The desktop Products mega-menu must remain easy to reach across its 12px visual gap: preserve the transparent hover bridge and use a 200ms mouse-leave grace period so it closes promptly without flicker.
- The homepage has real localized builds at `/fr/`, `/it/`, and `/ja/`. Preserve the URL-based language switcher, localized SEO metadata, hreflang cluster, sitemap entries, and physical `dist/client/<locale>/index.html` outputs; contact and product pages remain English until explicitly localized.
- The Quartz collection uses a dedicated editorial customization page at `/products/quartz-watch/`. Its body must remain independent from the Stainless Steel product template: no ecommerce gallery, fixed specification table, hardcoded movement, dimensions, water resistance, MOQ, price, lead time, certification, or client claim. Reuse only the global Header, Footer, brand system, contact configuration, and SEO utilities.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

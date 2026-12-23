# Changelog

All notable changes to the public SHINAE website.

## 1.0.0 — 2026-12-23 — Trust-first redesign

### Changed

- Rebuilt shinaebank.com from the old single inline HTML prototype into a modular, accessible static site.
- New positioning: an evidence and workflow layer from stored coffee to licensed-bank finance, focused on one proposed coffee-lot workflow.
- New plain-English “What is real today?” disclosure: pre-pilot stage, no live services, no partner announced, no transactions/balances/data, no API/SDK.
- Added six-step “Follow one coffee lot” illustration with defined actors, inputs, records, control points and exception paths.
- Added explicit “SHINAE builds / SHINAE is not” boundary and licensed-bank partner rule: no banking licence exists; future financial activity only through a licensed bank partner under its own approval, name and terms.
- Added “A narrow first step, on purpose” to publicly park trading, AI forecasts, paid feeds/SDKs, insurance products, tokenisation/crypto, storefronts and live global IoT.
- Added a pilot scorecard with four proposed evidence measures, all honestly shown as “Not yet measured”.
- Added three role-specific design-partner contact links and alternative contact channels; no forms or data capture.
- Replaced blue HSBC-derived prototype with a focused dark navy / blue / warm coffee-gold identity while retaining the dark professional direction. Self-hosted fonts, no external runtime request.
- Added concise privacy notice and website terms, both plain-language disclosures for a concept site.

### Removed

- “World's first” and other unsupported superlatives.
- Named audit/insurance/risk/custody/engine claims without evidence or authorisation.
- Live-looking market dashboards, 13 hard-coded charts, order book, trade history, portfolio balances, price forecasts and ticker figures.
- “Execute Trade”, Buy/Sell, Subscribe, search box, email inputs and other non-functional controls.
- All API endpoints, SDK versions, paid data tiers, exchange connections and SLA claims.
- Crypto funding/cold-wallet claims, tokenisation marketing, insurance sales and managed stores as existing offerings.
- 160 kB inline monolith, 476-line inline CSS, 489 inline style attributes, inline scripts and CDN script dependency.

### Added engineering controls

- Vite + strict TypeScript build to `docs/`.
- Design tokens (`tokens.css` only for raw colours), component styles and separate behaviour modules.
- Playwright smoke suite: 54 assertions; axe WCAG A/AA zero violations at desktop and mobile; widths 320–1440 px no horizontal overflow; mobile journey panel clipping specifically checked.
- `scripts/check-content.mjs`: removed-claim blocklist, required disclosures, no forms/inline JS/inline CSS, link/icon/ID integrity, token discipline and HTML size budget.
- Evidence register and content governance, architecture and decision records.
- Social share card and favicon; self-hosted fonts.

### Deployment

- GitHub Pages publishes branch `main`, folder `/docs`, HTTPS custom domain `shinaebank.com`.
- Previous state archived by annotated tag `pre-trust-redesign-2026-12-23` on commit `049d138` for rollback comparison.

### Known limitations / next human steps

- Legal operating entity, registration details and jurisdiction-specific disclaimers still require founder/counsel input.
- Contact channels are retained from the prior public site; attendance should be confirmed.
- No partner, customer, pilot or metric is claimed as real. A live product requires separate agreements, due diligence and legal/risk approvals.

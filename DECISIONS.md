# Decisions

Short architecture/content records for choices that should not be quietly reversed.

## D-01 — Lead with the pre-pilot boundary, not a fictional production platform

**Date:** 2026-12-23 · **Status:** accepted

The prior page looked like a live multi-service financial group. The new page states “Concept site” in the top ribbon and has a dedicated “What is real today?” section. Visual polish must never imply operational, credit or licensing claims.

## D-02 — One focused B2B wedge: verifiable coffee inventory → licensed-bank finance

**Date:** 2026-12-23 · **Status:** accepted as the initial narrative; business direction to be validated in design-partner conversations

The site is organised around one coffee lot's evidence journey. Trading, market data, insurance products, tokenisation, consumer services, storefronts and global IoT are parked. The first objective is a credible evidence pack for a licensed lender, not breadth.

## D-03 — SHINAE is not a bank; regulated services stay with a licensed bank partner

**Date:** 2026-12-23 · **Status:** accepted; founder-confirmed

SHINAE has no banking licence. It must not claim to accept deposits, hold client funds, lend, make credit decisions, issue cards/insurance or operate a trading venue. Any future banking/lending service referenced by SHINAE is intended to be provided only through a licensed bank partner under that bank's own approval, name and terms. A partner is named only after written authorisation and a signed agreement.

## D-04 — No fake controls or decorative data collection

**Date:** 2026-12-23 · **Status:** accepted

All buttons work. Every CTA is a functional anchor, dialog opener or real contact link. No Buy/Sell/Execute Trade lookalike, no dead Subscribe button, no email input with no processor. Do not add forms until there is a real, secure, privacy-reviewed workflow.

## D-05 — Native HTML/CSS/TypeScript, no runtime framework

**Date:** 2026-12-23 · **Status:** accepted

A six-panel journey and two dialogs do not justify a client framework or backend. Native `<dialog>`, `role=tab` and a tiny TypeScript controller are enough. Vite handles bundling/hashing. This keeps the payload small and the security surface trivial.

## D-06 — Self-host fonts and remove all third-party runtime assets

**Date:** 2026-12-23 · **Status:** accepted

Latin WOFF2 subsets for Manrope, Newsreader italic and IBM Plex Mono are bundled from npm. The prior Chart.js CDN and brand-name claim layer are gone. This removes an external dependency and avoids leaking visitor requests to unrelated services.

## D-07 — Raw colours only in tokens; content is single-source

**Date:** 2026-12-23 · **Status:** accepted and checked in CI-style script

All palette values live in `tokens.css`; components consume semantic variables. A source fact may appear once in semantic HTML. Demo values (only `DEMO–YN–001`, `5.00 t`) live only in the illustrative receipt; no duplicated dashboard figures exist.

## D-08 — No invented proof; show an honest empty evidence table

**Date:** 2026-12-23 · **Status:** accepted

We would rather tell visitors “None announced” and “Not yet measured” than publish an unverified claim. The scorecard defines how the first pilot will be judged; it will be populated only from real closed cycles with sample, definition and period.

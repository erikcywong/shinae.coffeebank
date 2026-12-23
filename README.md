# SHINAE — concept website

An evidence-led, pre-pilot website for SHINAE: a proposed verification and workflow layer between coffee inventory and licensed bank finance.

> **Public status:** concept / design-partner stage. SHINAE is **not a bank** and offers no live financial services through this site. The only illustrative lot is clearly marked `DEMO–YN–001`.

## What changed

This repository previously contained a single 160 kB HTML file presenting a live-looking trading floor, deposit/lending/insurance claims, market-data subscriptions and invented operating metrics. Version 1.0 replaces it with an honest pre-pilot narrative, a six-step illustrative coffee-lot workflow, explicit role boundaries, a dated disclosure section and a deliberately short list of proposed services.

See [CHANGELOG.md](CHANGELOG.md) for the complete change record and [CONTENT-GOVERNANCE.md](CONTENT-GOVERNANCE.md) for the claim register.

## Stack

- Node.js 24, npm
- Vite 8 and TypeScript 7 (strict; build fails on type errors)
- Vanilla semantic HTML + CSS custom properties + small progressive-enhancement modules
- Self-hosted Manrope, Newsreader and IBM Plex Mono subsets
- No runtime framework, backend, analytics, cookies, trackers, forms or third-party script/font requests
- Playwright Core + axe-core for automated acceptance tests

## Quick start

```bash
npm ci
npm run dev        # local development at http://127.0.0.1:4173
npm run build      # type-check and build production files into docs/
npm run preview    # preview production build at http://127.0.0.1:4174
npm run check      # trust, link, semantics and token checks against docs/index.html
npm run test:smoke # browser, interaction, responsive and accessibility checks
npm test           # content checks + browser checks
```

`test:smoke` uses Playwright Core and an installed Chromium/Chrome. It checks common locations and `~/.agent-browser/browsers`; set `CHROME_PATH` if needed. In a restricted sandbox, browser launch may require running the test command in the normal host environment.

## Deployment

GitHub Pages publishes `erikcywong/shinae.coffeebank`, branch `main`, directory `/docs`, with the custom domain `shinaebank.com` stored in `public/CNAME` and copied to `docs/CNAME`.

The built `docs/` folder is committed because it is the Pages source. Do not hand-edit files inside `docs/`; edit `src/` or `public/` and run `npm run build`.

Rollback: the previous production snapshot is preserved in Git history and the annotated tag `pre-trust-redesign-2026-12-23`. To revert a bad release without rewriting history, `git revert <commit>` and push to `main`.

## Project map

```text
src/
  index.html                 semantic page content, icons, dialogs
  main.ts                    imports fonts/styles and starts modules
  modules/
    navigation.ts            mobile menu + active-section marking
    journey.ts               accessible six-step tab controller
    dialogs.ts               native dialog controller
  styles/
    fonts.css                self-hosted @font-face declarations
    tokens.css               the ONLY file for raw colour values
    base.css                 reset, typography, accessibility primitives
    components.css           reusable buttons, tags, icons, section headings
    header.css               disclosure ribbon and navigation
    hero.css                 hero, illustrative receipt, design principles
    sections.css             gap, journey, roles, status, focus, pilot, contact
    footer-dialogs.css       footer and legal dialogs
public/
  CNAME, favicon.svg, robots.txt, sitemap.xml, og-image.png
docs/                        generated production build (Pages source)
scripts/
  check-content.mjs          fast trust/integrity gate
  smoke-test.mjs             real-browser acceptance and screenshots
qa-artifacts/                local screenshots, ignored by Git
```

Read [ARCHITECTURE.md](ARCHITECTURE.md) for the component/state boundaries and [DECISIONS.md](DECISIONS.md) for the design decisions.

## Content rules — do not regress trust

1. SHINAE is **not a bank**; it has no banking licence. Do not call it a bank, licensed institution or deposit-taking platform.
2. No deposits, client funds, lending, card issuing, insurance, investments, trading or credit decisions by SHINAE. Future financial services are intended to be offered only through a licensed bank partner under that bank's own name, approvals and terms. No partner may be named without written authorisation and a signed agreement.
3. No invented metrics, logos, audits, insurers, licences, partner names, live data, prices, quotations, returns or performance claims.
4. Every number/diagram not yet measured must be labelled illustrative. Do not add live-looking dashboards again.
5. The only page demonstration is the clearly labelled coffee lot `DEMO–YN–001`; no real lot, money or approval is depicted.
6. No user accounts, forms, fund flows, personal-data capture or third-party runtime scripts without a reviewed product, privacy notice and legal sign-off.
7. Any new claim/change in stage requires an entry in [CONTENT-GOVERNANCE.md](CONTENT-GOVERNANCE.md) and an update to the dated “What is real today?” section.

## Acceptance gates

All four must pass before deployment:

1. `npm run build` — TypeScript passes and production output regenerates.
2. `npm run check` — no removed claims/dead links/forms/inline styles/raw component colours reappear; required disclosures remain.
3. `npm run test:smoke` — 54 browser assertions covering content, keyboard tabs, dialogs, mobile menu, mobile panel clipping, all responsive widths 320–1440 px, zero overflow, zero console errors and zero axe WCAG A/AA violations.
4. Human review — especially for any new regulated or numeric statement. AI authors cannot self-approve financial content.

The generated screenshots are in `qa-artifacts/` after smoke tests (desktop: 1440px full page/hero; mobile: 390px full page/hero).

Run the same build → content check → browser check sequence before every push. The scripts are CI-ready; a hosted GitHub Actions workflow still needs to be added by someone whose credential includes the `workflow` scope. A red check is a release blocker; automated checks are an additional guard, not a replacement for human review of financial/legal content.

## Current limits

- A static concept site cannot verify title, authenticate documents, approve credit, hold funds or prove demand.
- No bank/funder, warehouse, customer, licence, dataset or pilot metric is announced or represented as verified.
- Contact channels are the existing public business channels; no response-time promise is made.
- Legal identity, registration and future partner details must be supplied and verified before real commercial onboarding.

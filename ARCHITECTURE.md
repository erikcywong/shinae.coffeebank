# Architecture

## Intent

The website is a fast static narrative with a few small interactive modules. It deliberately has no backend because SHINAE is pre-pilot and the previous version's mistake was pretending to be an operating platform.

## Rendering model

- **Content-first HTML:** all copy, six workflow panels, two notices and icon sprite exist in `src/index.html`. Search engines and readers without JavaScript still get the full narrative and all stages.
- **Progressive enhancement:** `src/main.ts` adds only three behaviours. If JavaScript fails, no content is fabricated or hidden; the six stages remain readable in order.
- **No data layer:** there are no price feeds, API calls, local storage, cookies, forms or account state to drift out of date.
- **Static build:** Vite resolves and hashes CSS/JS/fonts, copies `public/`, and writes the production site to `docs/`.

## Modules

| Module | Input from DOM | State | Output / side effect |
|---|---|---|---|
| `modules/navigation.ts` | `[data-menu-toggle]`, `[data-menu]`, section anchors | One open/closed menu state; active section derived from IntersectionObserver | `aria-expanded`, `aria-label`, `.is-open`, `.menu-open`, `aria-current="location"` |
| `modules/journey.ts` | Six `[role=tab]`, six `[role=tabpanel]`, prev/next controls, progress/position nodes | `activeIndex` only | `aria-selected`, roving `tabindex`, native `hidden`, CSS variable `--journey-progress`, button label/disabled state |
| `modules/dialogs.ts` | Two `<dialog.legal-dialog>`, `[data-dialog-open]`, `[data-dialog-close]` | Native dialog open state | `showModal()` / `close()`, body `.dialog-open` scroll lock |

No module depends on a framework. Each owns one concern and shares no mutable state.

## Styling system

- `tokens.css` is the only stylesheet containing raw colours. It defines palette, semantic surfaces/lines, typography families, radii, shadows, layout and motion tokens.
- `base.css` contains reset, focus-visible, reduced-motion handling and layout primitives.
- `components.css` contains reusable `btn`, `tag`, `icon-box`, `eyebrow`, `.section-head` primitives.
- Section styles consume those primitives; they do not redefine button colours or tags.
- Raw inline `style` attributes are prohibited. The single dynamic layout value is the journey progress custom property set by `journey.ts`.
- `npm run check` enforces zero raw colour values outside `tokens.css`.

## Content and evidence model

| State | Meaning | Example |
|---|---|---|
| Illustrative | Proposed narrative, not a real event | Lot `DEMO–YN–001`; six-step journey |
| Proposed measure | Intended pilot metric, not yet measured | Four items in “The evidence standard” |
| Current fact | Owner-confirmed disclosure | No banking licence; no live services; SHINAE is not a bank |
| Future/intention | What we are seeking or intend, not guaranteed | “We are looking for design partners”; licensed-bank partner rule |

The current-fact register lives in [CONTENT-GOVERNANCE.md](CONTENT-GOVERNANCE.md). Any new factual or numeric statement needs an evidence row, owner and review date before publication.

## Privacy / security posture

- No cookies, analytics, pixels, localStorage, session storage, inputs, forms, server API or client-side data submission.
- Fonts are bundled from npm at build time and served by GitHub Pages; no runtime font CDN.
- External links are limited to business contact channels opened only by explicit user click (`mailto:`, `tel:`, `wa.me`).
- `mailto:` links prefill only a role-based subject; no body or personal data is added.
- The privacy notice accurately says contact is voluntary and asks people not to send identity/financial records by ordinary channels.

## Hosting

GitHub Pages legacy build serves `/docs` from `main` at `shinaebank.com`. `public/CNAME`, `robots.txt`, `sitemap.xml`, `favicon.svg` and `og-image.png` are copied into `docs/`. HTTPS is enforced at Pages level.

There is no runtime server-side secret, environment variable, database, third-party integration or deployment key in the repository.

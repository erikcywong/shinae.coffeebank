# Content governance and evidence register

Last reviewed: 2026-12-23 · Website version: 1.0.0

This file is the evidence register for public statements on shinaebank.com. A row marked **Confirmed** has been explicitly supplied by the founder in the design brief or is a direct, observable fact about this website. **Proposed** material is product design, not evidence that a service exists. Nothing in this register is a regulatory opinion.

## A. Statements safe to publish now

| ID | Statement on site | Class | Evidence / basis | Owner | Status / next review |
|---|---|---|---|---|---|
| C-001 | SHINAE is not a bank; it has no banking licence | Current fact | Founder confirmation, 2026-12-23 | Founder | Confirmed; recheck on any licence or entity change |
| C-002 | Any future banking/lending service referenced is intended to be provided only through a licensed bank partner, under that bank's own approval, name and terms | Future boundary | Founder direction, 2026-12-23 | Founder + counsel | Confirmed; legal review before any live service |
| C-003 | No financial services are live here; no deposits, funds, lending, cards, insurance, investments, trading, market data or API/SDK are offered | Current fact about website | Site contains only static information + mail/tel/WhatsApp links; no accounts, forms or transactions | Product owner | Confirmed by source and smoke tests; recheck every release |
| C-004 | No bank/funding partner is announced | Disclosure | No partner has been provided for public naming; D-03 requires written authorisation | Founder | Recheck when a signed authorised partner exists |
| C-005 | Website uses no analytics, advertising pixels, cookies or input forms | Current fact about site | Dependency/code audit: no scripts/storage/forms outside bundled first-party JS/CSS/fonts | Web owner | Confirmed by `npm run check`; recheck if tooling changes |
| C-006 | Contact channels: `erik.wong@shinaebank.com`, WhatsApp +852 9318 8252, WeChat `jebi_one`, phone +86 158 0022 2338 | Existing public business contact | Carried forward from the previous public site, which the founder owned | Founder | Published without response-time promise; owner should confirm all channels remain attended |
| C-007 | The illustrated lot `DEMO–YN–001` and its `5.00 t` weight are fictional | Illustrative | Explicit label in hero card; no link to any real receipt, owner, valuation or pledge | Product owner | Must remain labelled “Illustrative record”; no real data in mock fields |
| C-008 | The six-stage workflow is proposed, not a live transaction | Illustrative | Intro, tags, rail note and every step are framed as proposed workflow; no money moves | Product owner | Reconfirm after any pilot design change |

## B. Proposed design / forward-looking language

These are not verified claims of existing capability and must stay conditional:

| ID | Topic | Current safe framing | Evidence needed before becoming a current fact |
|---|---|---|---|
| P-001 | SHINAE technology layer | “is building an evidence layer”; “designed as”; “is intended to be” | Working product/sandbox, security review and tested data governance |
| P-002 | Warehouse receipt checks | SHINAE “looks for missing fields, inconsistencies and duplicate claims”; “does not guarantee authenticity or title” | Documented control design, test evidence, independent legal/control review |
| P-003 | Three roles | Warehouse operator, licensed bank partner, coffee business are role definitions | Signed pilot participant agreements and written permission before naming anyone |
| P-004 | Design-partner conversations | “We are looking for” / “Help shape”; no commercial terms, eligibility or approvals promised | Founder confirmation of active outreach; actual meeting summaries kept private |
| P-005 | Evidence measures | “will be judged on”, “Not yet measured”, definitions proposed | First closed pilot cycle; freeze numerator/denominator/period; lender confirmation; publish sample size |
| P-006 | Target first use case | Pre-pilot focus on one coffee lot and licensed-bank finance | Validated with real design partners; do not present as launched product |

## C. Removed from the public site — do not restore without evidence

| Removed item | Reason | Required before reconsideration |
|---|---|---|
| “World's first”, “first platform to tokenise” | Unsupported superlative | Independent market/legal substantiation; not needed for pilot |
| Deloitte annual audit, Lloyd's $50M per-warehouse insurance, Ant Financial risk engine, Tier-1 bank custody | Named third-party assurance absent from provided materials and not authorised in this brief | Signed engagement/authorisation, scope/period/opinion, public verification link, legal sign-off |
| “Fund safe: Yes”, FDIC-like comfort, return/guarantee language | Cannot promise safety or returns; deposits only at licensed bank per applicable insurance terms | Licensed bank terms + counsel + clear scope; likely keep out of SHINAE marketing |
| Live/instant prices, ICE/other exchange connections, 50+ exchanges, <5ms, 99.97%/99.99% SLA | No licensed feed, production measurement or monitoring | Real authorised data/service, verified metrics, contract/SLA, automated status monitoring |
| $437M volume, 1,250 growers, 8,420 t, 98.2% loan fulfilment, 1.2M API calls, $299 plans, SDK versions | Invented/inconsistent mock metrics and non-existent products | Real transaction records, reconciled queries, privacy/consent, measurement definition, pilot scale |
| Execute Trade / order book / portfolio / trade history | No regulated execution, custody, settlement, KYC or market-data infrastructure | Don't restore until all C-01 conditions and licences/partners are in place |
| Crypto funding/custody, tokenised warehouse receipt claims | No custody framework or legal basis, high risk | Independent legal/regulatory review + licensed custody design + necessity proved |
| 24h/2h response-time promises | No staffed service-level evidence | Operational data and owner-approved commitment |

## D. Stage / label dictionary

| Label | Meaning | Change control |
|---|---|---|
| Concept / pre-pilot | No live SHINAE financial service; illustrative workflow may be shown | Default until evidence below exists |
| Pilot | Bounded real activity with written partner agreements and named scope | Founder sign-off + partner authorisation + legal/risk review; add date, geography, limits |
| Live | External production service; may collect real customers/data | Separate product/security/privacy/legal release; never implied by a CSS change |
| Illustrative | A hypothetical example used to explain a proposed process | Keep visible “Illustrative/Demo” within the same viewport; no real person/lot |
| Not yet measured | Proposed metric with no production result | May only be replaced with dated measured value, definition, numerator/denominator, sample |

## E. Review triggers

Update this register and the on-site “What is real today?” date before publishing when any of the following occurs: licence/entity change; new partner or written authorisation; any real customer transaction/pilot; any metric; any product launch; new vendor/tool/third-party script; change to data collection or contact handling; legal review feedback.

**Escalation:** where a claim is financial, regulated, legal or could mislead a customer, the executive/founder and appropriate counsel must approve before publication. The AI/content author cannot self-approve.

#!/usr/bin/env node
/**
 * Trust and integrity checks for the built concept site.
 * Fails on removed financial claims, dead links, inline presentation, or
 * missing transparency disclosures.
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = path.resolve("docs");
const htmlPath = path.join(root, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const failures = [];

const check = (condition, message) => {
  if (!condition) failures.push(message);
};

// 1. Removed claims / invented operating metrics.
const banned = [
  /world['’]s first/i,
  /Deloitte/i,
  /Lloyd['’]?s/i,
  /Ant Financial/i,
  /Tier-1/i,
  /institutional-grade/i,
  /Platform Live/i,
  /Real-Time Data Streaming/i,
  /\bLIVE\b/,
  /\bExecute Trade\b/,
  /\bBuy\b/,
  /\bSell\b/,
  /185\.50/,
  /8,420/,
  /16,360/,
  /\$437M/,
  /99\.97/,
  /1\.2M/,
  /api\.shinaebank\.com/i,
  /shinae-client/i,
  /@shinae\/client/i,
  /shinae-rs/i,
];

for (const pattern of banned) {
  check(!pattern.test(html), `Removed claim or dead product term reappeared: ${pattern}`);
}

// 2. Required honest-status disclosures.
const required = [
  /not a bank/i,
  /no financial services are live/i,
  /has no banking licence/i,
  /only through a licensed bank partner/i,
  /None offered here/i,
  /None announced/i,
  /None processed/i,
  /None available/i,
  /No pilot results have been published yet/i,
  /Illustrative record/i,
  /not a live transaction/i,
  /Privacy notice/i,
  /Website terms/i,
];

for (const pattern of required) {
  check(pattern.test(html), `Required disclosure missing: ${pattern}`);
}

// 3. No fake controls / data-collection surfaces.
check(!/\bform\b/i.test(html.replace(/<[^>]+>/g, " ").replace(/\b(formal|information|platform)\b/gi, "")), "Unexpected form markup or misleading form-related copy");
check(!/<(?:input|textarea|select|form)\b/i.test(html), "Inputs, selects or forms are not allowed in the concept site");
check(!/\shref=["']#["']/i.test(html), "Placeholder href=\"#\" found");
check(!/\shref=["']\s*["']/i.test(html), "Empty href found");
check(!/\son[a-z]+\s*=/i.test(html), "Inline event handler found");
check(!/\sstyle\s*=/i.test(html), "Inline style attribute found");
check(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), "Inline script found");
check(!/<script[^>]+src=["']https?:/i.test(html), "Third-party script found");
check(!/<link[^>]+rel=["']stylesheet["'][^>]+href=["']https?:/i.test(html), "Third-party stylesheet found");

// 4. Semantic integrity.
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
check(duplicates.length === 0, `Duplicate IDs: ${[...new Set(duplicates)].join(", ")}`);
const idSet = new Set(ids);
for (const match of html.matchAll(/\shref="#([^"]+)"/g)) {
  check(idSet.has(match[1]), `Internal link points to missing target: #${match[1]}`);
}
for (const match of html.matchAll(/<use href="#([^"]+)"/g)) {
  check(idSet.has(match[1]), `Icon sprite reference missing: #${match[1]}`);
}
for (const match of html.matchAll(/<button\b([^>]*)>/g)) {
  check(/\stype="button"/.test(match[1]), `Button without explicit type="button": ${match[0]}`);
}
check((html.match(/<h1\b/g) ?? []).length === 1, "Expected exactly one h1");
check(/<html lang="en">/.test(html), "Expected html lang=en");
check(/<title>SHINAE — Coffee inventory, made verifiable<\/title>/.test(html), "Unexpected document title");
check(/name="description"\s+content="[^"]*not a bank/is.test(html), "Meta description should state SHINAE is not a bank");

// 5. Local asset references.
for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
  const asset = path.join(root, match[1].replace(/^\//, ""));
  check(fs.existsSync(asset), `Built asset missing: ${match[1]}`);
}

// 6. Token discipline: raw colours belong in the token file only.
const sourceCss = fs.readdirSync("src/styles").filter((name) => name.endsWith(".css"));
const rawColour = /#[0-9a-fA-F]{3,8}\b|rgba?\(/g;
for (const name of sourceCss) {
  if (name === "tokens.css") continue;
  const css = fs.readFileSync(path.join("src/styles", name), "utf8");
  const hits = css.match(rawColour) ?? [];
  check(hits.length === 0, `Raw colour values outside tokens.css in ${name}: ${hits.join(", ")}`);
}

// 7. Size budget for source assets.
const bytes = Buffer.byteLength(html, "utf8");
const kb = Math.round(bytes / 1024);
check(bytes < 100 * 1024, `Built HTML exceeds 100 kB budget: ${kb} kB`);

if (failures.length > 0) {
  console.error(`\nCONTENT CHECKS FAILED (${failures.length})\n`);
  failures.forEach((message) => console.error(`  ✗ ${message}`));
  process.exit(1);
}

console.log("CONTENT CHECKS PASSED");
console.log(`  ✓ ${banned.length} removed-claim patterns absent`);
console.log(`  ✓ ${required.length} required disclosures present`);
console.log("  ✓ no forms, inputs, inline handlers, inline styles or third-party runtime assets");
console.log(`  ✓ ${ids.length} unique IDs; all internal links and icon references resolve`);
console.log(`  ✓ ${sourceCss.length - 1} component stylesheets contain no raw colour values`);
console.log(`  ✓ ${kb} kB uncompressed HTML`);

#!/usr/bin/env node
/**
 * Browser acceptance tests for the SHINAE concept site.
 * Runs against the production build in docs/ with a local read-only server.
 */
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const root = path.resolve("docs");
const artifacts = path.resolve("qa-artifacts");
fs.mkdirSync(artifacts, { recursive: true });

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

const server = http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? "/", "http://127.0.0.1").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }
  if (pathname === "/") pathname = "/index.html";
  const file = path.resolve(root, `.${pathname}`);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    response.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }
  response.writeHead(200, {
    "content-type": mime[path.extname(file)] ?? "application/octet-stream",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  fs.createReadStream(file).pipe(response);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
assert(address && typeof address === "object");
const baseUrl = `http://127.0.0.1:${address.port}/`;

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  const agentDir = path.join(os.homedir(), ".agent-browser", "browsers");
  if (fs.existsSync(agentDir)) {
    for (const name of fs.readdirSync(agentDir)) {
      candidates.push(path.join(agentDir, name, "chrome.exe"));
      candidates.push(path.join(agentDir, name, "chrome"));
      candidates.push(path.join(agentDir, name, "Chromium.app", "Contents", "MacOS", "Chromium"));
    }
  }
  const found = candidates.find((candidate) => fs.existsSync(candidate));
  if (!found) throw new Error("No Chromium browser found; set CHROME_PATH");
  return found;
}

const browser = await chromium.launch({
  executablePath: findBrowser(),
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const passed = [];
const fail = (message) => assert.fail(message);
const ok = (condition, message) => {
  if (!condition) fail(message);
  passed.push(message);
};

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = [];
  const badResponses = [];
  const externalHosts = new Set();
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) badResponses.push(`${response.status()} ${response.url()}`);
  });
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith("http") && url.hostname !== "127.0.0.1") externalHosts.add(url.origin);
  });

  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  assert(response, "No navigation response");
  ok(response.status() === 200, "Production build returns HTTP 200");
  ok((await page.title()) === "SHINAE — Coffee inventory, made verifiable", "Document title is set");
  ok(await page.locator("h1").isVisible(), "Hero heading is visible");
  ok((await page.locator("h1").innerText()).replace(/\s+/g, " ").includes("bank-ready"), "Hero promise is rendered");
  ok(await page.locator(".status-ribbon").isVisible(), "Status ribbon is visible");
  ok((await page.locator(".status-ribbon").innerText()).includes("not a bank"), "Top disclosure says SHINAE is not a bank");
  ok((await page.evaluate(() => [...document.fonts].filter((font) => font.status === "loaded").length)) >= 3, "Self-hosted fonts loaded");
  ok(externalHosts.size === 0, "No third-party runtime requests on initial load");

  // Journey tabs: click, next/prev, keyboard, wrap-around.
  const journeyState = async () => page.evaluate(() => ({
    selected: [...document.querySelectorAll("[role=tab]")].filter((tab) => tab.getAttribute("aria-selected") === "true").map((tab) => tab.id),
    visiblePanels: [...document.querySelectorAll("[role=tabpanel]")].filter((panel) => !panel.hidden).map((panel) => panel.id),
    prevDisabled: document.querySelector("[data-journey-prev]").disabled,
    nextLabel: document.querySelector("[data-next-label]").textContent.trim(),
    position: document.querySelector("[data-journey-position]").textContent.trim(),
    progress: document.querySelector("[data-journey]").style.getPropertyValue("--journey-progress"),
  }));
  let state = await journeyState();
  ok(state.selected.join() === "step-tab-1" && state.visiblePanels.join() === "step-panel-1", "Journey starts on step 1 only");
  ok(state.prevDisabled && state.nextLabel === "Next step" && state.position === "01 / 06", "Journey initial controls are correct");
  ok(Math.abs(Number.parseFloat(state.progress) - 16.6667) < 0.01, "Journey initial progress is correct");
  await page.locator("#step-tab-3").click();
  state = await journeyState();
  ok(state.selected.join() === "step-tab-3" && state.visiblePanels.join() === "step-panel-3", "Clicking a step shows its panel");
  ok(state.position === "03 / 06" && state.progress.startsWith("50"), "Step 3 updates position and progress");
  await page.locator("[data-journey-next]").click();
  ok((await journeyState()).selected.join() === "step-tab-4", "Next advances to step 4");
  await page.locator("[data-journey-prev]").click();
  ok((await journeyState()).selected.join() === "step-tab-3", "Previous returns to step 3");
  await page.locator("#step-tab-3").focus();
  await page.keyboard.press("End");
  state = await journeyState();
  ok(state.selected.join() === "step-tab-6" && state.nextLabel === "Restart walkthrough", "Keyboard End opens final step and offers restart");
  await page.locator("[data-journey-next]").click();
  state = await journeyState();
  ok(state.selected.join() === "step-tab-1" && state.prevDisabled && state.nextLabel === "Next step", "Restart wraps back to step 1");

  // Anchor integrity and active navigation.
  await page.locator('.nav__menu a[href="#roles"]').click();
  await page.waitForFunction(() => location.hash === "#roles");
  ok((await page.locator('.nav__menu a[href="#roles"]').getAttribute("aria-current")) === "location", "Desktop navigation marks the active section");

  // Native dialogs.
  await page.locator('[data-dialog-open="privacy-dialog"]').click();
  await page.waitForFunction(() => document.querySelector("#privacy-dialog").open);
  ok((await page.locator("#privacy-dialog").getAttribute("aria-labelledby")) === "privacy-title", "Privacy dialog is labelled by its title");
  ok(await page.evaluate(() => document.body.classList.contains("dialog-open")), "Opening a dialog locks page scroll");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("#privacy-dialog").open);
  ok(!(await page.evaluate(() => document.body.classList.contains("dialog-open"))), "Escape closes dialog and unlocks scroll");
  await page.locator('[data-dialog-open="terms-dialog"]').click();
  await page.waitForFunction(() => document.querySelector("#terms-dialog").open);
  await page.locator('#terms-dialog [data-dialog-close]').click();
  await page.waitForFunction(() => !document.querySelector("#terms-dialog").open);
  ok(true, "Terms dialog opens and its close button works");

  // All actionable HTML controls have behaviour. At rest only previous is meant to be disabled.
  const controls = await page.evaluate(() => ({
    emptyLinks: [...document.querySelectorAll("a")].filter((a) => !a.getAttribute("href") || a.getAttribute("href") === "#").length,
    forms: document.querySelectorAll("form,input,textarea,select").length,
    buttons: [...document.querySelectorAll("button")].map((button) => ({ type: button.getAttribute("type"), disabled: button.disabled })),
  }));
  ok(controls.emptyLinks === 0, "No placeholder links");
  ok(controls.forms === 0, "No forms or input fields collect data");
  ok(controls.buttons.every((button) => button.type === "button"), "Every button has an explicit non-submit type");
  ok(controls.buttons.filter((button) => button.disabled).length <= 1, "Only disabled Previous is inactive initially");

  // Accessibility: fail on any violation, including moderate ones.
  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  if (axe.violations.length > 0) {
    console.error("AXE VIOLATIONS\n", JSON.stringify(axe.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => n.target) })), null, 2));
  }
  ok(axe.violations.length === 0, `Axe found zero WCAG A/AA violations (found ${axe.violations.length})`);

  // Responsive overflow matrix.
  for (const width of [1440, 1280, 1100, 1024, 981, 980, 768, 600, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    const dims = await page.evaluate(() => ({ viewport: window.innerWidth, scroll: document.documentElement.scrollWidth }));
    ok(dims.scroll <= dims.viewport + 1, `No horizontal overflow at ${width}px (scroll ${dims.scroll})`);
  }

  // Desktop screenshot.
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(artifacts, "desktop-full.png"), fullPage: true });
  await page.screenshot({ path: path.join(artifacts, "desktop-hero.png"), clip: { x: 0, y: 0, width: 1440, height: 1000 } });

  // Mobile navigation and screenshot.
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const mobile = await mobileContext.newPage();
  const mobileErrors = [];
  mobile.on("console", (message) => {
    if (message.type() === "error") mobileErrors.push(message.text());
  });
  mobile.on("pageerror", (error) => mobileErrors.push(error.message));
  await mobile.goto(baseUrl, { waitUntil: "networkidle" });
  await mobile.evaluate(() => document.fonts.ready);
  const toggle = mobile.locator("[data-menu-toggle]");
  ok(await toggle.isVisible(), "Mobile menu toggle is visible at 390px");
  ok((await toggle.getAttribute("aria-expanded")) === "false", "Mobile menu starts collapsed");
  await toggle.click();
  ok((await toggle.getAttribute("aria-expanded")) === "true", "Mobile menu opens");
  ok(await mobile.locator("[data-menu]").isVisible(), "Mobile menu panel is visible when open");
  await mobile.keyboard.press("Escape");
  ok((await toggle.getAttribute("aria-expanded")) === "false", "Escape closes mobile menu");
  await toggle.click();
  await mobile.locator('[data-menu] a[href="#journey"]').click();
  await mobile.waitForFunction(() => location.hash === "#journey");
  ok((await toggle.getAttribute("aria-expanded")) === "false", "Choosing a mobile link closes the menu");
  ok(await mobile.locator("#step-tab-4").isVisible(), "Journey tabs are usable on mobile");
  await mobile.locator("#step-tab-4").click();
  ok((await mobile.locator("#step-panel-4").isVisible()), "Mobile journey switches panels");
  const mobileJourneyBounds = await mobile.evaluate(() => {
    const stage = document.querySelector(".journey__stage");
    const nextButton = document.querySelector("[data-journey-next]");
    const stageRect = stage.getBoundingClientRect();
    const nextRect = nextButton.getBoundingClientRect();
    return {
      viewport: innerWidth,
      stageRight: stageRect.right,
      stageClientWidth: stage.clientWidth,
      stageScrollWidth: stage.scrollWidth,
      nextRight: nextRect.right,
      nextLeft: nextRect.left,
    };
  });
  ok(mobileJourneyBounds.stageRight <= mobileJourneyBounds.viewport + 1, "Mobile journey stage fits inside the viewport");
  ok(mobileJourneyBounds.stageScrollWidth <= mobileJourneyBounds.stageClientWidth + 1, "Mobile journey panel content is not clipped horizontally");
  ok(mobileJourneyBounds.nextRight <= mobileJourneyBounds.viewport + 1 && mobileJourneyBounds.nextLeft >= 0, "Mobile journey Next control is on-screen");
  const mobileDims = await mobile.evaluate(() => ({ viewport: innerWidth, scroll: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight }));
  ok(mobileDims.scroll <= mobileDims.viewport + 1, "Mobile page has no horizontal overflow");
  await mobile.goto(baseUrl, { waitUntil: "networkidle" });
  await mobile.screenshot({ path: path.join(artifacts, "mobile-full.png"), fullPage: true });
  await mobile.screenshot({ path: path.join(artifacts, "mobile-hero.png"), clip: { x: 0, y: 0, width: 390, height: 844 } });
  const mobileAxe = await new AxeBuilder({ page: mobile }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  if (mobileAxe.violations.length > 0) {
    console.error("MOBILE AXE VIOLATIONS\n", JSON.stringify(mobileAxe.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => n.target) })), null, 2));
  }
  ok(mobileAxe.violations.length === 0, `Mobile axe found zero WCAG A/AA violations (found ${mobileAxe.violations.length})`);
  ok(mobileErrors.length === 0, "No mobile console or page errors");

  ok(errors.length === 0, `No desktop console or page errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
  ok(badResponses.length === 0, `No failed HTTP responses${badResponses.length ? `: ${badResponses.join(" | ")}` : ""}`);
  await mobileContext.close();
  await context.close();

  console.log(`SMOKE TESTS PASSED — ${passed.length} assertions`);
  for (const message of passed) console.log(`  ✓ ${message}`);
  console.log(`  Screenshots: ${path.relative(process.cwd(), artifacts)}/desktop-full.png, mobile-full.png`);
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

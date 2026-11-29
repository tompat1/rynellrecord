import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = process.env.AUDIT_OUT_DIR || path.join(root, ".audit-mobile");
const port = Number(process.env.AUDIT_PORT) || 4176;
fs.mkdirSync(outDir, { recursive: true });

function waitForServer(url, timeoutMs = 8000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = async () => {
      try {
        const res = await fetch(url);
        if (res.ok) return resolve();
      } catch {
        // Retry until server listens.
      }
      if (Date.now() - start > timeoutMs) {
        return reject(new Error(`Server did not respond at ${url}`));
      }
      setTimeout(check, 150);
    };
    check();
  });
}

const server = spawn(process.execPath, [path.join(root, "server.js")], {
  cwd: root,
  env: { ...process.env, PORT: String(port) },
  stdio: "ignore",
});

let browser;
try {
  await waitForServer(`http://127.0.0.1:${port}/`);

  const executablePath = process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : undefined;

  browser = await chromium.launch({
    headless: true,
    executablePath: executablePath && fs.existsSync(executablePath) ? executablePath : undefined,
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(err.message));

  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle" });

  // Switch to Studio (dark) theme
  await page.click('button[data-theme-choice="studio"]');
  await page.waitForTimeout(150);

  const report = [];
  async function inspect(name) {
    await page.waitForTimeout(180);
    const metrics = await page.evaluate(() => {
      const vw = window.innerWidth;
      const docOverflow = document.documentElement.scrollWidth - vw;
      const header = document.querySelector(".picker-header");
      const headerRect = header ? header.getBoundingClientRect() : null;
      const headerOverflow = header ? header.scrollWidth - header.clientWidth : 0;
      const deck = document.querySelector(".library-deck");
      const deckRect = deck ? deck.getBoundingClientRect() : null;
      const deckOverflow = deck ? deck.scrollWidth - deck.clientWidth : 0;
      return {
        vw,
        docOverflow,
        headerHeight: headerRect ? Math.round(headerRect.height) : 0,
        headerOverflow,
        deckHeight: deckRect ? Math.round(deckRect.height) : 0,
        deckOverflow,
      };
    });
    const file = path.join(outDir, `${name}.png`);
    await page.screenshot({ path: file });
    report.push({ name, ...metrics, screenshot: file });
  }

  for (const mode of ["capture", "library", "compose", "merch"]) {
    await page.click(`button[data-mode="${mode}"]`);
    await inspect(`mobile-${mode}`);
  }
  await page.click('button[data-mode="capture"]');
  await page.click("#captureTabHistory");
  await inspect("mobile-history");
  await page.click("#createModeButton");
  await inspect("mobile-study");
  await page.click('button[data-mode="merch"]');

  // Open Merch Lightbox
  await page.click(".merch-stage >> nth=0");
  await page.waitForTimeout(250);
  await inspect("mobile-lightbox");
  await page.click("#closeLightboxButton");
  await page.waitForTimeout(150);

  // Add item & open Shopping Bag drawer
  await page.click(".merch-card .btn-primary >> nth=0");
  await page.waitForTimeout(150);
  await page.click("#headerBagButton");
  await page.waitForTimeout(250);
  await inspect("mobile-bag");
  await page.click("#closeBagDialogButton");
  await page.waitForTimeout(150);

  // Open Now Playing Stage visualizer
  await page.click("#openStageButton");
  await page.waitForTimeout(300);
  await inspect("mobile-stage");
  await page.click("#closeStageButton");
  await page.waitForTimeout(150);

  // Open Studio Settings panel
  await page.click("#headerSettingsButton");
  await page.waitForTimeout(250);
  await inspect("mobile-settings");

  console.log(JSON.stringify({ report, consoleErrors }, null, 2));
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}

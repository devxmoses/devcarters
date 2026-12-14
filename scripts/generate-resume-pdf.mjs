#!/usr/bin/env node
/**
 * Renders /resume to public/moses-oparah-resume.pdf using the print stylesheet.
 *
 * Usage: npm run build && npm run resume:pdf
 * Set CHROME_PATH to use a system Chrome instead of Playwright's bundled browser.
 * Set NEXT_PUBLIC_SITE_URL before building so the PDF footer shows your domain.
 */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { chromium } from "@playwright/test";

const PORT = process.env.RESUME_PORT ?? "3211";
const OUT = "public/moses-oparah-resume.pdf";
const base = `http://localhost:${PORT}`;

// Run Next directly (not via npx) in its own process group so the whole tree can be stopped.
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", PORT], {
  stdio: "ignore",
  detached: true,
});

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`${base}/resume`);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await sleep(500);
  }
  throw new Error("Server did not start. Did you run `npm run build`?");
}

try {
  await waitForServer();
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await browser.newPage();
  await page.goto(`${base}/resume`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: OUT, format: "A4", printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log(`Wrote ${OUT}`);
} finally {
  try {
    process.kill(-server.pid, "SIGTERM");
  } catch {
    server.kill("SIGTERM");
  }
}

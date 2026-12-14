import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/works",
  "/works/nuvita",
  "/works/omniledger",
  "/works/sensedoc",
  "/technical-support",
  "/software-engineering",
  "/about",
  "/business",
  "/contact",
  "/resume",
];

test.describe("every page", () => {
  for (const path of pages) {
    test(`${path} renders, has one h1 and passes axe (WCAG 2.2 AA)`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

      // Audit the settled page, not elements caught mid-animation.
      await page.emulateMedia({ reducedMotion: "reduce" });
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Moses Oparah/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /.+/);

      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});

test("light by default, even when the OS prefers dark", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(255, 255, 255)");
});

test("dark theme (opt-in) also passes colour-contrast checks", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle colour theme" }).click();
  for (const path of ["/", "/technical-support", "/contact"]) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    const axe = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
    expect(axe.violations.map((v) => v.nodes.map((n) => n.target).join(", "))).toEqual([]);
  }
});

test("hero tells a recruiter what, who and how to act", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "I offer IT and technical support, and build reliable software",
  );
  await expect(page.getByRole("link", { name: "View my work" })).toHaveAttribute("href", "/works");
  await expect(page.getByRole("link", { name: "Get in touch" }).first()).toHaveAttribute("href", "/contact");
  await expect(page.getByRole("link", { name: "Resume", exact: true }).first()).toHaveAttribute("href", "/resume");
  await expect(page.getByText("Open to new roles").first()).toBeVisible();
});

test("every resume PDF is downloadable", async ({ request }) => {
  for (const pdf of [
    "/moses-oparah-software-engineer-cv.pdf",
    "/moses-oparah-ai-engineer-cv.pdf",
    "/moses-oparah-technical-support-cv.pdf",
  ]) {
    const res = await request.get(pdf);
    expect(res.status(), pdf).toBe(200);
    expect(res.headers()["content-type"], pdf).toContain("application/pdf");
  }
});

test("custom 404 page", async ({ page }) => {
  const res = await page.goto("/this-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("reproduce");
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL("/");
});

test("unknown case study returns 404", async ({ page }) => {
  const res = await page.goto("/works/not-a-project");
  expect(res?.status()).toBe(404);
});

test("SEO endpoints", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/works/nuvita");
  expect(sitemap).toContain("/technical-support");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toBe("image/png");
  const projectOg = await request.get("/works/sensedoc/opengraph-image");
  expect(projectOg.status()).toBe(200);
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

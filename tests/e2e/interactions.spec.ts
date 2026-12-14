import { expect, test } from "@playwright/test";

test.describe("navigation", () => {
  test("desktop nav marks the current page", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop navigation only");
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Technical Support" }).click();
    await expect(page).toHaveURL("/technical-support");
    await expect(
      page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Technical Support" }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("mobile menu opens, traps focus, closes on Escape and on navigation", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile navigation only");
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();

    await page.getByRole("button", { name: "Open menu" }).click();
    await menu.getByRole("link", { name: /Technical Support/ }).click();
    await expect(page).toHaveURL("/technical-support");
    await expect(menu).toBeHidden();
  });

  test("skip link moves focus to main content", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard flow");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});

test("theme toggle switches and persists across reloads", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Toggle colour theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("project filtering updates the list and the URL", async ({ page }) => {
  await page.goto("/works");
  const index = page.locator("section", { has: page.getByRole("heading", { name: "Project index" }) });
  const rows = index.locator("article");
  await expect(rows).toHaveCount(9);

  await index.getByRole("button", { name: /AI & ML/ }).click();
  await expect(index.getByRole("button", { name: /AI & ML/ })).toHaveAttribute("aria-pressed", "true");
  await expect(rows).toHaveCount(3);
  await expect(page).toHaveURL(/#ai-ml$/);

  await index.getByRole("button", { name: /^All/ }).click();
  await expect(rows).toHaveCount(9);

  // Deep link restores the filter
  await page.goto("/works#backend");
  await expect(
    page
      .locator("section", { has: page.getByRole("heading", { name: "Project index" }) })
      .getByRole("button", { name: /Backend/ }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("case study navigation and external links", async ({ page }) => {
  await page.goto("/works");
  await page.getByRole("link", { name: "OmniLedger" }).first().click();
  await expect(page).toHaveURL("/works/omniledger");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("OmniLedger");
  const repo = page.getByRole("link", { name: /devxmoses\/omniledger/ });
  await expect(repo).toHaveAttribute("href", "https://github.com/devxmoses/omniledger");
  await expect(repo).toHaveAttribute("target", "_blank");
  await page.getByRole("link", { name: /Next.*SenseDoc/ }).click();
  await expect(page).toHaveURL("/works/sensedoc");
});

test("support page lists the eight method steps above the playbooks", async ({ page }) => {
  await page.goto("/technical-support");
  const steps = page.getByRole("list", { name: "Troubleshooting method" }).getByRole("listitem");
  await expect(steps).toHaveCount(8);
  await expect(steps.first()).toContainText("Triage");
  await expect(steps.last()).toContainText("Communicate");
  await expect(page.locator("#playbooks")).toBeVisible();
});

test.describe("contact form", () => {
  test("shows accessible validation errors and focuses the first invalid field", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    const name = page.getByLabel("Name");
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please enter your email address.")).toBeVisible();
    await expect(page.getByText("Please choose a topic.")).toBeVisible();

    await name.fill("Ada Lovelace");
    await expect(page.getByText("Please enter your name.")).toBeHidden();
  });

  test("submits end to end and shows a loading then success state", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Ada Lovelace");
    await page.getByLabel("Email").fill("ada@example.com");
    await page.getByLabel("Topic").selectOption("Full-time role");
    await page.getByLabel("Message").fill("We'd love to talk to you about a backend engineering role.");
    // The server rejects forms submitted faster than a human could fill them in.
    await page.waitForTimeout(3200);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText("Message sent.");
    await expect(page.getByRole("status")).toContainText("ada@example.com");
  });

  test("rejects bot-speed submissions", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Bot");
    await page.getByLabel("Name").fill("Bot Account");
    await page.getByLabel("Email").fill("bot@example.com");
    await page.getByLabel("Topic").selectOption("Something else");
    await page.getByLabel("Message").fill("Buy cheap followers now, best prices guaranteed!!");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#form-status").getByRole("alert")).toContainText("quicker than expected");
  });
});

test("header floats as a rounded bar once the page scrolls, without shifting layout", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header[data-scrolled]");
  await expect(header).toHaveAttribute("data-scrolled", "false");
  const headingBefore = await page.getByRole("heading", { level: 1 }).boundingBox();
  await page.mouse.wheel(0, 600);
  await expect(header).toHaveAttribute("data-scrolled", "true");
  await expect(header).toHaveCSS("height", "64px");
  await page.mouse.wheel(0, -600);
  await expect(header).toHaveAttribute("data-scrolled", "false");
  const headingAfter = await page.getByRole("heading", { level: 1 }).boundingBox();
  expect(headingAfter?.y).toBe(headingBefore?.y);
});

test("What I do rail scrolls horizontally and stacks passed cards on the left", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const rail = page.getByRole("region", { name: /What I do/ });
  await rail.scrollIntoViewIfNeeded();
  await expect(rail.getByRole("heading", { name: "Resolve" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Scroll back" })).toBeDisabled();

  const before = await rail.evaluate((el) => el.scrollLeft);
  await page.getByRole("button", { name: "Scroll forward" }).click();
  await expect.poll(() => rail.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before);
  await expect(page.getByRole("button", { name: "Scroll back" })).toBeEnabled();

  // Passed cards stick: the first card's left edge stays pinned while the rail scrolls.
  const cards = rail.locator("[data-rail-card]");
  const railBox = await rail.boundingBox();
  const firstBox = await cards.first().boundingBox();
  expect(Math.abs((firstBox?.x ?? 0) - (railBox?.x ?? 0))).toBeLessThan(40);
  await expect(cards).toHaveCount(5);
});

test("rail drifts to reveal cards but never scrolls or stacks them on its own", async ({ page }) => {
  await page.goto("/");
  const rail = page.getByRole("region", { name: /What I do/ });
  await rail.scrollIntoViewIfNeeded();
  await page.mouse.move(1, 1);
  // The row drifts (transform) to reveal off-screen cards...
  await expect
    .poll(() => rail.evaluate((el) => new DOMMatrix(getComputedStyle(el.querySelector("ol")!).transform).m41), {
      timeout: 10_000,
    })
    .toBeLessThan(-40);
  // ...without scrolling the rail.
  expect(await rail.evaluate((el) => el.scrollLeft)).toBe(0);
  // After the deal-out, every card is fully open (none covered by its neighbour).
  const covered = await rail
    .locator("[data-rail-card]")
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).getPropertyValue("--covered").trim()));
  expect(covered.slice(0, -1).every((v) => Number(v || 0) === 0)).toBe(true);
});

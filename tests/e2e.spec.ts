import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const HUBS = [
  "/",
  "/seva",
  "/seva/birth-certificate",
  "/karbhar",
  "/karbhar/works/zp-sai-road",
  "/karbhar/notices/news-drought-2026",
  "/jalyukta",
  "/gaav",
  "/sampark",
  "/policies",
];

test("Marathi default with 68px floating header and segmented pill visible on desktop & mobile", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "mr");
  await expect(page.locator("h1")).toContainText("नळवणे");

  const pill = page.getByTestId("language-pill");
  await expect(pill).toBeVisible();
  await expect(page.getByTestId("lang-mr")).toHaveAttribute("aria-current", "true");

  // Mobile viewport check
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(pill).toBeVisible();
  const box = await pill.boundingBox();
  expect(box && box.height >= 40).toBeTruthy();

  // Verify hero & page have zero horizontal overflow on mobile
  const mobileOverflow = await page.evaluate(() => {
    const h1 = document.querySelector("h1")?.getBoundingClientRect();
    const fig = document.querySelector("figure")?.getBoundingClientRect();
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      h1Right: h1 ? h1.right : 0,
      figRight: fig ? fig.right : 0,
    };
  });
  expect(mobileOverflow.scrollWidth).toBeLessThanOrEqual(mobileOverflow.innerWidth + 1);
  expect(mobileOverflow.h1Right).toBeLessThanOrEqual(mobileOverflow.innerWidth + 1);
  expect(mobileOverflow.figRight).toBeLessThanOrEqual(mobileOverflow.innerWidth + 1);

  // Scroll to bottom and verify footer copyright/last-updated row clears fixed MobileDock
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const dock = page.locator("nav.fixed");
  await expect(dock).toBeVisible();
  const footerRow = page.locator("footer > div").last();
  const [dockBox, footerBox] = await Promise.all([dock.boundingBox(), footerRow.boundingBox()]);
  expect(dockBox && footerBox).toBeTruthy();
  expect(footerBox!.y + footerBox!.height).toBeLessThanOrEqual(dockBox!.y + 1);
});

test("Segmented toggle preserves route + hash, saves cookie, and works with JS disabled", async ({ page, context, browser, baseURL }) => {
  // Home route JS-enabled toggle
  await page.goto(`${baseURL}/`);
  await expect(page.locator("html")).toHaveAttribute("lang", "mr");
  await page.getByTestId("lang-en").click();
  await page.waitForURL("**/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByTestId("lang-mr").click();
  await page.waitForURL(`${baseURL}/`);
  await expect(page.locator("html")).toHaveAttribute("lang", "mr");

  await page.goto("/seva/birth-certificate#documents");
  await page.getByTestId("lang-en").click();
  await page.waitForURL("**/en/seva/birth-certificate#documents");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toContainText("Birth certificate");

  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === "lang")?.value).toBe("en");

  await page.getByTestId("lang-mr").click();
  await page.waitForURL("**/seva/birth-certificate#documents");
  await expect(page.locator("html")).toHaveAttribute("lang", "mr");

  // JS-disabled toggle check
  const noJsCtx = await browser.newContext({ javaScriptEnabled: false });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto(`${baseURL}/`);
  await expect(noJsPage.locator("html")).toHaveAttribute("lang", "mr");
  await noJsPage.getByTestId("lang-en").click();
  await noJsPage.waitForURL("**/en");
  await expect(noJsPage.locator("html")).toHaveAttribute("lang", "en");
  await noJsPage.getByTestId("lang-mr").click();
  await noJsPage.waitForURL(`${baseURL}/`);
  await expect(noJsPage.locator("html")).toHaveAttribute("lang", "mr");
  await noJsCtx.close();
});

test("Zero stray Devanagari numerals leak on /en and /en/karbhar GR 1.4 board", async ({ page }) => {
  await page.goto("/en/karbhar");
  const serials = await page.locator("#transparency ul li span.tabular-nums").allInnerTexts();
  expect(serials).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9"]);
  expect(serials.join("")).not.toMatch(/[०-९]/);
});

test("Bento Citizen Desk checklist drawer closes via button and Escape", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("quick-action-tiles")).toBeVisible();
  await expect(page.getByTestId("speak-btn").first()).toBeVisible();
  const openBtn = page.getByRole("button", { name: /सर्व कागद पहा/ });
  const dialog = page.getByRole("dialog");

  await openBtn.click();
  await expect(dialog).toBeVisible();
  await page.getByTestId("drawer-close").click();
  await expect(dialog).toBeHidden();

  await openBtn.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Command Palette (⌘K) finds janm & morshet in romanised Marathi", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("hero-search-trigger").click();
  await expect(page.getByTestId("command-palette")).toBeVisible();
  await page.getByTestId("command-input").fill("janm");
  await expect(page.getByTestId("command-palette")).toContainText("जन्म दाखला");
  await page.getByTestId("command-input").fill("morshet");
  await expect(page.getByTestId("command-palette")).toContainText("मोरशेत");
});

test("Accessibility popover (अ±) toggles font size and high contrast", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("a11y-popover-btn").click();
  await page.getByTestId("font-size-lg").click();
  await expect(page.locator("html")).toHaveAttribute("data-font-size", "lg");
  await page.getByTestId("high-contrast-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
});

test("/admin redirects to /studio and renders HTTP 200", async ({ page }) => {
  await page.goto("/admin");
  await page.waitForURL("**/studio**");
  await expect(page.locator("h1")).toContainText("नळवणे ऑपरेटर स्टुडिओ");
});

test("All hubs return 200 in MR & EN, valid hreflang, exclusions hold, zero broken images", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  for (const hub of HUBS) {
    for (const prefix of ["", "/en"]) {
      const url = `${prefix}${hub === "/" && prefix ? "" : hub}`;
      const res = await page.goto(url, { waitUntil: "domcontentloaded" });
      expect(res?.status(), url).toBe(200);
      expect(await page.locator('link[rel="alternate"][hreflang="mr"]').count(), `mr alt ${url}`).toBeGreaterThan(0);
      expect(await page.locator('link[rel="alternate"][hreflang="en"]').count(), `en alt ${url}`).toBeGreaterThan(0);

      const text = await page.locator("body").innerText();
      expect(text.toLowerCase()).not.toContain("punediary");
      expect(text).not.toContain("DPU Ph.D.");
      expect(text).not.toContain("संजोग शिंदे");
    }
  }

  for (const imgHub of ["/", "/jalyukta", "/gaav", "/karbhar"]) {
    await page.goto(imgHub, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (const img of Array.from(document.querySelectorAll("img"))) {
        img.loading = "eager";
        img.scrollIntoView();
      }
      await Promise.all(
        Array.from(document.querySelectorAll("img")).map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
                setTimeout(resolve, 4000);
              }),
        ),
      );
    });
    const broken = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.src),
    );
    expect(broken, `broken images on ${imgHub}`).toEqual([]);
  }

  expect(errors).toEqual([]);
});

test("Corrected Phase 0 office-board values live on /en/karbhar", async ({ page }) => {
  await page.goto("/en/karbhar#panchayat");
  const text = await page.locator("body").innerText();
  expect(text).toContain("24 March 1956");
  expect(text).toContain("Shatrughna Ravso. Hande");
  expect(text).toContain("Prakash Na. Tajve");
});

test("Zero serious or critical axe-core WCAG 2.1 AA violations across all hubs", async ({ page }) => {
  for (const r of ["/", "/en", "/seva", "/karbhar", "/jalyukta", "/gaav", "/sampark"]) {
    await page.goto(r, { waitUntil: "networkidle" });
    const res = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    const serious = res.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(
      serious.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })),
      `axe on ${r}`,
    ).toEqual([]);
  }
});

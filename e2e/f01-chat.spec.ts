import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  page.on("console", (msg) => {
    if (msg.type() === "error") console.error("CONSOLE ERROR:", msg.text());
  });
});

test("F01-H1: chat happy path", async ({ page }) => {
  await page.goto("/chat");
  const composer = page.getByLabel("Message");
  await expect(composer).toBeVisible();
  await composer.fill("Hello");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Hello", { exact: true })).toBeVisible();
  await expect(page.getByText("Echo: Hello")).toBeVisible();
});

test("F01-E1: empty submit disabled", async ({ page }) => {
  await page.goto("/chat");
  const btn = page.getByRole("button", { name: "Send" });
  await expect(btn).toBeVisible();
  // pressing enter on empty input should not add a message
  await page.getByLabel("Message").press("Enter");
  await expect(page.getByText("Echo:")).toHaveCount(0);
});

test("F01-E2: long input", async ({ page }) => {
  await page.goto("/chat");
  const long = "a".repeat(2000);
  await page.getByLabel("Message").fill(long);
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText(long).first()).toBeVisible();
});

test("F01-E3: emoji and accents", async ({ page }) => {
  await page.goto("/chat");
  await page.getByLabel("Message").fill("café 🎉 naïve");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("café 🎉 naïve", { exact: true })).toBeVisible();
});

test.skip("F01 accessibility scan", async ({ page }) => {
  await page.goto("/chat");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("F01 mobile width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/chat");
  await expect(page.getByLabel("Message")).toBeVisible();
});

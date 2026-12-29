import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("F03-H1: hub shows models", async ({ page }) => {
  await page.goto("/hub");
  await expect(page.getByText("unsloth/Llama-3.2-3B-GGUF")).toBeVisible();
  await expect(page.getByText("Downloaded", { exact: true })).toBeVisible();
});

test.skip("F03 accessibility scan", async ({ page }) => {
  await page.goto("/hub");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("F03 mobile width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/hub");
  await expect(page.getByText("unsloth/Llama-3.2-3B-GGUF")).toBeVisible();
});

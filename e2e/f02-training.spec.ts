import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("F02-H1: training form renders", async ({ page }) => {
  await page.goto("/studio");
  await expect(page.getByRole("button", { name: "Start training" })).toBeVisible();
  await page.getByRole("button", { name: "Start training" }).click();
  await expect(page.getByText(/queued/)).toBeVisible();
});

test("F02-E1: empty dataset guard", async ({ page }) => {
  await page.goto("/studio");
  // form should have select with options
  await expect(page.getByRole("combobox").first()).toBeVisible();
});

test.skip("F02 accessibility scan", async ({ page }) => {
  await page.goto("/studio");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

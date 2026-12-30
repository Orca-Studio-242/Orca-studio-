import { test, expect } from "@playwright/test";

test("F02-H1: training form needs a dataset", async ({ page }) => {
  await page.goto("/studio");
  await expect(page.getByRole("button", { name: "Start training" })).toBeDisabled();
});

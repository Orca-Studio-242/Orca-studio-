import { test, expect } from "@playwright/test";

test("F01-H1: chat page renders", async ({ page }) => {
  await page.goto("/chat");
  await expect(page.getByLabel("Message")).toBeVisible();
});

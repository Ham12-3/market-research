import { test, expect } from "@playwright/test";

test.describe("App navigation (authenticated)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/signin");
    await page.getByRole("textbox", { name: /email/i }).fill("demo@premium-ai.com");
    await page.getByLabel(/password/i).fill("Demo123!");
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(page).toHaveURL(/\/app/);
  });

  test("Projects page loads", async ({ page }) => {
    await page.getByRole("link", { name: /projects/i }).click();
    await expect(page).toHaveURL(/\/app\/projects/);
    await expect(page.getByRole("heading", { name: /projects/i })).toBeVisible();
  });

  test("Findings page loads", async ({ page }) => {
    await page.getByRole("link", { name: /findings/i }).click();
    await expect(page).toHaveURL(/\/app\/findings/);
    await expect(page.getByRole("heading", { name: /findings/i })).toBeVisible();
  });

  test("Reports page loads", async ({ page }) => {
    await page.getByRole("link", { name: /reports/i }).click();
    await expect(page).toHaveURL(/\/app\/reports/);
    await expect(page.getByRole("heading", { name: /reports/i })).toBeVisible();
  });

  test("Sources page loads", async ({ page }) => {
    await page.getByRole("link", { name: /sources/i }).click();
    await expect(page).toHaveURL(/\/app\/sources/);
    await expect(page.getByRole("heading", { name: /sources/i })).toBeVisible();
  });
});

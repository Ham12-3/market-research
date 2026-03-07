import { test, expect } from "@playwright/test";

test.describe("Auth", () => {
  test("sign in page has form", async ({ page }) => {
    await page.goto("/signin");
    await expect(page.getByRole("textbox", { name: /email/i })).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole("button", { name: /sign in/i })).toBeVisible();
  });

  test("app redirects to signin when unauthenticated", async ({ page }) => {
    await page.goto("/app");
    await expect(page).toHaveURL(/\/signin/);
  });

  test("sign in with demo account and see dashboard", async ({ page }) => {
    await page.goto("/signin");
    await page.getByRole("textbox", { name: /email/i }).fill("demo@premium-ai.com");
    await page.getByLabel(/password/i).fill("Demo123!");
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(page).toHaveURL(/\/app/);
    await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();
  });
});

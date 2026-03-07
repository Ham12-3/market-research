import { test, expect } from "@playwright/test";

test.describe("Marketing site", () => {
  test("home page loads and shows hero", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Premium AI|Market Research/i);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("navigation links work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /services/i }).first().click();
    await expect(page).toHaveURL(/\/services/);
    await page.goto("/");
    await page.getByRole("link", { name: /contact/i }).first().click();
    await expect(page).toHaveURL(/\/contact/);
  });

  test("sign in link goes to signin", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /sign in/i }).first().click();
    await expect(page).toHaveURL(/\/signin/);
  });
});

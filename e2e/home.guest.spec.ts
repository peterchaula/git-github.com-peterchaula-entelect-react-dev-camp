import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState()
  // await page.getByRole("link", {name: "Continue as guest"}).click()
  // await page.waitForURL("/home")
});

test('has title', async ({ page }) => {
  // await expect(page).toHaveURL("/home")
  // await expect(page).toHaveTitle(/Product app/);
});

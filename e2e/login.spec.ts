import { test, expect } from '@playwright/test';
import { href } from 'react-router';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState("networkidle")
});

test('has title', async ({ page }) => {
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Login/);
});

test('has login button', async ({ page }) => {
  const loginBtn = page.getByRole("button", {name: "login"})

  await expect(loginBtn).toHaveText(/Login/)
});

test('links navigate to correct pages', async ({page}) => {
 const links = [
  {name: "Sign up", href: "/register", title: "Sign up"},
  {name: "Continue as guest", href: "/home", title: "Product app"},
 ];

 for (const {name, href, title} of links) {
    await page.waitForLoadState('domcontentloaded')
    await expect(page.getByRole("link", {name})).toBeVisible()
    await page.screenshot({path: name+"debug.png"})
    await page.getByRole("link", {name}).click();
    await expect(page).toHaveURL(href);
    await expect(page).toHaveTitle(title)
    await page.goBack();
 }
});

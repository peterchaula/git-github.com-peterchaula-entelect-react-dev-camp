import { test, expect } from '@playwright/test';
import { href } from 'react-router';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173/');
});

test('has title', async ({ page }) => {
  test.skip()
});

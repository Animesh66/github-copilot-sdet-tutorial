import { test, expect } from '@playwright/test';

test('the login page opens', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
});

import { test, expect } from '@playwright/test';

test('the login page opens', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
});

test('an unknown email shows an error', async ({ page }) => {
  await page.goto('/login');
  await page.getByPlaceholder('you@example.com').fill('nobody@example.com');
  await page.getByPlaceholder('Enter your password').fill('Welcome@123');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

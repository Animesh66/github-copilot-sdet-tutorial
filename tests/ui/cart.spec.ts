import { test, expect } from '@playwright/test';
import { newCustomer } from '../../test-data/customer';

test.describe('US-03 Shopping cart', () => {
  test.beforeEach(async ({ page, request }) => {
    const { name, email, password } = newCustomer();
    await request.post('http://localhost:3000/api/auth/register', { data: { name, email, password } });
    await page.goto('/login');
    await page.getByPlaceholder('you@example.com').fill(email);
    await page.getByPlaceholder('Enter your password').fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL('/');

    await page.goto('/shop');
    const card = page.locator('.card').filter({ hasText: 'Coffee Maker' });
    await card.getByRole('button', { name: 'Add to Cart' }).click();
    await page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();
  });

  test('the cart shows the product and the total', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Coffee Maker' })).toBeVisible();
    await expect(page.getByText('$99 each')).toBeVisible();
    await expect(page.getByText('Total', { exact: true }).locator('..')).toContainText('$99');
  });

  test('a higher quantity changes the total', async ({ page }) => {
    await page.getByRole('button', { name: '+' }).click();

    await expect(page.getByText('Total', { exact: true }).locator('..')).toContainText('$198');
  });

  test('the cart is empty after the last product is removed', async ({ page }) => {
    await page.getByRole('button', { name: 'Remove' }).click();

    await expect(page.getByRole('heading', { name: 'Your cart is empty' })).toBeVisible();
  });
});

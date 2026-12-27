import { test, expect } from '@playwright/test';
import { newCustomer } from '../../test-data/customer';

test('a customer buys a coffee maker', async ({ page, request }) => {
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
  await page.getByRole('button', { name: 'Proceed to Checkout' }).click();

  await page.getByPlaceholder('1234 5678 9012 3456').fill('4111111111111111');
  await page.getByPlaceholder('John Doe').fill(name);
  await page.getByPlaceholder('MM/YY').fill('12/30');
  await page.getByPlaceholder('123', { exact: true }).fill('123');
  await page.getByRole('button', { name: /Pay/ }).click();

  await expect(page.getByRole('heading', { name: 'Payment Successful!' })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: 'Coffee Maker (x1)' })).toBeVisible();
});

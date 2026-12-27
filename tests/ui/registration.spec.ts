import { test, expect } from '@playwright/test';
import { newCustomer } from '../../test-data/customer';

test('a new customer creates an account', async ({ page }) => {
  const customer = newCustomer();

  await page.goto('/register');
  await page.getByPlaceholder('John Doe').fill(customer.name);
  await page.getByPlaceholder('you@example.com').fill(customer.email);
  await page.getByLabel(customer.gender, { exact: true }).check();
  await page.locator('input[type="date"]').fill(customer.dateOfBirth);
  await page.getByPlaceholder('Create a strong password').fill(customer.password);
  await page.getByPlaceholder('Re-enter your password').fill(customer.password);
  await page.getByRole('button', { name: 'Create Account' }).click();

  await expect(page.getByText('Account created!')).toBeVisible();
  await expect(page).toHaveURL('/login');
});

test('two different passwords are refused', async ({ page }) => {
  const customer = newCustomer();

  await page.goto('/register');
  await page.getByPlaceholder('John Doe').fill(customer.name);
  await page.getByPlaceholder('you@example.com').fill(customer.email);
  await page.getByLabel(customer.gender, { exact: true }).check();
  await page.locator('input[type="date"]').fill(customer.dateOfBirth);
  await page.getByPlaceholder('Create a strong password').fill(customer.password);
  await page.getByPlaceholder('Re-enter your password').fill('Different@123');
  await page.getByRole('button', { name: 'Create Account' }).click();

  await expect(page.getByText('Passwords do not match')).toBeVisible();
});

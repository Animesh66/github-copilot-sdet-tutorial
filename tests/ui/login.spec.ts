import { test, expect } from '../../fixtures/test';

test.describe('US-01 Login', () => {
  test('a customer signs in with a correct password', async ({ page, loginPage, customer }) => {
    await loginPage.open();
    await loginPage.login(customer.email, customer.password);

    await expect(page).toHaveURL('/');
    await expect(page.getByRole('banner')).toContainText(customer.name);
  });

  test('a wrong password shows an error', async ({ page, loginPage, customer }) => {
    await loginPage.open();
    await loginPage.login(customer.email, 'WrongPassword1');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL('/login');
  });

  test('an unknown email shows the same error', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login('nobody@example.com', 'Welcome@123');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });
});

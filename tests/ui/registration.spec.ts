import { test, expect } from '../../fixtures/test';
import { newCustomer } from '../../test-data/customer';

test.describe('US-02 Registration', () => {
  test('a new customer creates an account', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.register(newCustomer());

    await expect(page.getByText('Account created!')).toBeVisible();
    await expect(page).toHaveURL('/login');
  });

  test('two different passwords are refused', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.register(newCustomer(), 'Different@123');

    await expect(page.getByText('Passwords do not match')).toBeVisible();
  });

  test('an email can be used only once', async ({ page, registerPage, customer }) => {
    await registerPage.open();
    await registerPage.register(newCustomer({ email: customer.email }));

    await expect(page.getByText('User already exists')).toBeVisible();
  });
});

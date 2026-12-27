import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../test-data/customer';

export class RegisterPage {
  readonly createAccountButton: Locator;

  constructor(private readonly page: Page) {
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
  }

  async open() {
    await this.page.goto('/register');
  }

  async register(customer: Customer, repeatedPassword = customer.password) {
    await this.page.getByPlaceholder('John Doe').fill(customer.name);
    await this.page.getByPlaceholder('you@example.com').fill(customer.email);
    await this.page.getByLabel(customer.gender, { exact: true }).check();
    await this.page.locator('input[type="date"]').fill(customer.dateOfBirth);
    await this.page.getByPlaceholder('Create a strong password').fill(customer.password);
    await this.page.getByPlaceholder('Re-enter your password').fill(repeatedPassword);
    await this.createAccountButton.click();
  }
}

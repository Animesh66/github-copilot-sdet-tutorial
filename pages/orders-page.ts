import type { Locator, Page } from '@playwright/test';

export class OrdersPage {
  readonly orders: Locator;
  readonly cancelButton: Locator;

  constructor(private readonly page: Page) {
    this.orders = page.locator('.card').filter({ has: page.getByRole('heading', { name: /^Order #/ }) });
    this.cancelButton = page.getByRole('button', { name: 'Cancel Order' });
  }

  async open() {
    await this.page.goto('/my-account');
    await this.page.getByRole('button', { name: /Orders/ }).click();
  }

  // The shop asks in a browser dialog. Gives back the question, so that the test can check it.
  async cancelOrder(answer: 'yes' | 'no') {
    const question = this.page.waitForEvent('dialog').then(async (dialog) => {
      await (answer === 'yes' ? dialog.accept() : dialog.dismiss());
      return dialog.message();
    });
    await this.cancelButton.click();
    return question;
  }
}

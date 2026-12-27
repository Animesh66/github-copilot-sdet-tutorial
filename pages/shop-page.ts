import type { Locator, Page } from '@playwright/test';

export class ShopPage {
  readonly addToCartButtons: Locator;

  constructor(private readonly page: Page) {
    this.addToCartButtons = page.getByRole('button', { name: 'Add to Cart' });
  }

  async open() {
    await this.page.goto('/shop');
  }

  async chooseCategory(category: string) {
    await this.page.getByRole('button', { name: category, exact: true }).click();
  }

  async addToCart(product: string) {
    const card = this.page.locator('.card').filter({ hasText: product });
    await card.getByRole('button', { name: 'Add to Cart' }).click();
  }
}

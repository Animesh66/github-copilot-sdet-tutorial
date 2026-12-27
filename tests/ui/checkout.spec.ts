import { test, expect } from '../../fixtures/test';
import { testCard } from '../../test-data/card';

test.describe('US-04 Checkout', () => {
  test.beforeEach(async ({ shopPage, cartPage, session }) => {
    await shopPage.open();
    await shopPage.addToCart('Coffee Maker');
    await cartPage.open();
    await cartPage.checkoutButton.click();
  });

  test('a customer pays with a valid card', async ({ page, checkoutPage }) => {
    await checkoutPage.pay(testCard());

    await expect(page.getByRole('heading', { name: 'Payment Successful!' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Coffee Maker (x1)' })).toBeVisible();
  });

  test('an expired card is refused', async ({ page, checkoutPage }) => {
    await checkoutPage.pay(testCard({ expiry: '01/20' }));

    await expect(page.getByText('Card has expired')).toBeVisible();
  });
});

import { test, expect } from '../../fixtures/test';

test.describe('US-03 Shopping cart', () => {
  test.beforeEach(async ({ shopPage, cartPage, session }) => {
    await shopPage.open();
    await shopPage.addToCart('Coffee Maker');
    await cartPage.open();
  });

  test('the cart shows the product and the total', async ({ cartPage }) => {
    await expect(cartPage.item('Coffee Maker')).toContainText('$99 each');
    await expect(cartPage.total).toContainText('$99');
  });

  test('a higher quantity changes the total', async ({ cartPage }) => {
    await cartPage.increase('Coffee Maker');

    await expect(cartPage.total).toContainText('$198');
  });

  test('the cart is empty after the last product is removed', async ({ page, cartPage }) => {
    await cartPage.remove('Coffee Maker');

    await expect(page.getByRole('heading', { name: 'Your cart is empty' })).toBeVisible();
  });
});

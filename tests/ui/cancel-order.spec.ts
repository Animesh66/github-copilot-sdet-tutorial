import { test, expect } from '../../fixtures/test';

test.describe('US-05 Cancel an order', () => {
  test.beforeEach(async ({ api, session, ordersPage }) => {
    await api.createOrder(session);
    await ordersPage.open();
  });

  test('a customer cancels a new order', async ({ page, ordersPage }) => {
    await ordersPage.cancelOrder('yes');

    await expect(page.getByText('Order cancelled successfully')).toBeVisible();
    await expect(ordersPage.orders).toContainText('cancelled');
    await expect(ordersPage.cancelButton).toBeHidden();
  });

  test('the order stays when the customer says no', async ({ ordersPage }) => {
    const question = await ordersPage.cancelOrder('no');
    expect(question).toBe('Are you sure you want to cancel this order?');

    await ordersPage.open();
    await expect(ordersPage.orders).toContainText('new');
    await expect(ordersPage.cancelButton).toBeVisible();
  });
});

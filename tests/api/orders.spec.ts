import { test, expect } from '../../fixtures/test';

test.describe('orders', () => {
  const order = {
    items: [{ productId: 'test', productName: 'Coffee Maker', quantity: 2, productPrice: 99 }],
    total: 198,
    paymentMethod: 'VISA',
  };

  test('a signed-in customer places an order', async ({ request, api, customer }) => {
    const { token } = await api.login(customer);

    const response = await request.post('orders', { headers: { Authorization: `Bearer ${token}` }, data: order });

    expect(response.status()).toBe(201);
    expect((await response.json()).order).toMatchObject({ total: 198, status: 'new' });
  });

  test('an order without a token is refused', async ({ request }) => {
    const response = await request.post('orders', { data: order });

    expect(response.status()).toBe(401);
  });

  test('an order without products is refused', async ({ request, api, customer }) => {
    const { token } = await api.login(customer);

    const response = await request.post('orders', {
      headers: { Authorization: `Bearer ${token}` },
      data: { ...order, items: [] },
    });

    expect(response.status()).toBe(400);
    expect(await response.json()).toEqual({ message: 'Invalid order data' });
  });
});

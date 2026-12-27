import { test, expect } from '../../fixtures/test';

test.describe('METHOD /path', () => {
  test('what a good request does', async ({ request, api, customer }) => {
    const { token } = await api.login(customer);

    const response = await request.get('path', { headers: { Authorization: `Bearer ${token}` } });

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({});
  });

  test('a request without a token is refused', async ({ request }) => {
    const response = await request.get('path');

    expect(response.status()).toBe(401);
  });
});

import { test, expect } from '@playwright/test';

test.describe('GET /products', () => {
  test('returns products with a name, a price and a category', async ({ request }) => {
    const response = await request.get('products');

    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(products.length).toBeGreaterThan(0);
    for (const product of products) {
      expect(product).toMatchObject({
        name: expect.any(String),
        price: expect.any(Number),
        category: expect.any(String),
      });
      expect(product.price).toBeGreaterThan(0);
    }
  });
});

test.describe('GET /products/:id', () => {
  test('an unknown product is not found', async ({ request }) => {
    const response = await request.get('products/000000000000000000000000');

    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({ message: 'Product not found' });
  });
});

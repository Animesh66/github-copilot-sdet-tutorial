import { test, expect } from '@playwright/test';
import { newCustomer } from '../../test-data/customer';

test.describe('POST /auth/login', () => {
  test('returns a token for a correct password', async ({ request }) => {
    const { name, email, password } = newCustomer();
    await request.post('auth/register', { data: { name, email, password } });

    const response = await request.post('auth/login', { data: { email, password } });

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ token: expect.any(String), user: { name, email } });
  });

  test('refuses a wrong password', async ({ request }) => {
    const { name, email, password } = newCustomer();
    await request.post('auth/register', { data: { name, email, password } });

    const response = await request.post('auth/login', { data: { email, password: 'WrongPassword1' } });

    expect(response.status()).toBe(400);
    expect(await response.json()).toEqual({ message: 'Invalid credentials' });
  });
});

import { test as base } from '@playwright/test';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { LoginPage } from '../pages/login-page';
import { OrdersPage } from '../pages/orders-page';
import { RegisterPage } from '../pages/register-page';
import { ShopPage } from '../pages/shop-page';
import type { Customer } from '../test-data/customer';
import { ShopApi, type Session } from './shop-api';

type Fixtures = {
  api: ShopApi;
  customer: Customer;
  session: Session;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loginPage: LoginPage;
  ordersPage: OrdersPage;
  registerPage: RegisterPage;
  shopPage: ShopPage;
};

export const test = base.extend<Fixtures>({
  api: async ({ request }, use) => use(new ShopApi(request)),
  // A new customer for every test, so that tests never share data
  customer: async ({ api }, use) => use(await api.register()),
  // Signs the customer in through the API, so that the test can start on any page
  session: async ({ api, customer, page }, use) => {
    const session = await api.login(customer);
    await page.addInitScript(({ token, user }) => {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }, session);
    await use(session);
  },
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  ordersPage: async ({ page }, use) => use(new OrdersPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  shopPage: async ({ page }, use) => use(new ShopPage(page)),
});

export { expect } from '@playwright/test';

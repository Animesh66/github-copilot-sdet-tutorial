import { test as base } from '@playwright/test';
import type { Customer } from '../test-data/customer';
import { ShopApi } from './shop-api';

type Fixtures = {
  api: ShopApi;
  customer: Customer;
};

export const test = base.extend<Fixtures>({
  api: async ({ request }, use) => use(new ShopApi(request)),
  // A new customer for every test, so that tests never share data
  customer: async ({ api }, use) => use(await api.register()),
});

export { expect } from '@playwright/test';

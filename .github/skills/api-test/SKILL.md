---
name: api-test
description: Write Playwright API tests for an endpoint of the demo shop. Use it when the user asks for API tests or names an endpoint such as POST /orders.
argument-hint: Method and path of the endpoint
---

# API test for an endpoint

1. Send one real request to the endpoint and look at the answer. Do not guess the fields.
2. Start from the template: [api-test.template.ts](./templates/api-test.template.ts). Save the new file as `tests/api/<name>.spec.ts`.
3. Write these cases: a good request, no token (if the endpoint needs one), and wrong or missing data.
4. Create a new customer for every test with `newCustomer()` from `test-data/customer.ts`.
5. Run the check script, which is in the folder of this skill:

   ```bash
   node .github/skills/api-test/scripts/check-api-test.mjs tests/api/<name>.spec.ts
   ```

6. Fix every problem that the script reports. Then run the tests.

---
name: UI tests
description: Rules for Playwright UI tests
applyTo: "tests/ui/**/*.spec.ts"
---

- Import `test` and `expect` from `fixtures/test`, not from `@playwright/test`.
- Name the `describe` block after the user story, for example `US-01 Login`.
- A test title says what the customer can do or sees, in plain English.
- Use the page objects from the fixtures. Do not create them with `new` in a test.
- If a test needs a signed-in customer, use the `session` fixture. Only the login tests sign in through the page.
- Keep assertions in the test, not in the page object.

---
name: UI tests
description: Rules for Playwright UI tests
applyTo: "tests/ui/**/*.spec.ts"
---

- Name the `describe` block after the user story, for example `US-01 Login`.
- A test title says what the customer can do or sees, in plain English.
- Separate the actions and the assertions with an empty line.
- If a test needs a signed-in customer, create one with `newCustomer()` and the API. Never use a shared account.

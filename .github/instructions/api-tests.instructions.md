---
name: API tests
description: Rules for Playwright API tests
applyTo: "tests/api/**/*.spec.ts"
---

- Use the `request` fixture. Do not open a browser page.
- Check the status code first, then the body.
- Test one good request and the important bad requests: no token, wrong data, missing data.
- Check only the fields that matter with `toMatchObject`.

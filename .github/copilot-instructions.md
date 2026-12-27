# Test project for the demo shop

This project tests a web shop with Playwright and TypeScript.

- The shop runs on http://localhost:5173, its API on http://localhost:3000/api.
- UI tests are in `tests/ui`, API tests are in `tests/api`.
- Page objects are in `pages`, fixtures in `fixtures/test.ts`, test data in `test-data`.
- User stories are in `docs/stories`, test plans are in `specs`.

## Rules for every change

- Find elements like a user does: role, label, placeholder or text. Use CSS only if nothing else works.
- Never use `page.waitForTimeout`. Use web assertions such as `await expect(locator).toBeVisible()`.
- Every test creates its own data and can run alone.
- Never change or remove an assertion only to make a test pass.
- Never write passwords or tokens of real people into a file.
- After a change, run `npm run check`, then only the tests you changed.

## Commands

- `npm run check`: type check
- `npx playwright test tests/ui/login.spec.ts`: one file
- `npm test`: all tests

---
name: Page objects
description: Rules for page object classes
applyTo: "pages/**/*.ts"
---

- One class for one page. The file name is in kebab case and ends with `-page.ts`.
- Locators are `readonly` fields and are created in the constructor.
- A method is one action of the customer, for example `login` or `addToCart`.
- No assertions and no test data in a page object.
- Add the page object as a fixture in `fixtures/test.ts`.

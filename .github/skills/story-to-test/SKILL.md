---
name: story-to-test
description: Turn a user story into Playwright UI tests. Use it when the user asks for tests for a story from docs/stories, or for test scenarios of a new feature.
argument-hint: Path of the user story
---

# From user story to tests

1. Read the user story and its acceptance criteria.
2. List the scenarios in a table: number, title, type (happy, negative, edge) and the acceptance criterion it covers.
3. If a criterion is not clear, ask. Do not guess.
4. Look for page objects and fixtures that already exist, and use them.
5. Write one test for every scenario in `tests/ui/<story>.spec.ts`.
6. Run only the new file.
7. For every test, answer: what would have to break in the shop, so that this test gets red? If you have no answer, the assertion is too weak. Improve it.

At the end, show the table again with the result of every test.

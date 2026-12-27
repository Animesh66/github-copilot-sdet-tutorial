---
name: fix-flaky-test
description: Find the cause of a failing or flaky Playwright test and repair it. Use it when a test is red, or sometimes red and sometimes green.
argument-hint: Path of the test file
---

# Repair a failing or flaky test

1. Run the test alone. If it passes, run it 10 times: `npx playwright test <file> --repeat-each=10`.
2. Read the error message and `error-context.md` in the folder `test-results`.
3. Write down three possible causes. For each one, say how to prove it.
4. Prove the cause before you change something.
5. Decide: is it the test, the test data, or the shop?
   - The shop is wrong: stop, change nothing, and describe the bug.
   - The test or its data is wrong: make the smallest change that repairs it.
6. Run the test 10 times again.

Not allowed: `waitForTimeout`, `test.skip`, `test.fixme`, a longer timeout, more retries, or a weaker assertion.

At the end, report the cause, the proof, the change, and the result of the 10 runs.

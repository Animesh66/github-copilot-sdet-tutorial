// Checks an API test file: node check-api-test.mjs tests/api/orders.spec.ts
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('Please give the path of a test file.');
  process.exit(2);
}

const code = readFileSync(file, 'utf8');
const tests = code.split(/^\s*test\(/m).slice(1);
const problems = [];

if (tests.length < 2) problems.push('Only one test. Add at least one bad request.');
if (/\bpage\b/.test(code)) problems.push('An API test must not use a browser page.');
if (/Bearer ey/.test(code)) problems.push('There is a real token in the file.');
for (const test of tests) {
  const title = test.match(/['"`](.+?)['"`]/)?.[1];
  if (!test.includes('.status()')) problems.push(`"${title}" does not check the status code.`);
}

if (problems.length) {
  console.error(`${file}: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}
console.log(`${file}: ${tests.length} tests, no problems`);

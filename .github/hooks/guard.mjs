// Runs before every tool of the agent. It gets the tool call as JSON and can say no.
import { readFileSync } from 'node:fs';

const { toolName, toolArgs } = JSON.parse(readFileSync(0, 'utf8'));
const args = typeof toolArgs === 'string' ? parse(toolArgs) : (toolArgs ?? {});

const commands = [
  [/\bgit\s+push\b/, 'A human pushes the code, not the agent.'],
  [/\brm\s+-\w*r/, 'Deleting folders is not allowed.'],
  [/\bgit\s+(reset\s+--hard|clean)\b/, 'This would delete work that is not saved.'],
];
const code = [
  [/waitForTimeout/, 'No fixed waits. Use a web assertion such as toBeVisible().'],
  [/\btest\.(skip|fixme|only)\b/, 'Do not skip tests. Repair the test or report the bug.'],
];

if (toolName === 'bash' || toolName === 'powershell') check(String(args.command ?? ''), commands);
if (['edit', 'create', 'apply_patch', 'str_replace_editor'].includes(toolName)) check(newText(args), code);
console.log('{}');

function check(text, rules) {
  for (const [pattern, reason] of rules) {
    if (!pattern.test(text)) continue;
    console.log(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: reason }));
    process.exit(0);
  }
}

// Only the new text counts. An agent must be able to remove a bad line.
function newText(value) {
  if (typeof value === 'string') return value.split('\n').filter((line) => !line.startsWith('-')).join('\n');
  return Object.entries(value)
    .filter(([name]) => !/^(old|path)/i.test(name))
    .map(([, part]) => newText(String(part)))
    .join('\n');
}

function parse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

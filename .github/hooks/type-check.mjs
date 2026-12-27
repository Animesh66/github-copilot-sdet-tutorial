// Runs after every tool. After a change in a TypeScript file it tells the agent about type errors.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const { toolName, toolArgs } = JSON.parse(readFileSync(0, 'utf8'));
const changed = ['edit', 'create', 'apply_patch', 'str_replace_editor'].includes(toolName);

if (changed && /\.ts\b/.test(JSON.stringify(toolArgs))) {
  const result = spawnSync('npx tsc --noEmit', { shell: true, encoding: 'utf8' });
  if (result.status !== 0) {
    console.log(JSON.stringify({ additionalContext: `Type errors after your change:\n${result.stdout}` }));
    process.exit(0);
  }
}
console.log('{}');

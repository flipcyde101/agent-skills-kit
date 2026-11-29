#!/usr/bin/env node
// agent-skills-kit --list | show <skill> | path <skill>
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills');
const skills = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const describe = (name) => {
  const text = readFileSync(join(root, name, 'SKILL.md'), 'utf8');
  return (text.match(/^description:\s*"?(.*?)"?\s*$/m) || [])[1] || '';
};
const [cmd, name] = process.argv.slice(2);
if (!cmd || cmd === '--help' || cmd === '-h' || cmd === '--list') {
  console.log('Usage: agent-skills-kit --list\n       agent-skills-kit show <skill>\n       agent-skills-kit path <skill>\n\nSkills:');
  const width = Math.max(...skills.map((s) => s.length));
  for (const s of skills) console.log(`  ${s.padEnd(width)}  ${describe(s).split('. ')[0].slice(0, 110)}`);
  process.exit(cmd ? 0 : 1);
}
if ((cmd === 'show' || cmd === 'path') && name && existsSync(join(root, name, 'SKILL.md'))) {
  console.log(cmd === 'path' ? join(root, name) : readFileSync(join(root, name, 'SKILL.md'), 'utf8'));
  process.exit(0);
}
console.error(name ? `Unknown skill: ${name}` : `Unknown command: ${cmd}`);
process.exit(1);

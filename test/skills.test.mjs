// Structural checks for every skill: frontmatter, matching name, a usable description and no em dashes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..', 'skills');
const skills = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

test('the kit has skills', () => assert.ok(skills.length > 0));

for (const name of skills) {
  test(`${name}: SKILL.md frontmatter is valid`, () => {
    const text = readFileSync(join(root, name, 'SKILL.md'), 'utf8').replace(/\r\n/g, '\n');
    const match = text.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(match, 'SKILL.md starts with a frontmatter block');
    const fields = Object.fromEntries(match[1].split('\n').map((line) => line.match(/^([a-z-]+):\s*(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^"|"$/g, '')]));
    assert.equal(fields.name, name, 'frontmatter name matches the folder');
    assert.ok((fields.description || '').length >= 20, 'description is present');
    assert.ok(!text.includes('—'), 'no em dashes');
  });
}

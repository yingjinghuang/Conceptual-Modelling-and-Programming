import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderAll } from '../templates/site.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJSON = p => JSON.parse(readFileSync(join(root, p), 'utf8'));
const site = readJSON('config/site.json');
const term = readJSON('config/' + site.currentSemester + '.json');
const fragments = {};
for (const key of ['getting-started', 'assessment', ...term.weeks.map(w => 'week' + w.number)]) {
  const file = join(root, 'content', term.semester, key + '.html');
  if (existsSync(file)) fragments[key] = readFileSync(file, 'utf8');
}
const pages = renderAll(site, term, fragments);
for (const [path, content] of Object.entries(pages)) {
  const target = join(root, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content, 'utf8');
}
console.log('Generated ' + Object.keys(pages).length + ' pages for ' + term.semester + '. Archived semester files are unchanged.');

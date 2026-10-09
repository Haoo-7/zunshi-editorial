import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

const source = '/Users/haoo/zunshi-website';
const target = resolve(import.meta.dirname, '../original-manifest.json');
const ignored = new Set(['.git', 'node_modules', '.astro', 'dist']);
async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = {};
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (ignored.has(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) Object.assign(result, await collect(path));
    if (entry.isFile()) {
      result[relative(source, path)] = createHash('sha256').update(await readFile(path)).digest('hex');
    }
  }
  return result;
}
const current = await collect(source);
if (process.argv.includes('--capture')) {
  await writeFile(target, JSON.stringify(current, null, 2) + '\n');
  console.log(`Captured ${Object.keys(current).length} source files.`);
} else {
  const previous = JSON.parse(await readFile(target, 'utf8'));
  const changed = [...new Set([...Object.keys(previous), ...Object.keys(current)])]
    .filter((key) => previous[key] !== current[key]);
  console.log(changed.length ? { changed } : `Verified: ${Object.keys(current).length} original files unchanged.`);
  if (changed.length) process.exitCode = 1;
}

import { readdir, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// These sites publish HTML documentation, not internal Markdown/CSV reports.
// The existing public folder-template download is intentionally permitted.
export function isPrivateArtifact(relativePath) {
  const name = relativePath.replaceAll('\\', '/').toLowerCase();
  const parts = name.split('/');
  if (parts.some(part => ['.git', 'marketing', 'operations', 'private', 'internal'].includes(part))) return true;
  if (parts.some(part => /^\.env(?:\.|$)/.test(part))) return true;
  if (/\.(?:md|markdown|csv|tsv|log|sql|sqlite|sqlite3|db|bak|bundle|patch|docx?|xlsx?|7z|rar)$/.test(name)) return true;
  if (name.endsWith('.zip') && name !== 'downloads/folder-structure-template.zip') return true;
  return /(?:^|\/)(?:seo[-_]|geo[-_]|deployment[-_]|analytics|acquisition|gumroad_bundle).*\.json$/.test(name);
}

async function scan(root, directory = root) {
  const problems = [];
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) { if (error.code === 'ENOENT' && directory === root) return []; throw error; }
  for (const entry of entries) {
    const filename = path.join(directory, entry.name);
    const relative = path.relative(root, filename);
    const stat = await lstat(filename);
    if (stat.isSymbolicLink() || isPrivateArtifact(relative)) problems.push(relative);
    else if (stat.isDirectory()) problems.push(...await scan(root, filename));
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const repository = fileURLToPath(new URL('../', import.meta.url));
  const roots = process.argv.slice(2);
  const selected = roots.length ? roots : ['public', 'docs', 'dist'];
  if (selected.some(root => !['public', 'docs', 'dist'].includes(root))) throw new Error('Only website output roots may be checked.');
  const problems = [];
  for (const root of selected) {
    for (const filename of await scan(path.join(repository, root))) problems.push(`${root}/${filename}`);
  }
  if (problems.length) {
    console.error('Publication blocked: move internal materials to private storage before deploying.');
    console.error(problems.join('\n'));
    process.exitCode = 1;
  } else console.log(`Public artifact check passed: ${selected.join(', ')}.`);
}

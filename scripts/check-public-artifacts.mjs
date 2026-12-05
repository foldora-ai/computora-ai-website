import { createHash } from 'node:crypto';
import { readdir, lstat, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Reviewed downloadable material is allowed by exact content, not just its name.
export const reviewedPublicFiles = Object.freeze({
  'downloads/folder-structure-template.zip': '6f50aecf16d82913e1ce1c0c447d7520a7a10e892781ebfe4146f2d29bdea8c9',
});

function normalized(relativePath) {
  return relativePath.replaceAll('\\', '/').toLowerCase();
}

export function isPrivateArtifact(relativePath) {
  const name = normalized(relativePath);
  const parts = name.split('/');
  if (parts.some(part => ['.git', 'marketing', 'operations', 'private', 'internal',
    'analytics-exports', 'business-documents', 'submission-drafts'].includes(part))) return true;
  if (parts.some(part => /^\.env(?:\.|$)/.test(part))) return true;
  if (/\.(?:md|markdown|csv|tsv|log|sql|sqlite|sqlite3|db|bak|bundle|patch|docx?|xlsx?|zip|7z|rar|py|pyc|pyo|pyd)$/.test(name)) return true;
  return /(?:^|\/)(?:seo[-_]|geo[-_]|deployment[-_]|analytics(?=[-_.]|$)|acquisition(?=[-_.]|$)|gumroad[_-]bundle|keyword[_ -]research|competitor[_ -](?:research|analysis)|(?:marketing|business)[_ -](?:plan|strategy|research)|(?:internal|private)[_ -](?:report|notes|draft)|(?:sales|revenue|conversion)[_ -](?:report|export|data)|submission[_ -](?:draft|tracker)).*\.(?:json|txt|html|pdf)$/.test(name);
}

export function isReviewedPublicContent(relativePath, sha256) {
  return reviewedPublicFiles[normalized(relativePath)] === sha256;
}

async function scan(root, directory = root) {
  const problems = [];
  let stat;
  try { stat = await lstat(directory); }
  catch (error) { if (error.code === 'ENOENT' && directory === root) return []; throw error; }
  if (stat.isSymbolicLink() || !stat.isDirectory()) return [path.relative(root, directory) || '.'];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    const relative = path.relative(root, filename);
    const info = await lstat(filename);
    if (info.isSymbolicLink()) problems.push(relative);
    else if (info.isDirectory()) {
      if (isPrivateArtifact(relative)) problems.push(relative);
      else problems.push(...await scan(root, filename));
    } else if (!info.isFile()) problems.push(relative);
    else if (Object.hasOwn(reviewedPublicFiles, normalized(relative))) {
      const sha256 = createHash('sha256').update(await readFile(filename)).digest('hex');
      if (!isReviewedPublicContent(relative, sha256)) problems.push(relative);
    } else if (isPrivateArtifact(relative)) problems.push(relative);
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
    console.error('Publication blocked: keep internal materials in private storage and review changed downloads before deploying.');
    console.error(problems.join('\n'));
    process.exitCode = 1;
  } else console.log(`Public artifact check passed: ${selected.join(', ')}.`);
}

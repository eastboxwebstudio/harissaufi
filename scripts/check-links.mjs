import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(DIST);

const idsByFile = new Map();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  idsByFile.set(file, ids);
}

function fileForUrl(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (clean === '/' || clean === '') return path.join(DIST, 'index.html');
  const candidate = path.join(DIST, clean);
  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory())
    return path.join(candidate, 'index.html');
  if (fs.existsSync(candidate + '.html')) return candidate + '.html';
  if (fs.existsSync(candidate)) return candidate;
  return null;
}

const problems = [];
let checked = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const pageName = path.relative(DIST, file).replace(/\\/g, '/');

  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (/^(https?:|mailto:|tel:|#)/.test(href)) {
      if (href.startsWith('#')) {
        const id = href.slice(1);
        if (id && !idsByFile.get(file).has(id)) problems.push(`${pageName}: missing anchor ${href}`);
      }
      continue;
    }
    checked++;
    const [target, hash] = href.split('#');
    const targetFile = fileForUrl(target);
    if (!targetFile) {
      problems.push(`${pageName}: broken link ${href}`);
      continue;
    }
    if (hash) {
      const ids = idsByFile.get(targetFile);
      if (ids && !ids.has(hash)) problems.push(`${pageName}: missing anchor ${href}`);
    }
  }
}

console.log(`Checked ${checked} internal links across ${htmlFiles.length} pages.`);
console.log(problems.length ? problems.join('\n') : 'No broken links or anchors found.');

#!/usr/bin/env node
// Builds the site, then walks every generated page for internal <a href>
// links and confirms each one resolves to a real page in dist/ (or is
// listed in scripts/legacy-paths.txt as a known not-yet-built page).
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const distDir = path.join(root, 'dist');

console.log('Building…');
execSync('npm run build', { cwd: root, stdio: 'inherit' });

const legacyPath = path.join(root, 'scripts', 'legacy-paths.txt');
const legacy = new Set(
  existsSync(legacyPath)
    ? readFileSync(legacyPath, 'utf8')
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith('#'))
    : []
);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

function pageExists(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (clean === '/') return existsSync(path.join(distDir, 'index.html'));
  const trimmed = clean.replace(/^\/|\/$/g, '');
  return (
    existsSync(path.join(distDir, trimmed, 'index.html')) ||
    existsSync(path.join(distDir, `${trimmed}.html`)) ||
    existsSync(path.join(distDir, clean.replace(/^\//, ''))) // non-html assets: sitemap.xml, /_astro/*.css, etc.
  );
}

const htmlFiles = walk(distDir);
let brokenCount = 0;
const seen = new Set();

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const hrefs = [...html.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith('//')) continue; // protocol-relative external
    const key = href;
    if (seen.has(key)) continue;
    seen.add(key);
    if (legacy.has(href.split('#')[0])) continue;
    if (!pageExists(href)) {
      console.error(`Broken internal link: ${href}  (found in ${path.relative(distDir, file)})`);
      brokenCount++;
    }
  }
}

if (brokenCount > 0) {
  console.error(`\n${brokenCount} broken internal link(s). Fix the link or add it to scripts/legacy-paths.txt.`);
  process.exit(1);
}

console.log(`\nOK — ${htmlFiles.length} pages built, ${seen.size} unique internal links checked, none broken.`);

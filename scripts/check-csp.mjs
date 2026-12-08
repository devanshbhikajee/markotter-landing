// Fails the build if an inline script in dist/ isn't allowed by the CSP hashes in vercel.json.
// JSON-LD blocks are data, not script, so the CSP doesn't apply to them and they are skipped.
// Edit the inline device check in src/pages/index.astro and this tells you the new hash to paste in.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const policies = config.headers.flatMap((rule) => rule.headers.filter((h) => h.key === 'Content-Security-Policy').map((h) => h.value));
const pages = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? pages(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []));

let failed = false;
for (const file of pages('dist')) {
  for (const [, body] of readFileSync(file, 'utf8').matchAll(/<script(?![^>]*\b(?:src=|type="application\/ld\+json"))[^>]*>([\s\S]*?)<\/script>/g)) {
    const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
    if (!policies.every((policy) => policy.includes(hash))) {
      console.error(`${file}: inline script not in the CSP. Put ${hash} in every Content-Security-Policy in vercel.json.`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log('CSP hashes match the inline scripts.');

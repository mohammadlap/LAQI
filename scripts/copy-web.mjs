// Copy the static web app into the target directory (default: www).
// Used for Capacitor (webDir) and for the GitHub Pages artifact (_site).
import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const dest = process.argv[2] || 'www';
const items = ['index.html', 'privacy.html', 'css', 'js', 'assets', 'manifest.webmanifest', 'sw.js'];

await rm(dest, { recursive: true, force: true });
await mkdir(dest, { recursive: true });
for (const item of items) {
  if (!existsSync(item)) throw new Error(`Missing web asset: ${item}`);
  await cp(item, `${dest}/${item}`, { recursive: true });
}
console.log(`Web app copied to ${dest}/`);

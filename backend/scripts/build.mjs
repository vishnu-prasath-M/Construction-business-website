import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

function copyRecursive(src, dest, exclude = []) {
  if (exclude.some((ex) => src.includes(ex))) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry), exclude);
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

if (fs.existsSync(dist)) {
  fs.rmSync(dist, { recursive: true, force: true });
}
fs.mkdirSync(dist);

// Copy runtime files
const toCopy = [
  path.join(root, 'server.js'),
  path.join(root, 'middleware'),
  path.join(root, 'models'),
  path.join(root, 'routes'),
  path.join(root, 'controllers'),
  path.join(root, 'utils'),
];

for (const item of toCopy) {
  if (fs.existsSync(item)) {
    const dest = path.join(dist, path.basename(item));
    copyRecursive(item, dest);
  }
}

console.log('✅ Build completed. Output in dist/');



import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.join(__dirname, 'dist');

const ROOT_FILES = [
  'index.html',
  'favicon.ico',
  'apple-touch-icon.png',
  'share.jpg',
  'robots.txt',
  'sitemap.xml',
  'LICENSE',
  'README.md'
];

const EXCLUDED_TEST_FILES = new Set(['motion.sim.js', 'get-vendor.sh', 'stamp.mjs']);

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const file of ROOT_FILES) {
  const src = path.join(__dirname, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outDir, file));
  }
}

const testSrc = path.join(__dirname, 'test');
if (fs.existsSync(testSrc)) {
  fs.cpSync(testSrc, path.join(outDir, 'test'), {
    recursive: true,
    filter: (srcPath) => !EXCLUDED_TEST_FILES.has(path.basename(srcPath))
  });
}

const assetsSrc = path.join(__dirname, 'public', 'assets');
if (fs.existsSync(assetsSrc)) {
  fs.cpSync(assetsSrc, path.join(outDir, 'assets'), { recursive: true });
}

console.log('Built static site into dist/');

import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.cwd(), 'dist');
const index = resolve(root, 'index.html');
const fallback = resolve(root, '404.html');

if (!existsSync(index)) {
  console.warn('[spa-fallback] dist/index.html не найден — пропуск.');
  process.exit(0);
}

copyFileSync(index, fallback);
console.log('[spa-fallback] Скопирован dist/index.html → dist/404.html (GitHub Pages и аналоги).');

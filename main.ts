// Node 22.18+. The playable game is self-contained. This file only prepares
// the offline copy and its byte-for-byte reproducible make.fun dossier.
import { copyFileSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
};

function copyEntryFile(directory: string, file: string) {
  const destination = join(output, directory);
  mkdirSync(destination, { recursive: true });
  copyFileSync(join(root, directory, file), join(destination, file));
}

const images = readdirSync(join(root, 'screenshots')).sort();
if (images.length < 3 || images.length > limits.screenshots.max)
  throw new Error('Expected three or four screenshots.');
for (const image of images) {
  if (!/^[a-zA-Z0-9_][a-zA-Z0-9_.-]*\.(png|jpe?g)$/i.test(image) || image.length > 128)
    throw new Error('Invalid screenshot filename.');
  copyEntryFile('screenshots', image);
}
if (statSync(join(root, 'game', 'index.html')).size > 1048576)
  throw new Error('The single-file game exceeds 1 MiB.');
copyEntryFile('game', 'index.html');
const dossier = buildDossier(output, limits);
if (dossier.byteLength > 1572864) throw new Error('Dossier exceeds 1.5 MiB.');
writeFileSync(join(output, 'dossier.json'), dossier);

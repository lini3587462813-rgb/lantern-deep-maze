// Emberchart entry point (Node 22+).
// The playable game is a single static file at game/index.html with no
// network requests and no dependencies. Running this file verifies the
// game bundle and writes a small manifest to out/.
import { readFileSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const gamePath = join(root, 'game', 'index.html');
const html = readFileSync(gamePath, 'utf8');

const checks: Record<string, boolean> = {
  hasCanvas: html.includes('<canvas id="game"'),
  hasMinimap: html.includes('<canvas id="map"'),
  hasKeyboard: html.includes('keydown'),
  noNetwork: !/fetch\(|XMLHttpRequest|https?:\/\//.test(html.replace(/<!--[\s\S]*?-->/g, '')),
  hasExitGate: html.includes('EXIT'),
  hasKey: html.includes('brass key'),
};
const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
if (failed.length) {
  console.error('Emberchart checks failed:', failed.join(', '));
  process.exit(1);
}
mkdirSync(join(root, 'out'), { recursive: true });
writeFileSync(
  join(root, 'out', 'manifest.json'),
  JSON.stringify(
    {
      game: 'Emberchart',
      entry: 'game/index.html',
      bytes: statSync(gamePath).size,
      checks,
      howToPlay: 'Open game/index.html in a desktop browser. WASD / arrows to move, Shift to hurry, R for a new maze.',
    },
    null,
    2,
  ),
);
console.log('Emberchart OK — open game/index.html to play.');

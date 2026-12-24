import '@fontsource-variable/manrope';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/caveat/latin-400.css';
import '@fontsource/caveat/latin-600.css';
import '@fontsource/caveat/latin-700.css';
import '@fontsource/caveat/latin-ext-400.css';
import '@fontsource/caveat/latin-ext-700.css';
import './ui/style.css';
import { Game } from './game/game.ts';
import { detect } from './net/net.ts';
const msg = document.getElementById('bootmsg')!;
try {
  if (!document.createElement('canvas').getContext('webgl2'))
    throw new Error(
      'This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari, with hardware acceleration switched on.',
    );
  void detect();
  await Promise.race([
    Promise.all([document.fonts.load('780 60px "Archivo Variable"'), document.fonts.load('600 16px "Manrope Variable"')]),
    new Promise(r => setTimeout(r, 2500)),
  ]);
  const g = new Game();
  (window as unknown as { game: Game }).game = g;
  await g.boot();
} catch (e) {
  console.error(e);
  msg.textContent = e instanceof Error ? e.message : 'Something stopped the game from starting. Reload to try again.';
}

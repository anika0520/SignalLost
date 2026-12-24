// Renders the two sign atlases with real fonts. usage: node tools/signs/render.mjs <outdir>
import { createServer } from 'vite';
import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';
const root = path.resolve(import.meta.dirname, '../../web');
const out = process.argv[2];
fs.writeFileSync(
  root + '/__signs.html',
  `<canvas id=c width=2048 height=2048></canvas><script type=module>
import '@fontsource-variable/manrope'; import '@fontsource-variable/archivo'; import '@fontsource/caveat/400.css'; import '@fontsource/caveat/700.css';
import '@fontsource/noto-sans-tc/500.css'; import '@fontsource/noto-sans-tc/700.css'; import '@fontsource/noto-sans-tc/900.css'; import '@fontsource/noto-serif-tc/600.css'; import '@fontsource/noto-serif-tc/700.css'; import '@fontsource/noto-serif-tc/900.css';
import { SIGNS } from '/src/world/signs.ts';
window.go = async (sheet) => { const c = document.getElementById('c').getContext('2d');
  const all = [...new Set(SIGNS.map(s => s.draw.toString()).join('') + '廟街望右的士視障人士輔助裝置冰室藥房涼茶鐘錶維修海味燒臘飯店五金麵家招租學車補習收購麻雀樂茶餐廳海鮮酒家押昌金行旅館夜總會ЖΩЯΨʁϞƸѬɅΞЊʭǂЮΔɸžščćđŽČ€')].join('');
  for (const f of ['500 40px "Noto Sans TC"','700 40px "Noto Sans TC"','900 40px "Noto Sans TC"','600 40px "Noto Serif TC"','700 40px "Noto Serif TC"','900 40px "Noto Serif TC"','700 40px "Manrope Variable"','700 40px "Archivo Variable"','400 40px Caveat','700 40px Caveat']) await document.fonts.load(f, all);
  await document.fonts.ready; c.reset(); if (sheet === 'neon') { c.fillStyle = '#000'; c.fillRect(0,0,2048,2048); }
  for (const s of SIGNS.filter(s => s.sheet === sheet)) { c.save(); c.translate(s.x, s.y); c.beginPath(); c.rect(0,0,s.w,s.h); c.clip(); s.draw(c, s.w, s.h); c.restore(); }
  return document.getElementById('c').toDataURL(sheet === 'neon' ? 'image/jpeg' : 'image/png', .9); };
window.ready = 1;</script>`,
);
const srv = await createServer({ root, server: { port: 5199 }, logLevel: 'error' });
await srv.listen();
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
p.on('pageerror', e => console.log('ERR', e.message));
p.on('console', m => console.log(m.text()));
await p.goto('http://localhost:5199/__signs.html');
await p.waitForFunction('window.ready', { timeout: 60000 });
for (const [s, e] of [
  ['signs', 'png'],
  ['neon', 'jpg'],
]) {
  const d = await p.evaluate(x => window.go(x), s);
  fs.writeFileSync(`${out}/${s}.${e}`, Buffer.from(d.split(',')[1], 'base64'));
}
await b.close();
await srv.close();
fs.unlinkSync(root + '/__signs.html');

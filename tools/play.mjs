// scripted browser session. usage: node play.mjs script.mjs
import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';
const W = +(process.env.W || 1280),
  H = +(process.env.H || 720),
  URL_ = process.env.URL_ || 'http://localhost:5198/';
const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  protocolTimeout: 900000,
  args: [
    '--no-sandbox',
    `--use-angle=${process.env.ANGLE || 'swiftshader'}`,
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    '--autoplay-policy=no-user-gesture-required',
    `--window-size=${W},${H}`,
  ],
});
export const mk = async () => {
  const p = await b.newPage();
  await p.setViewport({ width: W, height: H, isMobile: !!process.env.MOB, hasTouch: !!process.env.MOB });
  p.on('pageerror', e => console.log('PAGEERR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => {
    const t = m.text();
    if (/\[vite\]|GPU stall|404/.test(t)) return;
    if (m.type() === 'error' || m.type() === 'warn') console.log(m.type(), t.slice(0, 700));
  });
  await p.goto(URL_);
  return p;
};
const shot = async (p, n) => {
  await p.screenshot({ path: `/tmp/shots/${n}.jpg`, type: 'jpeg', quality: 85 });
  console.log('shot', n);
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const click = async (p, t) => {
  const ok = await p.evaluate(t => {
    const e = [...document.querySelectorAll('button,summary')].findLast(
      x => x.offsetParent !== null && !x.disabled && (x.textContent.trim().startsWith(t) || x.getAttribute('aria-label') === t),
    );
    e?.click();
    return !!e;
  }, t);
  if (!ok) console.log('NOT FOUND', t);
};
const { default: run } = await import(path.resolve(process.argv[2]));
const t0 = Date.now();
try {
  await run({ mk, shot, sleep, click });
} catch (e) {
  console.log('SCRIPT', e.message);
}
console.log('done', ((Date.now() - t0) / 1000).toFixed(0), 's');
await b.close();

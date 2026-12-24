// usage: node shot.mjs '<js array of shots>' ; each: {name, world, p, yaw, pitch, fov, js, t}
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const W = +(process.env.W || 1280),
  H = +(process.env.H || 720);
const shots = (0, eval)(process.argv[2]);
const b = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  protocolTimeout: 900000,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', `--window-size=${W},${H}`],
});
const p = await b.newPage();
await p.setViewport({ width: W, height: H });
p.on('pageerror', e => console.log('PAGEERR', e.message));
p.on('console', m => {
  const t = m.text();
  if (!t.includes('[vite]') && !t.includes('GPU stall')) console.log(t.slice(0, 1200));
});
await p.goto('http://localhost:5198/__shot.html');
await p.waitForFunction('window.ready', { timeout: 60000 });
let cur = '';
for (const s of shots) {
  const t0 = Date.now();
  if (s.world !== cur) {
    await p.evaluate((w, q) => window.load(w, q), s.world, process.env.Q || 'high');
    cur = s.world;
  }
  const d = await p.evaluate(s => {
    window.v.post.sig = 1;
    window.v.bands.forEach(b => (b.w = 9999));
    if (s.js) (0, eval)(s.js);
    window.look(s.p, s.yaw, s.pitch, s.fov);
    return window.snap(s.t ?? 3);
  }, s);
  fs.writeFileSync(`/tmp/shots/${s.name}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  console.log(s.name, Date.now() - t0, 'ms');
}
await b.close();

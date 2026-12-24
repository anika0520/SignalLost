// Every readable surface in the game. Drawn once offline into two atlases (tools/signs/render.mjs);
// the layout below is what geometry uses to find its rectangle.
type C = CanvasRenderingContext2D;
export interface Sign {
  id: string;
  sheet: 'signs' | 'neon';
  x: number;
  y: number;
  w: number;
  h: number;
  glow?: [number, number, number];
  draw: (c: C, w: number, h: number) => void;
}
const S = 2048;
const T = (c: C, t: string, x: number, y: number, font: string, fill: string, al: CanvasTextAlign = 'center', maxw?: number) => {
  c.font = font;
  c.fillStyle = fill;
  c.textAlign = al;
  c.textBaseline = 'middle';
  c.fillText(t, x, y, maxw);
};
const bg = (c: C, w: number, h: number, f: string, b?: string, bw = 8) => {
  c.fillStyle = f;
  c.fillRect(0, 0, w, h);
  if (b) {
    c.strokeStyle = b;
    c.lineWidth = bw;
    c.strokeRect(bw * 1.2, bw * 1.2, w - bw * 2.4, h - bw * 2.4);
  }
};
const grime = (c: C, w: number, h: number, k: number, seed: number) => {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 90 * k; i++) {
    const x = r() * w,
      y = r() * h,
      l = r() * h * 0.4,
      g = c.createLinearGradient(0, y, 0, y + l);
    g.addColorStop(0, `rgba(30,22,14,${0.1 * r()})`);
    g.addColorStop(1, 'rgba(30,22,14,0)');
    c.fillStyle = g;
    c.fillRect(x, y, 1 + r() * 5, l);
  }
  for (let i = 0; i < 40 * k; i++) {
    c.fillStyle = `rgba(40,26,16,${0.16 * r()})`;
    c.beginPath();
    c.arc(r() * w, r() * h, r() * 5, 0, 7);
    c.fill();
  }
};
const TC = "'Noto Sans TC'",
  TS = "'Noto Serif TC'",
  MR = "'Manrope Variable'",
  AR = "'Archivo Variable'";
// neon tube text: halo, coloured tube, hot core
const tube = (c: C, path: (c: C) => void, col: string, lw: number) => {
  c.lineJoin = c.lineCap = 'round';
  c.save();
  c.globalCompositeOperation = 'lighter';
  for (const [b, a, k] of [
    [46, 0.5, 1.4],
    [18, 0.8, 1.1],
    [6, 1, 1],
  ] as const) {
    c.shadowColor = col;
    c.shadowBlur = b;
    c.globalAlpha = a;
    c.strokeStyle = col;
    c.lineWidth = lw * k;
    path(c);
  }
  c.shadowBlur = 0;
  c.globalAlpha = 0.92;
  c.strokeStyle = '#fff';
  c.lineWidth = lw * 0.34;
  path(c);
  c.restore();
};
const ntext = (c: C, t: string, x: number, y: number, size: number, col: string, fam = TC, lw = 5, wt = 500) => {
  c.font = `${wt} ${size}px ${fam}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  tube(c, k => k.strokeText(t, x, y), col, lw);
};
const nrect = (c: C, x: number, y: number, w: number, h: number, r: number, col: string, lw = 6) =>
  tube(
    c,
    k => {
      k.beginPath();
      k.roundRect(x, y, w, h, r);
      k.stroke();
    },
    col,
    lw,
  );
const vtext = (c: C, t: string, w: number, h: number, size: number, col: string, pad = 30, lw = 5) => {
  const n = [...t],
    st = (h - pad * 2) / n.length;
  n.forEach((g, i) => ntext(c, g, w / 2, pad + st * (i + 0.5), size, col, TC, lw));
};
const chequer = (c: C, x: number, y: number, s: number) => {
  c.save();
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x + s, y);
  c.lineTo(x + s, y + s * 0.7);
  c.quadraticCurveTo(x + s, y + s * 1.15, x + s / 2, y + s * 1.25);
  c.quadraticCurveTo(x, y + s * 1.15, x, y + s * 0.7);
  c.closePath();
  c.clip();
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 7; j++) {
      c.fillStyle = (i + j) % 2 ? '#f5f5f2' : '#c4161c';
      c.fillRect(x + (i * s) / 5, y + (j * s) / 5, s / 5 + 0.5, s / 5 + 0.5);
    }
  c.restore();
};
const seg = (c: C, pts: [number, number][]) => {
  c.beginPath();
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
};
const clock = (c: C, w: number, h: number, hh: number, mm: number, face: string, ink: string, roman: boolean) => {
  const r = w / 2;
  c.clearRect(0, 0, w, h);
  c.fillStyle = face;
  c.beginPath();
  c.arc(r, r, r - 2, 0, 7);
  c.fill();
  c.strokeStyle = ink;
  c.lineWidth = r * 0.05;
  c.beginPath();
  c.arc(r, r, r * 0.93, 0, 7);
  c.stroke();
  const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * 6.2832;
    c.lineWidth = i % 5 ? r * 0.012 : r * 0.035;
    c.beginPath();
    c.moveTo(r + Math.sin(a) * r * 0.84, r - Math.cos(a) * r * 0.84);
    c.lineTo(r + Math.sin(a) * r * 0.9, r - Math.cos(a) * r * 0.9);
    c.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.2832;
    T(
      c,
      roman ? R[i] : String(i || 12),
      r + Math.sin(a) * r * 0.69,
      r - Math.cos(a) * r * 0.69,
      `${roman ? 600 : 700} ${r * 0.2}px ${roman ? TS : MR}`,
      ink,
    );
  }
  const hand = (a: number, l: number, lw: number) => {
    c.lineWidth = lw;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(r - Math.sin(a) * r * 0.12, r + Math.cos(a) * r * 0.12);
    c.lineTo(r + Math.sin(a) * l, r - Math.cos(a) * l);
    c.stroke();
  };
  hand(((hh + mm / 60) / 12) * 6.2832, r * 0.46, r * 0.07);
  hand((mm / 60) * 6.2832, r * 0.76, r * 0.045);
};
const fascia = (id: string, x: number, y: number, zh: string, en: string, b: string, f: string, serif = false): Sign => ({
  id,
  sheet: 'signs',
  x,
  y,
  w: 512,
  h: 128,
  draw: (c, w, h) => {
    bg(c, w, h, b, f, 4);
    T(c, zh, w / 2, h * 0.42, `900 72px ${serif ? TS : TC}`, f, 'center', w - 40);
    T(c, en, w / 2, h * 0.82, `700 20px ${MR}`, f, 'center', w - 40);
    grime(c, w, h, 0.7, x + y + 7);
  },
});

export const SIGNS: Sign[] = [
  {
    id: 'plaque',
    sheet: 'signs',
    x: 0,
    y: 0,
    w: 512,
    h: 256,
    draw: (c, w, h) => {
      bg(c, w, h, '#e9e4d6', '#23345c', 9);
      T(c, 'TRG NA MOSTU', w / 2, h * 0.34, `700 60px ${AR}`, '#1d2c50', 'center', w - 60);
      c.fillStyle = '#23345c';
      c.fillRect(w * 0.2, h * 0.515, w * 0.6, 3);
      T(c, 'PIAZZA DEL PONTE', w / 2, h * 0.7, `600 48px ${AR}`, '#1d2c50', 'center', w - 60);
      for (const [a, b] of [
        [24, 24],
        [w - 24, 24],
        [24, h - 24],
        [w - 24, h - 24],
      ]) {
        c.fillStyle = '#6d5a43';
        c.beginPath();
        c.arc(a, b, 6, 0, 7);
        c.fill();
      }
      grime(c, w, h, 1.4, 11);
    },
  },
  {
    id: 'konoba',
    sheet: 'signs',
    x: 512,
    y: 0,
    w: 768,
    h: 192,
    draw: (c, w, h) => {
      bg(c, w, h, '#2a1a10');
      for (let i = 0; i < 40; i++) {
        c.fillStyle = `rgba(90,58,34,${0.06 + (0.1 * ((i * 37) % 10)) / 10})`;
        c.fillRect(0, i * 5, w, 2);
      }
      T(c, 'KONOBA', w / 2, h * 0.42, `600 104px ${TS}`, '#e8c987', 'center');
      T(c, 'kod zvona', w / 2, h * 0.84, `700 38px Caveat`, '#e8c987');
    },
  },
  {
    id: 'menu',
    sheet: 'signs',
    x: 1280,
    y: 0,
    w: 320,
    h: 448,
    draw: (c, w, h) => {
      bg(c, w, h, '#17191a', '#6b4a2c', 14);
      T(c, 'DANAS / OGGI', w / 2, 58, '700 42px Caveat', '#f3efe2');
      const L: [string, string, string][] = [
        ['Crni rižot', 'Risotto nero', '14 €'],
        ['Fuži s tartufima', 'Fusi al tartufo', '17 €'],
        ['Riba na žaru', 'Pesce alla griglia', '21 €'],
        ['Malvazija', 'Malvasia', '4 €'],
      ];
      L.forEach((l, i) => {
        const y = 116 + i * 80;
        T(c, l[0], 34, y, '700 32px Caveat', '#fff', 'left');
        T(c, l[1], 34, y + 28, '400 25px Caveat', '#d8d2bd', 'left');
        T(c, l[2], w - 34, y + 8, '700 32px Caveat', '#f2c661', 'right');
      });
    },
  },
  {
    id: 'ljekarna',
    sheet: 'signs',
    x: 0,
    y: 256,
    w: 512,
    h: 128,
    draw: (c, w, h) => {
      bg(c, w, h, '#f1f4ef', '#0c7a45', 5);
      c.fillStyle = '#0c7a45';
      c.fillRect(34, 50, 60, 24);
      c.fillRect(52, 32, 24, 60);
      T(c, 'LJEKARNA', 300, 46, `800 46px ${MR}`, '#0c5a35');
      T(c, 'FARMACIA', 300, 92, `600 32px ${MR}`, '#0c5a35');
      grime(c, w, h, 0.8, 5);
    },
  },
  {
    id: 'platePU',
    sheet: 'signs',
    x: 512,
    y: 192,
    w: 512,
    h: 108,
    draw: (c, w, h) => {
      bg(c, w, h, '#f4f4f0', '#111', 4);
      c.fillStyle = '#1b3f94';
      c.fillRect(7, 7, 46, h - 14);
      T(c, 'HR', 30, h * 0.74, `800 24px ${MR}`, '#fff');
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.283;
        c.fillStyle = '#ffd83d';
        c.beginPath();
        c.arc(30 + Math.cos(a) * 14, 33 + Math.sin(a) * 14, 2.4, 0, 7);
        c.fill();
      }
      T(c, 'PU', 112, h * 0.54, `800 80px ${AR}`, '#111');
      chequer(c, 176, 22, 46);
      T(c, '842-SL', 368, h * 0.54, `800 78px ${AR}`, '#111', 'center', 260);
      grime(c, w, h, 0.8, 77);
    },
  },
  {
    id: 'boat',
    sheet: 'signs',
    x: 512,
    y: 300,
    w: 512,
    h: 84,
    draw: (c, w, h) => {
      bg(c, w, h, '#1f5d86');
      T(c, 'MARIJA', w / 2, h * 0.54, `700 64px ${TS}`, '#f6f1e2');
    },
  },
  {
    id: 'poster',
    sheet: 'signs',
    x: 0,
    y: 384,
    w: 360,
    h: 500,
    draw: (c, w, h) => {
      bg(c, w, h, '#d9c9a4');
      c.fillStyle = '#7e2a1c';
      c.fillRect(0, 0, w, 150);
      T(c, 'VEČER ZVONA', w / 2, 60, `800 44px ${AR}`, '#f2e6c8', 'center', w - 30);
      T(c, 'SERATA DELLE CAMPANE', w / 2, 112, `600 25px ${AR}`, '#f2e6c8', 'center', w - 30);
      c.fillStyle = '#3d2a1c';
      c.beginPath();
      c.moveTo(w / 2 - 70, 370);
      c.quadraticCurveTo(w / 2 - 46, 330, w / 2 - 44, 260);
      c.quadraticCurveTo(w / 2 - 36, 200, w / 2, 198);
      c.quadraticCurveTo(w / 2 + 36, 200, w / 2 + 44, 260);
      c.quadraticCurveTo(w / 2 + 46, 330, w / 2 + 70, 370);
      c.closePath();
      c.fill();
      c.beginPath();
      c.arc(w / 2, 380, 15, 0, 7);
      c.fill();
      T(c, 'subota / sabato', w / 2, 428, `600 26px ${TS}`, '#3d2a1c');
      T(c, '20:00', w / 2, 464, `800 32px ${AR}`, '#7e2a1c');
      grime(c, w, h, 1.6, 41);
    },
  },
  { id: 'clockR', sheet: 'signs', x: 1600, y: 0, w: 256, h: 256, draw: (c, w, h) => clock(c, w, h, 8, 2, '#e9dfc6', '#1c1a18', true) },
  { id: 'clockN', sheet: 'signs', x: 1600, y: 256, w: 192, h: 192, draw: (c, w, h) => clock(c, w, h, 12, 8, '#f3f3ee', '#15181a', false) },
  // Kowloon
  {
    id: 'temple',
    sheet: 'signs',
    x: 1024,
    y: 192,
    w: 256,
    h: 192,
    draw: (c, w, h) => {
      bg(c, w, h, '#f5f5f1', '#0d0d0d', 5);
      T(c, 'Temple Street', w / 2, h * 0.33, `700 34px ${MR}`, '#0d0d0d', 'center', w - 24);
      T(c, '廟 街', w / 2, h * 0.68, `700 66px ${TC}`, '#0d0d0d');
      grime(c, w, h, 1, 3);
    },
  },
  {
    id: 'plateHK',
    sheet: 'signs',
    x: 360,
    y: 384,
    w: 400,
    h: 90,
    draw: (c, w, h) => {
      bg(c, w, h, '#f2c21a', '#111', 3);
      T(c, 'SL 842', w / 2, h * 0.54, `800 76px ${AR}`, '#0b0b0b');
    },
  },
  {
    id: 'taxi',
    sheet: 'signs',
    x: 760,
    y: 384,
    w: 264,
    h: 90,
    draw: (c, w, h) => {
      bg(c, w, h, '#fdf6d8');
      T(c, 'TAXI 的士', w / 2, h * 0.54, `900 48px ${TC}`, '#b3121a');
    },
  },
  {
    id: 'look',
    sheet: 'signs',
    x: 360,
    y: 480,
    w: 664,
    h: 404,
    draw: (c, w, h) => {
      c.clearRect(0, 0, w, h);
      T(c, '望右', w * 0.5, h * 0.28, `900 176px ${TC}`, '#e9e9e2');
      T(c, 'LOOK RIGHT', w * 0.5, h * 0.66, `800 100px ${AR}`, '#e9e9e2', 'center', w - 20);
      c.strokeStyle = '#e9e9e2';
      c.lineWidth = 22;
      c.lineCap = 'butt';
      seg(c, [
        [w * 0.2, h * 0.9],
        [w * 0.8, h * 0.9],
      ]);
      c.stroke();
      seg(c, [
        [w * 0.72, h * 0.81],
        [w * 0.82, h * 0.9],
        [w * 0.72, h * 0.99],
      ]);
      c.stroke();
      c.globalCompositeOperation = 'destination-out';
      let s = 9;
      const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 1400; i++) {
        c.beginPath();
        c.arc(r() * w, r() * h, r() * r() * 7, 0, 7);
        c.fill();
      }
      c.globalCompositeOperation = 'source-over';
    },
  },
  {
    id: 'yellowbox',
    sheet: 'signs',
    x: 1024,
    y: 384,
    w: 128,
    h: 192,
    draw: (c, w, h) => {
      bg(c, w, h, '#f0b80e', '#1a1a1a', 3);
      T(c, '視障人士', w / 2, 34, `700 25px ${TC}`, '#111');
      T(c, '輔助裝置', w / 2, 62, `700 25px ${TC}`, '#111');
      c.fillStyle = '#1a1a1a';
      c.beginPath();
      c.arc(w / 2, 126, 32, 0, 7);
      c.fill();
      c.fillStyle = '#f0b80e';
      seg(c, [
        [w / 2 - 14, 132],
        [w / 2, 108],
        [w / 2 + 14, 132],
      ]);
      c.fill();
    },
  },
  fascia('f1', 1024, 576, '冰室', 'ICE ROOM CAFE', '#b81f1b', '#f7e4a8', true),
  fascia('f2', 1536, 576, '藥房', 'DISPENSARY', '#0d5b3e', '#f4f4ea'),
  fascia('f3', 1024, 704, '涼茶', 'HERBAL TEA', '#f0c23a', '#7a120f', true),
  fascia('f4', 1536, 704, '鐘錶維修', 'WATCH REPAIR', '#122a52', '#f2f2ee'),
  fascia('f5', 1024, 832, '海味', 'DRIED SEAFOOD', '#7a120f', '#f3cf62', true),
  fascia('f6', 1536, 832, '燒臘飯店', 'ROAST MEATS', '#f4ead0', '#a3161a'),
  fascia('f7', 1024, 960, '五金', 'HARDWARE', '#d7d9d6', '#22272b'),
  fascia('f8', 1536, 960, '麵家', 'NOODLES', '#d9571b', '#fff6dd'),
  {
    id: 'bill',
    sheet: 'signs',
    x: 1152,
    y: 384,
    w: 128,
    h: 192,
    draw: (c, w, h) => {
      bg(c, w, h, '#e4ddc9');
      for (let i = 0; i < 4; i++) {
        c.fillStyle = ['#b3221d', '#1d4f9c', '#1c1c1c', '#c98a12'][i];
        c.fillRect(8, 10 + i * 46, w - 16, 12);
        T(c, ['招租', '學車', '補習', '收購'][i], w / 2, 38 + i * 46, `900 28px ${TC}`, ['#b3221d', '#1d4f9c', '#1c1c1c', '#c98a12'][i]);
      }
      grime(c, w, h, 1.4, 9);
    },
  },
  {
    id: 'glyphs',
    sheet: 'signs',
    x: 0,
    y: 1024,
    w: 1024,
    h: 1024,
    draw: (c, w, h) => {
      bg(c, w, h, '#000');
      const G = [...'ЖΩ廟ﾎЯΨ街ʁϞ日ƸѬ押Ʌ文ΞЊ右ʭǂЮΔ麻ﾇꙮɸ'];
      let s = 77;
      const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let j = 0; j < 16; j++)
        for (let i = 0; i < 16; i++) {
          c.save();
          c.translate(i * 64 + 32, j * 64 + 32);
          if (r() < 0.3) c.rotate((Math.PI * Math.floor(r() * 4)) / 2);
          T(c, G[Math.floor(r() * G.length)], 0, 0, `700 ${44 + r() * 14}px ${TC}`, `rgba(255,255,255,${0.5 + 0.5 * r()})`);
          c.restore();
          if (r() < 0.3) {
            c.fillStyle = '#fff';
            c.fillRect(i * 64 + r() * 30, j * 64 + r() * 60, 40 * r(), 4 + 8 * r());
          }
        }
    },
  },
  // Svalbard
  {
    id: 'bear',
    sheet: 'signs',
    x: 1024,
    y: 1088,
    w: 512,
    h: 448,
    draw: (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.lineJoin = 'round';
      seg(c, [
        [w / 2, 26],
        [w - 26, h - 26],
        [26, h - 26],
      ]);
      c.closePath();
      c.fillStyle = '#0a0a0a';
      c.fill();
      c.strokeStyle = '#c8161d';
      c.lineWidth = 40;
      c.stroke();
      c.fillStyle = '#f4f4f2';
      c.save();
      c.translate(w * 0.5, h * 0.68);
      c.scale(0.98, 0.98);
      c.beginPath();
      c.moveTo(-98, 62);
      c.lineTo(-92, 10);
      c.quadraticCurveTo(-96, -30, -52, -44);
      c.quadraticCurveTo(-10, -58, 28, -44);
      c.quadraticCurveTo(56, -42, 72, -34);
      c.quadraticCurveTo(84, -44, 94, -32);
      c.quadraticCurveTo(116, -20, 128, -8);
      c.quadraticCurveTo(128, 4, 112, 4);
      c.quadraticCurveTo(92, 8, 78, 2);
      c.quadraticCurveTo(62, 14, 56, 26);
      c.lineTo(60, 62);
      c.lineTo(34, 62);
      c.lineTo(26, 30);
      c.quadraticCurveTo(-8, 34, -30, 24);
      c.lineTo(-46, 40);
      c.lineTo(-44, 62);
      c.lineTo(-68, 62);
      c.lineTo(-70, 44);
      c.lineTo(-74, 62);
      c.closePath();
      c.fill();
      c.restore();
    },
  },
  {
    id: 'gjelder',
    sheet: 'signs',
    x: 1024,
    y: 1536,
    w: 512,
    h: 128,
    draw: (c, w, h) => {
      bg(c, w, h, '#f3f3ee', '#0a0a0a', 5);
      T(c, 'Gjelder hele', w / 2, h * 0.32, `700 48px ${MR}`, '#0a0a0a');
      T(c, 'Svalbard', w / 2, h * 0.72, `700 48px ${MR}`, '#0a0a0a');
    },
  },
  {
    id: 'plateZN',
    sheet: 'signs',
    x: 1024,
    y: 1664,
    w: 400,
    h: 90,
    draw: (c, w, h) => {
      bg(c, w, h, '#0b0b0b', '#e2b81a', 3);
      T(c, 'ZN 1103', w / 2, h * 0.54, `800 74px ${AR}`, '#f0c61e');
    },
  },
  {
    id: 'sko',
    sheet: 'signs',
    x: 1536,
    y: 1088,
    w: 384,
    h: 192,
    draw: (c, w, h) => {
      bg(c, w, h, '#d9c08a');
      for (let i = 0; i < 30; i++) {
        c.fillStyle = 'rgba(110,74,38,.12)';
        c.fillRect(0, i * 7, w, 2);
      }
      T(c, 'Vennligst ta av', w / 2, h * 0.34, `700 40px ${MR}`, '#2b1c10');
      T(c, 'deg skoene', w / 2, h * 0.66, `700 40px ${MR}`, '#2b1c10');
    },
  },
  {
    id: 'taubane',
    sheet: 'signs',
    x: 1536,
    y: 1280,
    w: 384,
    h: 128,
    draw: (c, w, h) => {
      bg(c, w, h, '#5e2017', '#e9e2cf', 4);
      T(c, 'TAUBANE', w / 2, h * 0.38, `800 50px ${AR}`, '#f1ead8');
      T(c, 'Kull til havna', w / 2, h * 0.75, `600 28px ${MR}`, '#f1ead8');
      grime(c, w, h, 1.2, 13);
    },
  },
  // ---------------- neon sheet
  {
    id: 'n_mj',
    sheet: 'neon',
    x: 0,
    y: 0,
    w: 320,
    h: 900,
    glow: [1, 0.12, 0.1],
    draw: (c, w, h) => {
      nrect(c, 24, 24, w - 48, h - 48, 26, '#18e08a', 6);
      vtext(c, '麻雀', w, h * 0.74, 210, '#ff2b2b', 60, 9);
      ntext(c, '樂', w / 2, h * 0.82, 170, '#ffcf3a', TC, 7);
    },
  },
  {
    id: 'n_cha',
    sheet: 'neon',
    x: 320,
    y: 0,
    w: 320,
    h: 1000,
    glow: [1, 0.55, 0.15],
    draw: (c, w, h) => {
      nrect(c, 22, 22, w - 44, h - 44, 12, '#ff9a1f', 6);
      vtext(c, '茶餐廳', w, h, 200, '#ff4a1c', 70, 8);
    },
  },
  {
    id: 'n_sea',
    sheet: 'neon',
    x: 640,
    y: 0,
    w: 300,
    h: 1160,
    glow: [0.15, 0.85, 0.75],
    draw: (c, w, h) => {
      nrect(c, 20, 20, w - 40, h - 40, 40, '#ff3d9a', 5);
      vtext(c, '海鮮酒家', w, h, 188, '#22f0d2', 70, 8);
    },
  },
  {
    id: 'n_pawn',
    sheet: 'neon',
    x: 940,
    y: 0,
    w: 640,
    h: 760,
    glow: [1, 0.15, 0.12],
    draw: (c, w, h) => {
      const bat = (k: C) => {
        k.beginPath();
        k.moveTo(w * 0.5, 60);
        k.bezierCurveTo(w * 0.3, 20, w * 0.1, 50, w * 0.08, 200);
        k.bezierCurveTo(w * 0.08, 300, w * 0.26, 300, w * 0.34, 250);
        k.bezierCurveTo(w * 0.36, 300, w * 0.42, 330, w * 0.5, 330);
        k.bezierCurveTo(w * 0.58, 330, w * 0.64, 300, w * 0.66, 250);
        k.bezierCurveTo(w * 0.74, 300, w * 0.92, 300, w * 0.92, 200);
        k.bezierCurveTo(w * 0.9, 50, w * 0.7, 20, w * 0.5, 60);
        k.stroke();
      };
      tube(c, bat, '#19e27c', 10);
      tube(
        c,
        k => {
          k.beginPath();
          k.arc(w / 2, 530, 190, 0, 7);
          k.stroke();
        },
        '#19e27c',
        10,
      );
      ntext(c, '押', w / 2, 540, 250, '#ff2a22', TC, 12);
      ntext(c, '昌', w / 2, 180, 150, '#ff2a22', TC, 8);
    },
  },
  {
    id: 'n_gold',
    sheet: 'neon',
    x: 1580,
    y: 0,
    w: 468,
    h: 420,
    glow: [1, 0.75, 0.2],
    draw: (c, w, h) => {
      nrect(c, 20, 20, w - 40, h - 40, 20, '#ffcc33', 6);
      ntext(c, '金行', w / 2, h * 0.42, 190, '#ffb51c', TS, 8, 700);
      ntext(c, 'GOLD', w / 2, h * 0.82, 70, '#ff5a3c', AR, 4, 600);
    },
  },
  {
    id: 'n_hotel',
    sheet: 'neon',
    x: 0,
    y: 900,
    w: 300,
    h: 800,
    glow: [0.35, 0.45, 1],
    draw: (c, w, h) => {
      nrect(c, 20, 20, w - 40, h - 40, 14, '#3f6bff', 6);
      vtext(c, '旅館', w, h * 0.8, 200, '#8ab4ff', 50, 8);
      ntext(c, 'GUEST', w / 2, h * 0.82, 66, '#ff4fa0', AR, 4, 600);
      ntext(c, 'HOUSE', w / 2, h * 0.91, 66, '#ff4fa0', AR, 4, 600);
    },
  },
  {
    id: 'n_club',
    sheet: 'neon',
    x: 300,
    y: 1000,
    w: 340,
    h: 900,
    glow: [0.95, 0.2, 0.85],
    draw: (c, w, h) => {
      nrect(c, 20, 20, w - 40, h - 40, 60, '#ff3fd0', 6);
      nrect(c, 44, 44, w - 88, h - 88, 44, '#6b4dff', 4);
      vtext(c, '夜總會', w, h, 190, '#ff62d8', 90, 8);
    },
  },
  {
    id: 'n_med',
    sheet: 'neon',
    x: 1580,
    y: 420,
    w: 468,
    h: 340,
    glow: [0.2, 1, 0.5],
    draw: (c, w, h) => {
      nrect(c, 18, 18, w - 36, h - 36, 14, '#ff3b30', 5);
      ntext(c, '藥房', w / 2, h * 0.5, 200, '#29ff83', TC, 9);
    },
  },
  {
    id: 'n_ice',
    sheet: 'neon',
    x: 940,
    y: 760,
    w: 560,
    h: 300,
    glow: [0.2, 0.8, 1],
    draw: (c, w, h) => {
      nrect(c, 18, 18, w - 36, h - 36, 60, '#31c9ff', 6);
      ntext(c, '冰室', w * 0.5, h * 0.5, 190, '#ff5237', TC, 8);
    },
  },
  {
    id: 'n_24',
    sheet: 'neon',
    x: 1500,
    y: 760,
    w: 548,
    h: 200,
    glow: [1, 0.3, 0.3],
    draw: (c, w, h) => {
      ntext(c, 'OPEN 24H', w / 2, h / 2, 104, '#ff4a4a', AR, 6, 600);
    },
  },
  {
    id: 'n_bbq',
    sheet: 'neon',
    x: 1500,
    y: 960,
    w: 548,
    h: 300,
    glow: [1, 0.4, 0.12],
    draw: (c, w, h) => {
      nrect(c, 18, 18, w - 36, h - 36, 16, '#ffd23a', 5);
      ntext(c, '燒臘', w / 2, h / 2, 190, '#ff3d1f', TC, 9);
    },
  },
  {
    id: 'n_tea',
    sheet: 'neon',
    x: 940,
    y: 1060,
    w: 300,
    h: 640,
    glow: [0.4, 1, 0.35],
    draw: (c, w, h) => {
      vtext(c, '涼茶', w, h, 220, '#6dff4d', 40, 9);
      nrect(c, 20, 20, w - 40, h - 40, 20, '#ffe14d', 5);
    },
  },
  {
    id: 'n_arrow',
    sheet: 'neon',
    x: 1240,
    y: 1260,
    w: 420,
    h: 420,
    glow: [1, 0.8, 0.2],
    draw: (c, w, h) => {
      tube(
        c,
        k => {
          seg(k, [
            [50, h / 2 - 50],
            [w * 0.55, h / 2 - 50],
            [w * 0.55, 60],
            [w - 40, h / 2],
            [w * 0.55, h - 60],
            [w * 0.55, h / 2 + 50],
            [50, h / 2 + 50],
          ]);
          k.closePath();
          k.stroke();
        },
        '#ffd02e',
        9,
      );
    },
  },
  {
    id: 'n_watch',
    sheet: 'neon',
    x: 1660,
    y: 1260,
    w: 388,
    h: 720,
    glow: [0.4, 0.7, 1],
    draw: (c, w, h) => {
      tube(
        c,
        k => {
          k.beginPath();
          k.arc(w / 2, 170, 130, 0, 7);
          k.stroke();
          seg(k, [
            [w / 2, 170],
            [w / 2, 80],
          ]);
          k.stroke();
          seg(k, [
            [w / 2, 170],
            [w / 2 + 66, 200],
          ]);
          k.stroke();
        },
        '#ffe07a',
        7,
      );
      vtext2(c, '鐘錶', w, 330, h - 30, 170, '#5fb6ff');
    },
  },
];
function vtext2(c: C, t: string, w: number, y0: number, y1: number, size: number, col: string) {
  const n = [...t],
    st = (y1 - y0) / n.length;
  n.forEach((g, i) => ntext(c, g, w / 2, y0 + st * (i + 0.5), size, col, TC, 8));
}
const by = new Map(SIGNS.map(s => [s.id, s]));
export const signUV = (id: string): { uv: [number, number, number, number]; s: Sign; ar: number } => {
  const s = by.get(id);
  if (!s) throw new Error('no sign ' + id);
  const p = 1.5;
  return { uv: [(s.x + p) / S, 1 - (s.y + s.h - p) / S, (s.x + s.w - p) / S, 1 - (s.y + p) / S], s, ar: s.w / s.h };
};

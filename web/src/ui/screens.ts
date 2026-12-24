import { h, clear, icon, cv, trapFocus, put } from './dom.ts';
import type { Game } from '../game/game.ts';
import { save, persist, rank, wipe, type Settings } from '../game/store.ts';
import { CASES, ACH, BANDS, caseById, FINALE } from '../game/cases.ts';
import { audio } from '../audio/audio.ts';
import { fmtKm, fmtLL, fmtTime, geodesic, dayLength } from '../game/geo.ts';
import { report, finale, intro } from '../game/cinema.ts';
import { Casebook } from './casebook.ts';
import { Session } from '../game/session.ts';
import { api, hosted, join, newCode, server, type Link, type Role, type Msg } from '../net/net.ts';
import { HOW } from '../game/field.ts';
import { ll } from '../globe/globe.ts';
const lockd = (i: number) => i > 0 && !save.results[CASES[i - 1].id];

export function cases(g: Game) {
  let bb = false;
  const list = h(
    'div',
    null,
    CASES.map((c, i) => {
      const r = save.results[c.id],
        L = lockd(i);
      return h(
        'button',
        { class: 'case', disabled: L, 'data-first': !L && !r ? '' : null, onclick: () => void g.begin(c.id, { blackbox: bb }) },
        h('img', { src: `./assets/img/${c.id}_${r ? 'found' : 'lost'}.jpg`, alt: '', loading: 'lazy' }),
        h(
          'div',
          null,
          h(
            'span',
            { class: 'm' },
            L
              ? 'Locked. Close the case before it.'
              : r
                ? `${c.report.place}. Best ${save.best[c.id].toLocaleString('en-US')}`
                : `${c.difficulty}. Case ${c.no}`,
          ),
          h('h3', null, c.title),
          h('p', null, r ? `${c.report.country}. Open it again to beat your score.` : c.place + '.'),
        ),
      );
    }),
  );
  g.sheet('The Missing Frequency', [
    h(
      'p',
      { class: 'mute', style: 'margin-bottom:12px' },
      'Three transmissions, one voice. Each place is real; what happened there is the fiction.',
    ),
    list,
    h(
      'label',
      { class: 'set', style: 'margin-top:14px;cursor:pointer' },
      h(
        'span',
        null,
        h('b', null, 'Black box'),
        h('small', null, 'No hints, no explanations, and the globe won’t narrow. Worth 25% more.'),
      ),
      h('input', {
        type: 'checkbox',
        class: 'sw',
        onchange: (e: Event) => {
          bb = (e.target as HTMLInputElement).checked;
          audio.ui('click', 0.4);
        },
      }),
    ),
    h(
      'div',
      { class: 'set' },
      h('span', null, h('b', null, 'Daily lost signal'), h('small', null, 'One coastline, five credits, the same for everyone today.')),
      h('button', { class: 'btn', onclick: () => void daily(g) }, 'Open today’s signal'),
    ),
  ]);
}
export function radio(g: Game) {
  const done = CASES.filter(c => save.results[c.id]);
  const row = (id: string, t: string) =>
    h(
      'button',
      { class: 'rowk', style: 'width:100%;text-align:left;font-weight:520;line-height:1.45', onclick: () => void audio.say(id, t) },
      h('span', null, t),
      icon('play', 18),
    );
  g.sheet('Recovered transmissions', [
    done.length
      ? null
      : h(
          'p',
          { class: 'mute' },
          'Every carrier you lock releases one more line of the recording. Close a case and its lines are kept here.',
        ),
    h(
      'div',
      null,
      h('h2', { style: 'font-size:20px;margin:6px 0 4px' }, 'First contact'),
      row('v_intro1', 'If you’re receiving this transmission, something has gone wrong.'),
      row('v_intro2', 'We don’t know where it originated. We don’t know who sent it.'),
      row('v_intro3', 'And we don’t know how long it will remain accessible.'),
    ),
    ...done.map(c =>
      h(
        'div',
        { style: 'margin-top:22px' },
        h('h2', { style: 'font-size:20px;margin-bottom:4px' }, c.report.place),
        BANDS.map(b => row(c.voice[b.id].id, c.voice[b.id].text)),
      ),
    ),
    save.finale
      ? h(
          'div',
          { style: 'margin-top:22px' },
          h('h2', { style: 'font-size:20px;margin-bottom:4px' }, 'Station Six'),
          FINALE.map(f => row(f.id, f.text)),
          h('button', { class: 'btn', style: 'margin-top:14px', onclick: () => void finale(g) }, 'Draw the lines again'),
        )
      : null,
  ]);
}
export function boards(g: Game) {
  const done = CASES.filter(c => save.results[c.id]);
  g.sheet('Evidence wall', [
    h(
      'p',
      { class: 'mute', style: 'margin-bottom:10px' },
      done.length ? 'Your finished boards, as you left them.' : 'Boards are built inside a case. Finish one and it goes up on this wall.',
    ),
    ...done.map(c =>
      h(
        'button',
        {
          class: 'case',
          onclick: () => {
            g.closePanel(true);
            const s = new Session(c, false);
            for (const e of save.results[c.id].events) {
              s.elapsed = e.t;
              s.add(
                e.type,
                Object.fromEntries(Object.entries(e).filter(([k]) => !['t', 'type', 'ok', 'fresh', 'deduction'].includes(k))),
                false,
              );
            }
            s.done = true;
            const b = new Casebook(s, g.ensureGlobe(), {
              onClose: () => {
                g.paused = false;
                g.player.on = g.state === 'hq';
              },
              onSubmit: () => {},
              setGlobe: on => {
                g.view.override = on ? { scene: g.globe.scene, cam: g.globe.cam } : null;
              },
            });
            g.player.free();
            g.player.on = false;
            g.ui.append(b.root);
            b.open('board');
          },
        },
        h('img', { src: `./assets/img/${c.id}_found.jpg`, alt: '' }),
        h(
          'div',
          null,
          h('span', { class: 'm' }, `${save.results[c.id].deductions.length} of 5 connections`),
          h('h3', null, c.title),
          h('p', null, c.report.place),
        ),
      ),
    ),
    done.length ? null : h('button', { class: 'btn', style: 'margin-top:8px', onclick: () => cases(g) }, 'Choose a case'),
  ]);
}
export function archive(g: Game) {
  const R = Object.values(save.results).sort((a, b) => b.at - a.at);
  g.sheet('Case archive', [
    R.length
      ? null
      : h(
          'p',
          { class: 'mute' },
          'Closed cases are filed here with a full replay: every pin, every connection, everything you walked past.',
        ),
    ...R.map(r => {
      const c = caseById(r.caseId);
      return h(
        'button',
        {
          class: 'case',
          onclick: () => {
            g.closePanel(true);
            g.nav && (g.nav.style.display = 'none');
            report(g, r, {
              back: () => {
                g.nav && (g.nav.style.display = '');
                g.player.on = true;
              },
            });
          },
        },
        h('img', { src: `./assets/img/${c.id}_found.jpg`, alt: '' }),
        h(
          'div',
          null,
          h('span', { class: 'm' }, `${r.score.toLocaleString('en-US')} points, ${r.dist < 25000 ? 'located' : fmtKm(r.dist) + ' off'}`),
          h('h3', null, c.title),
          h('p', null, `${c.report.place}. ${fmtTime(r.seconds)}${r.coop ? ', with ' + r.coop : ''}.`),
        ),
      );
    }),
  ]);
}
export function profile(g: Game) {
  const k = rank(),
    n = h('input', {
      value: save.name,
      maxLength: 24,
      'aria-label': 'Your name',
      onchange: () => {
        save.name = n.value.trim().slice(0, 24) || 'Investigator';
        persist();
      },
    });
  const D = cv('', (c, W) => {
    for (let i = 0; i <= 80; i++) {
      const on = i / 80 <= k.k;
      c.fillStyle = on ? '#62d4e6' : '#47545a';
      c.fillRect((i / 80) * (W - 2), i % 10 ? 10 : 3, 1.4, i % 10 ? 9 : 16);
    }
  });
  D.e.style.cssText = 'width:100%;height:22px;margin:12px 0 4px';
  const sk = Object.entries(save.skill).sort((a, b) => b[1] - a[1]);
  g.sheet('Your desk', [
    h(
      'div',
      { style: 'display:grid;grid-template-columns:1fr auto;gap:14px;align-items:end' },
      n,
      h('b', { style: 'font:660 21px/1.2 var(--disp);font-stretch:112%' }, k.name),
    ),
    D.e,
    h(
      'p',
      { class: 'mute' },
      k.next > k.from
        ? `${save.xp.toLocaleString('en-US')} experience. ${(k.next - save.xp).toLocaleString('en-US')} to the next rank.`
        : `${save.xp.toLocaleString('en-US')} experience. Top rank.`,
    ),
    h(
      'div',
      { class: 'big3' },
      h('div', null, h('b', null, save.cases), h('span', null, 'cases played')),
      h('div', null, h('b', null, `${Object.keys(save.results).length}/${CASES.length}`), h('span', null, 'places found')),
      h('div', null, h('b', null, save.cases ? Math.round((save.accSum / save.cases) * 100) + '%' : '–'), h('span', null, 'accuracy')),
      h('div', null, h('b', null, streak()), h('span', null, 'day streak')),
    ),
    sk.length
      ? h(
          'p',
          { style: 'margin-bottom:20px' },
          `You read ${sk[0][0]} best.${sk.length > 1 && sk[sk.length - 1][1] < sk[0][1] ? ` Work on ${sk[sk.length - 1][0]}.` : ''}`,
        )
      : null,
    h('h2', { style: 'font-size:21px;margin-bottom:4px' }, 'Achievements'),
    h(
      'div',
      { class: 'ach' },
      ACH.map(a => h('div', { class: save.ach[a.id] ? 'got' : '' }, icon(a.icon, 28), h('span', null, a.name, h('small', null, a.what)))),
    ),
  ]);
  requestAnimationFrame(() => D.draw());
}
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const streak = () => {
  let n = 0;
  const d = new Date();
  for (;;) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (save.daily[k]) n++;
    else if (n || k !== today()) break;
    d.setDate(d.getDate() - 1);
  }
  return n;
};
export function settings(g: Game) {
  const S = save.settings;
  const up = () => {
    persist();
    audio.volumes();
    document.body.classList.toggle('calm', S.motion);
    if (g.state === 'hq' || g.state === 'field') {
      g.view.cam.fov = S.fov;
      g.view.cam.updateProjectionMatrix();
    }
  };
  const rg = (k: keyof Settings, n: string, a: number, b: number, st: number, d = '') =>
    h(
      'div',
      { class: 'set' },
      h('label', { htmlFor: 's_' + k }, n, d ? h('small', null, d) : null),
      h('input', {
        id: 's_' + k,
        type: 'range',
        min: String(a),
        max: String(b),
        step: String(st),
        value: String(S[k]),
        oninput: (e: Event) => {
          (S as unknown as Record<string, number>)[k] = +(e.target as HTMLInputElement).value;
          up();
        },
        onchange: () => audio.ui('click', 0.4),
      }),
    );
  const sw = (k: keyof Settings, n: string, d: string) =>
    h(
      'label',
      { class: 'set', style: 'cursor:pointer' },
      h('span', null, n, h('small', null, d)),
      h('input', {
        type: 'checkbox',
        class: 'sw',
        checked: S[k] as boolean,
        onchange: (e: Event) => {
          (S as unknown as Record<string, boolean>)[k] = (e.target as HTMLInputElement).checked;
          up();
        },
      }),
    );
  const Q: [Settings['quality'], string][] = [
    ['auto', 'Automatic'],
    ['cinematic', 'Cinematic'],
    ['high', 'High'],
    ['balanced', 'Balanced'],
    ['performance', 'Performance'],
    ['low', 'Low'],
  ];
  const sel = h(
    'select',
    {
      id: 's_q',
      onchange: () => {
        S.quality = sel.value as Settings['quality'];
        persist();
        g.quality();
      },
    },
    Q.map(([v, n]) => h('option', { value: v, selected: S.quality === v }, n)),
  );
  const H = (t: string) => h('h2', { style: 'font-size:21px;margin:26px 0 4px' }, t);
  let sure = false;
  const wp = h(
    'button',
    {
      class: 'btn',
      onclick: () => {
        if (!sure) {
          sure = true;
          wp.textContent = 'Erase everything? Click again';
          return;
        }
        wipe();
      },
    },
    'Erase my progress',
  );
  g.sheet('Settings', [
    h(
      'div',
      { class: 'set' },
      h('label', { htmlFor: 's_q' }, 'Graphics', h('small', null, 'Automatic holds your frame rate steady by adjusting detail')),
      sel,
    ),
    rg('fov', 'Field of view', 52, 86, 1),
    H('Sound'),
    rg('master', 'Overall', 0, 1, 0.01),
    rg('music', 'Music', 0, 1, 0.01),
    rg('sfx', 'World and effects', 0, 1, 0.01),
    rg('voice', 'Voices', 0, 1, 0.01),
    H('Controls'),
    rg('sens', 'Look sensitivity', 0.3, 2.5, 0.05),
    sw('invert', 'Invert vertical look', 'Push up to look down'),
    H('Comfort'),
    sw('subtitles', 'Subtitles', 'Captions for every voice line'),
    sw('motion', 'Reduce motion', 'No head sway, camera moves become cuts'),
    sw('safe', 'No flicker or glitching', 'Removes flashes and screen tearing'),
    H('How to play'),
    ...HOW(),
    H('Credits'),
    h(
      'p',
      { class: 'mute' },
      'Earth imagery: NASA Blue Marble and Black Marble. Clouds: Solar System Scope, CC BY 4.0. Geography: Natural Earth. Voices: Kokoro-82M. Rendering: three.js. Music, sound, textures, places and code were made for this game. The three places and the facts about them are real; Station Six and its transmissions are fiction.',
    ),
    h(
      'div',
      { style: 'display:flex;gap:10px;flex-wrap:wrap;margin-top:22px' },
      g.state === 'hq'
        ? h(
            'button',
            {
              class: 'btn',
              onclick: () => {
                void (async () => {
                  g.closePanel(true);
                  await g.fade(true, 500);
                  g.cleanUi();
                  audio.leave();
                  void audio.score(null);
                  await intro(g);
                  await g.fade(false, 10);
                })();
              },
            },
            'Back to title',
          )
        : null,
      wp,
    ),
  ]);
}
export async function leaderboard(g: Game) {
  const body = h('div');
  let cur = CASES[0].id;
  const tabs = h('div', { class: 'tabs', style: 'margin-bottom:10px;flex-wrap:wrap' });
  const show = async () => {
    clear(
      tabs,
      CASES.map(c =>
        h(
          'button',
          {
            class: cur === c.id ? 'cur' : '',
            onclick: () => {
              cur = c.id;
              void show();
            },
          },
          'Case ' + c.no,
        ),
      ),
    );
    clear(body, h('p', { class: 'mute' }, 'Reading the board…'));
    const id = cur,
      rows = await api.board(id);
    if (id !== cur) return;
    if (rows?.length)
      clear(
        body,
        h(
          'table',
          null,
          h(
            'thead',
            null,
            h(
              'tr',
              null,
              ['', 'Investigator', 'Distance', 'Score'].map(t => h('th', null, t)),
            ),
          ),
          h(
            'tbody',
            null,
            rows.map((r, i) =>
              h(
                'tr',
                { class: r.me ? 'me' : '' },
                h('td', null, i + 1),
                h('td', null, r.name),
                h('td', null, r.dist < 25000 ? 'located' : fmtKm(r.dist)),
                h('td', null, r.score.toLocaleString('en-US')),
              ),
            ),
          ),
        ),
      );
    else {
      const b = save.best[id];
      clear(
        body,
        b ? h('div', { class: 'big3' }, h('div', null, h('b', null, b.toLocaleString('en-US')), h('span', null, 'your best'))) : null,
        h(
          'p',
          { class: 'mute' },
          rows
            ? 'Nobody has closed this case yet. The first name on the board could be yours.'
            : 'Shared rankings appear when the game server is running. Your own bests are kept here either way.',
        ),
      );
    }
  };
  g.sheet('Leaderboard', [tabs, body]);
  await show();
}

// ---------------------------------------------------------------------- daily lost signal
interface D {
  name: string;
  country: string;
  iso: string;
  lat: number;
  lon: number;
  pop: number;
  lang: string;
  drive: string;
  r: number;
  coast: number[][];
  rivers: number[][];
}
let dd: D[] | null = null;
export async function daily(g: Game) {
  g.closePanel(true);
  g.player.free();
  g.player.on = false;
  const gl = g.ensureGlobe();
  await gl.loaded;
  dd ??= (await fetch('./assets/earth/daily.json').then(r => r.json())) as D[];
  const key = today(),
    day = Math.floor(new Date(key + 'T12:00:00').getTime() / 864e5);
  const perm = dd.map((_, i) => i).sort((a, b) => ((a * 7919 + 131) % 1009) - ((b * 7919 + 131) % 1009));
  const d = dd[perm[day % dd.length]];
  const done = save.daily[key];
  let used = 0,
    cr = 5,
    pin: { lat: number; lon: number } | null = done ? null : null,
    fin = !!done;
  const got = new Set<string>();
  const root = h('div', { class: 'full on', role: 'dialog', 'aria-label': 'Daily lost signal' });
  let raf = 0,
    k = 0,
    tgt = 0.24;
  const km = d.r * 111.2;
  const Lm = dayLength(d.lat, new Date());
  const CL: [string, string, number, () => string][] = [
    ['coast', 'Sharpen the coastline', 1, () => 'The shoreline is now complete.'],
    [
      'band',
      'Read the latitude',
      1,
      () =>
        `Between ${Math.floor(Math.abs(d.lat) / 10) * 10}° and ${Math.floor(Math.abs(d.lat) / 10) * 10 + 10}° ${d.lat >= 0 ? 'north' : 'south'}. ${Lm.toFixed(1)} hours of daylight today.`,
    ],
    ['drive', 'Watch the traffic', 1, () => `They drive on the ${d.drive}.`],
    ['lang', 'Decode the language', 2, () => `You hear ${d.lang}.`],
  ];
  const C = cv('sat', (c, W, H) => {
    const t = performance.now() / 1000;
    k += (tgt - k) * 0.04;
    const R = Math.min(W, H) * 0.46,
      X = W / 2,
      Y = H / 2;
    c.save();
    c.beginPath();
    c.arc(X, Y, R, 0, 7);
    c.clip();
    c.fillStyle = '#071318';
    c.fillRect(0, 0, W, H);
    const pl = (L: number[][], col: string, lw: number, q: number) => {
      c.strokeStyle = col;
      c.lineWidth = lw;
      c.lineJoin = 'round';
      for (const p of L) {
        c.beginPath();
        let pen = false;
        for (let i = 0; i < p.length; i += 2) {
          const n = Math.sin(p[i] * 0.013 + p[i + 1] * 0.017) * 0.5 + 0.5;
          const jt = (1 - k) * 9 * (Math.sin(i * 7.1 + t * 9) * 0.5);
          const show = n < q;
          const x = X + (p[i] / 1000) * R + jt,
            y = Y - (p[i + 1] / 1000) * R;
          if (!show) {
            pen = false;
            continue;
          }
          pen ? c.lineTo(x, y) : c.moveTo(x, y);
          pen = true;
        }
        c.stroke();
      }
    };
    pl(d.rivers, '#2f7f95', 1.2, got.has('coast') || fin ? 1 : 0);
    pl(d.coast, '#62d4e633', 9, k * 1.1);
    pl(d.coast, '#a5ecf7', 2, k * 1.1);
    if (!fin)
      for (let i = 0; i < 900 * (1 - k); i++) {
        c.fillStyle = `rgba(150,200,210,${Math.random() * 0.3})`;
        c.fillRect(X - R + Math.random() * 2 * R, Y - R + Math.random() * 2 * R, 2, 1);
      }
    const a = t * 0.9;
    const gr = c.createConicGradient(a, X, Y);
    gr.addColorStop(0, '#62d4e600');
    gr.addColorStop(0.93, '#62d4e600');
    gr.addColorStop(1, '#62d4e650');
    c.fillStyle = gr;
    c.fillRect(0, 0, W, H);
    c.restore();
    c.strokeStyle = '#33464d';
    c.lineWidth = 1;
    for (const q of [0.5, 1]) {
      c.beginPath();
      c.arc(X, Y, R * q, 0, 7);
      c.stroke();
    }
    c.fillStyle = '#c3ccd0';
    c.font = '600 13px Manrope Variable';
    c.textAlign = 'center';
    c.fillText('N', X, Y - R + 16);
    c.fillText(`${Math.round(km)} km`, X + R * 0.5, Y + R - 10 > Y ? Y + 15 : Y);
    c.textAlign = 'left';
    if (fin) {
      c.fillStyle = '#ff6a4d';
      c.beginPath();
      c.arc(X, Y, 4, 0, 7);
      c.fill();
    }
  });
  const side = h('div', { class: 'r' });
  const close = () => {
    cancelAnimationFrame(raf);
    root.remove();
    g.view.override = null;
    g.view.grade();
    g.player.on = g.state === 'hq';
    g.paused = false;
    if (saveTick) g.tick = saveTick;
    g.nav && (g.nav.style.display = '');
    audio.ui('close', 0.4);
  };
  const saveTick = g.tick;
  const mapB = h('div', { style: 'position:absolute;inset:0;display:none' });
  const panel = () => {
    const r = save.daily[key];
    clear(
      side,
      fin && r
        ? [
            h('h2', { style: 'font-size:30px;margin-bottom:6px' }, d.name),
            h('p', null, d.country),
            h('p', { class: 'mute mono' }, fmtLL(d.lat, d.lon, 2)),
            h(
              'div',
              { class: 'big3' },
              h('div', null, h('b', null, r.score.toLocaleString('en-US')), h('span', null, 'points')),
              h('div', null, h('b', null, fmtKm(r.dist * 1000)), h('span', null, 'away')),
              h('div', null, h('b', null, streak()), h('span', null, 'day streak')),
            ),
            h('p', { class: 'mute' }, 'A new signal arrives at midnight.'),
            h(
              'button',
              {
                class: 'btn',
                style: 'margin-top:16px',
                onclick: async () => {
                  try {
                    await navigator.clipboard.writeText(
                      `SIGNAL LOST daily, ${key}\n${r.score.toLocaleString('en-US')} points, ${fmtKm(r.dist * 1000)} off, ${r.used} of 5 credits`,
                    );
                    g.toast('Result copied');
                  } catch {
                    g.toast('Copy was blocked', '', true);
                  }
                },
              },
              icon('copy', 16),
              'Copy result',
            ),
          ]
        : [
            h('h2', { style: 'font-size:26px;margin-bottom:8px' }, 'Where is this coast?'),
            h(
              'p',
              { class: 'mute', style: 'margin-bottom:14px' },
              `The city sits at the centre of the scope. North is up. You have ${cr} ${cr === 1 ? 'credit' : 'credits'} left, and each unspent one is worth 200 points.`,
            ),
            ...CL.map(([id, n, c, f]) =>
              got.has(id)
                ? h('div', { class: 'rowk' }, h('span', null, f()))
                : h(
                    'div',
                    { class: 'rowk', style: 'align-items:center' },
                    h('span', null, n),
                    h(
                      'button',
                      {
                        class: 'btn sm',
                        disabled: c > cr,
                        onclick: () => {
                          got.add(id);
                          cr -= c;
                          used += c;
                          if (id === 'coast') tgt = 1.05;
                          audio.ui('lock', 0.5);
                          panel();
                        },
                      },
                      `${c} ${c === 1 ? 'credit' : 'credits'}`,
                    ),
                  ),
            ),
            h(
              'div',
              { style: 'display:flex;gap:10px;margin-top:20px;flex-wrap:wrap' },
              h('button', { class: 'btn go', 'data-first': '', onclick: () => openMap() }, pin ? 'Move your pin' : 'Place your pin'),
              pin ? h('button', { class: 'btn', onclick: () => finish() }, 'Send answer') : null,
            ),
            pin
              ? h('p', { class: 'mute', style: 'margin-top:10px' }, `Pin in ${gl.country(pin.lat, pin.lon)?.name ?? 'open water'}.`)
              : null,
          ],
    );
  };
  const finish = () => {
    const m = geodesic(pin!.lat, pin!.lon, d.lat, d.lon);
    const sc = Math.round(4000 * Math.exp(-Math.max(0, m / 1000 - 40) / 1400)) + cr * 200;
    save.daily[key] = { score: sc, dist: Math.round(m / 1000), name: d.name, used };
    save.xp += Math.round(sc * 0.25);
    persist();
    fin = true;
    tgt = 1.05;
    audio.ui('found', 0.8);
    if (streak() >= 3) g.achieve('daily');
    panel();
    openMap(true);
  };
  const openMap = (rev = false) => {
    audio.ui('open', 0.4);
    root.style.background = 'none';
    grid.style.display = 'none';
    mapB.style.display = 'block';
    g.view.override = { scene: gl.scene, cam: gl.cam };
    g.paused = false;
    gl.u.uMap.value = 1;
    gl.u.uCloud.value = 0;
    gl.tint(null, new Set());
    g.view.post.exposure = 1;
    gl.clear();
    let me: ReturnType<typeof gl.pin> | null = pin ? gl.pin(pin.lat, pin.lon, [1.6, 0.42, 0.22]) : null;
    let arc: { value: number } | null = null;
    if (rev && pin) {
      gl.pin(d.lat, d.lon, [0.3, 1.8, 1.9]);
      arc = gl.arc(pin, d, [0.4, 1.5, 1.6]);
      gl.fly(d.lat, d.lon, 2.2);
    }
    g.tick = (dt, t) => {
      gl.tick(dt, t);
      if (arc) arc.value = Math.min(1, arc.value + dt * 0.5);
    };
    const back = () => {
      root.style.background = '';
      grid.style.display = '';
      clear(mapB);
      mapB.style.display = 'none';
      g.view.override = null;
      g.tick = saveTick;
      panel();
    };
    const lab = h('span', { style: 'font-weight:640' }, rev ? `${d.name}, ${d.country}` : pin ? '' : 'Click the globe');
    const hit = h('div', { class: 'on', style: 'position:absolute;inset:0;touch-action:none;cursor:crosshair' });
    let dn: { x: number; y: number; m: number } | null = null;
    hit.addEventListener('pointerdown', e => {
      dn = { x: e.clientX, y: e.clientY, m: 0 };
      hit.setPointerCapture(e.pointerId);
    });
    hit.addEventListener('pointermove', e => {
      if (!dn) return;
      dn.m += Math.abs(e.clientX - dn.x) + Math.abs(e.clientY - dn.y);
      gl.orbit(e.clientX - dn.x, e.clientY - dn.y);
      dn.x = e.clientX;
      dn.y = e.clientY;
    });
    hit.addEventListener('pointerup', e => {
      if (dn && dn.m < 7 && !rev) {
        const q = gl.ray((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
        if (q) {
          pin = q;
          if (me) gl.pins.remove(me);
          me = gl.pin(q.lat, q.lon, [1.6, 0.42, 0.22]);
          audio.ui('pin', 0.8);
          lab.textContent = gl.country(q.lat, q.lon)?.name ?? 'Open water';
        }
      }
      dn = null;
    });
    hit.addEventListener(
      'wheel',
      e => {
        e.preventDefault();
        gl.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.0032));
      },
      { passive: false },
    );
    clear(
      mapB,
      hit,
      h(
        'div',
        {
          class: 'on',
          style:
            'position:absolute;left:50%;bottom:26px;transform:translateX(-50%);display:flex;gap:18px;align-items:center;background:#0d1214f2;padding:12px 14px 12px 20px;border-radius:6px',
        },
        lab,
        h('button', { class: 'btn go sm', onclick: back }, rev ? 'See the result' : 'Done'),
      ),
    );
  };
  const grid = h('div', { class: 'orbc' }, C.e, side);
  put(root, [
    h(
      'header',
      null,
      h('h1', null, `Daily lost signal, ${new Date(key + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}`),
      h('button', { class: 'ib', 'aria-label': 'Close', onclick: close }, icon('close')),
    ),
    grid,
    mapB,
  ]);
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    }
  });
  g.nav && (g.nav.style.display = 'none');
  g.ui.append(root);
  if (fin) tgt = 1.05;
  panel();
  trapFocus(root)();
  audio.ui('open', 0.5);
  if (!fin) void audio.say('n_daily', 'Today’s lost signal. One coastline. Five credits.', 'NOVA');
  const loop = () => {
    if (!root.isConnected) return;
    if (grid.style.display !== 'none') {
      C.draw();
      g.paused = true;
    }
    raf = requestAnimationFrame(loop);
  };
  loop();
}

// ---------------------------------------------------------------------- co-op
export async function coop(g: Game) {
  let role: Role = 'field',
    duel = false,
    silent = false;
  const code = h('input', {
      placeholder: 'Room code',
      maxLength: 8,
      'aria-label': 'Room code',
      style: 'text-transform:uppercase;font-family:var(--mono);letter-spacing:.12em;width:170px',
    }),
    err = h('p', { class: 'amb', role: 'alert' }),
    nm = h('input', {
      value: save.name === 'Investigator' ? '' : save.name,
      placeholder: 'Your name',
      maxLength: 24,
      'aria-label': 'Your name',
      style: 'width:min(100%,340px);margin-bottom:18px',
      onchange: () => {
        save.name = nm.value.trim().slice(0, 24) || 'Investigator';
        persist();
      },
    });
  const body = h('div');
  let L: Link | null = null;
  const go = async (c: string, r: Role) => {
    err.textContent = '';
    if (!c) {
      err.textContent = 'Type the code your partner gave you.';
      return;
    }
    try {
      L = await join(c, r);
      role = r;
      room();
    } catch (e) {
      err.textContent = e instanceof Error ? e.message : 'Couldn’t join that room.';
    }
  };
  const ways = () =>
    clear(
      body,
      h(
        'div',
        { class: 'roles' },
        h(
          'div',
          { class: 'role' },
          h('h3', null, 'On the ground'),
          h(
            'p',
            { class: 'mute' },
            'You walk the place. You see the streets, the signs and the light, but your receiver has no reference signal.',
          ),
        ),
        h(
          'div',
          { class: 'role' },
          h('h3', null, 'In orbit'),
          h('p', { class: 'mute' }, 'You see the coastline, the relief, the sun and the carrier table. You never see the street.'),
        ),
      ),
      h('p', { style: 'margin:6px 0 20px' }, 'Neither of you can close the case alone. Talk.'),
      nm,
      h(
        'div',
        { style: 'display:flex;gap:10px;flex-wrap:wrap' },
        h('button', { class: 'btn go', 'data-first': '', onclick: () => void go(newCode(), 'field') }, 'Open a room, take the ground'),
        h('button', { class: 'btn', onclick: () => void go(newCode(), 'orbital') }, 'Open a room, take orbit'),
      ),
      h('h2', { style: 'font-size:21px;margin:30px 0 10px' }, 'Join a room'),
      h(
        'div',
        { style: 'display:flex;gap:10px;flex-wrap:wrap' },
        code,
        h('button', { class: 'btn', onclick: () => void go(code.value, 'orbital') }, 'Join in orbit'),
        h('button', { class: 'btn', onclick: () => void go(code.value, 'field') }, 'Join on the ground'),
      ),
      err,
      h(
        'p',
        { class: 'mute', style: 'margin-top:26px;font-size:14px' },
        server !== null
          ? 'Rooms run on the game server and survive a dropped connection.'
          : 'If both of you have this page open, a code is all you need. You can also try it alone in two browser tabs.',
      ),
      hosted ? h('p', { style: 'margin-top:14px' }, document.createElement('claude-share')) : null,
    );
  const room = () => {
    const l = L!;
    const draw = () => {
      const p = l.peers.find(x => !x.me),
        both = !!p;
      const solo = p && p.role === role;
      clear(
        body,
        h('p', { class: 'mute' }, 'Room code'),
        h(
          'p',
          { class: 'mono', style: 'font-size:44px;letter-spacing:.1em;line-height:1.2;user-select:all;-webkit-user-select:all' },
          l.code,
        ),
        h(
          'div',
          { class: 'roles', style: 'margin-top:18px' },
          (['field', 'orbital'] as Role[]).map(r => {
            const w = l.peers.filter(x => x.role === r);
            return h(
              'div',
              { class: 'role' + (r === role ? ' me' : '') },
              h('h3', null, r === 'field' ? 'On the ground' : 'In orbit'),
              h(
                'p',
                { class: w.length ? '' : 'mute' },
                w.length ? w.map(x => x.name + (x.me ? ' (you)' : '')).join(', ') : 'Waiting for someone',
              ),
            );
          }),
        ),
        role === 'field'
          ? [
              h(
                'h2',
                { style: 'font-size:21px;margin:22px 0 4px' },
                both ? (solo ? 'Choose a case for the duel' : 'Choose a case') : 'Waiting for your partner',
              ),
              solo
                ? h(
                    'p',
                    { class: 'mute', style: 'margin-bottom:8px' },
                    'You’re both on the ground, so this is a duel: same case, separate boards, best score wins.',
                  )
                : both
                  ? h(
                      'label',
                      { class: 'set', style: 'cursor:pointer' },
                      h(
                        'span',
                        null,
                        h('b', null, 'Silent investigator'),
                        h('small', null, 'The ground can’t type. Signals, cards and pins only.'),
                      ),
                      h('input', {
                        type: 'checkbox',
                        class: 'sw',
                        checked: silent,
                        onchange: (e: Event) => {
                          silent = (e.target as HTMLInputElement).checked;
                        },
                      }),
                    )
                  : h('p', { class: 'mute' }, 'Send them the code. It works as soon as they join.'),
              both
                ? CASES.map((c, i) =>
                    h(
                      'button',
                      {
                        class: 'case',
                        disabled: lockd(i),
                        onclick: () => {
                          duel = !!solo;
                          l.send('begin', { caseId: c.id, duel, silent });
                        },
                      },
                      h('img', { src: `./assets/img/${c.id}_${save.results[c.id] ? 'found' : 'lost'}.jpg`, alt: '' }),
                      h('div', null, h('span', { class: 'm' }, 'Case ' + c.no), h('h3', null, c.title), h('p', null, c.place)),
                    ),
                  )
                : null,
            ]
          : h(
              'p',
              { style: 'margin-top:22px' },
              both ? 'Your partner picks the case. Your console opens when they do.' : 'Send your partner the code.',
            ),
      );
    };
    l.onPeers = draw;
    l.onUp = u => {
      if (!u) g.toast('Connection dropped', 'Trying to get back.', true);
    };
    l.on = m => {
      if (m.type === 'begin') {
        const id = String(m.data.caseId);
        if (!CASES.some(c => c.id === id)) return;
        keep = true;
        g.closePanel(true);
        /* the place takes a moment to load; hold what arrives meanwhile, then hand it over in order */ const held: Msg[] = [];
        l.on = x => {
          held.push(x);
        };
        void (role === 'field' || m.data.duel ? ground(g, l, id, !!m.data.duel, !!m.data.silent) : orbital(g, l, id)).then(() => {
          const f = l.on;
          held.forEach(x => f(x));
        });
      }
    };
    draw();
  };
  let keep = false;
  g.sheet('Two sides of the signal', [body], {
    onClose: () => {
      if (!keep) L?.close();
    },
  });
  ways();
}
async function ground(g: Game, l: Link, id: string, duel: boolean, silent: boolean) {
  await g.begin(id, { link: l, duel });
  const f = g.field!,
    s = f.s;
  s.silent = silent;
  if (silent) {
    f.comms?.remove();
    f.buildComms();
  }
  void audio.say('n_partner', 'Your partner is on the line.', 'NOVA');
  const who = () => l.peers.find(p => !p.me)?.name ?? 'Partner';
  l.onUp = u => g.toast(u ? 'Back online' : 'Connection dropped', u ? '' : 'You can keep playing. I’ll reconnect.', !u);
  let had = l.peers.length > 1;
  l.onPeers = p => {
    const n = p.length > 1;
    if (n !== had) {
      had = n;
      g.toast(n ? `${who()} is back` : 'Your partner left', n ? '' : 'The receiver shows its reference signal again.');
      if (n)
        l.send('sync', {
          caseId: id,
          duel,
          events: s.events.filter(e => ['lock', 'evidence', 'link', 'orbit', 'pin'].includes(e.type)).slice(-60),
        });
    }
  };
  l.on = m => {
    if (m.type === 'quick' || m.type === 'chat') {
      f.heard(m.mine ? 'You' : who(), String(m.data.text ?? '').slice(0, 160), m.mine);
      return;
    }
    if (m.mine) {
      /* after a reload the room hands back what this seat had already done */ if (
        m.replayed &&
        ['lock', 'evidence', 'link', 'orbit', 'hint', 'pin'].includes(m.type)
      ) {
        if (!f.quiet) {
          f.quiet = true;
          g.toast('Welcome back', 'Your progress in this room is restored.');
        }
        s.add(m.type, m.data, false);
      }
      return;
    }
    if (duel) {
      if (m.type === 'rival') f.rival = `${who()}: ${m.data.locks} of 5 carriers, ${m.data.found} logged, ${m.data.deds} connected.`;
      if (m.type === 'result') {
        f.rival = `${who()} scored ${Number(m.data.score).toLocaleString('en-US')}.`;
        g.toast(f.rival);
      }
      f.objective();
      return;
    }
    if (m.type === 'orbit') s.add('orbit', { id: String(m.data.id) }, false);
    else if (m.type === 'link') s.add('link', { a: String(m.data.a), b: String(m.data.b) }, false);
    else if (m.type === 'opin') {
      g.toast(`${who()} pinned a place`, g.globe?.country(Number(m.data.lat), Number(m.data.lon))?.name ?? 'Open the map to compare.');
    }
  };
}
/** the other half of the case: carriers, coastline, relief, and no street at all */
async function orbital(g: Game, l: Link, id: string) {
  g.closePanel(true);
  g.player.free();
  g.player.on = false;
  const c = caseById(id);
  const geo = (await fetch('./assets/earth/orbit.json')
    .then(r => r.json())
    .then(o => o[id])) as { r: number; coast: number[][]; rivers: number[][] };
  const gl = g.ensureGlobe();
  await gl.loaded;
  const s = new Session(c, false);
  s.link = null;
  const root = h('div', { class: 'full on', role: 'dialog', 'aria-label': 'Orbital console' }),
    chat = h('div', { class: 'chat' }),
    side = h('div', { class: 'r' });
  const who = () => l.peers.find(p => !p.me)?.name ?? 'Ground';
  let zoom = 1,
    off = false;
  void audio.score('m_' + id, { g: 0.7 });
  const C = cv('sat', (x, W, H) => {
    const t = performance.now() / 1000,
      R = Math.min(W, H) * 0.47 * zoom,
      X = W / 2,
      Y = H / 2;
    x.fillStyle = '#04090b';
    x.fillRect(0, 0, W, H);
    const pl = (L: number[][], col: string, lw: number) => {
      x.strokeStyle = col;
      x.lineWidth = lw;
      x.lineJoin = 'round';
      for (const p of L) {
        x.beginPath();
        for (let i = 0; i < p.length; i += 2) x.lineTo(X + (p[i] / 1000) * R, Y - (p[i + 1] / 1000) * R);
        x.stroke();
      }
    };
    for (let i = 6; i > 0; i--) pl(geo.coast, `rgba(98,212,230,${(0.045 * (7 - i)) / 6})`, i * 7);
    pl(geo.rivers, '#2f7f95', 1);
    pl(geo.coast, '#a5ecf7', 1.8);
    x.strokeStyle = '#1c2a30';
    x.lineWidth = 1;
    for (let i = -8; i <= 8; i++) {
      x.beginPath();
      x.moveTo(X + (i * R) / 4, 0);
      x.lineTo(X + (i * R) / 4, H);
      x.moveTo(0, Y + (i * R) / 4);
      x.lineTo(W, Y + (i * R) / 4);
      x.stroke();
    }
    const sy = ((t * 60) % (H + 120)) - 60;
    const q = x.createLinearGradient(0, sy - 60, 0, sy);
    q.addColorStop(0, '#62d4e600');
    q.addColorStop(1, '#62d4e622');
    x.fillStyle = q;
    x.fillRect(0, sy - 60, W, 60);
    x.strokeStyle = '#ff6a4d';
    x.lineWidth = 1.5;
    const b = 10 + Math.sin(t * 3) * 2;
    x.strokeRect(X - b, Y - b, b * 2, b * 2);
    x.fillStyle = '#c3ccd0';
    x.font = '600 13px Manrope Variable';
    x.fillText('N', 14, 24);
    x.fillRect(14, H - 22, R / 4, 2);
    x.fillText(`${Math.round(((geo.r * 111.2) / 4) * 10) / 10} km`, 14, H - 30);
  });
  C.e.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      zoom = Math.max(0.8, Math.min(6, zoom * (e.deltaY < 0 ? 1.12 : 0.9)));
    },
    { passive: false },
  );
  const inp = h('input', { placeholder: 'Message', maxLength: 160, 'aria-label': 'Message your partner' });
  const say = (w: string, t: string, mine: boolean) => {
    chat.append(h('div', null, h('b', null, mine ? 'You' : w), t));
    chat.scrollTop = 1e6;
    if (!mine) audio.ui('ping', 0.4);
  };
  let last = 'Ground hasn’t locked anything yet.';
  const HZ = (f: number) => (88 + f * 20).toFixed(1);
  const draw = () => {
    const P = s.found.size;
    clear(
      side,
      h('h2', { style: 'font-size:23px;margin-bottom:4px' }, 'Carrier table'),
      h('p', { class: 'mute' }, 'Your partner can’t see these numbers. Read them out.'),
      h(
        'div',
        { class: 'chart', style: 'margin:10px 0 24px' },
        BANDS.map(b => {
          const on = s.locks.has(b.id),
            q = c.carriers[b.id];
          return h(
            'div',
            { style: on ? 'color:#6f7d84' : '' },
            h('b', { style: 'font-weight:640' }, b.name),
            h('span', { class: 'mono' }, HZ(q[0]) + ' MHz'),
            h('span', { class: 'mono' }, Math.round(q[1] * 360) + '° phase'),
            h('span', { class: on ? 'sig' : 'mute' }, on ? 'Locked' : 'Open'),
          );
        }),
      ),
      h('h2', { style: 'font-size:23px;margin-bottom:4px' }, 'What orbit can see'),
      c.orbital.map(o =>
        h(
          'div',
          { class: 'rowk', style: 'align-items:flex-start' },
          h('span', null, h('b', null, o.name), h('br'), h('span', { class: 'mute' }, o.obs)),
          h(
            'button',
            {
              class: 'btn sm',
              disabled: s.orbit.has(o.id),
              onclick: () => {
                l.send('orbit', { id: o.id });
                s.add('orbit', { id: o.id }, false);
                audio.ui('ping', 0.5);
                draw();
              },
            },
            s.orbit.has(o.id) ? 'Sent' : 'Send',
          ),
        ),
      ),
      h('h2', { style: 'font-size:23px;margin:26px 0 4px' }, 'From the ground'),
      h('p', { class: 'mute' }, last),
      P
        ? h(
            'ul',
            { style: 'margin:8px 0 0;padding-left:18px' },
            [...s.found.keys()].map(i => h('li', null, c.evidence.find(e => e.id === i)!.name)),
          )
        : null,
      s.deds.length ? h('p', { style: 'margin-top:8px' }, 'Connections: ' + s.deds.map(d => s.deduction(d).title).join('. ') + '.') : null,
      h('h2', { style: 'font-size:23px;margin:26px 0 8px' }, 'Partner line'),
      chat,
      h(
        'form',
        {
          style: 'display:flex;gap:8px;margin-top:10px',
          onsubmit: (e: Event) => {
            e.preventDefault();
            if (inp.value.trim()) l.send('chat', { text: inp.value.trim() });
            inp.value = '';
          },
        },
        inp,
        h('button', { class: 'btn', type: 'submit' }, 'Send'),
      ),
      h('button', { class: 'btn', style: 'margin-top:14px', onclick: () => map() }, icon('globe', 18), 'Suggest a pin on the globe'),
    );
  };
  l.on = m => {
    if (m.type === 'chat' || m.type === 'quick') {
      say(who(), String(m.data.text ?? '').slice(0, 160), m.mine);
      return;
    }
    if (m.mine) return;
    if (m.type === 'sync' && Array.isArray(m.data.events)) {
      for (const e of m.data.events as { type: string }[]) s.add(e.type, e as unknown as Record<string, unknown>, false);
      draw();
    }
    if (['lock', 'evidence', 'link'].includes(m.type)) {
      s.add(m.type, m.data, false);
      last =
        m.type === 'lock'
          ? `${who()} recovered ${BANDS.find(b => b.id === m.data.band)?.name.toLowerCase()}.`
          : m.type === 'evidence'
            ? `${who()} logged: ${c.evidence.find(e => e.id === m.data.id)?.name}.`
            : `${who()} tried a connection.`;
      audio.ui(m.type === 'lock' ? 'lock' : 'found', 0.4);
      draw();
    }
    if (m.type === 'pin') {
      last = `${who()} is considering ${gl.country(Number(m.data.lat), Number(m.data.lon))?.name ?? 'open water'}.`;
      draw();
    }
    if (m.type === 'revealed') done(m.data);
  };
  const done = (d: Record<string, unknown>) => {
    const near = Number(d.dist) < 25000;
    g.achieve('pair');
    save.xp += Math.round(Number(d.score) * 0.5) || 0;
    persist();
    clear(
      root,
      h(
        'div',
        { class: 'report', style: 'background:#06090b' },
        h(
          'div',
          { class: 'in' },
          h('h1', null, `It was ${c.report.place}`),
          h('p', { class: 'mute mono' }, c.report.country),
          h(
            'div',
            { class: 'big' },
            h('b', null, Number(d.score).toLocaleString('en-US')),
            h('span', { class: 'mute' }, 'points together'),
          ),
          h('p', null, near ? 'Your partner’s pin was on it.' : `The pin was ${fmtKm(Number(d.dist))} away.`),
          h('section', null, h('h2', null, 'Why here'), h('p', null, c.report.why)),
          h(
            'section',
            null,
            h('h2', null, 'What your partner saw'),
            h('img', { src: `./assets/img/${c.id}_found.jpg`, alt: c.report.place, style: 'width:100%;border-radius:4px' }),
          ),
          h('section', null, h('button', { class: 'btn go', onclick: () => void g.hq() }, 'Return to headquarters')),
        ),
      ),
    );
    audio.ui('stamp', 0.7);
    void audio.score('m_reveal', { once: true, g: 1.4 });
  };
  const map = () => {
    off = true;
    root.style.display = 'none';
    g.view.override = { scene: gl.scene, cam: gl.cam };
    g.paused = false;
    gl.u.uMap.value = 1;
    gl.u.uCloud.value = 0;
    gl.tint(s.field().inS, s.field().out, s.field().lat);
    gl.clear();
    const old = g.tick;
    g.tick = (dt, t) => gl.tick(dt, t);
    let me: ReturnType<typeof gl.pin> | null = null;
    const hit = h('div', { class: 'on', style: 'position:absolute;inset:0;touch-action:none;cursor:crosshair' });
    let dn: { x: number; y: number; m: number } | null = null;
    hit.addEventListener('pointerdown', e => {
      dn = { x: e.clientX, y: e.clientY, m: 0 };
      hit.setPointerCapture(e.pointerId);
    });
    hit.addEventListener('pointermove', e => {
      if (!dn) return;
      dn.m += Math.abs(e.clientX - dn.x) + Math.abs(e.clientY - dn.y);
      gl.orbit(e.clientX - dn.x, e.clientY - dn.y);
      dn.x = e.clientX;
      dn.y = e.clientY;
    });
    hit.addEventListener('pointerup', e => {
      if (dn && dn.m < 7) {
        const q = gl.ray((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
        if (q) {
          if (me) gl.pins.remove(me);
          me = gl.pin(q.lat, q.lon, [0.4, 1.5, 1.6]);
          l.send('opin', q);
          audio.ui('pin', 0.8);
        }
      }
      dn = null;
    });
    hit.addEventListener(
      'wheel',
      e => {
        e.preventDefault();
        gl.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.0032));
      },
      { passive: false },
    );
    const bar = h(
      'button',
      {
        class: 'btn go on',
        style: 'position:absolute;left:50%;bottom:26px;transform:translateX(-50%)',
        onclick: () => {
          hit.remove();
          bar.remove();
          root.style.display = '';
          g.view.override = null;
          g.tick = old;
          off = false;
        },
      },
      'Back to the console',
    );
    g.ui.append(hit, bar);
  };
  let sure = false;
  const lv = h(
    'button',
    {
      class: 'btn sm',
      onclick: () => {
        if (!sure) {
          sure = true;
          lv.textContent = 'Leave your partner?';
          return;
        }
        l.close();
        void g.hq();
      },
    },
    'Leave',
  );
  put(root, [
    h('header', null, h('h1', null, `Orbit, case ${c.no}`), h('span', { class: 'mute' }, `Room ${l.code}`), lv),
    h('div', { class: 'orbc' }, C.e, side),
  ]);
  g.nav && (g.nav.style.display = 'none');
  g.ui.append(root);
  draw();
  const loop = () => {
    if (!root.isConnected) return;
    if (!off) {
      C.draw();
      g.paused = true;
    }
    requestAnimationFrame(loop);
  };
  loop();
  void ll;
}

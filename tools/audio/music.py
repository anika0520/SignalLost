# Original score. One four-note motif (D A E C) and the Morse rhythm of LOST run through every cue. usage: music.py <out> [names]
import sys; from dsp import *
O = sys.argv[1]; only = sys.argv[2:]; HALL = reverb_ir(5.5, 5200, 11, .03); f_ = lambda m: 440 * 2 ** ((m - 69) / 12)
class Tr:
    def __init__(s, L, tail=8): s.L = L; s.x = np.zeros((int((L + tail) * SR), 2)); s.w = np.zeros_like(s.x)
    def add(s, y, at, g=1., pan=0., send=.3):
        if y.ndim == 1: y = st(y, pan)
        a = int(at * SR); e = min(len(s.x), a + len(y)); s.x[a:e] += y[:e - a] * g; s.w[a:e] += y[:e - a] * g * send
    def out(s, name, loop=True, br='128k', peak=.82, k=1.):
        n = int(s.L * SR); r = np.stack([fftconvolve(s.w[:, c], HALL[:, c]) for c in range(2)], 1); y = np.zeros((max(len(r), len(s.x)), 2)); y[:len(s.x)] += s.x; y[:len(r)] += r * .085 * k
        if loop: z = y[:n].copy(); t = y[n:]; m = min(n, len(t)); z[:m] += t[:m]
        else: z = y[:n] * np.minimum(1, (s.L - np.arange(n) / SR) / 3)[:, None]
        z = np.stack([filt(z[:, c], 28, 'high') for c in range(2)], 1); lo = np.stack([filt(z[:, c], 95) for c in range(2)], 1); z = z - lo * .42; z = np.tanh(z / (np.abs(z).max() + 1e-9) * 1.15); save(name, z, O, br, peak)
def sus(d, a, r): t = t_(d + r); return np.minimum(1, t / a) ** 1.5 * np.where(t < d, 1, np.maximum(0, 1 - (t - d) / r) ** 2)
def pad(m, d, a=4, r=5, br=1.4, seed=1, n=12, mv=.5):
    t = t_(d + r); g = np.random.default_rng(seed * 97 + int(m)); y = np.zeros((len(t), 2)); mod = lfo(d + r, .35, seed + int(m), 1 - mv, 1)
    for v in range(4):
        f = f_(m) * (1 + g.normal() * .0022); ph = 2 * np.pi * f * t + g.uniform(0, 6) + .25 * np.sin(2 * np.pi * g.uniform(.1, .3) * t); pn = (v - 1.5) / 1.8; s = np.zeros(len(t))
        for k in range(1, n + 1):
            if f * k > 9000: break
            s += np.sin(k * ph) * k ** -br * (mod ** (k * .22))
        y += st(s, pn)
    return y * sus(d, a, r)[:, None] * .22
def strg(m, d, a=1.2, r=1.8, seed=1, br=1.05, vib=.0035):
    t = t_(d + r); g = np.random.default_rng(seed * 31 + int(m)); y = np.zeros((len(t), 2))
    for v in range(5):
        f = f_(m) * (1 + g.normal() * .0018); vb = vib * np.minimum(1, t / 1.2) * np.sin(2 * np.pi * g.uniform(4.6, 5.8) * t + g.uniform(0, 6)); ph = 2 * np.pi * np.cumsum(f * (1 + vb)) / SR + g.uniform(0, 6); s = np.zeros(len(t))
        for k in range(1, 22):
            fk = f * k
            if fk > 8500: break
            s += np.sin(k * ph) * k ** -br * (1 + .9 * np.exp(-((fk - 1050) / 420) ** 2) + .7 * np.exp(-((fk - 2700) / 700) ** 2)) * np.exp(-fk / 6200)
        y += st(s, (v - 2) / 2.6)
    return y * sus(d, a, r)[:, None] * .11
def choir(m, d, a=3, r=4, seed=1, vow=(640, 1080, 2600)):
    t = t_(d + r); g = np.random.default_rng(seed * 13 + int(m)); y = np.zeros((len(t), 2))
    for v in range(6):
        f = f_(m) * (1 + g.normal() * .003); vb = .005 * np.sin(2 * np.pi * g.uniform(4.4, 5.6) * t + g.uniform(0, 6)); ph = 2 * np.pi * np.cumsum(f * (1 + vb)) / SR + g.uniform(0, 6); s = np.zeros(len(t))
        for k in range(1, 26):
            fk = f * k
            if fk > 5200: break
            s += np.sin(k * ph) * k ** -.7 * (np.exp(-((fk - vow[0]) / 170) ** 2) + .55 * np.exp(-((fk - vow[1]) / 190) ** 2) + .22 * np.exp(-((fk - vow[2]) / 380) ** 2) + .05)
        y += st(s, (v - 2.5) / 3)
    y += st(filt(noise(d + r), [1400, 5200], 'band') * .012); return y * sus(d, a, r)[:, None] * .20
def piano(m, v=.6, d=5.):
    t = t_(d); f = f_(m); g = np.random.default_rng(int(m)); y = np.zeros(len(t)); B = .00018 * (f / 220) ** 1.2
    for k in range(1, 15):
        fk = f * k * np.sqrt(1 + B * k * k)
        if fk > 9000: break
        a = k ** -(1.55 - .5 * v) * np.exp(-k * .06); dc = (.42 + .16 * k + f / 900)
        y += a * (np.sin(2 * np.pi * fk * t + g.uniform(0, 6)) * np.exp(-t * dc) + .5 * np.sin(2 * np.pi * fk * 1.0009 * t) * np.exp(-t * dc * .45))
    h = filt(g.normal(size=len(t)), [120, 1500], 'band') * np.exp(-t * 55) * .5; return (y * (1 - np.exp(-t * 420)) + h) * v * .42 * np.minimum(1, (d - t) / .3)
def rhodes(m, v=.6, d=5.): t = t_(d); f = f_(m); y = np.sin(2 * np.pi * f * t + (1.5 * v) * np.exp(-t * 2.2) * np.sin(2 * np.pi * f * t) + .5 * v * np.exp(-t * 9) * np.sin(2 * np.pi * f * 14 * t)); tr = .5 + .5 * np.sin(2 * np.pi * 4.1 * t); e = np.exp(-t * (.55 + f / 1400)) * (1 - np.exp(-t * 500)) * v * .5 * np.minimum(1, (d - t) / .3); return np.stack([y * e * (.55 + .45 * tr), y * e * (1 - .45 * tr)], 1)
def pluck(m, v=.6, d=3., damp=.9955, seed=1):
    f = f_(m); N = int(SR / f); b = filt(np.random.default_rng(seed + int(m)).uniform(-1, 1, N * 3), 5200)[N:2 * N]; y = np.zeros(int(d * SR)); y[:N] = b; p = b
    for i in range(N, len(y), N): q = damp * (.5 * p + .5 * np.roll(p, 1)); k = min(N, len(y) - i); y[i:i + k] = q[:k]; p = q
    body = filt(y, [180, 420], 'band') * .7; return (y + body) * v * .8 * np.minimum(1, (d - t_(d)) / .2)
def lead(m, d, a=.35, r=1.6, br=1.0, seed=1):  # slow brass-like synth
    t = t_(d + r); g = np.random.default_rng(seed); cut = np.minimum(1, t / (a * 2.2)) * np.exp(-np.maximum(0, t - a * 2.2) * .28); y = np.zeros((len(t), 2))
    for v in (-1, 1):
        f = f_(m) * (1 + v * .0035); vb = .006 * np.clip((t - .7) / 1, 0, 1) * np.sin(2 * np.pi * 5.1 * t); ph = 2 * np.pi * np.cumsum(f * (1 + vb)) / SR; s = np.zeros(len(t))
        for k in range(1, 18): s += np.sin(k * ph) / k ** br * np.exp(-(k * f) / (380 + 3000 * cut))
        y += st(s, v * .4)
    return y * sus(d, a, r)[:, None] * .26
def glass(m, v=.5, d=7.): t = t_(d); f = f_(m); return sum(np.sin(2 * np.pi * f * q * t + i) * a * np.exp(-t * k) for i, (q, a, k) in enumerate([(1, 1, .7), (2.76, .35, 1.4), (5.4, .16, 2.6), (8.9, .06, 4)])) * (1 - np.exp(-t * 60)) * v * .4 * np.minimum(1, (d - t) / .5)
def sub(m, d, a=2, r=3): t = t_(d + r); f = f_(m); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .12 * np.sin(6 * np.pi * f * t)) * sus(d, a, r) * .5
MORSE = [(0, 1), (2, 3), (6, 1), (8, 1), (12, 3), (16, 3), (20, 3), (26, 1), (28, 1), (30, 1), (34, 3)]
def morse(T, at, u=.13, m=86, g=.05, send=.9):
    for s, d in MORSE: L = d * u * .85; t = t_(L); y = np.sin(2 * np.pi * f_(m) * t) * np.minimum(1, np.minimum(t / .006, (L - t) / .012)); T.add(y, at + s * u, g, .35 * np.sin(s), send)
def boom(d=5): t = t_(d); return np.sin(2 * np.pi * np.cumsum(33 + 52 * np.exp(-t * 6)) / SR) * np.exp(-t * .9) + filt(noise(d), 110) * np.exp(-t * 2.2) * 3
def riser(d): t = t_(d); u = t / d; n = noise(d); y = sum(filt(n, [f, f * 1.5], 'band') * np.clip(1 - np.abs(u * 6 - i) / 1.6, 0, 1) for i, f in enumerate([180, 320, 600, 1100, 2100, 4000, 7000])); return y * u ** 2.2
MOT = [74, 69, 76, 72]
def hq():
    T = Tr(64); C = [[38, 50, 57, 60, 65, 76], [34, 50, 57, 62, 65, 72], [31, 50, 55, 58, 65, 69], [33, 50, 52, 57, 62, 67]]
    for i, c in enumerate(C):
        a = i * 16; T.add(sub(c[0], 13, 3, 5), a, .55, 0, .1); [T.add(pad(m, 12.5, 4.5, 6, 1.5, i + 1), a, .8, 0, .5) for m in c[1:]]; T.add(choir(c[3] + 12, 9, 5, 6, i, (420, 900, 2500)), a + 3, .35, 0, .8)
        for q in range(16): T.add(np.sin(2 * np.pi * np.cumsum(46 + 30 * np.exp(-t_(.5) * 30)) / SR) * np.exp(-t_(.5) * 9), a + q, .30 if q % 4 == 0 else .13, 0, .05)
    for i, (at, m, v) in enumerate([(4, 74, .5), (6, 69, .4), (9, 76, .5), (13, 72, .35), (20, 74, .45), (22, 69, .4), (25, 77, .5), (29, 76, .4), (36, 74, .5), (38, 70, .4), (41, 77, .45), (45, 74, .35), (52, 76, .5), (54, 69, .4), (57, 74, .45), (60, 67, .3)]): T.add(piano(m, v, 6), at, .55, .25 * (-1) ** i, .9); T.add(piano(m - 12, v * .5, 5), at, .35, -.2, .7)
    morse(T, 14.2); morse(T, 46.2, m=81, g=.04); T.out('m_hq')
def rovinj():
    T = Tr(64); C = [[38, 57, 62, 65, 69], [43, 59, 62, 67, 71], [34, 58, 62, 65, 69], [41, 57, 60, 65, 72], [38, 57, 62, 65, 69], [36, 55, 60, 64, 67], [34, 58, 62, 65, 74], [33, 57, 61, 64, 67]]
    for i, c in enumerate(C):
        a = i * 8; T.add(sub(c[0], 6, 1.5, 3), a, .34, 0, .1); [T.add(strg(m, 6.4, 2.2, 2.6, i + 1), a, .52, 0, .7) for m in c[1:]]; ar = [c[1], c[2], c[3], c[4], c[3], c[2], c[4], c[3]]
        for q in range(16): T.add(pluck(ar[q % 8] + (12 if q % 8 == 6 else 0), .34 + .12 * (q % 4 == 0), 2.6, .995, i), a + q * .5 + rng.uniform(0, .012), .60, .3 * np.sin(q * 1.3), .55)
    mel = [(1, 74, 1.5), (3, 69, 1), (4.5, 76, 2.5), (8.5, 74, 1), (10, 71, 1.5), (12, 74, 3), (17, 74, 1), (18.5, 77, 1.5), (20.5, 76, 2.5), (24.5, 72, 1), (26, 69, 1.5), (28, 72, 3), (33, 81, 1.5), (35, 77, 1), (36.5, 76, 2.5), (40.5, 79, 1), (42, 76, 1.5), (44, 72, 3), (49, 74, 1), (50.5, 77, 1.5), (52.5, 81, 2.5), (56.5, 76, 1), (58, 73, 1.5), (60, 69, 3)]
    for at, m, d in mel:  # tremolo mandolin line
        n = int(d * 11); [T.add(pluck(m, .20 + .16 * np.sin(np.pi * q / n), .5, .992, q % 3 + 7), at + q / 11 + rng.uniform(0, .006), .55, -.25, .8) for q in range(n)]
    for a in (15, 47): T.add(glass(86, .3), a, .3, .4, .9); T.add(glass(81, .3), a + .6, .3, -.4, .9)
    T.out('m_rovinj')
def hongkong():
    T = Tr(64); C = [[36, 58, 62, 63, 67], [32, 55, 60, 63, 70], [29, 56, 60, 63, 67], [31, 53, 59, 63, 68]] * 2
    for i, c in enumerate(C):
        a = i * 8; T.add(sub(c[0], 5.5, .05, 2.5), a, .6, 0, .08); T.add(sub(c[0] + (7 if i % 2 else 12), .5, .02, .5), a + 6.5, .4, 0, .08); [T.add(rhodes(m, .5, 7), a + .04 * j, .55, 0, .55) for j, m in enumerate(c[1:])]; [T.add(rhodes(m, .32, 4), a + 3.5 + .03 * j, .5, 0, .6) for j, m in enumerate(c[2:])]; [T.add(pad(m, 6.5, 3, 4, 1.25, i + 3, 10, .7), a, .38, 0, .6) for m in c[1:4]]
        for q in range(8): b = a + q; T.add(filt(noise(.18), [5200, 11000], 'band') * np.exp(-t_(.18) * 34), b + .5, .10, .3, .3); T.add(np.sin(2 * np.pi * np.cumsum(44 + 70 * np.exp(-t_(.4) * 34)) / SR) * np.exp(-t_(.4) * 10), b, .5 if q % 4 in (0,) else (.3 if q == 6 else 0), 0, .06)
        for q in (2, 6): T.add(filt(noise(.35), [900, 6000], 'band') * np.exp(-t_(.35) * 13), a + q, .16, -.1, .7)
    for at, m, d in [(9, 79, 2.2), (11.5, 75, 1.2), (13, 82, 3), (25, 79, 1.5), (27, 80, 1), (28.4, 77, 3), (41, 87, 2.4), (43.8, 82, 1.2), (45.3, 84, 3), (57, 79, 1.5), (59, 74, 1), (60.3, 75, 3)]: T.add(lead(m - 12, d, .4, 2.2, 1.0), at, .50, .15, .95)
    morse(T, 22, .12, 91, .035); morse(T, 54, .12, 91, .035); T.out('m_hongkong')
def longyearbyen():
    T = Tr(72); C = [[28, 52, 59, 66, 67], [24, 52, 55, 59, 66], [33, 52, 57, 59, 64], [35, 52, 54, 59, 64]]
    for i, c in enumerate(C):
        a = i * 18; T.add(sub(c[0], 14, 4, 6), a, .6, 0, .15); [T.add(choir(m, 12, 5, 6, i + 1), a + .4 * j, .55, 0, .9) for j, m in enumerate(c[1:])]; [T.add(pad(m + 12, 12, 6, 6, 1.9, i + 9, 8, .6), a, .35, 0, .7) for m in c[2:]]; T.add(strg(c[1] - 12, 13, 5, 5, i, 1.3), a, .4, 0, .6)
    for i, (at, m, v) in enumerate([(3, 76, .4), (6, 71, .35), (10, 78, .4), (15, 74, .3), (21, 76, .35), (24, 71, .35), (28, 79, .4), (33, 78, .3), (39, 76, .4), (42, 72, .3), (46, 81, .4), (51, 79, .3), (57, 76, .35), (60, 71, .35), (64, 83, .4), (68, 78, .3)]): T.add(glass(m, v), at, .75, .5 * (-1) ** i, 1.); T.add(piano(m - 12, v * .8, 7), at + .03, .5, -.3 * (-1) ** i, 1.)
    T.out('m_longyearbyen', k=1.3)
def reveal():
    T = Tr(46, 6); T.add(sub(26, 13, 6, 1), 1, .5, 0, .1); T.add(boom(6), 4, .9, 0, .4); [T.add(pad(m, 11, 7, 1.5, 1.4, 3), 4, .6, 0, .6) for m in (50, 57, 64)]; os = [62, 69, 76, 69, 64, 69, 77, 69]
    for q in range(52): at = 4.2 + q * .245; v = (q / 52) ** 1.5; T.add(strg(os[q % 8] - 12, .15, .03, .2, 1, 1.0), at, .25 + .9 * v, -.2, .5); T.add(strg(os[q % 8], .15, .03, .2, 2, 1.0), at, .8 * v, .2, .5); 
    for q in range(13): T.add(np.sin(2 * np.pi * np.cumsum(50 + 60 * np.exp(-t_(.6) * 24)) / SR) * np.exp(-t_(.6) * 7), 4 + q, .3 + .6 * q / 13, 0, .2)
    T.add(choir(62, 8, 7, .6, 2), 9, .6, 0, .9); T.add(choir(69, 8, 7, .6, 3), 9, .6, 0, .9); T.add(riser(8), 9, .75, 0, .4); T.add(boom(7), 17, 1.7, 0, .5)
    for i, c in enumerate([[34, 46, 53, 58, 62, 65, 74], [29, 48, 53, 57, 60, 69, 77], [36, 48, 55, 60, 64, 67, 76], [38, 50, 57, 62, 65, 69, 74], [34, 46, 53, 58, 62, 65, 77], [36, 48, 55, 60, 64, 67, 79]]):
        a = 17 + i * 3.2; T.add(sub(c[0], 2.7, .03, 1), a, .75, 0, .1); [T.add(strg(m, 2.8, .12 if i == 0 else .5, 1.4, i + 1), a, 1.05, 0, .7) for m in c[1:]]; [T.add(choir(m, 2.6, .5, 1.5, i + 1), a, .55, 0, .9) for m in c[3:]]; T.add(boom(3), a, .5, 0, .3) if i in (2, 4) else None
    for at, m in [(17, 86), (18.6, 81), (20.2, 88), (23.4, 84), (26.6, 86), (28.2, 81), (29.8, 89), (33, 91)]: T.add(piano(m, .9, 5), at, .8, 0, .9); T.add(piano(m - 12, .8, 5), at, .6, 0, .8); T.add(glass(m, .5), at, .3, .3, 1)
    a = 36.2; T.add(sub(38, 6, .3, 4), a, .6, 0, .1); [T.add(strg(m, 6, .8, 4, 9), a, .75, 0, .8) for m in (50, 57, 62, 66, 69)]; [T.add(piano(m, .5, 6), a + i * 1.3, .7, 0, 1) for i, m in enumerate([74, 69, 76, 78])]; T.out('m_reveal', False, '160k')
def intro():
    T = Tr(34, 4); T.add(sub(26, 26, 8, 6), 0, .5, 0, .2); [T.add(pad(m, 9, 6, 4, 1.7, 5, 9), 3, .4, 0, .7) for m in (50, 57)]; T.add(riser(6.4), 10.6, .8, 0, .5); T.add(boom(8), 17, 1.6, 0, .6)
    for i, c in enumerate([[50, 57, 60, 65, 76], [46, 53, 57, 62, 74]]): [T.add(pad(m, 6.5, 1.2, 5, 1.35, i + 2), 17 + i * 7.5, .8, 0, .6) for m in c]; T.add(choir(c[3], 6, 1.5, 4, i), 17 + i * 7.5, .5, 0, .9)
    [T.add(piano(m, .7, 7), 17.2 + i * 1.6, .8, .2 * (-1) ** i, 1) for i, m in enumerate(MOT)]; morse(T, 6.2, .12, 84, .06); T.out('m_intro', False)
def finale():
    T = Tr(56, 6); T.add(sub(26, 48, 8, 6), 0, .5, 0, .2)
    for i, c in enumerate([[50, 57, 65], [50, 58, 65], [50, 55, 64], [49, 57, 64]] ): [T.add(strg(m, 10, 4, 4, i + 2, 1.25), i * 12, .5, 0, .8) for m in c]; T.add(choir(c[2] + 12, 9, 5, 5, i, (380, 850, 2400)), i * 12 + 2, .4, 0, 1)
    for i, (at, m) in enumerate([(4, 74), (7, 69), (10, 76), (14, 72), (20, 74), (23, 69), (26, 77), (30, 76), (38, 74), (41, 69), (44, 76), (48, 72)]): T.add(piano(m, .5, 8), at, .7, .3 * (-1) ** i, 1); T.add(piano(m - 12, .35, 8), at, .5, 0, .9)
    morse(T, 33, .15, 81, .07); T.out('m_finale', False)
for fn in (hq, rovinj, hongkong, longyearbyen, reveal, intro, finale):
    if not only or fn.__name__ in only: fn(); print(fn.__name__, flush=True)

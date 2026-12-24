# Every sound effect is synthesised here. usage: sfx.py <out>
import sys; from dsp import *
O = sys.argv[1]; R1 = reverb_ir(1.6, 5000, 3); R3 = reverb_ir(3.8, 4200, 5); mono = lambda s: s.mean(1)
def bell(f, d, br=1., seed=0):  # church bell partials: hum, prime, tierce, quint, nominal and up
    t = t_(d); y = 0; r = np.random.default_rng(seed)
    for m, a, k in [(.5, .55, .55), (1, .9, .9), (1.183, .62, 1.1), (1.506, .30, 1.5), (2, 1.0, 1.3), (2.514, .36, 2.2), (2.662, .30, 2.4), (3.011, .32, 2.6), (4.166, .24, 3.6), (5.433, .16, 5), (6.796, .10, 7)]:
        for dt in (-1, 1): y = y + a * br ** max(0, m - 1) * np.sin(2 * np.pi * f * m * (1 + dt * .0006) * t + r.uniform(0, 6)) * np.exp(-t * k * .42)
    n = filt(r.normal(size=len(t)), [f * 2, f * 9], 'band') * np.exp(-t * 60); return y * (1 - np.exp(-t * 900)) + n * 1.6
b = np.zeros(int(19 * SR)); 
for f, st0, per, g in [(233.1, 0, 2.02, 1), (277.2, .62, 1.79, .8), (349.2, 1.18, 1.57, .62)]:
    T = st0
    while T < 12.5: x = bell(f, 6.2, .8, int(T * 100)) * g * rng.uniform(.8, 1); s = int(T * SR); e = min(len(b), s + len(x)); b[s:e] += x[:e - s]; T += per * rng.uniform(.985, 1.015)
b = mono(wet(st(filt(b, 3600)), R3, .06)); save('bells', b[:int(19 * SR)] * np.minimum(1, (19 - t_(19)) / 3), O, '96k')
D = 16; w = loopf(noise(D), lambda f: 1 / f ** .75 * (f > 60)); w /= np.abs(w).max(); sw = lfo(D, .30, 4, .18, 1) ** 1.8; hs = loopf(noise(D), lambda f: np.exp(-((np.log2(f) - 11.8) / 1.3) ** 2)); hs /= np.abs(hs).max(); lap = np.maximum(0, np.sin(2 * np.pi * t_(D) * 9 / D + 3 * lfo(D, .5, 9))) ** 6; gl = loopf(noise(D), lambda f: np.exp(-((np.log2(f) - 9.2) / .5) ** 2)); gl /= np.abs(gl).max(); save('sea', w * (.35 + .65 * sw) + hs * sw ** 2 * .42 + gl * lap * .45, O, '80k')
def gull(d=.55, f=1150): t = t_(d); f0 = f * (1 + .55 * np.sin(np.pi * np.minimum(1, t / d * 1.15)) - .25 * t / d); ph = 2 * np.pi * np.cumsum(f0) / SR; y = sum(np.sin(ph * k) / k ** .8 for k in range(1, 7)); return np.tanh(y * 1.3) * np.sin(np.pi * t / d) ** .5
g = np.zeros(int(5.4 * SR)); T = .1
for i in range(7): x = gull(rng.uniform(.28, .62), rng.uniform(980, 1300)) * rng.uniform(.4, 1); s = int(T * SR); g[s:s + len(x)] += x; T += rng.uniform(.34, .8)
save('gulls', mono(wet(st(filt(g, [500, 6000], 'band')), R3, .05))[:int(6.5 * SR)], O, '64k')
s = np.zeros(int(4 * SR))
for i in range(26): d = rng.uniform(.05, .10); t = t_(d); x = np.sin(2 * np.pi * np.cumsum(rng.uniform(5200, 7000) - 1900 * t / d) / SR) * np.sin(np.pi * t / d); k = int(rng.uniform(.1, 3.6) * SR); s[k:k + len(x)] += x * rng.uniform(.2, 1)
save('swifts', mono(wet(st(s), R3, .05))[:int(5 * SR)], O, '64k')
D = 9; d_ = np.zeros(int(D * SR))
for i in range(17): L = .09; t = t_(L); f = rng.uniform(900, 2300); x = np.sin(2 * np.pi * (f * t + 2600 * t ** 2)) * np.exp(-t * 60); k = int(rng.uniform(0, D - .2) * SR); d_[k:k + len(x)] += x * rng.uniform(.25, 1)
F = np.fft.rfft(np.concatenate([mono(R1), np.zeros(int(D * SR) - len(R1))])); d_ = d_ + np.fft.irfft(np.fft.rfft(d_) * F, len(d_)) * .05; save('drip', d_, O, '64k')
D = 14
def rainch(seed, hard): r = np.random.default_rng(seed); x = loopf(r.normal(size=int(D * SR)), lambda f: f ** .25 * np.exp(-(f / 7800) ** 2) * (1 / (1 + (260 / f) ** 2))); x /= np.abs(x).max(); y = np.zeros(int(D * SR)); n = int(1500 * D * hard); ix = r.integers(0, len(y), n); y[ix] = r.exponential(size=n); y = loopf(y, lambda f: np.exp(-((np.log2(f) - 11.4) / 1.1) ** 2)); y /= np.abs(y).max(); lo = loopf(r.normal(size=int(D * SR)), lambda f: 1 / f * (f > 40) * (f < 500)); lo /= np.abs(lo).max(); return x * .55 + y * .8 + lo * .32
save('rain', np.stack([rainch(1, 1), rainch(2, 1)], 1), O, '128k')
rg = np.stack([rainch(3, .3), rainch(4, .3)], 1); rg = np.stack([loopf(rg[:, c], lambda f: 1 / (1 + (f / 1500) ** 2)) for c in range(2)], 1); save('rainglass', mono(rg), O, '64k')
# Hong Kong audible crossing: slow repeating knock while the red man shows (about 0.9 s apart), then the fast run
D = 14.4; k = np.zeros(int(D * SR)); 
def tick(): t = t_(.05); return (np.sin(2 * np.pi * 1180 * t) + .6 * np.sin(2 * np.pi * 2390 * t) + .3 * np.sin(2 * np.pi * 640 * t)) * np.exp(-t * 95) + filt(noise(.05), [1500, 6000], 'band') * np.exp(-t * 260) * .6
T = 0.
while T < 9.7: x = tick(); s = int(T * SR); k[s:s + len(x)] += x; T += .92
while T < D - .12: x = tick(); s = int(T * SR); k[s:s + len(x)] += x * 1.05; T += .105
save('ticks', k + .0, O, '72k')
def hum(f, D, n=12, dec=.75, wob=.0): t = t_(D); f = round(f * D) / D; return sum(np.sin(2 * np.pi * f * i * t + i * i) * dec ** i for i in range(1, n))
t = t_(8); nz = lambda a, b, D: (lambda x: x / np.abs(x).max())(loopf(noise(D), lambda f: (f > a) * (f < b) / f ** .3)); crk = np.zeros(8 * SR); ix = rng.integers(0, 8 * SR, 46); crk[ix] = rng.uniform(-1, 1, 46); crk = loopf(crk, lambda f: np.exp(-((np.log2(f) - 11.5) / 1) ** 2)); crk /= np.abs(crk).max(); save('neonhum', hum(100, 8, 22, .84) * .25 * lfo(8, 1.5, 3, .7, 1) + nz(3000, 9000, 8) * .05 + crk * .35, O, '64k'); save('lamphum', hum(100, 8, 9, .6) * .5 + nz(2000, 7000, 8) * .03, O, '48k')
D = 10; sz = loopf(noise(D), lambda f: np.exp(-((np.log2(f) - 12.4) / .9) ** 2)); sz /= np.abs(sz).max(); pop = np.zeros(int(D * SR)); ix = rng.integers(0, len(pop), 700); pop[ix] = rng.exponential(size=700); pop = loopf(pop, lambda f: np.exp(-((np.log2(f) - 11.7) / 1.2) ** 2)); pop /= np.abs(pop).max(); save('sizzle', sz * lfo(D, 1.2, 6, .35, 1) * .6 + pop * .9, O, '72k')
D = 8; t = t_(D); fire = 25.; e = np.zeros(int(D * SR)); T = 0.; r = np.random.default_rng(5)
while T < D - .06: L = t_(.05); x = np.sin(2 * np.pi * 62 * L) * np.exp(-L * 70) + .4 * np.sin(2 * np.pi * 148 * L) * np.exp(-L * 90); s = int(T * SR); e[s:s + len(x)] += x * r.uniform(.75, 1); T += 1 / fire * r.uniform(.985, 1.015)
save('engine', e + nz(80, 900, D) * .10, O, '64k'); save('generator', hum(50, 8, 14, .8) * .3 * (1 + .25 * np.sin(2 * np.pi * 12.5 * t)) + nz(60, 1400, 8) * .18, O, '56k')
D = 9; t = t_(D); th = filt(noise(D), 190, 'low', 2) * (np.exp(-t * .55) * (1 - np.exp(-t * 3)) * (.5 + .5 * lfo(D, 2.2, 8))) * 6 + filt(noise(D), 900) * np.exp(-t * 2.6) * (1 - np.exp(-t * 7)) * .5; save('thunder', mono(wet(st(th), R3, .05))[:int(10 * SR)], O, '72k')
D = 16; c = loopf(noise(D), lambda f: 1 / f ** 1.1 * (f > 45) * np.exp(-(f / 900) ** 2)); c /= np.abs(c).max(); save('cityhum', c * lfo(D, .5, 2, .6, 1) + hum(58, D, 5, .5) * .05, O, '64k')
wn = np.zeros((int(20 * SR), 2)); 
for ch in range(2):
    base = loopf(noise(20), lambda f: 1 / f ** .9 * (f > 50) * np.exp(-(f / 1400) ** 2)); base /= np.abs(base).max(); y = base * lfo(20, .35, 11, .25, 1)
    for q, fc in enumerate([430, 690, 1120]): z = loopf(noise(20), lambda f: np.exp(-((f - fc) / (fc * .05)) ** 2)); z /= np.abs(z).max(); y = y + z * lfo(20, .45, 20 + q + ch, 0, 1) ** 3 * [.34, .26, .16][q]
    wn[:, ch] = y
save('arcticwind', wn, O, '112k')
def howl(d, f): t = t_(d); u = t / d; f0 = f * (1 + .42 * np.sin(np.pi * np.minimum(1, u * 1.7)) ** .7 * (u < .588) + .42 * (u >= .588) * (1 - (u - .588) / .412 * .75)) * (1 + .008 * np.sin(2 * np.pi * 5.3 * t)); ph = 2 * np.pi * np.cumsum(f0) / SR; return sum(np.sin(ph * k) * a for k, a in [(1, 1), (2, .5), (3, .22), (4, .09), (5, .04)]) * np.sin(np.pi * np.minimum(1, u * 6) / 2) * np.minimum(1, (1 - u) * 4)
h = np.zeros(int(11 * SR))
for T, d, f, g in [(.1, 3.2, 370, 1), (1.4, 3.8, 440, .8), (2.6, 3.0, 330, .7), (4.4, 4.0, 410, .9), (5.6, 3.6, 495, .6), (6.8, 3.0, 350, .7)]: x = howl(d, f) * g; s = int(T * SR); h[s:s + len(x)] += x
save('huskies', mono(wet(st(filt(h, 2600)), R3, .09))[:int(13 * SR)], O, '72k')
t = t_(3.4); f0 = 210 + 60 * lfo(3.4, 3, 7) + 40 * np.sin(t * 2); cc = np.sign(np.sin(2 * np.pi * np.cumsum(f0) / SR)) * (lfo(3.4, 24, 5) > .5) * np.sin(np.pi * t / 3.4) ** 2; save('cablecreak', mono(wet(st(filt(cc, [300, 2600], 'band')), R3, .08))[:int(5 * SR)], O, '64k')
D = 16; hq = hum(50, D, 6, .5) * .16 + (lambda x: x / np.abs(x).max())(loopf(noise(D), lambda f: 1 / f ** .8 * (f > 70) * np.exp(-(f / 2200) ** 2))) * .5; tt = t_(D); bp = np.zeros(int(D * SR))
for i in range(7): L = t_(.07); x = np.sin(2 * np.pi * rng.choice([1320, 1760, 1980]) * L) * np.sin(np.pi * L / .07) * .04; s = int(rng.uniform(.2, D - .3) * SR); bp[s:s + len(x)] += x
save('hqroom', hq + bp, O, '64k'); t = t_(8); save('holo', sum(np.sin(2 * np.pi * round(f * 8) / 8 * t) * a * (1 + .5 * np.sin(2 * np.pi * round(m * 8) / 8 * t)) for f, a, m in [(110, .5, .25), (220.5, .3, .375), (331, .16, .5), (662, .07, .75), (1325, .03, 1)]), O, '56k')
# ---- foley: four footsteps per surface, one second apart
def sprite(name, fn, n=4, gap=.6): y = np.zeros(int(n * gap * SR)); 
for name in ['stone', 'wet', 'snow', 'hard']:
    y = np.zeros(int(6 * .6 * SR))
    for i in range(6):
        L = .42; t = t_(L); r = np.random.default_rng(i + 50); heel = np.exp(-t * 70); toe = np.exp(-np.maximum(0, t - .085) * 85) * (t > .085) * .6; n = r.normal(size=len(t)); f = r.uniform(.9, 1.1)
        if name == 'stone': x = filt(n, [180 * f, 2600 * f], 'band') * (heel + toe) + np.sin(2 * np.pi * 95 * f * t) * np.exp(-t * 55) * .8
        elif name == 'hard': x = filt(n, [350 * f, 3800 * f], 'band') * (np.exp(-t * 120) + toe * .7) + np.sin(2 * np.pi * 130 * f * t) * np.exp(-t * 60) * .9
        elif name == 'wet': x = filt(n, [160 * f, 2000 * f], 'band') * (heel + toe) * .8 + np.sin(2 * np.pi * 88 * f * t) * np.exp(-t * 55) * .7 + filt(r.normal(size=len(t)), [2200, 8200], 'band') * np.exp(-((t - .06) / .055) ** 2) * .55
        else:
            g = np.zeros(len(t)); ix = (r.beta(1.4, 2.6, 260) * .30 * SR).astype(int); g[ix] = r.uniform(-1, 1, 260); x = filt(g, [700 * f, 5200], 'band') * 7 + filt(n, [240, 1500], 'band') * np.exp(-((t - .09) / .07) ** 2) * .30
        s = int(i * .6 * SR); y[s:s + len(x)] += x * r.uniform(.8, 1)
    save('step_' + name, y, O, '80k')
# ---- interface and mechanics
def tone(f, d, a=.004, k=8, h=(1, .3, .1)): t = t_(d); return sum(np.sin(2 * np.pi * f * (i + 1) * t) * g for i, g in enumerate(h)) * np.minimum(1, t / a) * np.exp(-t * k)
U = {}
U['hover'] = tone(2100, .06, .002, 70) * .5 + filt(noise(.06), 5000, 'high') * np.exp(-t_(.06) * 200) * .15
x = np.zeros(int(.16 * SR)); a = tone(640, .10, .001, 55); x[:len(a)] += a; a = tone(1280, .1, .001, 60); x[int(.035 * SR):int(.035 * SR) + len(a)] += a * .7; U['click'] = x
def mix(d, *p): y = np.zeros(int(d * SR)); [y.__setitem__(slice(int(s * SR), int(s * SR) + len(q)), y[int(s * SR):int(s * SR) + len(q)] + q) for s, q in p]; return y
sweep = lambda a, b, d: np.sin(2 * np.pi * np.cumsum(a * (b / a) ** (t_(d) / d)) / SR)
U['open'] = mix(.5, (0, filt(noise(.32), [900, 5200], 'band') * np.sin(np.pi * t_(.32) / .32) ** 2 * .5), (.05, tone(523, .4, .01, 9) * .5), (.12, tone(784, .36, .01, 9) * .5)); U['close'] = mix(.4, (0, filt(noise(.24), [700, 3600], 'band') * np.sin(np.pi * t_(.24) / .24) ** 2 * .5), (.02, tone(784, .3, .01, 14) * .4), (.08, tone(523, .3, .01, 14) * .4))
U['pin'] = mix(.5, (0, filt(noise(.03), [800, 5000], 'band') * np.exp(-t_(.03) * 160)), (.004, tone(220, .16, .001, 34, (1, .5, .3))), (.03, tone(1318, .4, .002, 10) * .35))
def pluck(f, d, seed=1, damp=.996): 
    N = int(SR / f); b = np.random.default_rng(seed).uniform(-1, 1, N); y = np.zeros(int(d * SR)); y[:N] = b
    for i in range(N, len(y), N): m = min(N, len(y) - i); p = y[i - N:i]; q = np.roll(p, 1); y[i:i + m] = (damp * .5 * (p + q))[:m]
    return y
U['link'] = mix(1.4, (0, pluck(196, 1.3, 1)), (.07, pluck(293.7, 1.3, 2) * .8), (.14, pluck(440, 1.2, 3) * .7)); U['nolink'] = mix(.6, (0, filt(pluck(98, .5, 4, .96), 1200)), (.09, filt(pluck(92.5, .5, 5, .96), 1200)))
U['found'] = mono(wet(st(mix(2.0, (0, tone(587.3, 1.6, .004, 3.4)), (.09, tone(880, 1.6, .004, 3.2) * .8), (.18, tone(1318.5, 1.6, .004, 3) * .6), (0, tone(146.8, .9, .01, 5) * .6))), R3, .05))[:int(3.2 * SR)]
U['shutter'] = mix(.35, (0, filt(noise(.02), [1500, 8000], 'band') * np.exp(-t_(.02) * 220)), (.045, filt(noise(.05), [700, 5000], 'band') * np.exp(-t_(.05) * 90) * .8), (.11, filt(noise(.03), [1200, 7000], 'band') * np.exp(-t_(.03) * 180) * .7)); U['page'] = mix(.5, (0, filt(noise(.42), [1400, 9000], 'band') * (np.sin(np.pi * t_(.42) / .42) ** 1.5) * lfo(.42, 40, 3, .3, 1)))
U['type'] = filt(noise(.03), [1800, 7000], 'band') * np.exp(-t_(.03) * 190) + tone(320, .03, .0005, 130) * .6; U['stamp'] = mix(.7, (0, np.sin(2 * np.pi * np.cumsum(120 * np.exp(-t_(.4) * 9) + 44) / SR) * np.exp(-t_(.4) * 9)), (0, filt(noise(.12), 2400) * np.exp(-t_(.12) * 46) * .8)); U['error'] = mix(.5, (0, tone(196, .22, .003, 12, (1, .6, .5))), (.14, tone(185, .3, .003, 11, (1, .6, .5))))
d = 1.1; t = t_(d); U['lock'] = mono(wet(st(mix(1.6, (0, np.sin(2 * np.pi * np.cumsum(60 + 90 * np.exp(-t * 18)) / SR) * np.exp(-t * 5) * 1.2), (0, filt(noise(d), [2500, 9000], 'band') * np.exp(-t * 14) * .5), (.02, tone(587.3, 1.4, .003, 3) * .45), (.02, tone(1174.7, 1.4, .003, 3.4) * .3))), R3, .05))[:int(3 * SR)]
d = 5.2; t = t_(d); up = np.minimum(1, t / .5) * np.exp(-np.maximum(0, t - .5) * .8); n = noise(d); lo = filt(n, 260) * 3.4 * up; hi = sum(filt(n, [f, f * 1.25], 'band') * np.exp(-((t - c) / .75) ** 2) for f, c in [(500, .5), (900, 1.1), (1600, 1.8), (2900, 2.6), (5200, 3.5)]) * 1.1; sh = np.zeros(len(t)); ix = (np.random.default_rng(2).beta(1.5, 2.5, 420) * 4.6 * SR).astype(int); 
for q in ix: L = t_(.05); f = rng.choice([1174.7, 1760, 2349, 2637, 3520]); sh[q:q + len(L)] += np.sin(2 * np.pi * f * L) * np.exp(-L * 70) * rng.uniform(.02, .12)
U['wave'] = wet(np.stack([lo + hi + sh, lo + np.roll(hi, 300) + np.roll(sh, 900)], 1), R3, .05)[:int(6.6 * SR)]
d = 1.7; t = t_(d); U['ping'] = mono(wet(st(np.sin(2 * np.pi * np.cumsum(1560 - 420 * (1 - np.exp(-t * 3))) / SR) * np.exp(-t * 4.4) * np.minimum(1, t / .004)), R3, .10))[:int(3.4 * SR)]
d = 6; t = t_(d); U['boom'] = wet(st(np.sin(2 * np.pi * np.cumsum(34 + 60 * np.exp(-t * 5)) / SR) * np.exp(-t * .8) * 1.4 + filt(noise(d), 120) * np.exp(-t * 1.6) * 4), R3, .05)[:int(8 * SR)]
d = 2.6; t = t_(d); gx = np.random.default_rng(6); st_ = filt(noise(d), [600, 7000], 'band') * (np.repeat(gx.uniform(size=int(d * 26) + 1), SR // 26)[:len(t)] > .42) * np.exp(-t * .5); U['static'] = st_ + .25 * sweep(3000, 400, d) * (np.repeat(gx.uniform(size=int(d * 9) + 1), SR // 9)[:len(t)] > .7) * np.exp(-t); U['cork'] = mix(.16, (0, filt(noise(.05), 1800) * np.exp(-t_(.05) * 90)), (0, tone(160, .1, .001, 50)))
U['achieve'] = mono(wet(st(mix(2.4, *[(i * .085, tone(f, 1.8, .004, 2.8) * .6) for i, f in enumerate([587.3, 740, 880, 1174.7])])), R3, .05))[:int(3.4 * SR)]
for k_, v in U.items(): save(k_, v, O, '96k')
print(len(U), 'interface sounds')

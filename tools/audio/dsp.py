import numpy as np, subprocess
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; rng = np.random.default_rng(842)
def t_(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.normal(size=int(d * SR))
def filt(x, f, kind='low', o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
def loopf(x, shape):  # circular spectral shaping: seamless loops
    F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F * shape(np.maximum(f, 1)), len(x))
def lfo(d, rate, seed, lo=0., hi=1.):  # smooth random curve, periodic over d
    r = np.random.default_rng(seed); n = max(3, int(d * rate)); p = r.uniform(size=n); x = np.arange(int(d * SR)) / SR / d * n; i = x.astype(int); f = x - i; f = f * f * (3 - 2 * f); return lo + (hi - lo) * (p[i % n] * (1 - f) + p[(i + 1) % n] * f)
def env(d, a, r, L=None): t = t_(L or d + r); return np.clip(np.minimum(t / max(a, 1e-4), 1), 0, 1) * np.where(t < d, 1, np.exp(-(t - d) / max(r / 4, 1e-4)))
LOOPS = {'sea', 'drip', 'rain', 'rainglass', 'ticks', 'neonhum', 'lamphum', 'sizzle', 'engine', 'generator', 'cityhum', 'arcticwind', 'hqroom', 'holo', 'm_hq', 'm_rovinj', 'm_hongkong', 'm_longyearbyen'}
def save(name, x, out, br='112k', peak=.89):
    x = np.asarray(x, np.float32)
    if name in LOOPS:  # loop files carry half a second of their own beginning, so players can loop past codec padding
        import json, os; mf = f'{out}/loops.json'; m = json.load(open(mf)) if os.path.exists(mf) else {}; m[name] = round(len(x) / SR, 5); json.dump(m, open(mf, 'w')); x = np.concatenate([x, x[:SR // 2]])
    m = np.abs(x).max() + 1e-9; x = x / m * peak; ch = 1 if x.ndim == 1 else 2; p = subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(ch),'-i','-','-b:a',br,f'{out}/{name}.mp3'], stdin=subprocess.PIPE); p.communicate(x.astype(np.float32).tobytes())
def reverb_ir(d, bright=6000, seed=1, pre=.02):
    r = np.random.default_rng(seed); t = t_(d); L = []
    for c in range(2):
        n = r.normal(size=len(t)); a = filt(n, bright) * np.exp(-t * 6.9 / d); b = filt(n, bright * .25) * np.exp(-t * 6.9 / d * .7); y = a * .6 + b; k = int(pre * SR); L.append(np.concatenate([np.zeros(k), y])[:len(t)])
    ir = np.stack(L, 1); return ir / np.sqrt((ir ** 2).sum(0).mean())
def wet(x, ir, k, wrap=False):  # x: [n,2]
    n = len(x); y = np.stack([fftconvolve(x[:, c], ir[:, c]) for c in range(2)], 1)
    if wrap: w = y[:n].copy(); tail = y[n:]; m = min(len(tail), n); w[:m] += tail[:m]; return x + w * k
    z = np.zeros_like(y); z[:n] = x; return z + y * k
def st(x, pan=0.): a = (pan + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)], 1)

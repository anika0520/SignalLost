# Narration with Kokoro-82M (Apache-2.0), then period-correct radio damage. usage: voice.py <model> <voices> <out>
import sys, numpy as np, subprocess, os, json
from kokoro_onnx import Kokoro
from scipy.signal import butter, sosfilt, resample_poly
k = Kokoro(sys.argv[1], sys.argv[2]); out = sys.argv[3]; SR = 24000; rng = np.random.default_rng(4)
bp = lambda x, a, b, o=4: sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def enc(name, x, br='64k'):
    x = x / (np.abs(x).max() + 1e-9) * .89; p = subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','44100','-b:a',br,f'{out}/{name}.mp3'], stdin=subprocess.PIPE); p.communicate(x.astype(np.float32).tobytes())
def radio(x, dmg):
    pad = np.zeros(int(.35 * SR)); x = np.concatenate([pad, x, np.zeros(int(.5 * SR))]); t = np.arange(len(x)) / SR
    y = bp(x, 380, 2900 - 700 * dmg); y = np.tanh(y * 5.5 / (np.abs(y).max() + 1e-6)) * .7; wob = 1 + .5 * dmg * np.sin(2 * np.pi * (.7 * t + .4 * np.sin(2 * np.pi * .23 * t))); y *= np.clip(wob, .25, 1.6)
    n = bp(rng.normal(size=len(x)), 700, 5200, 2) * .055; hum = .012 * np.sin(2 * np.pi * 100 * t) + .010 * np.sin(2 * np.pi * (1900 + 300 * np.sin(t * .9)) * t / 1.0) * dmg
    g = np.ones(len(x)); 
    for _ in range(int(3 + 9 * dmg)): s = rng.integers(0, len(x)); L = int(rng.uniform(.015, .07) * SR); g[s:s + L] *= rng.uniform(.0, .3)
    cr = np.zeros(len(x)); idx = rng.integers(0, len(x), int(26 * dmg * len(x) / SR)); cr[idx] = rng.uniform(-1, 1, len(idx)); cr = bp(cr, 500, 6000, 2) * .8
    e = np.minimum(1, np.minimum(t / .06, (t[-1] - t) / .12)); return (y * g + n * (1 + 2 * dmg) + hum + cr) * e
W = 'bf_emma'
T = {'intro1': "If you're receiving this transmission... something has gone wrong.", 'intro2': "We don't know where it originated. We don't know who sent it.", 'intro3': "And we don't know how long it will remain accessible.",
 'r_form': "There was a square. And it was named for a bridge that wasn't there.", 'r_colour': "The shutters were green. I remember the light was going.", 'r_language': "Everything was written twice.", 'r_distance': "From the quay, you could watch the sun go down into the water.", 'r_sound': "The bells were still ringing when we left.",
 'h_form': "It rained the whole night. We stood under the signs and waited.", 'h_colour': "The taxis were red. All of them.", 'h_language': "Every sign was lit. And none of them were for us.", 'h_distance': "I looked right, like it told me to. I should have looked up.", 'h_sound': "Count the ticking. When it runs... you run.",
 'l_form': "The houses don't touch the ground here.", 'l_colour': "It was noon. I know it was noon. I checked twice.", 'l_language': "The sign says it applies to everywhere.", 'l_distance': "The sky was red. It should have been green.", 'l_sound': "We have not seen the sun since October.",
 'f1': "Three places. Three bearings. Draw the lines.", 'f2': "They don't cross where the signal was sent. They cross where it was heard.", 'f3': "This is your voice, Investigator. You recorded it. You just haven't left yet."}
DMG = {'intro': .55, 'form': .8, 'colour': .6, 'language': .45, 'distance': .3, 'sound': .15, 'f': .1}
for n, s in T.items():
    a, sr = k.create(s, voice=W, speed=.86, lang='en-gb'); d = next((v for q, v in DMG.items() if q in n and q != 'f'), .1); enc('v_' + n, radio(a, d))
NV = {'hello': "Welcome back, Investigator. Another signal is waiting.", 'first': "I'm Nova. I read signals. You read places.", 'howto': "This place is broken. Walk toward the noise, raise the receiver, and tune until the beating stops.", 'form': "Form recovered.", 'colour': "Colour recovered.", 'language': "Language recovered.", 'distance': "Distance recovered.", 'sound': "Sound recovered.", 'restored': "Signal restored. Now read it. What happened here, and where are we?", 'logged': "Logged.", 'link': "That holds.", 'nolink': "Those two don't constrain each other.", 'board': "You have enough to start connecting. Open the board.", 'submit': "Final answer received. Stand by.", 'rovinj': "Rovinj, Croatia.", 'hongkong': "Temple Street, Hong Kong.", 'longyearbyen': "Longyearbyen, Svalbard.", 'close': "You found it.", 'far': "Not there. But you were listening to the right things.", 'partner': "Your partner is on the line.", 'daily': "Today's lost signal. One coastline. Five credits."}
from scipy.signal import fftconvolve
ir = rng.normal(size=int(.5 * SR)) * np.exp(-np.arange(int(.5 * SR)) / SR * 14)
for n, s in NV.items():
    a, sr = k.create(s, voice='af_heart', speed=.96, lang='en-us'); a = sosfilt(butter(2, 110, 'high', fs=SR, output='sos'), a); w = fftconvolve(a, ir)[:len(a) + 6000]; b = np.zeros(len(w)); b[:len(a)] = a; c = np.zeros(len(w)); D = int(.011 * SR); c[D:D + len(a)] = a; enc('n_' + n, b + .28 * c + w / (np.abs(w).max() + 1e-6) * .055)
# tavern murmur and radio chatter, built from layered speech pushed far out of intelligibility
L = int(14 * SR); mur = np.zeros(L); lines = ["Buonasera, un tavolo per due, per favore, vicino al mare.", "Ma certo, venite, venite, stasera abbiamo il pesce fresco.", "No no, ti dico che era ieri, non oggi.", "Allora, un'altra bottiglia, e poi andiamo a casa."]
for i in range(16):
    v = ['if_sara', 'im_nicola'][i % 2]; a, _ = k.create(lines[i % 4], voice=v, speed=float(rng.uniform(.85, 1.15)), lang='it'); s = rng.integers(0, L); g = rng.uniform(.3, 1); ix = (s + np.arange(len(a))) % L; mur[ix] += a * g
R = np.fft.rfft(np.concatenate([rng.normal(size=int(.9 * SR)) * np.exp(-np.arange(int(.9 * SR)) / SR * 6), np.zeros(L - int(.9 * SR))])); mur = .3 * mur + np.fft.irfft(np.fft.rfft(mur) * R, L) * .04; mur = np.fft.irfft(np.fft.rfft(mur) * (1 / (1 + (np.fft.rfftfreq(L, 1 / SR) / 1300) ** 4)), L); json.dump({'murmur': 14.0, 'radiochatter': 13.6}, open(out + '/loops.json', 'w')); enc('murmur', np.concatenate([mur, mur[:SR // 2]]), '56k')
ch = np.zeros(L); w = ["four, four, seven, one, nine", "seven, seven, zero, three", "eight, four, two. eight, four, two"]
for i, s in enumerate(w): a, _ = k.create(s, voice='bm_george', speed=.8, lang='en-gb'); s0 = int((.6 + i * 4.4) * SR); ch[s0:s0 + len(a)] += a[:L - s0]
y = radio(ch, .75)[:L]; f = int(.4 * SR); y[:f] = y[:f] * np.linspace(0, 1, f) + y[-f:] * np.linspace(1, 0, f); y = y[:-f]; enc('radiochatter', np.concatenate([y, y[:SR // 2]]), '48k'); print('voices done')

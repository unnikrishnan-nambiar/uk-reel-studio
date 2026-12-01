# Synthesised SFX track for the PRICE reel (TRADE style) (no samples needed). Cues are SOURCE times, mapped to body times.
import numpy as np, wave, os
SR = 48000
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from segs import ALL as SEGS
DUR = sum(e - a for a, e in SEGS)
def body(s):
    b = 0
    for a, e in SEGS:
        if a <= s <= e + 1e-6: return b + s - a
        b += e - a
    return None
rng = np.random.default_rng(7)
out = np.zeros((int(DUR * SR) + SR, 2), np.float32)
def env(n, a=0.005, r=0.1):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r); return e
def put(s, x, g=1.0, pan=0.0):
    t = body(s)
    if t is None: return
    i = int(t * SR); x = x[: len(out) - i]
    out[i:i + len(x), 0] += x * g * (1 - max(0, pan)); out[i:i + len(x), 1] += x * g * (1 + min(0, pan))
def lp(x, k):  # cheap one-pole low-pass, k 0..1
    y = np.zeros_like(x); a = 0.0
    for i in range(len(x)): a += k * (x[i] - a); y[i] = a
    return y
def whoosh(d=0.35):
    n = int(d * SR); w = rng.standard_normal(n).astype(np.float32)
    t = np.linspace(0, 1, n); e = np.sin(np.pi * t) ** 2
    hi = w - lp(w, 0.08)
    return (hi * e * 0.5 + lp(w, 0.25) * e * 0.6) * 0.6
def pop(f0=900, d=0.09):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * np.exp(-t * 18)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.03)
def tick(f=3200):
    n = int(0.025 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * env(n, 0.0005, 0.006) + rng.standard_normal(n) * env(n, 0.0005, 0.003) * 0.3) * 0.6
def ding(f=1320, d=0.9):
    n = int(d * SR); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * m * t) * a for m, a in [(1, 1), (2.01, .35), (3.0, .15)]) * env(n, 0.002, 0.28) * 0.5
def boom(d=0.8):
    n = int(d * SR); t = np.arange(n) / SR; f = 90 * np.exp(-t * 4) + 38
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, 0.3) + lp(rng.standard_normal(n).astype(np.float32), 0.05) * env(n, 0.001, 0.08) * 0.8) * 0.9
def riser(d=0.6):
    n = int(d * SR); t = np.linspace(0, 1, n); w = rng.standard_normal(n).astype(np.float32)
    f = 200 + 1400 * t ** 2
    return (w - lp(w, 0.1 + 0.3 * float(0))) * t ** 2 * 0.25 + np.sin(2 * np.pi * np.cumsum(f) / SR) * t ** 2 * 0.25
def down(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; f = 700 * np.exp(-t * 2.2) + 80
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.005, 0.5) * 0.45
def chime():
    return np.concatenate([ding(1568, 0.18)[: int(.12 * SR)], ding(2093, 0.7)]) * 0.8
def bell():
    n = int(1.4 * SR); t = np.arange(n) / SR; tr = 1 + 0.5 * np.sign(np.sin(2 * np.pi * 14 * t))
    return sum(np.sin(2 * np.pi * f * t) * a for f, a in [(1250, 1), (2830, .4), (4100, .2)]) * env(n, 0.002, 0.45) * tr * 0.28
def key():
    n = int(0.04 * SR); return lp(rng.standard_normal(n).astype(np.float32), 0.5) * env(n, 0.0005, 0.008) * 0.9
# ---- samples from his SFX pack ----
import subprocess
def smp(name):
    b=subprocess.run(['ffmpeg','-v','error','-i',f'/home/claude/uk-reel-studio/assets/sfx/{name}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(b,np.float32).copy(); m=np.abs(x).max() or 1; return x/m*0.9
WOOSH=smp('woosh'); CLICK=smp('camera_click'); RISER=smp('riser')
# ---- cues (source times) ----
# riser builds into the first "hacked" (2.16 s)
put(max(0.0, 2.16 - len(RISER)/SR), RISER, 0.55)
put(2.16, boom(0.7), 0.5)
put(3.28, CLICK, 0.45)
CUES = [3.81,8.90,15.32,21.70,26.23,27.95,29.85,32.48,47.14,50.99,54.67,58.06,62.22,68.31,71.54]
for c in CUES: put(c - 0.12, WOOSH, 0.32)
for t in (5.0, 5.6, 9.2, 10.3): put(t, CLICK, 0.4)
put(12.6, down(0.8), 0.3)
for i, t in enumerate((16.2, 16.8, 17.4)): put(t, CLICK, 0.4)
put(22.1, riser(1.6), 0.3); put(23.7, boom(0.6), 0.45)
put(26.73, chime(), 0.3); put(28.25, boom(0.7), 0.5)
put(30.1, ding(1568, 0.6), 0.35)
for i in range(60): put(34.5 + i * 0.19, key(), 0.22)
put(46.0, ding(1760, 0.7), 0.45)
put(47.3, CLICK, 0.4)
for t in (51.49, 52.29, 53.09): put(t, CLICK, 0.4)
put(55.27, ding(1568, 0.5), 0.3); put(56.07, down(0.7), 0.3)
for i in range(4): put(58.3 + i, tick(), 0.4)
put(63.0, CLICK, 0.4); put(63.5, CLICK, 0.4)
for i in range(5): put(68.6 + i * 0.12, key(), 0.35)
put(71.9, WOOSH, 0.35)
o = out[: int(DUR * SR)]; o = o / max(1e-6, np.abs(o).max()) * 0.7
D = os.path.dirname(os.path.abspath(__file__))
with wave.open(f'{D}/sfx.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o * 32767).astype(np.int16).tobytes())

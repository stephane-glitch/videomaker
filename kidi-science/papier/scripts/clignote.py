#!/usr/bin/env python3
"""Cherche dans une vidéo finie les images « clignotantes » : une zone qui change sur une seule image puis revient
(A-B-A). C'est la signature d'un papier absent une image (tête du chat de l'épisode 75, absente deux images après
une coupe, parce qu'un des navigateurs du rendu l'avait photographiée avant qu'elle soit peinte).
Usage : python3 -I clignote.py video.mp4 [seuil=28]
Les passages qui vibrent exprès (une aiguille, une sonnette) sortent aussi : regarder chaque image signalée."""
import subprocess, sys
import numpy as np

mp4 = sys.argv[1]
T = float(sys.argv[2]) if len(sys.argv) > 2 else 28
W, H, B = 192, 108, 12  # image réduite, blocs de 12 × 12
raw = subprocess.run(
    ["ffmpeg", "-loglevel", "error", "-i", mp4, "-vf", f"scale={W}:{H}", "-pix_fmt", "gray", "-f", "rawvideo", "-"],
    capture_output=True, check=True,
).stdout
f = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
blocs = lambda d: d.reshape(d.shape[0], H // B, B, W // B, B).mean(axis=(2, 4))
dp = blocs(np.abs(f[1:-1] - f[:-2]))  # image n contre n-1
dn = blocs(np.abs(f[2:] - f[1:-1]))  # image n+1 contre n
ds = blocs(np.abs(f[2:] - f[:-2]))  # n+1 contre n-1
hit = (dp > T) & (dn > T) & (ds < T / 4)
# le reste de l'image ne doit presque pas bouger (sinon c'est un passage filé ou une secousse de caméra)
calme = (ds > T / 4).mean(axis=(1, 2)) < 0.15
out = []
for k in np.nonzero(hit.any(axis=(1, 2)) & calme)[0]:
    n = int(k) + 1
    by, bx = np.argwhere(hit[k])[0]
    out.append((n, n / 30, int(hit[k].sum()), int(bx * B * 1920 / W), int(by * B * 1080 / H)))
for n, t, nb, x, y in out:
    print(f"image {n} ({t:.2f} s) : {nb} bloc(s), vers x={x} y={y}")
print(f"{len(out)} image(s) signalée(s) sur {len(f)}")

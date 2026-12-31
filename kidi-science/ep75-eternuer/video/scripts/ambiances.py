# Pose les ambiances (grillons de la nuit dans la chambre, savane du soir) par tranches, sur les seuls plans concernés,
# d'après src/schedule.json. À relancer après chaque changement de calendrier : python3 -I scripts/ambiances.py   (depuis video/)
import json, subprocess, unicodedata, re
S = json.load(open("src/schedule.json"))
def norm(w):
    w = unicodedata.normalize("NFD", w.lower()); w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", w)
def cue(i, frag=None, nth=0):
    l = S["lines"][i]
    if not frag: return l["start"]
    return [w for w in l["words"] if norm(frag) in norm(w[0])][nth][1]
def T(s): return S["scenes"][s]["start"]
def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"assets/sfx/{f}.mp3"], capture_output=True, text=True).stdout)
# les mêmes instants de coupe que dans src/js/commun.js
NUIT = cue("e-3") - 0.1
REPOS = cue("e-4") - 0.1
REVEIL = cue("e-4", "Si", 1) - 0.3
ANIMAUX = cue("e-5") - 0.1
PLAGES = [
    ("grillons", NUIT, REPOS, 0.2),       # la chambre, la nuit
    ("grillons", REVEIL, ANIMAUX, 0.2),   # le réveil
    ("savane", ANIMAUX, T("z"), 0.16),    # les lycaons
]
base = [e for e in json.load(open("src/sfx.json")) if e["file"] not in ("grillons", "savane")]
for f, a, b, vol in PLAGES:
    d = dur(f) - 0.25
    t = a
    while t < b - 0.3:
        base.append({"file": f, "at": round(t, 2), "volume": vol, "dur": round(min(d + 0.25, b - t), 2)})
        t += d
json.dump(base, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(base), "entrées dans src/sfx.json")

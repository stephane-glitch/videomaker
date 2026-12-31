# Pose les ambiances (jardin, foule) par tranches sur les seuls passages concernés, d'après src/schedule.json.
# À relancer après chaque changement de calendrier : python3 -I scripts/ambiances.py   (depuis video/)
import json, subprocess, unicodedata, re
S = json.load(open("src/schedule.json"))
def norm(w):
    w = unicodedata.normalize("NFD", w.lower()); w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", w)
def cue(i, frag=None, nth=0):
    l = S["lines"][i]
    if not frag: return l["start"]
    return [w for w in l["words"] if norm(frag) in norm(w[0])][nth][1]
def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"assets/sfx/{f}.mp3"], capture_output=True, text=True).stdout)
PLAGES = [
    ("jardin", cue("c-2", "dépend") - 0.45, cue("c-2", "rapides") - 0.75, 0.4),   # le chemin de promenade
    ("foule", cue("c-2", "rapides") - 0.75, cue("c-3") - 0.1, 0.22),              # le circuit
    ("jardin", cue("c-3") - 0.1, cue("c-4", "rapides") - 0.45, 0.4),              # le promeneur, à la traîne
    ("jardin", cue("d-5") - 0.12, S["scenes"]["e"]["start"], 0.34),                # le train, le bateau, le train
    ("jardin", cue("h-2", "comme") - 0.45, S["scenes"]["z"]["start"], 0.4),        # le pré
]
base = [e for e in json.load(open("src/sfx.json")) if e["file"] not in ("jardin", "foule")]
for f, a, b, vol in PLAGES:
    d = dur(f) - 0.25
    t = a
    while t < b - 0.3:
        base.append({"file": f, "at": round(t, 2), "volume": vol, "dur": round(min(d + 0.25, b - t), 2)})
        t += d
json.dump(base, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(base), "entrées dans src/sfx.json")

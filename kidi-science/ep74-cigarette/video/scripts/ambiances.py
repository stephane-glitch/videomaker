# Pose l'ambiance du parc (oiseaux, vent léger) par tranches, sur les seuls plans tournés dehors,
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
POUMONS = cue("b-3", "Dans") - 0.3
MATIN = cue("c-6", "La") - 0.3
REVEIL = cue("c-6", "Pendant") - 0.3
NICOTINE = cue("e-2", "À") - 0.2
DONC = cue("e-5") - 0.1
JOURS = cue("f-2", "En") - 0.3
V = 0.2
PLAGES = [
    ("parc", 0, T("g") - 0.1, V),          # l'accroche, dans le parc
    ("parc", T("b"), POUMONS, V),          # le monsieur sur son banc
    ("parc", MATIN, REVEIL, V * 0.7),      # la fenêtre du matin
    ("parc", T("e"), NICOTINE, V),         # pourquoi il continue ?
    ("parc", DONC, JOURS, V),              # c'est son cerveau qui en redemande ; et s'il arrête ?
    ("parc", T("z"), S["total"], V),       # la fin
]
base = [e for e in json.load(open("src/sfx.json")) if e["file"] not in ("parc",)]
for f, a, b, vol in PLAGES:
    d = dur(f) - 0.25
    t = a
    while t < b - 0.3:
        base.append({"file": f, "at": round(t, 2), "volume": vol, "dur": round(min(d + 0.25, b - t), 2)})
        t += d
json.dump(base, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(base), "entrées dans src/sfx.json")

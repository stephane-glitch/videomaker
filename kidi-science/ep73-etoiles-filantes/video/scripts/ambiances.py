# Pose les ambiances (grillons de la nuit, matin sur la ville) par tranches sur les seuls passages concernés,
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
SOLEIL = cue("b-3", "vraie") - 0.45
TRAIT = cue("c-6") - 0.1
EVAPORE = cue("c-7", "grain") - 0.55
FINI = cue("c-7", "Tout") - 0.3
COMETE = cue("d-2", "comète") - 0.5
PLUIE = cue("d-4", "Résultat") - 0.45
BOLIDE = cue("e-2", "boule") - 0.6
POUSSIERE = cue("e-4", "poussière") - 0.5
FINE = cue("e-6") - 0.1
PARIS = cue("e-6", "chercheurs") - 0.5
MONTOIT = cue("e-7") - 0.1
G = 0.24  # le niveau des grillons
PLAGES = [
    ("grillons", 0, T("g") - 0.1, G),            # l'accroche, sur le toit
    ("grillons", T("b"), SOLEIL, G),             # « ce n'était même pas une étoile »
    ("grillons", TRAIT, EVAPORE, G),             # le trait de lumière, vu du toit
    ("grillons", FINI, COMETE, G),               # « tout est fini en une seconde », « il venait d'où ? »
    ("grillons", PLUIE, T("e"), G),              # la nuit d'août
    ("grillons", BOLIDE, POUSSIERE, G),          # la boule de feu, la météorite
    ("grillons", FINE, PARIS, G),                # la poussière qui se pose sur le toit
    ("ville", PARIS, MONTOIT, 0.3),              # les toits de Paris
    ("grillons", MONTOIT, S["total"], G),        # la gouttière, la fin
]
base = [e for e in json.load(open("src/sfx.json")) if e["file"] not in ("grillons", "ville")]
for f, a, b, vol in PLAGES:
    d = dur(f) - 0.25
    t = a
    while t < b - 0.3:
        base.append({"file": f, "at": round(t, 2), "volume": vol, "dur": round(min(d + 0.25, b - t), 2)})
        t += d
json.dump(base, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(base), "entrées dans src/sfx.json")

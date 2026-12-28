# Écrit src/sfx.json : le fond sonore, le jingle et les ambiances (le jardin, le pré d'été, le vent d'hiver).
# À relancer après chaque changement de calendrier : python3 -I scripts/ambiances.py (depuis video/), puis build.mjs.
import json
S = json.load(open("src/schedule.json"))
L = S["lines"]
def cue(i, frag, n=0):
    hits = [w for w in L[i]["words"] if frag.lower() in w[0].lower()]
    return hits[n][1]
def T(sc):
    return S["scenes"][sc]["start"]
out = [
    {"file": "fond", "at": 0, "loop": 41.74, "volume": 0.1},
    {"file": "whoosh", "at": ["@g", "start"], "offset": -0.25, "volume": 0.35},
    {"file": "jingle", "at": ["@g", "start"], "offset": 0.05, "volume": 0.42, "dur": 2.6},
]
def nappe(f, a, b, long, vol):
    t = a
    while t < b - 0.4:
        out.append({"file": f, "at": round(t, 2), "volume": vol, "dur": round(min(long, b - t), 2)})
        t += long - 0.25
# le jardin d'automne : à chaque retour auprès du nounours
for a, b in [
    (0.1, T("g") - 0.2),
    (T("b"), cue("b-1", "Une") - 0.4),
    (cue("d-1", "D'accord") - 0.2, cue("v-3", "En") - 0.4),
    (cue("w-5", "Alors") - 0.3, cue("n-1", "D'abord") - 0.4),
    (cue("n-4", "Donc") - 0.3, cue("m-1", "La") - 0.4),
    (cue("d-3", "Mais") - 0.25, cue("d-4", "Ses") - 0.4),
    (cue("e-1", "Bon") - 0.3, cue("e-2", "Les") - 0.4),
    (cue("z-1", "Alors") - 0.3, S["total"] - 0.3),
]:
    nappe("jardin", a, b, 7.8, 0.3)
# l'été et le grand chêne : le pré
nappe("pre", cue("w-2", "an") - 0.5, cue("w-4", "Or") - 0.4, 6.8, 0.22)
# l'hiver : un vent léger sur le sol gelé
nappe("vent", cue("w-4", "Or") - 0.3, cue("w-5", "Alors") - 0.5, 4.0, 0.14)
json.dump(out, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(out), "sons de fond")

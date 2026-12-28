# Écrit src/sfx.json : le fond sonore, le jingle et les ambiances (pluie, jardin) posées sur les bons passages.
# À relancer après chaque changement de calendrier : python3 -I scripts/ambiances.py (depuis video/), puis build.mjs.
import json, re
S = json.load(open("src/schedule.json"))
T = lambda s: S["scenes"][s]["start"]
def cue(i, frag, n=0):
    hits = [w for w in S["lines"][i]["words"] if frag.lower() in w[0].lower()]
    return hits[n][1]
out = [
    {"file": "fond", "at": 0, "loop": 41.74, "volume": 0.08},
    {"file": "whoosh", "at": ["@g", "start"], "offset": -0.25, "volume": 0.35},
    {"file": "jingle", "at": ["@g", "start"], "offset": 0.05, "volume": 0.42, "dur": 2.6},
]
def nappe(f, a, b, long, vol):
    t = a
    while t < b - 0.4:
        out.append({"file": f, "at": round(t, 2), "volume": vol, "dur": round(min(long, b - t), 2)})
        t += long - 0.25
fin = S["total"]
# la pluie : l'accroche, le début du potager, le pli du tapis (derrière la fenêtre, tout bas), la fin
nappe("pluie", 0, T("g") - 0.2, 6.0, 0.2)
nappe("pluie", T("s"), cue("c-9", "Quand"), 6.0, 0.22)
nappe("pluie", T("z"), fin - 0.3, 6.0, 0.18)
# le jardin : l'allée, le pied en gros plan, le mur, le potager au soleil, la tête, les fraises, la salade
for a, b in [
    (cue("b-5", "Alors") - 0.2, T("t")),
    (cue("b-10", "Chaque") - 0.3, cue("c-7", "passe") - 0.4),
    (cue("c-9", "sec"), T("v")),
    (T("d"), cue("d-6", "Pas") - 0.3),
    (cue("d-6", "Pour") - 0.3, cue("d-4", "couverte") - 0.3),
    (cue("d-4", "râpe", 1) - 0.5, cue("e-2", "s'usent") - 0.3),
]:
    nappe("jardin", a, b, 7.0, 0.5)
# la fête du village
nappe("foule", T("v") + 0.1, cue("v-1", "départ") - 0.8, 3.0, 0.2)
json.dump(out, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(out), "sons de fond")

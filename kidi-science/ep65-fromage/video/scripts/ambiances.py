# Écrit src/sfx.json : le fond sonore, le jingle et les ambiances (la cour de la ferme, l'étable).
# À relancer après chaque changement de calendrier : python3 -I scripts/ambiances.py (depuis video/), puis build.mjs.
import json
S = json.load(open("src/schedule.json"))
def cue(i, frag, n=0):
    hits = [w for w in S["lines"][i]["words"] if frag.lower() in w[0].lower()]
    return hits[n][1]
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
# dehors : la cour et les bidons, l'étable d'autrefois, la machine à traire
for a, b in [
    (cue("b-5", "lourde") - 0.5, cue("b-7", "Mille") - 0.4),
    (cue("d-2", "tombée") - 0.3, cue("d-3", "De") - 0.4),
    (cue("h-2", "machines") - 0.5, cue("h-4", "Alors") - 0.4),
]:
    nappe("pre", a, b, 7.0, 0.3)
json.dump(out, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(out), "sons de fond")

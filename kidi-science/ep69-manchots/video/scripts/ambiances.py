# Écrit src/sfx.json : le fond sonore, le jingle et les ambiances (le vent de la banquise, les bulles, la colonie).
# À relancer après chaque changement de calendrier : python3 -I scripts/ambiances.py (depuis video/), puis build.mjs.
import json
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
# le vent : doux sur la banquise, fort dans la tempête
for a, b, v in [
    (0, T("g") - 0.2, 0.1),
    (T("b"), cue("b-1", "pingouin") - 0.4, 0.1),
    (cue("b-2", "Moins") - 0.3, T("f") - 0.2, 0.1),
    (cue("f-4", "Alors") - 0.3, cue("c-1", "Oui") - 0.4, 0.1),
    (cue("t-1", "Et") - 0.2, cue("m-1", "Et") - 0.4, 0.1),
    (cue("m-5", "plumes") - 0.6, T("d") - 0.2, 0.12),
    (T("d"), cue("w-1", "Bien") - 0.4, 0.22),
    (cue("w-2", "Dehors") - 0.3, cue("w-2", "milieu") - 0.7, 0.26),
    (cue("w-3", "Et") - 0.3, T("e") - 0.2, 0.18),
    (T("e"), cue("e-4", "Elle") - 0.4, 0.1),
    (cue("e-4", "revient") - 0.6, cue("e-5", "Et") - 0.4, 0.1),
    (T("z"), fin - 0.3, 0.1),
]:
    nappe("vent", a, b, 3.03, v)
# sous la glace
nappe("bulles", cue("e-4", "Elle") - 0.3, cue("e-4", "revient") - 0.7, 3.03, 0.16)
# le saladier
nappe("bulles", cue("m-4", "main") - 0.5, cue("m-4", "aïe") - 0.2, 3.03, 0.08)
# la colonie
nappe("colonie", cue("e-5", "Et") - 0.3, T("z") - 0.2, 6.0, 0.16)
nappe("colonie", T("d"), cue("d-2", "On") - 0.4, 6.0, 0.08)
json.dump(out, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(out), "sons de fond")

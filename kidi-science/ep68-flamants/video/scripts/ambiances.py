# Écrit src/sfx.json : le fond sonore, le jingle et les ambiances (le lac, sous l'eau) posées sur les bons passages.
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
LONG_MER = 6.0
# le lac : l'accroche, les nids, le lait rouge, la parade, les carottes et la fin
for a, b in [
    (0, T("g") - 0.2),
    (T("b"), cue("b-7", "coup") - 0.4),
    (T("f"), T("d")),
    (cue("m-2", "Oui") - 0.25, cue("e-1", "rose") - 0.4),
    (T("z"), fin - 0.3),
]:
    nappe("mer", a, b, LONG_MER, 0.2)
# sous l'eau : les algues, le bec, la langue, le saumon
for a, b in [
    (cue("b-3", "Dans") - 0.3, cue("c-4", "mange") - 0.6),
    (cue("c-5", "Presque") - 0.2, T("p")),
    (cue("e-4", "Lui") - 0.3, T("z")),
]:
    nappe("bulles", a, b, 3.0, 0.14)
json.dump(out, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(out), "sons de fond")

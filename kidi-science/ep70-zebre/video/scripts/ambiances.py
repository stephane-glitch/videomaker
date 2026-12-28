# Écrit src/sfx.json : le fond sonore, le jingle et les ambiances (la savane, le pré, la nuit).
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
# la savane
for a, b in [
    (0, T("g") - 0.2),
    (T("b"), cue("b-8", "Essaie") - 0.4),
    (cue("r-1", "rafraîchir") - 0.5, cue("r-3", "Des") - 0.4),
    (cue("c-1", "mouches") - 0.5, cue("c-2", "Comment") - 0.4),
    (cue("d-3", "Et") - 0.3, cue("i-2", "ordinateur") - 0.6),
]:
    nappe("savane", a, b, 6.0, 0.1)
# le pré : les tonneaux, les chevaux en manteau, les vaches du Japon
for a, b in [
    (cue("r-3", "Des") - 0.3, cue("r-4", "Encore") - 0.4),
    (cue("c-2", "Comment") - 0.3, cue("d-1", "rayures") - 0.6),
    (cue("v-1", "Alors") - 0.3, cue("d-3", "Et") - 0.4),
]:
    nappe("pre", a, b, 6.0, 0.14)
# la nuit dans la chambre
nappe("grillons", T("e") - 0.2, fin - 0.3, 6.0, 0.08)
out.append({"file": "meuh", "at": round(cue("v-3", "autres") + 0.2, 2), "volume": 0.3})
json.dump(out, open("src/sfx.json", "w"), ensure_ascii=False, indent=1)
print(len(out), "sons de fond")

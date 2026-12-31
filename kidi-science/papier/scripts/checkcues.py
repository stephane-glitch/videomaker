# Contrôle des repères de voix : cue("réplique", "mot"[, rang]) prend le premier mot qui CONTIENT le fragment.
# Ce script liste les repères ambigus (plusieurs mots de la réplique contiennent le fragment) ou trompeurs
# (le mot trouvé n'est pas le mot voulu : « force » trouve « renforcent », « ans » trouve « sans », « Ton » trouve « ton »).
# usage (depuis video/, après build.mjs) : python3 -I ../../papier/scripts/checkcues.py
import json, re, glob, unicodedata, sys
def norm(w):
    w = unicodedata.normalize("NFD", w.lower()); w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", w)
S = json.load(open("src/schedule.json"))["lines"]
bad = 0
for f in sorted(glob.glob("src/js/*.js")):
    src = open(f, encoding="utf8").read()
    for m in re.finditer(r'cue\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*(?:,\s*(\d+)\s*)?\)', src):
        i, frag, nth = m.group(1), m.group(2), int(m.group(3) or 0)
        if i not in S: print(f"{f}: réplique inconnue {i}"); bad += 1; continue
        hits = [w for w in S[i]["words"] if norm(frag) in norm(w[0])]
        if len(hits) <= nth: print(f"{f}: cue({i}, {frag}, {nth}) introuvable"); bad += 1; continue
        w = hits[nth][0]
        parts = [norm(x) for x in re.split(r"['’\-]", w)]  # « l'herbe » → herbe ; « là-haut » → haut
        exact = norm(frag) in parts or norm(w) == norm(frag) or any(x.startswith(norm(frag)) and len(x) - len(norm(frag)) <= 2 for x in parts)
        if (len(hits) > 1 and m.group(3) is None) or not exact:
            bad += 1
            line = src.count("\n", 0, m.start()) + 1
            print(f"{f}:{line}: cue({i}, « {frag} »{', ' + str(nth) if m.group(3) else ''}) → « {w} » à {hits[nth][1]:.2f} s ; mots possibles : " + ", ".join(f"{h[0]}@{h[1]:.2f}" for h in hits))
print("repères à vérifier :", bad)

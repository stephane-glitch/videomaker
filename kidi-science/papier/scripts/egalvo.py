# Égalise le volume des répliques : écrit un "volume" (1 ou moins) dans src/dialogue.json pour ramener chaque voix
# à sa cible (Zoé −16,8 LUFS, Max −18,6 LUFS). Affiche aussi la durée et le temps mort au début de chaque réplique.
# usage : python3 -I ../../papier/scripts/egalvo.py   (depuis video/, après vo.mjs et trimvo.py)
import json, subprocess, re
CIBLE = {"zoe": -16.8, "max": -18.6}
D = json.load(open("src/dialogue.json"))
for l in D:
    f = f"assets/vo/{l['id']}.mp3"
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
    m = re.search(r"Duration: \d+:(\d+):([\d.]+)", e)
    dur = int(m.group(1)) * 60 + float(m.group(2))
    j = json.load(open(f"assets/vo/{l['id']}.json"))
    s = "".join(j["characters"])
    k = s.index("] ") + 2 if s.startswith("[") else 0
    l["volume"] = round(min(1, 10 ** ((CIBLE[l["who"]] - I) / 20)), 2)
    print(l["id"], l["who"], f"{I:.1f} LUFS, volume {l['volume']}, début {j['character_start_times_seconds'][k]:.2f} s, durée {dur:.2f} s")
json.dump(D, open("src/dialogue.json", "w"), ensure_ascii=False, indent=1)

# Coupe le début d'une réplique (un souffle, un silence que trimvo.py n'a pas vu) et décale l'horodatage des caractères.
# usage (depuis video/) : python3 -I ../../papier/scripts/debutvo.py id secondes
import json, subprocess, sys, os
i, d = sys.argv[1], float(sys.argv[2])
f, j = f"assets/vo/{i}.mp3", f"assets/vo/{i}.json"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{d:.3f}", "-i", f, "-af", "afade=t=in:d=0.015", "-b:a", "128k", f + ".t.mp3"], check=True)
os.replace(f + ".t.mp3", f)
al = json.load(open(j))
for k in ("character_start_times_seconds", "character_end_times_seconds"):
    al[k] = [max(0, t - d) for t in al[k]]
json.dump(al, open(j, "w"))
print(i, "début coupé de", d, "s")

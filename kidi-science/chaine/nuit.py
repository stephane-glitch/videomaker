# Publication automatique de Kidi-science, lancée chaque nuit par le mini PC (tâche planifiée).
#   python nuit.py                → git pull, rend et publie les épisodes prêts, remet la playlist dans l'ordre, pousse etat.json
#   python nuit.py --rendu ep61   → rend seulement ces épisodes (aucun envoi, aucun git) : pour essayer
# Un épisode est « prêt » s'il a publication/epNN/meta.json, s'il n'est pas encore public dans etat.json et s'il dure
# au moins 2 min 30. Les épisodes 1 à 7 ne sont jamais touchés.
# Il faut KIDI_YT_IDENTIFIANTS (voir publier.py), node, ffmpeg, ffprobe, et playwright installé avec npm -g.
# Journal : ~/.kidi-science/nuit.log
import datetime, glob, json, os, shutil, subprocess, sys

os.environ["PYTHONUTF8"] = "1"  # Windows : les scripts appelés écrivent leurs accents en UTF-8
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
ICI = os.path.dirname(os.path.abspath(__file__))
DEPOT = os.path.abspath(os.path.join(ICI, "..", ".."))
SCRIPTS = os.path.abspath(os.path.join(ICI, "..", "papier", "scripts"))
DUREE_MIN = 150
# tronçons à rendre à part puis greffer (défaut du rendu long, voir SERIE.md, « Épisode 61 (refait) »)
GREFFES = {"ep61": [(131.17, 144.17)]}
# navigateurs en parallèle pour le rendu (2 sur le mini PC, qui n'a que 8 Go de mémoire)
NAVIGATEURS = os.environ.get("KIDI_NAVIGATEURS", "4")

JOURNAL = os.path.expanduser("~/.kidi-science/nuit.log")
os.makedirs(os.path.dirname(JOURNAL), exist_ok=True)
def dire(*m):
    ligne = datetime.datetime.now().strftime("%d/%m %H:%M ") + " ".join(str(x) for x in m)
    print(ligne, flush=True)
    with open(JOURNAL, "a", encoding="utf-8") as f: f.write(ligne + "\n")

def lancer(cmd, cwd, env=None, garder=False):
    r = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True, encoding="utf-8", errors="replace")
    sortie = (r.stdout + r.stderr).strip()
    if sortie: dire("   ", sortie[-1500:].replace("\n", "\n    "))
    if r.returncode and not garder: raise RuntimeError(f"échec de {' '.join(cmd[:3])} (code {r.returncode})")
    return r

def env_node():
    e = dict(os.environ)
    npm = shutil.which("npm.cmd") or shutil.which("npm")  # sous Windows, « npm » seul est un script bash
    e["NODE_PATH"] = subprocess.run([npm, "root", "-g"], capture_output=True, text=True).stdout.strip()
    return e

def rendre(key, video, mp4):
    env = env_node()
    # pas de build.mjs : il recalcule le calendrier avec le ffprobe de la machine (une seconde d'écart possible).
    # index.html est dans le dépôt tel qu'il a été validé ; on copie seulement les fichiers communs, comme build.mjs.
    for d in ("fonts", "sfx"):
        shutil.copytree(os.path.join(SCRIPTS, "..", "assets", d), os.path.join(video, "assets", "commun", d), dirs_exist_ok=True)
    lancer(["node", os.path.join(SCRIPTS, "bake.cjs")], video, env)
    neuf = mp4 + ".neuf.mp4"
    lancer(["node", os.path.join(SCRIPTS, "rendu.cjs"), os.path.relpath(neuf, video), "--workers", NAVIGATEURS], video, env)
    for i, (t0, t1) in enumerate(GREFFES.get(key, [])):
        bout = os.path.relpath(f"{mp4}.bout{i}.mp4", video)
        lancer(["node", os.path.join(SCRIPTS, "rendu.cjs"), bout, str(t0), str(t1), "--workers", NAVIGATEURS], video, env)
        f0, f1 = round(t0 * 30), round(t1 * 30)
        greffe = mp4 + ".greffe.mp4"
        graphe = (f"[0:v]trim=end_frame={f0},setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];"
                  f"[0:v]trim=start_frame={f1},setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0[v]")
        lancer(["ffmpeg", "-loglevel", "error", "-y", "-i", neuf, "-i", os.path.join(video, bout), "-filter_complex", graphe,
                "-map", "[v]", "-map", "0:a", "-c:a", "copy", "-c:v", "libx264", "-crf", "20", "-preset", "medium",
                "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                "-movflags", "+faststart", greffe], video)
        os.replace(greffe, neuf); os.remove(os.path.join(video, bout))
        dire(key, f"tronçon {t0}–{t1} s rendu à part et greffé")
    os.replace(neuf, mp4)
    lancer(["git", "checkout", "--", "."], video, garder=True)  # build.mjs peut réécrire index.html : on rend le dossier propre
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4],
                             capture_output=True, text=True).stdout or 0)
    dire(key, f"rendu : {d:.1f} s")
    return d

def pretes(etat):
    for f in sorted(glob.glob(os.path.join(ICI, "publication", "ep*", "meta.json"))):
        m = json.load(open(f, encoding="utf-8"))
        n, key = m["episode"], f"ep{m['episode']:02d}"
        if n <= 7 or etat["videos"].get(key, {}).get("publique"): continue
        mp4 = os.path.abspath(os.path.join(ICI, m["fichier"]))
        video = os.path.dirname(os.path.dirname(mp4))
        sched = os.path.join(video, "src", "schedule.json")
        total = json.load(open(sched, encoding="utf-8"))["total"] if os.path.exists(sched) else 0
        if total < DUREE_MIN: dire(key, f"ignoré : {total} s, moins de 2 min 30"); continue
        yield key, video, mp4

def publier_py(*args):
    return lancer([sys.executable, "-I", os.path.join(ICI, "publier.py"), *args], ICI, garder=True).returncode == 0

def git(*args, garder=False): return lancer(["git", *args], DEPOT, garder=garder)

def main():
    if len(sys.argv) > 2 and sys.argv[1] == "--rendu":
        etat = json.load(open(os.path.join(ICI, "publication", "etat.json"), encoding="utf-8"))
        for key, video, mp4 in pretes({"videos": {}}):
            if key in sys.argv[2:]: rendre(key, video, mp4)
        return
    dire("— début de la nuit —")
    git("pull", "--ff-only", "origin", "main")
    if not os.environ.get("KIDI_YT_IDENTIFIANTS"): sys.exit(dire("KIDI_YT_IDENTIFIANTS manque : arrêt") or 1)
    if not publier_py("verifier"): sys.exit(dire("jeton refusé par YouTube : arrêt") or 1)
    etat = json.load(open(os.path.join(ICI, "publication", "etat.json"), encoding="utf-8"))
    for key, video, mp4 in list(pretes(etat)):
        try:
            deja_envoyee = "id" in etat["videos"].get(key, {})
            if not deja_envoyee and not os.path.exists(mp4): rendre(key, video, mp4)
            if not deja_envoyee:
                d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4], capture_output=True, text=True).stdout or 0)
                if d < DUREE_MIN: dire(key, f"vidéo trop courte ({d:.0f} s) : pas envoyée"); continue
            if not publier_py("envoyer", key): dire(key, "envoi interrompu (quota du jour ?) : on reprendra la nuit prochaine"); break
            if publier_py("publier", key): dire(key, "publique")
        except Exception as e:
            dire(key, "ERREUR :", e)
    publier_py("ordonner")
    git("add", "kidi-science/chaine/publication/etat.json")
    if git("diff", "--cached", "--quiet", garder=True).returncode:
        git("commit", "-m", "chore(kidi-science): publication YouTube automatique (mini PC)")
        git("pull", "--rebase", "origin", "main")
        git("push", "origin", "main")
        dire("etat.json poussé sur main")
    dire("— fin —")

main()

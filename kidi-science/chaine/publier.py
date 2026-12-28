# Publication sur YouTube par l'API officielle (YouTube Data API v3).
# Le jeton d'accès n'est jamais dans ce fichier. Deux cas :
#   - session cloud : le proxy de la session ajoute le jeton aux requêtes ;
#   - mini PC : la variable KIDI_YT_IDENTIFIANTS désigne un fichier JSON hors du dépôt (client_id, client_secret, refresh_token) ;
#     le script en tire lui-même un jeton d'accès d'une heure et le renouvelle quand il expire.
#   python3 -I publier.py verifier   → montre la chaîne reconnue par le jeton
#   python3 -I publier.py envoyer [ep28 ep29 …] → envoie les vidéos EN PRIVÉ (celles déjà en ligne sont seulement mises à jour, visibilité inchangée), avec titre, description, « conçue pour les enfants », miniature, sous-titres, playlist
#   python3 -I publier.py publier ep22 ep23 … → passe en public les vidéos déjà envoyées
#   python3 -I publier.py chaine     → installe la description et la bannière de la chaîne
#   python3 -I publier.py rattacher  → retrouve les vidéos envoyées à la main depuis YouTube Studio et les associe aux fiches
#   python3 -I publier.py ordonner   → remet la playlist dans l'ordre des épisodes (la lecture automatique suit cet ordre)
#   python3 -I publier.py completer  → pour ces vidéos : miniature, fiche, passage en public, playlist, puis sous-titres
# Quota : environ 600 unités par vidéo (dont 400 pour les sous-titres), sur 10 000 par jour : relancer le lendemain si besoin.
# L'avancement est noté dans publication/etat.json : relancer une commande reprend là où elle s'était arrêtée.
import glob, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request

API, UP = "https://www.googleapis.com/youtube/v3", "https://www.googleapis.com/upload/youtube/v3"
ETAT = "publication/etat.json"
etat = json.load(open(ETAT, encoding="utf-8")) if os.path.exists(ETAT) else {"videos": {}}
def save(): json.dump(etat, open(ETAT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

IDENTIFIANTS = os.environ.get("KIDI_YT_IDENTIFIANTS")
jeton = {"valeur": None, "fin": 0}

def jeton_acces(neuf=False):
    # jeton d'accès tiré du jeton de rafraîchissement, gardé jusqu'à une minute avant son expiration
    if not neuf and jeton["valeur"] and time.time() < jeton["fin"] - 60: return jeton["valeur"]
    ids = json.load(open(os.path.expanduser(IDENTIFIANTS), encoding="utf-8"))
    corps = urllib.parse.urlencode({"grant_type": "refresh_token", "client_id": ids["client_id"], "client_secret": ids["client_secret"], "refresh_token": ids["refresh_token"]}).encode()
    try:
        with urllib.request.urlopen(urllib.request.Request("https://oauth2.googleapis.com/token", data=corps), timeout=60) as r: js = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"ÉCHEC renouvellement du jeton → {e.code} : {e.read().decode(errors='replace')[:300]}")
    jeton.update(valeur=js["access_token"], fin=time.time() + int(js.get("expires_in", 3600)))
    return jeton["valeur"]

def call(method, url, body=None, headers=(), data_file=None, want_headers=False, essai=0):
    fd, hname = tempfile.mkstemp(suffix=".hdr"); os.close(fd)  # fichier fermé : curl peut y écrire, aussi sous Windows
    try:
        cmd = ["curl", "-sS", "-X", method, url, "-D", hname, "--max-time", "1800"]
        for k in headers: cmd += ["-H", k]
        if body is not None:  # le corps passe par un fichier : les accents survivent aussi sous Windows
            fdb, bname = tempfile.mkstemp(suffix=".json")
            with os.fdopen(fdb, "w", encoding="utf-8") as f: json.dump(body, f, ensure_ascii=False)
            cmd += ["-H", "Content-Type: application/json; charset=UTF-8", "--data-binary", "@" + bname]
        if data_file: cmd += ["--data-binary", "@" + data_file]
        conf = None
        if IDENTIFIANTS:  # le jeton passe par l'entrée standard de curl, pas par la ligne de commande
            cmd += ["-K", "-"]; conf = f'header = "Authorization: Bearer {jeton_acces(neuf=essai > 0)}"\n'
        out = subprocess.run(cmd, input=conf, capture_output=True, text=True, encoding="utf-8").stdout
        hdr = open(hname, encoding="utf-8", errors="replace").read()
    finally:
        os.remove(hname)
        if body is not None: os.remove(bname)
    code = int(re.findall(r"HTTP/\S+ (\d+)", hdr)[-1]) if hdr else 0
    try: js = json.loads(out) if out.strip() else {}
    except ValueError: js = {"raw": out[:300]}
    if code == 401 and IDENTIFIANTS and essai == 0:
        return call(method, url, body, headers, data_file, want_headers, essai=1)
    if code >= 300:
        sys.exit(f"ÉCHEC {method} {url.split('?')[0]} → {code} : {js.get('error', {}).get('message', js)}")
    return (js, hdr) if want_headers else js

def metas(): return [json.load(open(f, encoding="utf-8")) | {"dir": os.path.dirname(f)} for f in sorted(glob.glob("publication/ep*/meta.json"))]

def verifier():
    c = call("GET", f"{API}/channels?part=snippet,status&mine=true")["items"][0]
    print("Chaîne :", c["snippet"]["title"], "|", c["snippet"].get("customUrl"), "|", c["id"])
    return c

def envoyer():
    verifier()
    seuls = set(sys.argv[2:])  # ex. « envoyer ep28 ep29 » : seulement ces épisodes
    for m in metas():
        key = f"ep{m['episode']:02d}"
        if seuls and key not in seuls: continue
        v = etat["videos"].setdefault(key, {})
        if "id" not in v:
            size = os.path.getsize(m["fichier"])
            body = {"snippet": {"title": m["titre"], "description": m["description"], "tags": m["mots_cles"], "categoryId": m["categorie"], "defaultLanguage": "fr", "defaultAudioLanguage": "fr"},
                    "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": m["pour_enfants"], "embeddable": True}}
            _, hdr = call("POST", f"{UP}/videos?uploadType=resumable&part=snippet,status", body, ["X-Upload-Content-Type: video/mp4", f"X-Upload-Content-Length: {size}"], want_headers=True)
            loc = re.search(r"(?im)^location:\s*(\S+)", hdr).group(1)
            v["id"] = call("PUT", loc, headers=["Content-Type: video/mp4"], data_file=m["fichier"])["id"]; save()
            print(key, "envoyée (privée) :", v["id"])
        if v.get("deja_en_ligne") and not v.get("fiche"):
            cur = call("GET", f"{API}/videos?part=status&id={v['id']}")["items"][0]["status"]
            call("PUT", f"{API}/videos?part=snippet,status", {"id": v["id"], "snippet": {"title": m["titre"], "description": m["description"], "tags": m["mots_cles"], "categoryId": m["categorie"], "defaultLanguage": "fr", "defaultAudioLanguage": "fr"},
                 "status": {"privacyStatus": cur["privacyStatus"], "selfDeclaredMadeForKids": m["pour_enfants"], "embeddable": True}})
            v["fiche"] = True; save(); print(key, "fiche mise à jour (visibilité inchangée :", cur["privacyStatus"] + ")")
        if not v.get("miniature"):
            call("POST", f"{UP}/thumbnails/set?videoId={v['id']}", headers=["Content-Type: image/jpeg"], data_file=f"{m['dir']}/miniature.jpg"); v["miniature"] = True; save()
            print(key, "miniature posée")
        if not v.get("sous_titres"):
            b = "kidiscience-frontiere"
            part = (f"--{b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + json.dumps({"snippet": {"videoId": v["id"], "language": "fr", "name": ""}}) +
                    f"\r\n--{b}\r\nContent-Type: application/octet-stream\r\n\r\n").encode() + open(f"{m['dir']}/sous-titres.srt", "rb").read() + f"\r\n--{b}--\r\n".encode()
            with tempfile.NamedTemporaryFile(suffix=".bin", delete=False) as f: f.write(part)
            call("POST", f"{UP}/captions?uploadType=multipart&part=snippet", headers=[f"Content-Type: multipart/related; boundary={b}"], data_file=f.name); os.remove(f.name)
            v["sous_titres"] = True; save(); print(key, "sous-titres posés")
    if "playlist" not in etat:
        etat["playlist"] = call("POST", f"{API}/playlists?part=snippet,status", {"snippet": {"title": metas()[0]["playlist"], "description": "Tous les épisodes de Kidi-science, dans l'ordre.", "defaultLanguage": "fr"}, "status": {"privacyStatus": "public"}})["id"]; save()
    for m in metas():
        v = etat["videos"].get(f"ep{m['episode']:02d}")
        if not v or "id" not in v: continue
        if not v.get("playlist"):
            call("POST", f"{API}/playlistItems?part=snippet", {"snippet": {"playlistId": etat["playlist"], "resourceId": {"kind": "youtube#video", "videoId": v["id"]}}}); v["playlist"] = True; save()
    print("Playlist :", etat["playlist"])
    ordonner()

def fiches():
    # seulement les fiches (titre, description, mots-clés, « conçue pour les enfants ») des vidéos déjà en ligne
    for m in metas():
        key = f"ep{m['episode']:02d}"; v = etat["videos"][key]
        if v.get("fiche"): continue
        cur = call("GET", f"{API}/videos?part=status&id={v['id']}")["items"][0]["status"]
        call("PUT", f"{API}/videos?part=snippet,status", {"id": v["id"], "snippet": {"title": m["titre"], "description": m["description"], "tags": m["mots_cles"], "categoryId": m["categorie"], "defaultLanguage": "fr", "defaultAudioLanguage": "fr"},
             "status": {"privacyStatus": cur["privacyStatus"], "selfDeclaredMadeForKids": m["pour_enfants"], "embeddable": True}})
        v["fiche"] = True; save(); print(key, "fiche mise à jour (visibilité inchangée :", cur["privacyStatus"] + ")")

def publier():
    # « publier ep22 ep23 » : seulement ces épisodes (sans liste, aucun : on ne touche jamais aux épisodes 1 à 7 par erreur)
    seuls = set(sys.argv[2:])
    if not seuls: sys.exit("Indiquez les épisodes à publier, par exemple : publier ep22 ep23")
    for key, v in sorted(etat["videos"].items()):
        if key in seuls and "id" in v and not v.get("publique"):
            call("PUT", f"{API}/videos?part=status", {"id": v["id"], "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": True, "embeddable": True}}); v["publique"] = True; save()
            print(key, "publique : https://youtu.be/" + v["id"])

def rattacher():
    # retrouve les vidéos envoyées à la main depuis YouTube Studio (titre = nom du fichier, ex. « kidi-science-ep08-feu-v1 »)
    # et les associe aux fiches : elles seront complétées puis rendues publiques par « completer »
    c = call("GET", f"{API}/channels?part=snippet,contentDetails&mine=true")["items"][0]
    print("Chaîne :", c["snippet"]["title"])
    up, tok, vus = c["contentDetails"]["relatedPlaylists"]["uploads"], "", []
    while True:
        r = call("GET", f"{API}/playlistItems?part=snippet&maxResults=50&playlistId={up}" + (f"&pageToken={tok}" if tok else ""))
        vus += [(i["snippet"]["resourceId"]["videoId"], i["snippet"]["title"]) for i in r.get("items", [])]
        tok = r.get("nextPageToken")
        if not tok: break
    titres = {m["titre"]: m["episode"] for m in metas()}
    for vid, titre in vus:
        n = re.search(r"ep(\d{2})", titre, re.I)
        ep = int(n.group(1)) if n else titres.get(titre)
        if not ep: continue
        key = f"ep{ep:02d}"; v = etat["videos"].setdefault(key, {})
        if "id" in v and v["id"] != vid: print(key, "déjà associé à", v["id"], "— doublon ignoré :", vid); continue
        if "id" not in v: v.update({"id": vid, "deja_en_ligne": True, "a_publier": True}); save(); print(key, "trouvé :", vid, "«", titre, "»")
    manque = [f"ep{m['episode']:02d}" for m in metas() if "id" not in etat["videos"].get(f"ep{m['episode']:02d}", {})]
    print("Pas encore en ligne :", ", ".join(manque) or "aucune")

def completer():
    # pour les vidéos trouvées par « rattacher » : miniature, puis fiche complète + passage en public, playlist, et enfin sous-titres (les plus coûteux en quota)
    lot = [(m, etat["videos"][f"ep{m['episode']:02d}"]) for m in metas() if etat["videos"].get(f"ep{m['episode']:02d}", {}).get("a_publier")]
    if "playlist" not in etat: sys.exit("playlist inconnue")
    for m, v in lot:
        key = f"ep{m['episode']:02d}"
        if not v.get("miniature"):
            call("POST", f"{UP}/thumbnails/set?videoId={v['id']}", headers=["Content-Type: image/jpeg"], data_file=f"{m['dir']}/miniature.jpg"); v["miniature"] = True; save()
        if not v.get("publique"):
            call("PUT", f"{API}/videos?part=snippet,status", {"id": v["id"], "snippet": {"title": m["titre"], "description": m["description"], "tags": m["mots_cles"], "categoryId": m["categorie"], "defaultLanguage": "fr", "defaultAudioLanguage": "fr"},
                 "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": m["pour_enfants"], "embeddable": True}})
            v["fiche"] = v["publique"] = True; save()
        if not v.get("playlist"):
            call("POST", f"{API}/playlistItems?part=snippet", {"snippet": {"playlistId": etat["playlist"], "resourceId": {"kind": "youtube#video", "videoId": v["id"]}}}); v["playlist"] = True; save()
        print(key, "publique, fiche + miniature + playlist : https://youtu.be/" + v["id"])
    for m, v in lot:
        if not v.get("sous_titres"):
            b = "kidiscience-frontiere"
            part = (f"--{b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + json.dumps({"snippet": {"videoId": v["id"], "language": "fr", "name": ""}}) +
                    f"\r\n--{b}\r\nContent-Type: application/octet-stream\r\n\r\n").encode() + open(f"{m['dir']}/sous-titres.srt", "rb").read() + f"\r\n--{b}--\r\n".encode()
            with tempfile.NamedTemporaryFile(suffix=".bin", delete=False) as f: f.write(part)
            call("POST", f"{UP}/captions?uploadType=multipart&part=snippet", headers=[f"Content-Type: multipart/related; boundary={b}"], data_file=f.name); os.remove(f.name)
            v["sous_titres"] = True; save(); print(f"ep{m['episode']:02d}", "sous-titres posés")

def ordonner():
    # remet la playlist dans l'ordre des épisodes (ep01, ep02, …), pour que la lecture automatique enchaîne sur l'épisode suivant
    ep = {v["id"]: k for k, v in etat["videos"].items() if "id" in v}
    items, tok = [], None
    while True:
        r = call("GET", f"{API}/playlistItems?part=snippet&maxResults=50&playlistId={etat['playlist']}" + (f"&pageToken={tok}" if tok else ""))
        items += r.get("items", []); tok = r.get("nextPageToken")
        if not tok: break
    rang = lambda it: ep.get(it["snippet"]["resourceId"]["videoId"], "zz")
    voulu = sorted(items, key=rang)
    actuel = [it["id"] for it in sorted(items, key=lambda it: it["snippet"]["position"])]
    for pos, it in enumerate(voulu):
        if actuel.index(it["id"]) == pos: continue
        sn = it["snippet"]
        call("PUT", f"{API}/playlistItems?part=snippet", {"id": it["id"], "snippet": {"playlistId": sn["playlistId"], "resourceId": sn["resourceId"], "position": pos}})
        actuel.remove(it["id"]); actuel.insert(pos, it["id"])
        print(rang(it), "→ position", pos + 1)
    print("Playlist dans l'ordre :", len(voulu), "vidéos")

def chaine():
    c = call("GET", f"{API}/channels?part=brandingSettings&mine=true")["items"][0]
    txt = open("DESCRIPTION.md", encoding="utf-8").read()
    desc = re.search(r"## Description de la chaîne.*?```text\n(.*?)```", txt, re.S).group(1).strip()
    keys = re.search(r"## Mots-clés de la chaîne.*?```text\n(.*?)```", txt, re.S).group(1).strip()
    bs = c.get("brandingSettings", {}); ch = bs.setdefault("channel", {})
    ch.update({"description": desc, "keywords": " ".join(f'"{k.strip()}"' for k in keys.split(",")), "defaultLanguage": "fr", "country": "FR"})
    url = call("POST", f"{UP}/channelBanners/insert", headers=["Content-Type: image/png"], data_file="renders/banniere-youtube.png")["url"]
    bs["image"] = {"bannerExternalUrl": url}
    call("PUT", f"{API}/channels?part=brandingSettings", {"id": c["id"], "brandingSettings": bs})
    print("Description et bannière installées")

{"verifier": verifier, "fiches": fiches, "envoyer": envoyer, "publier": publier, "chaine": chaine, "rattacher": rattacher, "completer": completer, "ordonner": ordonner}[sys.argv[1]]()

# Le moteur « papier découpé » de Kidi-science

Outil commun à tous les épisodes en papier découpé (style maison depuis l'épisode 31).
Il vient de l'essai `ep31-hoquet/essai`, corrigé le 10/12/2026 : **l'image ne tremble plus**.

## Ce qui a changé par rapport à l'essai

- Plus de flottement de toute l'image à chaque pose, plus de lampe qui vacille, grain fixe et plus doux.
- Plus de frémissement des papiers (`boil` vaut 0 par défaut ; à ne donner qu'à de rares petits papiers).
- La caméra est calculée à chaque image (30/s) : ses mouvements sont fluides. Les papiers changent de pose
  « sur deux » (15 poses/s) et passent « sur un » pendant les actions rapides (`S.ones`, sauts, passages filés).
- Les sauts du décor (`jumpAt`) ont une anticipation et un rebond, et la secousse de caméra est courte et douce.
- Correction d'un défaut : deux petits points noirs étaient incrustés dans chaque image de papier.

## Améliorations du 17/12/2026 (épisode 53)

- **Épaisseur du papier** : le bord de chaque papier tourné vers la lampe s'éclaire, le bord opposé s'assombrit
  (`rim: false` pour l'éviter). Un dégradé très léger donne du volume (`shade: 0` pour un aplat).
- **Lumière** : `lueur(x, y, rx, ry, couleur, { a, blend })` pose une tache de lumière douce (lampe, chaleur, halo).
  `P({ blend: "screen" | "multiply" })`, `stock: "none"` (sans grain), `defs` (dégradés propres à un papier).
- **Motifs neutres** dans le gabarit : `p-tiles` (carrelage), `p-raies`, `p-planches`, `p-damier`, `p-mesh`, `p-hach`,
  `p-briques`, `p-pois`. Ils se posent sur n'importe quelle couleur : `extra: dots("p-tiles", 1)`.
- **Nouvelles pièces** : `ondePts`, `paquet` (paquet d'onde), `pingpong`, `pizzaDessus`, `pizzaFace`, `vapeur`,
  `interdit`, `dentLait`, `savant` (personnage en blouse : bras, tête, sourcils, yeux, bouche, accessoires).
- Épisode 54 : `requin` (gueule qui s'ouvre, queue qui bat), `dentLait({ racine: false })` (dent tombée, sans racine).
- Épisode 55 : `velo` (roues et pédalier qui tournent).
- Épisode 56 : `nounours` (de face ou de dos, bras, yeux écarquillés), `veloDos` (le vélo vu de dos : il penche, la
  roue avant dépasse du côté où le guidon tourne), `veloHaut` (vu du dessus), `escargot`.
- **Un paysage qui défile** (épisode 56, `parc.js`) : `parcours(vitesse, fin)` additionne la vitesse image par image ;
  les longues bandes (collines, barrière, chemin) sont posées en deux moitiés qui se suivent, les objets isolés
  (arbres, banc) reviennent en boucle. Vu de dos (`route.js`), les objets grossissent en venant vers nous.
- **Une forme qui se plie** (épisode 57, `coupe.js`) : plusieurs formes de rechange du même papier, de plus en plus
  tordues, montrées l'une après l'autre (`show`), avec le dessin intérieur dans `art` (découpé au contour).
- **Taille maximale d'un papier** (avant le 24/12/2026) : `bake.cjs` fabriquait les images dans une page de 4 300 × 3 200 px. Un papier plus
  grand (largeur × `res`) est coupé puis étiré : ses bords se décalent. Pour un très grand fond, baisser `res`
  (`res: 0.5`) ou le couper en deux.
- `over` n'est pas découpé au contour du papier (un dégradé en rectangle dépasse d'une forme ronde) : utiliser `extra`
  ou `art`, qui le sont.
- **Contrôle** : `vues.cjs mur 1.5,8,14` fait de grandes vignettes (960 × 540) pour critiquer les images clés.
- **Piège des repères de voix** : `cue("réplique", "mot")` prend le premier mot qui _contient_ le fragment
  (« Et » trouve « assiette », « En » trouve « commencé », « Un » trouve « un »). Choisir un fragment sans
  ambiguïté ou donner le rang : `cue("e-1", "Un", 1)`.

## Améliorations du 31/12/2026 (épisode 75, l'éternuement)

- **Les bandes à 10 images/s servent aussi à trouver les plans figés** : la planche à une image toutes les
  3 secondes ne les montre pas. Sur cet épisode, neuf passages restaient immobiles de 0,7 à 1,5 s (des grains
  posés devant les sonnettes, une porte fermée, un visage avant que les paupières tombent, des poumons avant
  que les muscles serrent, une patte devant une poignée, une tête avant le gag, un opérateur avant d'appuyer, un dormeur réveillé, deux
  personnages pendant une réplique). Remède à chaque fois : une petite action qui prépare la suivante (les grains sautillent, l'air
  cogne sous la porte, les pupilles regardent de côté, les muscles se bandent et prennent de l'élan, la tête
  part en arrière en deux temps avant d'éternuer, le personnage compte les bâtons du vote).
- **Un objet tenu ne change pas de place en une image** : quand un personnage lâche ce qu'il tient (ici le
  moulin, à chaque éternuement), l'objet posé prend le relais depuis la position de la patte et retombe en arc
  (`LACHE` dans `cuisine.js` : `x`, `y`, `r` interpolés sur 0,45 s, puis un petit écrasement).
- **Un objet qui disparaît en plein plan** : chercher une borne oubliée dans son `show` (ici `t < MA + 9`).
- **L'air sort par la bouche** : dans une vue de face, des billes qui remontent tout droit traversent le front.
  Les faire monter jusqu'à la bouche, puis jaillir en étoile en grossissant (elles viennent vers nous).
- **Un bras plié** (éternuer dans son coude) : le vrai bras est rentré derrière le corps et un bras dessiné
  exprès part de l'épaule (les personnages n'ont pas de coude).
- **Un carton d'onomatopée (`onomato`) est sur la couche fixe** : il reste à l'écran pendant un fondu filé.
  Sa durée doit finir avant la transition qui suit (`dur: 0.6` pour un éternuement à 0,9 s d'un filé).
- **Un papier absent une ou deux images sur la vidéo finie** (la tête du chat, juste après une coupe) : les
  quatre navigateurs du rendu photographient chacun une image sur quatre ; un papier qui entre dans le cadre
  pour la première fois depuis longtemps n'est pas toujours peint à la première photo. `rendu.cjs` laisse
  maintenant passer deux images du navigateur avant chaque photo, et `scripts/clignote.py video.mp4` cherche
  dans la vidéo finie les zones qui changent sur une seule image puis reviennent (il signale aussi les
  vibrations voulues : regarder chaque image signalée). À lancer après chaque rendu.
- **`vues.cjs liste t1,t2,…`** : des vignettes à des instants quelconques. Avant le rendu, passer toutes les
  coupes en revue (une image avant, trois après) : on y a trouvé un carton resté cinq images sur le plan
  suivant, parce que la caméra changeait de coin avant la coupe (`t < (A + B) / 2 + 2` au lieu de `t < B`).
- **`etincelle(pos, o)`** prend une fonction `pos(t) → [x, y, a] | null`. Pour un message qui suit un trajet de
  `t0` à `t1`, utiliser `signal(trajet, t0, t1, o)`.
- **lefthook reformate les fichiers à chaque commit** : un script qui retouche un fichier par recherche de texte
  doit repartir du fichier relu après le commit (les retours à la ligne ont pu changer).
- **Nouvelles pièces dans la bibliothèque** : `souffle(t0, x, y, dir, o)` (les bouffées et les gouttelettes
  d'un éternuement, d'une toux, d'un coup de vent), `signal(trajet, t0, t1, o)`, `chiffre(n, o)` (le grand
  chiffre d'un compte à rebours, fixe à l'écran), `batons(temps, o)` (les bâtons d'un vote ou d'un score ;
  `o.compte` les fait sauter l'un après l'autre quand on les recompte).
  Propres à l'épisode (dans `ep75-eternuer/video/src/js/`) : `grainPoivre`, `pollen`, `poussiere`
  (`commun.js`), `lycaon` (`savane.js`), les sonnettes de la paroi du nez (`nez.js`), le poste de commande et
  son opérateur (`poste.js`).

## Améliorations du 31/12/2026 (épisode 74, la cigarette)

- **`tout` n'efface pas tout de suite un papier qui a un `to`** : sa sortie dure encore 0,2 s. `signe()` a un `to`
  par défaut : un « ? » dont le `tout` tombe sur une coupe franche du même décor reste deux images dans le plan
  suivant. Règle : `tout: COUPE - 0.3` pour un signe. Une `carte()`, une `pageCal()` ou une plaque sans `to`
  disparaissent net à `tout`.
- **Changer de coin de décor** (deux caméras dans un même décor) : basculer à la coupe exacte
  (`S.cam = (t) => (t >= CL ? cam2(t) : cam1(t))`, première clé de `cam2` à `CL`), jamais 0,5 s avant, sinon le
  plan suivant commence avant la coupe et les papiers du HUD le suivent.
- **Personne en l'air à une coupe** : une action (un saut, une chute) doit finir avant la coupe franche qui suit.
  Si elle dépend d'un mot de la voix, la caler au plus tard sur `COUPE - durée` avec un décalage commun, pas un
  `Math.min` par objet (trois objets ramenés au même instant donnent trois fois le même bruitage au même moment,
  ce que `hyperframes check` signale par `duplicate_media_discovery_risk`).
- **Une vague dans une rangée de poils ou de cils** : pour que deux voisins ne se croisent pas, garder
  `hauteur × amplitude (en radians) × pas de phase × 1,5` inférieur à l'écart entre deux pieds.
- **Une bulle posée sur un personnage cache son visage** : la mettre à côté, reliée par deux petits ronds.
- **Le cadre ne coupe pas un personnage** : quand un plan serré laisse dépasser la main ou l'épaule d'un voisin,
  décaler la caméra jusqu'à ce qu'il soit dehors en entier.
- **`sfx(t, nom, volume)`** n'a pas de durée : pour un son plus court, fabriquer un fichier coupé
  (`ffmpeg -t 0.62 -af afade=t=out:st=0.5:d=0.12`).
- **Nouvelles pièces** : `lunePts(cx, cy, r, dx, dy, r2)` (un croissant) est passé dans la bibliothèque.
  Propres à l'épisode (dans `ep74-cigarette/video/src/js/`) : `bouffee`, `bille` (une molécule à visage, avec ou
  sans masque de voleur), `monsieur`, `pageCal`, `dragon` (`commun.js`), `camion` (`sang.js`), `serrure` et `cle`
  (`cerveau.js`), `grimpe` (monter un escalier marche par marche, `escalier.js`).

## Améliorations du 31/12/2026 (épisode 73, les étoiles filantes)

- **Le rectangle parasite après une coupe : cause et remède.** `run.js` ne replace les papiers sans `flow` qu'une
  image sur deux (`t2 = Math.floor(image / 2) / 15`). Si une coupe franche tombe juste avant une image impaire,
  les papiers du plan d'avant (plaque de compteur, carte, loupe) restent visibles une image, et ceux du plan
  d'après manquent. Remède : `coupeNette(t)` (bibliothèque) renvoie l'instant le plus proche qui tombe juste
  avant une image PAIRE. Dans `commun.js` : `for (const k in COUPE) COUPE[k] = coupeNette(COUPE[k]);`, et de même
  pour toute coupe franche calculée dans un décor (`const PRES = coupeNette(tVu - 0.2)`).
- **Vérifier une coupe sans tout rendre** : `node ../../papier/scripts/rendu.cjs /chemin/essai.mp4 26.1 26.5` rend
  quelques images (10 secondes de calcul) ; on les met en planche avec ffmpeg (`scale=400:225,tile=6x2`).
- **Un papier qui doit disparaître à la coupe** s'arrête à la coupe (`show: (t) => t < Z0`), pas 0,4 s après :
  sinon son bord peut dépasser dans le cadrage suivant.
- **Grands fonds unis** : `stock: "none"` (avec `rim: false, shade: 0`). Le grain « coton » d'un papier de
  plusieurs milliers de pixels laisse voir une bande de raccord quand la caméra le parcourt.
- **Un personnage ne peut pas plier le bras** : pour un objet tenu, calculer où est la patte (`patte(angle)` dans
  `pompe.js`, `main(t)` dans `paris.js` et `banc.js`) et y accrocher l'objet par un groupe animé en `x, y`.
  Pour joindre les pattes du nounours sur son ventre : un angle de bras négatif (−40).
- **Échelles impossibles** (une maison et 100 km) : ne pas tricher sur le même dessin. Garder la vraie échelle
  avec une maison minuscule, et montrer le détail à part (un autre coin du décor, coupe franche).
- **Bruitages** : mesurer chaque son fabriqué (`ffmpeg -af volumedetect`) ; une ambiance sort souvent 20 dB trop
  bas. `claquement.mp3` de la bibliothèque est muet au début : ne plus l'utiliser.
- **`savant()`** : option `blouse` (couleur) pour l'habiller d'une veste ou d'un pyjama.

## Améliorations du 31/12/2026 (épisode 72, les neurones)

- **`index.html` plus léger** : `build.mjs` n'embarque plus toute la bibliothèque `pieces.js`. Il ne garde que les
  déclarations de premier niveau utilisées (directement ou non) par les décors de l'épisode. Épisode 72 : 374 Ko au
  lieu de 516 Ko, images identiques (`bake.cjs` : 0 fabriquée). La bibliothèque peut donc grossir sans faire passer
  `index.html` au-dessus de 500 Ko.
- **Repères de voix** : `cue(id, "ans")` prend le premier mot qui CONTIENT le fragment (« sans » avant « ans »).
  `python3 -I ../../papier/scripts/checkcues.py` (depuis `video/`, après `build.mjs`) liste les repères ambigus ;
  on corrige avec le troisième argument (`cue(id, "ans", 1)`).
- **Début d'une réplique à couper** (souffle, faux départ) : `python3 -I ../../papier/scripts/debutvo.py id secondes`
  coupe le son et décale les repères des mots.
- **Coupes entre deux images** : dans `commun.js`, après la table `COUPE`, la ligne
  `for (const k in COUPE) COUPE[k] = (Math.round(COUPE[k] * 30) - 0.5) / 30;` place chaque coupe entre deux images.
  Sans cela, un papier qui apparaît « à la coupe » et la caméra peuvent se décider sur deux images différentes.
- **Une coupe franche dans un même décor** : deux clés de caméra à 0,02 s d'écart, la seconde en `"hold"`.
- **Du texte lisible en plan large** : `carte(x, y, texte, { layer: "hud", res: 1 })` pose la carte sur le calque
  fixe, à la taille de l'écran. Toujours vérifier qu'elle ne recouvre ni un visage ni le dessin qu'elle nomme.
- **`nounours()`** : `pied(t, côté) → { x, y, r }` (un pied qui se lève), `piedsDevant` (les pieds passent devant le
  ventre, avec leurs coussinets), `chaussons` (couleur), `visage(t)` → 0 sourire, 1 peur, 2 douleur, 3 sommeil,
  4 réflexion.
- **Pièces passées dans la bibliothèque** : `lineStart(id)`, `etincelle(pos, o)` (le signal qui court),
  `fil(points, largeur, couleur)`, `chemin(points)` (position le long d'un trajet), `signe(x, y, "?")`,
  `carte(x, y, texte, o)`, `brique(x, y, largeur, couleur, o)`, `aie(x, y, t0)` (étoiles de douleur),
  `cadreNuages()` (le cadre d'une idée ou d'une comparaison).
- **Un tube en un seul papier** : deux papiers bout à bout laissent voir leur jointure (ombre et grain). Faire le
  tube d'une seule pièce, avec `res: 1` s'il est très long.
- **Contrôle des coupes sur la vidéo finie** : extraire avec ffmpeg les images n−1, n, n+1, n+2 et n+4 de chaque
  coupe (`select='eq(n\,…)+…',scale=480:270,tile=5x8`) et les regarder en planche. C'est là que se voit un
  rectangle parasite.

## Améliorations du 28/12/2026 (refonte de l'épisode 70, les zèbres)

- **`egalvo.py`** (nouveau, dans `papier/scripts/`) : égalise le volume des répliques en une commande (écrit le
  `"volume"` de chaque réplique dans `dialogue.json`, cibles −16,8 LUFS pour Zoé et −18,6 pour Max) et affiche la
  durée et le temps mort du début. À lancer après `vo.mjs` et `trimvo.py`.
- **Un tableau d'enquête** (`ep70/idees.js`, décor X) : trois cartes épinglées qu'on retourne (deux papiers, le dos
  et la face, qui s'aplatissent l'un après l'autre avec `sx`) et qu'on barre. On y revient entre deux idées : le
  spectateur sait toujours où en est l'histoire.
- **Reculer dans un couloir** (`ep70/idees.js`, décor H) : quatre trapèzes autour du mur du fond font la
  perspective ; on part d'un très gros plan (zoom 5, papier en `res: 5`) et la caméra recule par paliers ; un
  personnage de dos entre par le bas de l'image.
- **Peindre un objet** (la vache du 70) : le motif est dessiné en entier, sous un cache de la couleur de départ qui
  se retire (`sx`) pendant que le pinceau avance.
- **Pièges notés** : un bruitage fabriqué peut être presque muet (`grillons`, −62 dB) : le mesurer
  (`ffmpeg -af volumedetect`) avant de s'en servir, `hyperframes check` le signale aussi. Un outil tenu par le
  manche se dessine la tête vers l'objet (le pinceau était à l'envers).
- **Pièces de l'épisode** : `vache` (peinte ou non), `fondPre`. **Bruitages** : `savane`, `grillons`, `meuh`.

## Améliorations du 27/12/2026 (refonte de l'épisode 69, les manchots)

- **Une foule vue de dessus qui bouge sans se chevaucher** (`ep69/tortue.js`, décor U) : les places forment un nid
  d'abeilles dans un disque ; chaque manchot est un seul papier (corps, tête, bec, ailerons dans `over`). Deux
  mouvements se superposent : des **échanges** (un manchot du bord et un du centre changent de place en suivant deux
  arcs ; les voisins s'écartent sur leur passage, puis reviennent) et une **vague** (chacun fait un pas quand le
  front passe sur lui, avec un petit gonflement). Une centaine de papiers suffit.
- **Deux files qui se croisent** (l'escalier du 69) : la position de chaque souris est une fonction d'un numéro de
  marche qui avance dans le temps ; l'objet passé de l'une à l'autre suit la première, puis la seconde, avec un
  mélange au moment du croisement.
- **Faire tourner tout un décor** (le globe du 69) : un `group` qui tourne autour du centre contient la mer, les
  continents et les personnages ; un personnage « la tête en bas » est posé dans un groupe tourné de 180°.
- **Couper un mot au début d'une réplique gardée** : on coupe le mp3 à l'instant du premier caractère voulu (lu dans
  le `.json`), on décale l'horodatage et on retire les caractères coupés (l'ancienne c-3 du 69, sans « Exactement. »).
- **Dégradé propre à un papier** : option `defs` (`<linearGradient id="…">`), puis `extra` qui remplit avec
  `url(#…)` (le mur de l'escalier, chaud en haut et froid en bas).
- **Pièges notés** :
  - `stock: "board"` remplit tout le rectangle qui entoure le papier : à garder pour les rectangles. Pour un
    escalier ou une forme découpée, prendre `"kraft"`.
  - Un sac ou un gant plongé dans l'eau doit dépasser de l'eau, sinon l'image dit le contraire de l'expérience.
  - Une chute calée entre deux mots proches peut se faire en une image : lui donner au moins une demi-seconde.
- **Pièces de l'épisode** : `manchotProfil` (penche, ventre plein, neige), `pingouin` (posé ou en vol),
  `cadreNuages`, `chaleurB`, `fondTempete`. **Bruitages** : `colonie`, `appel`.

## Améliorations du 27/12/2026 (refonte de l'épisode 71, l'escargot)

- **Couper les silences des voix** : `python3 -I ../../papier/scripts/trimvo.py <réplique> [silence maximal au milieu]`
  coupe le silence du début et de la fin d'une réplique (et, si on le demande, raccourcit les pauses trop longues du
  milieu), puis décale l'horodatage des mots. À lancer sur chaque réplique après `vo.mjs` : une réplique sur trois
  finit par une demi-seconde à quatre secondes de silence.
- **Égaliser le volume des répliques** : mesurer chaque fichier (`ffmpeg -af ebur128`) et écrire un `"volume"` (1 ou
  moins) dans `dialogue.json` pour ramener chaque voix à sa cible (ici −16,8 LUFS pour Zoé, −18,6 pour Max). Les
  répliques anciennes et nouvelles se fondent ; le rendu remonte ensuite l'ensemble à −14 LUFS.
- **Ambiances par passage** (`ep71/scripts/ambiances.py`) : la pluie, le jardin, la foule sont posés par tranches sur
  les seuls passages concernés, d'après `schedule.json`. À relancer après chaque changement de calendrier.
- **Un personnage souple qui suit un chemin** (`escargotChemin(chemin, pos)` et `cheminRond(points, rayon)` dans
  `ep71/esc.js`) : le corps est fait de rondelles qui se recouvrent, chacune placée et tournée d'après le chemin. Il
  épouse les coins (du mur au plafond) et les arêtes (la lame de rasoir), et il touche toujours ce sur quoi il marche.
  Pour que les rondelles ne se voient pas : `rim: false`, `shade: 0`, `lift: 0`.
- **Une coquille en relief** (`coquille()`) : quatre disques empilés et décalés font la spirale, avec des stries de
  croissance. La même pièce sert de profil, de dessus et de dessous.
- **Un serpent qui suit sa piste** (`serpent()`) : chaque anneau recule le long d'une sinusoïde fixe ; la trace dans le
  sable se dessine derrière la tête.
- **Une bande qui se déforme** (le tapis du 71) : deux morceaux à plat qui s'étirent (`sx`) de part et d'autre d'une
  bosse à trois hauteurs de rechange ; la queue avance quand le pli se forme, l'avant avance quand il s'aplatit.
- **Suivre un objet avec la caméra** : `S.cam` peut être une fonction qui mélange les poses clés et la position d'un
  objet (`lerp(c.x, objet(t), poids)`) ; le poids monte et redescend en douceur.
- **Net puis flou** : le même décor posé sur deux calques (un net, un flou), le calque net au-dessus ; on efface le net
  avec `a` dans un groupe.
- **Plusieurs lieux dans un même décor**, avec des coupes franches : une pose `"hold"` de la caméra à l'instant de la
  coupe (la langue, la cuisine et la feuille du 71 sont un seul décor).
- **Pièges notés** :
  - `cue("v-1", "Le")` a trouvé « Angleterre ». Toujours prendre un mot long et sans ambiguïté.
  - Le formateur du dépôt remet les fichiers en forme au commit : un remplacement de texte préparé avant ne trouve
    plus rien après.
  - Deux calques superposés se dessinent dans l'ordre de la liste de `set()`, pas dans l'ordre des papiers.
  - Un personnage de la taille du nounours à côté d'un escargot en gros plan casse l'échelle : dans les gros plans,
    c'est la souris qui joue.
  - Un bruitage peut être muet sur la partie jouée (`claquement`) : `hyperframes check` le signale.
- **Bruitages propres à l'épisode** : `tchou`, `foule`, `glisse` (et `jardin`, `toc-creux`, `boing` repris).

## Améliorations du 25/12/2026 (épisode 66, le soda)

- **Un gaz qui a des yeux** : `bulleGaz({ yeux: true })` sert de personnage. Serré, il est aplati (`sx` 1,22, `sy` 0,78)
  et il tremble ; libéré, il redevient rond et sort chacun à son tour (un instant de sortie par rangée). Dissous, il ne
  reste que deux points noirs qui clignent.
- **Un geyser** (`geyser(x, y, t0, H)` dans `cuisine.js`) : une colonne de mousse qui jaillit par `sy`, retombe, et des
  bulles lancées en cloche (vitesse, puis chute).
- **Un train de bulles** (`trainBulles(x, y, haut)` dans `verre.js`) : des bulles qui partent en boucle du même point et
  grossissent en montant ; sert pour le verre, la paroi et la cuve de bière.
- **Un cadran de pression** (`cadran(x, y, r, niveau)` dans `usine.js`) : l'aiguille suit `niveau(t)` de 0 à 1.
- **Un tapis qui avance par à-coups** : `pas(t)` vaut un entier plus une fin de mouvement adoucie ; les canettes et les
  roues du tapis s'en servent.
- **Un objet qui flotte et coule** : la hauteur du raisin est une fonction `niveau(t)` de 0 (au fond) à 1 (en surface) ;
  ses bulles accrochées se montrent quand il monte et disparaissent en surface.
- **Pièges notés** : `savant()` n'accepte pas `into` (le portrait est caché par un papier posé après lui) ; une étiquette
  de bloc JavaScript (`nom: { … }`) est à éviter, écrire un bloc simple.
- **Bruitage propre à l'épisode** : `pschitt`.

## Améliorations du 25/12/2026 (épisodes 67 et 68, les feuilles et les flamants)

- **`extra` est découpé à la forme du papier, `over` ne l'est pas** : pour peindre une partie d'un papier (le bout noir
  du bec du flamant), dessiner un grand rectangle dans `extra`. Le même rectangle dans `over` déborde du papier.
- **Une couleur sous une autre** : deux papiers de même forme l'un sur l'autre, celui du dessus avec `flow: true` et
  `anim: (t) => ({ a: … })`. Sert pour le fond de la feuille qui passe du vert au doré, les algues qui deviennent
  orange, le corps du flamant qui passe du gris au rose puis au pâle, et le nez orange du nounours (avec
  `blend: "multiply"` pour garder le grain du papier dessous).
- **Un personnage rond à tout faire** (`grain(x, y, r, { fill, casque, more })` dans `ep67/jardin.js`) : chlorophylle
  à casque, grains jaunes et orange, peintres rouges, voyageurs à valise.
- **Un flamant articulé** (`flamant(x, y, { s, d, fill, aile, cou(t), plie })` dans `ep68/lac.js`) : `cou(t)` donne
  l'angle du cou (110 = le bec dans l'eau), `plie` replie une patte, `d: -1` le retourne. Deux flamants superposés
  (un pâle, un rose avec `a`) font rosir celui du zoo. Aussi : `poussin()`, `carotte()`, `plumePts()`, et dans
  `micro.js` une `crevette()` dont le ventre se remplit (`plein(t)`).
- **Piège** : `cue("c-1", "Le")` a trouvé « avalent » (qui contient « le ») et a placé une coupe trois secondes trop
  tôt. Pour un mot très court, prendre un mot voisin plus long et décaler à la main.
- **Des rayures tirées au sort** (`raies(n, seed, pente, horiz)` dans `ep70/savane.js`) : une fonction à passer dans
  `extra`, donc découpée à la forme du papier. Une graine différente donne un dessin différent : c'est ce qui fait
  que les trois zèbres du 70 ne se ressemblent pas. La même pièce `equide()` fait le zèbre, le cheval brun, la forme
  grise vue par le lion et le cheval en manteau.
- **Autres pièces d'épisode** : `manchot()` et `mini()` (la foule) dans `ep69/banquise.js`, `taon()` et `lion()` dans
  `ep70/savane.js`, `escargot()` (antennes qui rentrent avec `rentre(t, i)`) et `dessous()` (le pied vu à travers une
  vitre, avec ses vagues) dans `ep71/vitre.js`, `carteTxt()` (une carte fixe à l'écran, texte et dessin).
- **Vérifier la vidéo finie** : `ffmpeg -ss T -t 1.6 -i video.mp4 -vf "fps=10,scale=480:-1,tile=8x2" -frames:v 1 bande.jpg`
  donne seize images autour d'un moment fort. Trois défauts invisibles sur les planches ont été trouvés ainsi.
- **Piège** : `kit.py` prend le fichier `renders/*-v1.mp4` ; après un nouveau rendu, remplacer l'ancien fichier sous
  le même nom.
- **Piège** : deux plans de suite dans le même décor avec deux zones éloignées ne peuvent pas s'enchaîner par un
  passage filé (un décor n'a qu'une caméra) : le zoo du 68 a son propre décor.

## Améliorations du 24/12/2026 (épisode 65, le fromage)

- **Deux pièces en plus** dans la bibliothèque : `bacterie()` (bâtonnet à deux cils, quatre visages de rechange) et
  `souris()` (debout, pattes qui se lèvent, yeux écarquillés ; `more` pour lui faire tenir un objet). Les deux
  acceptent `into` (masque rond).
- **Un projecteur sur un personnage** : un grand papier sombre à moitié transparent, troué d'un rond (`trouRond()`),
  posé par-dessus le décor ; une loupe (`loupeP()` dans `enquete.js`) montre le même personnage en plus grand dans un
  masque rond.
- **Une forme arrondie qui se bombe** (`meulePts(cx, bas, largeur, hauteur, b, retrait)`) : quatre coins en arc, un
  dessus qui se bombe selon `b`, et un `retrait` pour dessiner la pâte à l'intérieur de la croûte. La même fonction
  sert pour la meule vue de côté, la meule en coupe et la meule « transparente » quand ça sonne creux.
- **Une roue qui roule** : un disque dont l'angle vaut la distance parcourue divisée par le rayon ; la caméra la suit
  d'un endroit du décor à l'autre (de la presse à la balance).
- **Un outil tenu par le nounours qui frappe** : le marteau est dans un groupe posé sur l'épaule, tourné du même angle
  que le bras ; `tape(t)` donne une petite pointe autour de chaque coup, qui sert à la fois au bras, à l'écrasement
  de la meule et aux ondes.
- **Des trous qui deviennent des yeux** : sur chaque trou, un blanc et une pupille posés après coup ; `regard(t)` donne
  la direction commune, `cligne(t)` cache l'œil un instant.
- **Voix** : trois répliques avaient un long silence au début (jusqu'à 1,5 s). Il a été coupé (`ffmpeg -ss`) et les
  repères de la voix décalés d'autant. À vérifier à chaque épisode avec `silencedetect`.
- **Bruitage propre à l'épisode** : `toc-creux` (et `rot`, `boing`, repris des épisodes 64 et 62).

## Améliorations du 24/12/2026 (épisode 64, le pain)

- **Trois pièces en plus** dans la bibliothèque : `levure()` (cellule ovale avec son bourgeon, huit visages de
  rechange : éveillée, endormie, affamée, qui mange, qui mâche, repue, qui rote, qui a trop chaud ; toque et couverts
  en option), `toque()` et `bulleGaz()` (bulle bleu pâle, avec ou sans yeux). Les trois acceptent `into` pour être
  posées dans un masque rond (la loupe).
- **Une pâte qui gonfle dans un saladier en verre** (`saladier()` et `patePts()` dans `cuisine.js`) : treize formes de
  rechange calculées d'après une seule valeur `g` de 0 (petite boule) à 1 (elle déborde). Le contour est un rond qui
  grandit et qu'on rabote là où il dépasse du saladier ; au-dessus du bord il s'élargit. Le verre est un papier à
  moitié transparent posé après la pâte.
- **Une pendule qui file** (`pendule(x, y, r, heure)`) : `heure(t)` donne l'heure, les deux aiguilles suivent. Elle sert
  à montrer le temps qui passe (la pâte lève, le ballon se gonfle).
- **Un objet qui suit une surface qui grandit** : les ballons dans la pâte et les bulles dans le pain sont posés en
  coordonnées « de 0 à 1 » dans le dôme ; leur hauteur est recalculée d'après la hauteur du dôme à chaque instant.
- **Une cuisson en trois temps** (`four.js`) : la forme du pain (six tailles), la couleur de la croûte (quatre) et
  l'intérieur (pâte, puis mie avec des trous) sont trois jeux de formes de rechange indépendants.
- **Pièges notés** :
  - dans `E(t, a, b)`, si `a` est après `b`, le résultat vaut 1 tout de suite : deux instants calculés à partir de mots
    différents (`tIn`, `tPorte`) peuvent se croiser ; vérifier leur ordre ;
  - `alpha` s'applique aussi au dessin `free` : pour un papier invisible qui porte un texte, donner `fill: "none"` ;
  - le formatage automatique d'avant commit change la mise en page des fichiers : un remplacement de texte préparé
    avant le commit peut ne plus rien trouver après.
- **Bruitage propre à l'épisode** : `rot` (et `boing`, repris du 62).

## Améliorations du 24/12/2026 (épisode 63, les moustiques)

- **Une pièce `moustique()`** dans la bibliothèque : mâle (antennes en plumeau) ou femelle, posé ou en vol (pattes et
  ailes de rechange), ventre qui se remplit (`ventre(t)`), trompe et tête qui bougent, œil écarquillé. Elle sert à
  toutes les tailles, de 0,9 (dans la chambre) à 4,2 (sur la peau).
- **La même pièce à deux vitesses** : deux moustiques posés au même endroit, l'un à 24 battements, l'autre à 4, et on
  montre l'un ou l'autre : c'est le ralenti.
- **Lampe allumée ou éteinte** : un grand papier sombre à moitié transparent posé par-dessus le décor, montré quand
  `noir(t)` vaut 1 ; ce qui doit rester visible (les yeux du nounours, la moustique) est posé après lui.
- **Un chasseur qui « mange »** : chaque moustique du soir disparaît à l'instant calculé où l'hirondelle ou la
  chauve-souris de son passage arrive à sa hauteur.
- **Des outils sous la peau** : une fonction `outil()` (une lame qui s'allonge depuis le bout de la trompe), une trousse
  fixe à l'écran dont chaque outil sursaute quand on le nomme.
- **Pièges notés** : dans `anim`, la transparence `o` ne marche pas sur un papier seul (seulement sur un groupe) :
  pour un voile, donner `alpha` et jouer sur `show` ; une bouffée faite de plusieurs papiers lancés sous des angles
  voisins forme un mur : étager les distances.

## Améliorations du 24/12/2026 (épisode 62, les bulles de savon)

- **Bulles de toutes les formes** (dans `pieces.js`) : `bulleP(pts, o)` pose une bulle de savon sur n'importe quel
  contour, `superPts(cx, cy, r, n)` donne un contour « presque carré » (n = 9) qui s'arrondit quand n descend vers 2 :
  quatre formes de rechange suffisent pour qu'une bulle sorte carrée et finisse ronde. `eclat(x, y, t)` fait gicler
  les gouttelettes d'une bulle qui éclate.
- **Un objet tenu par le nounours** : un groupe posé sur la même épaule et tourné du même angle que le bras
  (`{ pivot: épaule, anim: (t) => ({ r: -A(t) }) }`) suit la main sans calcul. `kf()` décrit l'angle par poses clés.
- **Un état piloté par le temps** : `eauSeule(t)` change l'étiquette de la bassine et fait disparaître la mousse ;
  `etat(t)` choisit l'épaisseur de la peau, le trajet des rayons et la couleur vue par l'œil.
- **Une surface qui se creuse** : quelques formes de rechange d'une même bande (à plat, un peu creusée, très creusée,
  bombée), choisies d'après une oscillation amortie : la coccinelle rebondit sur la peau de l'eau.
- **Couleurs dans un masque rond** (`grandeBulle` dans `couleurs.js`) : des taches de couleur qui tournent dans une
  boîte ronde, un dégradé qui pâlit le haut et un autre qui amasse l'eau en bas.
- **Dessin en perspective simple** (`pr3(u, v, w)` dans `jardin.js`) : un cube en pailles, ses parois de savon et sa
  bulle en cube se décrivent avec trois coordonnées entre 0 et 1.
- **Pièges notés** : un personnage qui sert dans deux endroits du même décor doit être posé deux fois, assez loin
  (4 000 px ici) pour ne pas entrer dans le cadre de l'autre endroit ; un objet qui plonge dans un récipient doit être
  dessiné avant lui, et le récipient doit être assez haut pour le cacher.
- **Bruitages propres à l'épisode** : `moustique`, `boing`, `jardin`.

## Améliorations du 24/12/2026 (épisode 61, les oiseaux migrateurs)

- **Un oiseau qui vole** : `oiseauVol()` a trois formes d'aile de rechange (levée, à plat, baissée) et se décline par
  ses couleurs et ses options (hirondelle, oie avec `cou`, sterne avec `calotte`, barge avec `becLong`). `hirondelle()`
  est l'oiseau posé (tête qui tourne, plumes gonflées, aile qui s'ouvre). On passe de l'un à l'autre au moment où
  l'oiseau se pose (forme de rechange).
- **Un globe juste** (`terre.js`) : les continents sont tracés en latitude et longitude, puis projetés sur le disque
  (`pr(lat, lon)`). Une route se décrit avec les mêmes coordonnées et `along()` y promène un oiseau.
- **Une saison par fonction du temps** (`hiver(t)`, `nuit(t)`) : le même pré passe de l'été à l'hiver, puis au
  printemps ; le même ciel passe du jour à la nuit.
- **Décor qui défile en boucle** (route, vagues, champs) : deux papiers bout à bout. Pour que le raccord ne se voie pas,
  faire chevaucher les deux papiers de 30 à 45 px et mettre `rim: false`, `deckle: false`, `shade: 0`.
- **Pièges notés** :
  - le grain `"board"` ne convient qu'aux rectangles : sur une forme en biais, il remplit tout le rectangle englobant ;
  - un calque de parallaxe autre que 1 décale ce qui est posé loin de l'origine : dans un endroit éloigné du même décor
    (x = 9 000), tout poser sur `world` (ou sur un calque de parallaxe 0) ;
  - des papiers qui défilent débordent de leur endroit : éloigner les endroits d'un même décor d'au moins 6 000 px ;
  - `onomato()` pose un grand éclat : pour un simple « ? », un rond de papier avec le signe suffit ;
  - un nom de bruitage qui n'existe pas (`ding`, `toc`) ne fait pas d'erreur : vérifier la liste de `assets/sfx`.
- **Bruitages propres à l'épisode** : `hirondelles`, `oies`, `mer`, `bip` (dans `assets/sfx/` de l'épisode).

## Améliorations du 24/12/2026 (épisode 60, la vie sur Mars)

- **Deux grains de papier en plus** : `stock: "coton"` (papier aquarelle, relief doux dans tous les sens : ciels, grands
  aplats) et `stock: "roche"` (relief plus creusé : pierres, sols, planètes). Le grain « kraft », très strié, est à garder
  pour le bois et le carton.
- **De très grands papiers** : `bake.cjs` fabrique à part, dans une grande page (8 200 × 4 400 px), les papiers plus larges
  que la page ordinaire. Un sol de 5 000 px se fait en un seul morceau (plus de raccord visible). Au-delà, il refuse et
  le dit.
- **Chaque décor est coupé à son cadre** (`.scene { overflow: hidden }`) : pendant un passage filé, le grand fond du décor
  qui s'en va ne cache plus celui qui arrive.
- **Profondeur** : plusieurs calques de parallaxe par décor (`sky` 0,08 · `far` 0,25 · `mid` 0,5 · `world` 1 · `front`
  1,3 flou), un calque `hud` de parallaxe 0 pour ce qui reste fixe à l'écran (cartes, compteur, masque rond).
  La caméra peut monter très haut (atterrissage) ou descendre sous le sol (coupe du sous-sol) dans le même décor.
- **Un décor, plusieurs époques** : une fonction du temps (`eauSol(t)`, `autrefois(t)`) pilote l'eau, le ciel, les nuages,
  le Soleil : le même paysage passe d'aujourd'hui à il y a trois milliards d'années sans changer de décor.
- **Plusieurs endroits dans un même décor** : la caméra saute d'un endroit à l'autre avec une pose `"hold"`
  (forage → tubes → roche tachetée ; sous l'eau → microscope).
- **Vue à travers un rond** : `trouRond()` (papier noir troué) sur un calque de parallaxe 0, `bague()` pour le bord.
  Un calque très flou (`["flou", 1, 18]`) fait un objet « pas au point » devant la lunette.
- **Bras articulé calculé** (`forage.js`) : deux segments dont le coude est calculé pour que la main arrive pile au point
  voulu.
- **Nouvelles pièces** : `planeteMars` (rotation, mers d'autrefois, calottes, halo d'air), `rover` (six roues qui roulent,
  tête, regard, clignement, bras), `helico`, `alienVert`, `ombreSol` (ombre de contact), `trouRond`, `bague`, `crLigne`
  (bande entre deux lignes), `modulo`. Dans l'épisode : `butte` (falaise en gradins), `rocher`, `galet`, `bonnetVert`,
  grue volante, parachute, atterrisseur, microbes, loupe à œil géant.
- **Pièges** : `over` n'est pas découpé au contour (un dégradé ou une facette dépasse en rectangle) : préférer `extra`.
  Les papiers posés plus tard passent devant : un effet qui doit rester sous un personnage se pose avant lui.
  `planeteMars` contient une boîte ronde fixe : pour la déplacer, bouger la caméra, pas la planète.
  Le formateur du dépôt remet les fichiers en forme au moment du commit : après un commit, relire avant de corriger.

## Fichiers

| Fichier                                                            | Rôle                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `js/paper.js`                                                      | Le moteur : formes, `P()` (un papier), groupes, étiquettes, lettres découpées, caméra, sauts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `js/pieces.js`                                                     | **La bibliothèque de pièces**, qui s'enrichit à chaque épisode (fenêtre, horloge, nuage, maison, arbre, éclair, voiture, maïs, pop-corn, flammes, personnage articulé, station spatiale, Terre, boule d'eau, intérieur de station, paquebot, mer, flèche de force, éclaboussures, molécule d'eau, poisson, sapin, main ouverte (doigts lisses ou fripés), molécule de savon, tête de félin (chat, lion, tigre, guépard), chat assis ou couché, ondes de vibration, fourmi (avec ou sans échasses), trou noir, spirale de chute, fusée, doigt, ronds de toucher, tablette, flocon à six branches (qui pousse), neige qui tombe, thermomètre, goutte, anneau, frimousse, lanceur à étages (propulseurs, étages, coiffe, vue en coupe), éléphant, caméléon (teintes superposées, œil mobile, langue), feuillage de jungle, compteur, générique, pastille…) |
| `js/run.js`                                                        | Le dessin image par image et les passages entre décors                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `tpl/index.tpl.html`                                               | Le gabarit HTML : grains de papier, déchirures, motifs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `scripts/build.mjs`                                                | Assemble `index.html` (calendrier d'après les voix, pistes audio, scripts)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `scripts/bake.cjs`                                                 | Fabrique une image PNG par papier (et son ombre) dans `assets/pieces/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `scripts/autosfx.cjs`                                              | Relève les bruitages demandés par les décors (`sfx()`, apparitions)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `scripts/vues.cjs`                                                 | Contrôle rapide : image à un instant, planche-contact, bande d'images à 10/s                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `scripts/rendu.cjs`                                                | Rendu rapide en MP4 (environ 10 min par épisode, au lieu d'une heure avec le rendu officiel)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `scripts/vo.mjs`, `checkvo.py`, `trimvo.py`, `egalvo.py`, `sfx.sh` | Voix (ElevenLabs), vérification du texte prononcé, coupe des silences, égalisation des volumes, bruitages                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `assets/fonts`, `assets/sfx`                                       | Polices et bruitages communs (copiés dans `assets/commun/` de l'épisode à l'assemblage)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

## Fabriquer un épisode

Tout se lance depuis `epNN-sujet/video/` (avec `export NODE_PATH=$(npm root -g)` pour Playwright).

```bash
P=../../papier/scripts
NODE_USE_ENV_PROXY=1 node $P/vo.mjs          # voix de src/dialogue.json (une réplique par fichier)
python3 -I $P/checkvo.py                      # ce qui est réellement prononcé
bash $P/sfx.sh nom 1.5 "description"          # un bruitage propre à l'épisode (assets/sfx/)
node $P/build.mjs && node $P/bake.cjs         # index.html + images des papiers
node $P/autosfx.cjs && node $P/build.mjs      # bruitages relevés dans les décors
node $P/vues.cjs planche 6                    # une image toutes les 6 s
node $P/vues.cjs bande 12.4 14.4 10           # le mouvement, à 10 images/s
node $P/vues.cjs at 3.2,18                    # images pleine taille
npx hyperframes check                         # doit passer sans erreur
node $P/rendu.cjs renders/kidi-science-epNN-sujet-v1.mp4   # MP4 1080p 30 i/s, x264 crf 20, son à −14 LUFS
python3 -I ../../qa.py renders/….mp4 qa       # durée, niveau sonore, texte entendu
```

Fichiers de l'épisode : `src/dialogue.json`, `src/config.json` (titre, scènes, pauses, liste des scripts :
`"@paper", "@pieces", …décors…, "film", "@run"`), `src/sfx.json` (fond sonore, jingle, bruits de passage),
`src/chapitres.json` (chapitres YouTube), `src/js/*.js` (un fichier par décor, plus `film.js` : générique,
pastille et liste `SHOTS` des plans).

## Écrire un décor

```js
const S = set("A", [["board", 0.9], ["world", 1], ["front", 1.1, 2.4]]); // calques : nom, parallaxe, flou
S.cam = camKeys([[0, { x: 960, y: 540, z: 1 }], [3, { x: 1100, y: 600, z: 1.5 }, "out"]]); // cadrages
S.jump = jumpAt([t1, [t2, 0.5]]); // le décor sursaute
S.ones = (t) => t > a && t < b; // action rapide : une pose par image
P({ pts: rect(…), fill: "#e4572e", stock: "sugar", lift: 6, anim: (t) => ({ r: 5 * wob(t, t1) }) });
group({ pivot: [x, y], anim: (t) => ({ y: … }) }, () => { P(…); P(…); }); // un objet de plusieurs papiers
label(1150, 830, "le diaphragme", { tin: t, tout: t + 3 }); // une seule étiquette à la fois (vérifié)
```

- `anim` renvoie `{ x, y, r, s, sx, sy, o, lift }` ; `show` cache ou montre (formes de rechange) ;
  `tin` / `tout` / `from` / `to` font entrer et sortir un papier ; `flow: true` pour un mouvement lent et continu.
- `kf()` (poses clés), `wob()` (rebond amorti), `E()` (départ et arrivée en douceur), `cue("réplique", "mot")`.
- Les couleurs par fonction de la série restent valables : jaune = électricité, bleu clair = air, gris = déchets,
  orange = chaleur.

## Règles de qualité (consigne du jeudi)

Au moins trois décors par épisode et plusieurs cadrages par décor ; pas d'image immobile plus d'une demi-seconde
(la caméra avance toujours un peu, et chaque décor a ses petits mouvements : bulles, horloge, cœur qui bat) ;
images clés regardées et critiquées avant d'animer ; bandes d'images autour de chaque moment fort.

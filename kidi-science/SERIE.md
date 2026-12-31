# Kidi-science — bible de la série

Décisions confirmées par l'utilisateur (18/11/2026), sauf mention « proposé ».

## Format

- **Chaîne** : Kidi-science (YouTube).
- **Public** : enfants d'environ 10 ans.
- **Langue** : français.
- **Image** : 16:9, 1920×1080.
- **Durée** : au moins 2 min 30 (décision de l'utilisateur, 25/12/2026) et 5 minutes maximum par épisode. ~350 mots minimum au débit visé.
- **Sujets prévus** : la voiture (épisode 1), puis chimie, atomes, allergies,
  gravité, et beaucoup d'autres. Tout ce qui est « commun » doit donc rester
  indépendant du sujet.

## Narration : un dialogue en voix off

- Un **enfant** pose les questions, un **adulte bienveillant** répond.
- **Zoé** = l'enfant, **Max** = l'adulte. (Prénoms acceptés par l'utilisateur ;
  l'attribution enfant/adulte suit l'ordre où ils ont été proposés.)
- Voix générées avec **ElevenLabs** (voir `TECHNIQUE.md` pour les voix candidates).
- **On ne voit pas les personnages à l'écran. Pas de bulles de dialogue.**
  Tout l'effort visuel va à **l'animation des pièces**.
- L'enfant ouvre chaque scène par une question, et revient au milieu pour une
  réaction ou une question naïve (relance de l'attention sur 5 min).
- Débit visé : ~2,3 mots/s (plus lent qu'un explainer adulte) → ~650 mots pour 5 min.

## Style visuel (validé)

Référence : `ep01-voiture/style-test/style-test.jpg` (code : `build.mjs`).
Inspiré du dépôt `wheresryan22/anatomy` (« l'objet est l'explication » : on
montre la vraie machine en coupe, pas des boîtes et des flèches), rendu plus
chaleureux et plus simple pour des enfants.

- **Perspective** : isométrique / axonométrique en SVG, azimut −28°, élévation 24°.
- **Vues en coupe** : les faces coupées sont **beige hachuré** (`#F6E7C8`,
  hachures `#E6CF9F` à 45°), comme dans un livre d'école.
- **Trait** : contour bleu nuit `#1F2A44`, 3 px, joints arrondis. Pas de noir pur.
- **Fond** : papier crème `#FFF8EC` (dégradé radial léger vers `#FCEFD9`),
  trame de points très discrète.
- **Moins de pièces, plus grosses** : 20 à 40 pièces par mécanisme.
- **Couleurs par fonction — identiques dans toute la série** :

| Couleur         | Sens                           | Valeurs                                               |
| --------------- | ------------------------------ | ----------------------------------------------------- |
| Bleu foncé      | pièces qui bougent             | `#2F5BD3`, clair `#5F86F0`, ombre `#1E3F9E`           |
| Orange          | feu, carburant, chaleur        | `#FF8A1F`, chaud `#FFD23F`                            |
| Jaune           | électricité                    | `#FFE14D`                                             |
| Bleu clair      | air                            | `#8FD3FF`                                             |
| Gris            | fumées, déchets                | `#A7AFBA`                                             |
| Gris-bleu clair | structure fixe (carter, bloc…) | dessus `#F4F6FA`, côté `#D3DAE6`, intérieur `#B9C3D3` |

- **Typo** : Fredoka (OFL, fichiers dans `fonts/`). Étiquettes 38 px graisse 600,
  sous-titre 27 px graisse 500 `#55607A`. Mots d'enfant (« fait une étincelle »,
  « est poussé vers le bas »).
- **Étiquettes** : un point blanc cerclé sur la pièce + un trait fin vers le texte.
  En vidéo, elles **apparaissent une par une au fil de la voix**, jamais toutes d'un coup.
- **Habillage fixe** : pastille blanche « Kidi-science » en haut à gauche
  (« Kidi » bleu nuit, « - » orange, « science » bleu) ; pastille bleu nuit
  du chapitre en haut à droite.
- **Fil rouge par mécanisme** : une barre d'étapes en bas (ex. les 4 temps
  « 1 Aspire · 2 Serre · 3 Boum ! · 4 Recrache »), l'étape en cours remplie de sa couleur.
- **À éviter** : images générées par IA pour les pièces mobiles (incohérentes
  d'un plan à l'autre, impossibles à faire tourner juste).

## Règles d'animation propres à la série

- **La mécanique est calculée, pas mimée.** Exemple : la position du piston
  découle du vrai calcul bielle-manivelle à partir de l'angle du vilebrequin ;
  les engrenages tournent dans le rapport de leurs dents. Tout est fonction du
  temps (déterministe, seekable).
- **La couleur suit l'énergie** : l'enfant doit pouvoir suivre l'orange (ou le
  jaune) du réservoir (ou de la batterie) jusqu'aux roues.
- **L'image arrive 4 à 8 images avant le mot** qui la nomme.
- **Quelque chose change à l'écran toutes les 1 à 3 s** (révélation, mouvement
  de caméra, pièce qui agit) — mais pas d'animation « qui respire » pour meubler.
- **Mouvement de caméra avec intention** : on part de la voiture entière, on
  plonge dans la pièce, on la fait fonctionner, on ressort.
- Voir aussi la doctrine maison `.claude/skills/motion-doctrine` (une direction
  dominante, pas de fondus enchaînés entre scènes, pause de 0,3–0,75 s avant un
  moment fort).

## Générique (validé) : « La boîte à questions », ~5 s

1. Fond crème, une boîte fermée dans le style isométrique de la série.
   Voix de Zoé : « Dis… comment ça marche ? »
2. La boîte s'ouvre ; des petits objets de tous les thèmes en jaillissent, chacun
   dans sa couleur de fonction : un engrenage, un atome, une goutte, une pomme
   qui tombe, un grain de pollen.
3. Ils retombent et s'assemblent en logo **Kidi-science**, sur un jingle de 4 notes.
4. Le **dernier objet** à sortir est toujours le sujet de l'épisode (ép. 1 : une
   petite voiture) et la caméra plonge dedans pour commencer l'épisode.

Musique et bruitages du générique : à générer avec ElevenLabs (musique / SFX).
Le générique doit être construit une fois comme composant réutilisable, avec
l'objet final en paramètre.

## Prochains sujets (proposés le 20/11/2026, à valider par l'utilisateur)

Demandés : **le feu**, **l'eau de mer (pourquoi elle est salée)**, et **une vidéo par sens** (l'ouïe est déjà couverte par l'épisode 5 « le son »).

| Série        | Sujet                           | La question de Zoé                       |
| ------------ | ------------------------------- | ---------------------------------------- |
| Demandé      | Le feu                          | C'est quoi, une flamme ?                 |
| Demandé      | L'eau de mer                    | Pourquoi la mer est salée ?              |
| Les sens     | La vue                          | Comment mes yeux voient ?                |
| Les sens     | L'odorat                        | Comment je sens les odeurs ?             |
| Les sens     | Le goût                         | Pourquoi le citron pique ?               |
| Les sens     | Le toucher                      | Comment je sens le chaud et le froid ?   |
| Le corps     | Le cœur et le sang              | Pourquoi mon cœur bat ?                  |
| Le corps     | La digestion                    | Où va ce que je mange ?                  |
| Le corps     | Le sommeil                      | Pourquoi on dort ?                       |
| La Terre     | Les volcans                     | Pourquoi les volcans crachent du feu ?   |
| La Terre     | La pluie et les nuages          | D'où vient la pluie ?                    |
| La Terre     | Les saisons                     | Pourquoi il fait froid en hiver ?        |
| L'espace     | La Lune                         | Pourquoi la Lune change de forme ?       |
| L'espace     | Le Soleil et les étoiles        | C'est quoi, une étoile ?                 |
| Les machines | L'avion                         | Comment un avion tient en l'air ?        |
| Les machines | Internet                        | Comment une vidéo arrive sur mon écran ? |
| Les machines | L'aimant                        | Pourquoi les aimants collent ?           |
| La vie       | Les dinosaures                  | Où sont passés les dinosaures ?          |
| La vie       | Les plantes                     | Comment une graine devient un arbre ?    |
| La vie       | Les abeilles                    | Comment les abeilles font le miel ?      |
| La Terre     | Sous nos pieds (papier découpé) | Qu'y a-t-il sous nos pieds ?             |
| La vie       | La chenille (dessin animé)      | Comment une chenille devient papillon ?  |
| Les machines | Le Wi-Fi (gouache hachurée)     | Comment marche le Wi-Fi ?                |
| Le corps     | Le hoquet (fait : épisode 31)   | D'où vient le hoquet ?                   |

## Rythme : constat et règles pour les prochains épisodes

Mesure sur les épisodes 2, 4 et 7 : une trentaine de silences de plus de 0,7 s par épisode, environ 40 s au total (un cinquième de la durée), dont 13 ou 14 de plus de 1,2 s, le plus long dépassant 3 s. Ils viennent des pauses réglées dans `src/config.json` (`lead`, `tail`, `pre`) et de l'absence de fond sonore.

Règles proposées : pauses entre répliques de 0,25 s au plus (0,5 s pour une chute), 0,4 s en début de scène et 0,6 s en fin ; un fond sonore discret en continu ; un bruitage sur chaque apparition ; aucune image immobile plus d'une demi-seconde (mouvement d'attente sur les éléments à l'écran).

## Ouverture des épisodes (décidé le 27/11/2026, à partir de l'épisode 31)

Constat sur l'épisode 10 (odorat) dans YouTube Studio, après 20 vues : 1 200 impressions, 1,7 % de clics,
26 s regardées en moyenne (14 %). Les spectateurs repartent pendant l'introduction, qui met 15 à 20 s
avant la première vraie explication.

Règles pour les prochains épisodes (décision de l'utilisateur) :

1. **Accroche d'abord** : l'épisode s'ouvre directement sur une image surprenante et en mouvement liée
   au sujet, avec la question de Zoé dès la première seconde. Pas d'écran de titre avant.
2. **Générique ensuite, et court** : 2 à 3 s au plus (logo Kidi-science et jingle), placé juste après
   l'accroche (vers 6 à 10 s), puis on enchaîne tout de suite sur la réponse.
3. **Première explication avant 15 s** : Max commence à répondre au plus tard 15 s après le début.
4. Les épisodes 1 à 30 ne sont pas modifiés.

Le style visuel peut changer d'un épisode à l'autre (papier découpé, dessin animé classique, gouache
hachurée testés sur les épisodes 28 à 30) ; d'autres styles pourront être essayés.

## Nouveaux sujets validés (27/11/2026) — production à partir du jeudi 3/12/2026

Écartés par l'utilisateur : l'arc-en-ciel (déjà dans l'épisode 6, la lumière) et « pourquoi le ciel est noir la nuit » (trop évident).

Chaque sujet vient avec son **accroche** (la première image, selon les règles d'ouverture ci-dessus).

| Série        | Question de Zoé                                            | Accroche (première image)                                    |
| ------------ | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Le corps     | ✅ D'où vient le hoquet ? (épisode 31)                     | Un « HIC ! » qui fait sauter tout le décor                   |
| Le corps     | ✅ Pourquoi on bâille ? (épisode 35)                       | Un bâillement qui contamine toute une classe                 |
| Le corps     | ✅ Pourquoi j'ai la chair de poule ? (épisode 37)          | Un bras dont les poils se dressent d'un coup                 |
| Le corps     | ✅ Pourquoi mes doigts fripent dans le bain ? (épisode 40) | Des doigts qui deviennent des pruneaux                       |
| Le corps     | ✅ Comment guérit une coupure ? (épisode 41)               | Une armée minuscule qui répare un trou dans la peau          |
| La Terre     | ✅ Comment se forme un orage ? (épisode 32)                | Un éclair qui coupe l'écran en deux, puis le « BOUM »        |
| La Terre     | ✅ Pourquoi il y a des vagues ? (épisode 43)               | Une vague géante qui se dresse                               |
| L'espace     | ✅ Comment vivent les astronautes ? (épisode 34)           | Une goutte d'eau qui flotte en boule devant un nez           |
| L'espace     | ✅ C'est quoi, un trou noir ? (épisode 47)                 | Une étoile aspirée comme des spaghettis                      |
| Les machines | ✅ Comment marche un frigo ? (épisode 38)                  | La porte s'ouvre : il fait froid, mais d'où vient le froid ? |
| Les machines | ✅ Comment un bateau flotte ? (épisode 36)                 | Un énorme paquebot en acier… et un caillou qui coule         |
| Les machines | ✅ Comment marche un écran tactile ? (épisode 48)          | Un doigt qui touche l'écran, plongée dans la vitre           |
| La vie       | ✅ Comment respirent les poissons ? (épisode 44)           | Un poisson qui « boit » l'eau en continu                     |
| La vie       | ✅ Pourquoi les chats ronronnent ? (épisode 45)            | Un ronron qui fait trembler l'image                          |
| La vie       | ✅ Comment les fourmis trouvent leur chemin ? (épisode 46) | Une file de fourmis qui fait demi-tour pile au bon endroit   |
| La matière   | ✅ Pourquoi la glace flotte ? (épisode 39)                 | Un glaçon qui remonte, alors que les cailloux coulent        |
| La matière   | ✅ Comment marche le savon ? (épisode 42)                  | Une tache de gras qui s'enfuit devant une bulle              |
| La matière   | ✅ Pourquoi le pop-corn éclate ? (épisode 33)              | Un grain de maïs qui explose au ralenti                      |

## Rythme de production (décidé le 27/11/2026)

Moins d'épisodes, mieux faits : la production se fait **le jeudi soir uniquement**, en mettant l'effort sur la
qualité visuelle et le rendu. Pas de demande de hausse du quota YouTube. Le reste (voix, ton, structure,
publication) ne change pas.

## Style maison et qualité (décidé le 27/11/2026)

- **Style maison : le papier découpé** (moteur de l'épisode 28, amélioré dans `ep31-hoquet/essai`).
- **Une ou deux vidéos au plus par jeudi**, avec un maximum de soin sur l'animation.
- Améliorations du moteur : ombre de chaque papier fabriquée à part, qui s'écarte et s'adoucit quand le papier se soulève ;
  formes de rechange (poumons, diaphragme, eau) ; caméra avec plusieurs cadrages et zooms par scène ; passages filés entre
  décors ; actions rapides calculées à chaque image (« sur un ») ; une seule étiquette à la fois, à taille fixe à l'écran.
- Contrôle du mouvement : en plus des images fixes, bandes d'images à 10 par seconde autour des moments forts.

## Retour sur l'essai du hoquet (27/11/2026) — en pause jusqu'au jeudi 3/12/2026

Avis de l'utilisateur : « pas mal », mais **le tremblement de l'écran rend le visionnage désagréable**.
À corriger avant l'épisode complet. Sources du tremblement dans le moteur (`ep31-hoquet/essai/src/js/run.js`) :

- le flottement de toute l'image à chaque pose (`sets.style.transform`, ± 1,1 px) : à supprimer ;
- le frémissement de chaque papier (`boil` et `rb`, jusqu'à ± 1,2 px et une petite rotation) : à réduire fortement,
  ou à ne garder que sur quelques petits objets ;
- les secousses de caméra sur les « hic » (`shake`) : à garder courtes et plus douces.

Production de l'épisode complet : jeudi 3/12/2026, avec le modèle Fable 5.2 (choisi par l'utilisateur).

## Production automatique (programmée le 04/12/2026)

Chaque jeudi à 18 h (heure de Paris, changé le 10/12/2026), une nouvelle session (modèle Fable 5.2, effort élevé),
lancée avec la consigne de `production-jeudi.md`,
produit en papier découpé autant d'épisodes que les limites d'usage le permettent, mais seulement à un niveau de
qualité nettement supérieur (jusqu'à 5 minutes par épisode si le sujet le mérite), puis s'arrête (mis à jour le 04/12/2026). Elle choisit les sujets
(scientifiques et intéressants), commence par le hoquet, corrige d'abord le tremblement, envoie chaque vidéo et ne publie rien
sur YouTube.

## Bilan du jeudi 10/12/2026 (production automatique)

Épisodes terminés et envoyés (papier découpé, 1080p, 30 images/s) :

| Épisode | Titre                                       | Durée      |
| ------- | ------------------------------------------- | ---------- |
| 31      | D'où vient le hoquet ?                      | 3 min 27 s |
| 32      | Comment se forme un orage ?                 | 2 min 50 s |
| 33      | Pourquoi le pop-corn éclate ?               | 2 min 28 s |
| 34      | Comment vivent les astronautes ?            | 3 min 08 s |
| 35      | Pourquoi on bâille ?                        | 2 min 42 s |
| 36      | Comment un bateau flotte ?                  | 2 min 20 s |
| 37      | Pourquoi j'ai la chair de poule ?           | 1 min 53 s |
| 38      | Comment marche un frigo ?                   | 1 min 47 s |
| 39      | Pourquoi la glace flotte ?                  | 2 min 50 s |
| 40      | Pourquoi mes doigts fripent dans le bain ?  | 2 min 00 s |
| 41      | Comment guérit une coupure ?                | 1 min 47 s |
| 42      | Comment marche le savon ?                   | 1 min 50 s |
| 43      | Pourquoi il y a des vagues ?                | 1 min 48 s |
| 44      | Comment respirent les poissons ?            | 1 min 46 s |
| 45      | Pourquoi les chats ronronnent ?             | 1 min 52 s |
| 46      | Comment les fourmis trouvent leur chemin ?  | 1 min 52 s |
| 47      | C'est quoi, un trou noir ?                  | 1 min 53 s |
| 48      | Comment marche un écran tactile ?           | 1 min 36 s |
| 49      | Pourquoi on pleure en épluchant un oignon ? | 2 min 33 s |
| 50      | Comment se forme la neige ?                 | 2 min 42 s |
| 51      | Comment décolle une fusée ?                 | 2 min 48 s |
| 52      | Pourquoi le caméléon change de couleur ?    | 2 min 26 s |

Ce qui a été amélioré :

- **Le tremblement est corrigé** : plus de flottement de toute l'image, plus de frémissement des papiers, secousses courtes et
  douces. La caméra est calculée à chaque image, ses mouvements sont fluides.
- **Un moteur commun**, `kidi-science/papier/` (mode d'emploi dans son `README.md`), avec une bibliothèque de pièces qui
  grossit à chaque épisode : fenêtre, horloge, nuage, maison, arbre, éclair, voiture, grain de maïs, pop-corn, flammes,
  personnage articulé (astronaute, élèves, maîtresse, chercheuse…), station spatiale, Terre, boule d'eau, intérieur de
  station, paquebot, mer, molécule d'eau, poisson, gros poisson à branchies, dauphin, tête de félin (chat, lion, tigre, guépard), fourmi, ondes de vibration, trou noir, fusée, doigt, flocon à six branches, thermomètre, lanceur à étages (avec vue en coupe), éléphant, caméléon (qui change de couleur), feuillage, sapin, éclaboussures, main aux doigts fripés, molécule de savon, compteur, onomatopées…
- **Une vraie petite histoire par épisode** : une accroche avant le générique, une surprise au milieu, de l'humour, une fin
  qui boucle et annonce l'épisode suivant. Quatre à huit décors par épisode, plusieurs cadrages par décor.
- **Un rendu rapide** (environ 10 minutes par épisode au lieu d'une heure) et des contrôles à chaque épisode : texte
  réellement prononcé, niveau sonore (−14 LUFS), aucune image figée plus d'une demi-seconde, bandes d'images autour des
  moments forts.
- Le rendu sait aussi **refaire le son seul** (option `--son`) sans recalculer les images : une correction de
  bruitage prend quelques secondes au lieu de huit minutes.
- Fiches de publication prêtes (titre, description, chapitres, sous-titres, miniature) dans `chaine/publication/ep31` à
  `ep52`. Cette production automatique n'a rien publié sur YouTube.

Ce qui reste perfectible :

- Les fichiers vidéo sont lourds (100 à 230 Mo) à cause du grain du papier ; ils ne sont pas dans le dépôt.
- Les « hic » de l'épisode 31 sont en partie des bruitages (la voix de synthèse les prononce mal).
- Pic sonore un peu au-dessus de −1,5 dB sur les épisodes 31 et 32 (corrigé à partir du 33).
- Les personnages sont vus de face seulement ; un profil et des mains plus expressives enrichiraient le jeu.
- Les épisodes 32, 33, 36 à 38 et 40 à 48 sont plus courts que les autres (2 min ou moins pour les 37, 38 et 40 à 48) : le sujet était
  traité, rien n'a été rallongé artificiellement.

Arrêt de la production (11/12/2026 au matin). Les épisodes 31 à 52 sont terminés, contrôlés et envoyés. Épisode
en cours : le 53, « Comment marche un micro-ondes ? » (`ep53-micro-ondes/`) : dialogue et voix faits (2 min 18),
décors et montage à écrire.

### Suite de la production (nuit du 10 au 11/12/2026) : sujets choisis par la production automatique

Les dix-huit sujets validés le 27/11/2026 étant tous produits (épisodes 31 à 48), la production a continué avec des
sujets choisis par elle (« scientifiques et intéressants », comme le prévoit la section « Production automatique »),
dans cet ordre. Consigne en plus : viser 2 min 30 à 4 min quand le sujet le permet, avec plus de mise en scène.

| Série        | Question de Zoé                                   | Épisode                           |
| ------------ | ------------------------------------------------- | --------------------------------- |
| Le corps     | Pourquoi on pleure en épluchant un oignon ?       | ✅ 49 (2 min 33)                  |
| La Terre     | Comment se forme la neige ?                       | ✅ 50 (2 min 42)                  |
| L'espace     | Comment décolle une fusée ?                       | ✅ 51 (2 min 48)                  |
| La vie       | Pourquoi le caméléon change de couleur ?          | ✅ 52 (2 min 26)                  |
| Les machines | Comment marche un micro-ondes ?                   | ✅ 53 (2 min 38)                  |
| Le corps     | Pourquoi les dents de lait tombent ?              | ✅ 54 (2 min 17)                  |
| Le corps     | D'où viennent les bleus ?                         | ✅ 55 (2 min 00)                  |
| Les machines | Pourquoi un vélo tient debout ?                   | ✅ 56 (1 min 55)                  |
| La Terre     | Pourquoi la Terre tremble ?                       | ✅ 57 (2 min 22)                  |
| La vie       | Comment l'araignée tisse sa toile ?               | ✅ 58 (1 min 46)                  |
| La matière   | Pourquoi le fer rouille ?                         | ✅ 59 (1 min 44)                  |
| L'espace     | Y a-t-il de la vie sur Mars ?                     | ✅ 60 (2 min 48, refait le 28/12) |
| La vie       | Pourquoi les oiseaux migrent ?                    | ✅ 61 (2 min 48, refait le 28/12) |
| La matière   | Pourquoi les bulles de savon sont rondes ?        | ✅ 62 (2 min 44, refait le 28/12) |
| La vie       | Pourquoi les moustiques nous piquent ?            | ✅ 63 (2 min 31)                  |
| La matière   | Pourquoi le pain gonfle ?                         | ✅ 64 (2 min 46, refait le 28/12) |
| La matière   | Pourquoi le fromage a des trous ?                 | ✅ 65 (2 min 42, refait le 28/12) |
| La matière   | Pourquoi le soda fait des bulles ?                | ✅ 66 (2 min 56, refait le 28/12) |
| La vie       | Pourquoi les feuilles tombent en automne ?        | ✅ 67 (3 min 19, refait le 28/12) |
| La vie       | Pourquoi les flamants roses sont roses ?          | ✅ 68 (2 min 45, refait le 27/12) |
| La vie       | Pourquoi les manchots n'ont pas froid aux pieds ? | ✅ 69 (3 min 31, refait le 28/12) |
| La vie       | Pourquoi les zèbres ont des rayures ?             | ✅ 70 (2 min 52, refait le 28/12) |
| La vie       | Comment l'escargot avance sans pattes ?           | ✅ 71 (3 min 04, refait le 27/12) |

Autres idées : à choisir (les fins des 66 à 71 n'annoncent pas de sujet).

## Bilan du jeudi 17/12/2026 (production automatique)

Épisodes terminés et envoyés (papier découpé, 1080p, 30 images/s) :

| Épisode | Titre                                | Durée      |
| ------- | ------------------------------------ | ---------- |
| 53      | Comment marche un micro-ondes ?      | 2 min 38 s |
| 54      | Pourquoi les dents de lait tombent ? | 2 min 18 s |
| 55      | D'où viennent les bleus ?            | 2 min 00 s |
| 56      | Pourquoi un vélo tient debout ?      | 1 min 55 s |
| 57      | Pourquoi la Terre tremble ?          | 2 min 22 s |
| 58      | Comment l'araignée tisse sa toile ?  | 1 min 46 s |
| 59      | Pourquoi le fer rouille ?            | 1 min 44 s |

Sept épisodes, au lieu des vingt-deux de la semaine précédente : l'effort est allé à l'image et à la mise en scène.
Le 55 a été rendu deux fois : la seconde version (jambe redessinée, décor de la bosse enrichi) remplace la première.

Contrôles de chaque épisode : `npx hyperframes check` sans erreur, texte prononcé comparé au dialogue (de 0,967 à 1,000 ;
les écarts sont des nombres écrits en chiffres par la transcription et des homophones), niveau sonore de −14,1 à −14,2 LUFS,
aucune image immobile de plus d'une demi-seconde.

Ce qui a été amélioré :

- **Le papier a une épaisseur.** Le bord de chaque papier tourné vers la lampe s'éclaire, le bord opposé s'assombrit, et un
  dégradé léger donne du volume. Le moteur sait aussi poser des lueurs (lampe du four, chaleur, radio, veilleuse).
- **Des décors plus riches** : neuf décors dans le 53, huit dans le 54, cinq dans le 55, cinq dans le 56, sept dans le 57,
  avec des murs à motifs, des accessoires et un premier plan flou.
- **Un paysage qui défile** (56) : le vélo reste à l'image et c'est le parc qui passe (collines, barrière, arbres, banc),
  à la vitesse du vélo. Vu de dos, les arbres et les piquets grossissent en venant vers nous.
- **Une explication qui se voit** (56) : un fil à plomb rouge montre où est le poids du nounours ; quand le vélo penche,
  on voit les roues revenir dessous. Même dessin pour le balai tenu sur la main.
- **Une toile qui se tisse à l'image** (58) : le pont flotte dans le vent, les rayons partent du centre un par un, la
  spirale est posée fil par fil derrière l'araignée (144 petits fils, avec leur goutte de colle).
- **Une roche qui se plie** (57) : la plaque a cinq formes de plus en plus tordues, puis lâche d'un coup ; les maisons
  suivent le sol, les ondes partent du foyer et font trembler la ville lointaine plus tard que le village.
- **Un personnage qui remplace Zoé à l'image** : le nounours (Zoé et Max ne sont jamais montrés). Il roule à vélo, tombe,
  pousse le tapis, se glisse sous la table.
- **De vrais personnages articulés** : le savant (bras, tête, sourcils, yeux, bouche), le nounours (de face et de dos).
- **L'écriture** : une comparaison simple par idée (le crayon sur sa pointe, le balai sur la main, l'œuf fêlé, les doigts
  qui claquent, les ronds dans la mare), une anecdote vraie (Percy Spencer en 1945, le vélo sans effet de toupie de 2011),
  un gag par épisode (le vélo fantôme, l'escargot qui double tout le monde, la taupe casquée).
- **Nouvelles pièces** : onde, pizza, vapeur, panneau interdit, lueur, dent de lait, requin, savant, vélo (de profil, de dos,
  de dessus), nounours, escargot, araignée, mouche. Huit motifs neutres dans le gabarit.
- **Contrôle** : `vues.cjs mur` fait de grandes vignettes pour juger les images clés avant d'animer.

Ce qui reste perfectible :

- Les repères de voix se trompent quand un fragment est contenu dans un autre mot (« Et » trouve « assiette »). La règle est
  notée dans `papier/README.md`. Un contrôle automatique serait mieux.
- Une image de papier plus large que 4 300 px est coupée à la fabrication, sans message : dans le 57, un jour apparaissait
  le long de la faille. Corrigé à la main (règle notée dans `papier/README.md`) ; `bake.cjs` devrait refuser ces images.
- Dans le 56, vu de profil, on ne voit pas le vélo pencher : la chute est un simple aplatissement. Le nounours est assis de
  face sur un vélo de profil.
- Dans le 57, la main qui claque des doigts est faite de formes simples ; la carte des plaques est un schéma (sept plaques
  visibles sur la douzaine, contours approximatifs).
- Dans le 54, la mâchoire vue de dessus reste un schéma assez nu.
- Trois chutes avec onomatopée dans le 56 (« PATATRAS », « BOUM », « PAF ») : c'est une de trop.
- Les fichiers vidéo restent lourds (de 94 à 185 Mo) et ne sont pas dans le dépôt.
- Les voix n'ont toujours pas été écoutées par l'utilisateur avant production.

Épisode en cours : **60, « Y a-t-il de la vie sur Mars ? »** (dossier `ep60-mars`). Le dialogue est écrit, les voix
sont faites et vérifiées (2 min 01). Aucun décor n'est écrit. Découpage prévu : la terrasse de nuit avec la lunette,
Mars aujourd'hui (froid, presque pas d'air), Mars il y a trois milliards d'années (rivières et lacs), les microbes au
microscope, le voyage de sept mois, le robot Perseverance dans l'ancien lac, puis le nounours déguisé devant la lunette.

L'épisode 59 a été terminé le 18/12/2026 au matin, à la demande de l'utilisateur. Les épisodes 53 à 59 sont en ligne,
en public, avec `publier.py` (fiche, miniature, sous-titres, playlist).

Sujets prévus pour le jeudi suivant, dans cet ordre : finir « Y a-t-il de la vie sur Mars ? »
(annoncé à la fin du 59), puis « Pourquoi les oiseaux migrent ? », « Pourquoi les bulles de
savon sont rondes ? ».

## Bilan du jeudi 24/12/2026 (production automatique)

Épisodes terminés, contrôlés et envoyés :

- **60, « Y a-t-il de la vie sur Mars ? »** : 2 min 16. Neuf décors (la terrasse de nuit et la lunette, Mars vue de
  l'espace, le sol d'aujourd'hui, le même sol il y a trois milliards d'années, les galets, sous l'eau et le microscope,
  le voyage, le forage, le laboratoire ; l'atterrissage et la plaine des robots se passent sur le même sol).
- **61, « Pourquoi les oiseaux migrent ? »** : 2 min 27. Dix décors (le village et son fil en automne puis au
  printemps, le pré en été, en hiver et au printemps, la savane, la carte du voyage, le ciel de jour et de nuit, les
  roseaux du coucou, le vol en V vu de dessus, les cyclistes, la Terre et la Lune, la cabane des chercheurs, l'océan,
  la grange).
- **62, « Pourquoi les bulles de savon sont rondes ? »** : 2 min 21. Six décors (le jardin et sa table, les molécules
  sous la surface de l'eau, la mare, la peau de la bulle en coupe, le cahier où l'on compare la boule et le cube, les
  couleurs sur fond sombre avec le cheveu et les deux reflets de la lumière).
- **63, « Pourquoi les moustiques nous piquent ? »** : 2 min 31. Huit décors (la chambre la nuit puis le matin, le carnet
  femelle et mâle, les fleurs, la maison en coupe et le jardin jusqu'à la mare, la peau en coupe et les six outils de
  la trompe, les ailes au ralenti, la terrasse et l'eau de la soucoupe vue de dedans, le ciel du soir).
- **64, « Pourquoi le pain gonfle ? »** : 2 min 10. Neuf décors (la cuisine et ses deux plans de travail, les levures
  dans la pâte et les grains de farine, la famille des champignons, le frigo et l'intérieur du cube de levure, la pâte
  en coupe et le filet de gluten, le chaud et le froid côte à côte, le four vu de dehors puis de dedans, la mie de très
  près et l'empreinte dans la farine, la table de l'expérience).
- **65, « Pourquoi le fromage a des trous ? »** : 1 min 52. Huit décors (la cuisine de l'enquête, la fromagerie avec le
  chaudron, la presse et la balance, la meule en coupe, la pâte de très près avec les bactéries puis la poussière de
  foin, la cave chaude et la table où l'on sonne la meule, le laboratoire suisse, l'étable, les deux meules).
- **66, « Pourquoi le soda fait des bulles ? »** : 2 min 00. Sept décors (la cuisine, l'usine, l'eau sous le piston puis
  la canette pleine en coupe, la scène de la levure, de la bactérie et de la machine avec les canettes de gaz, le verre
  puis sa paroi et le bout du fil de très près, la langue, le portrait de Priestley, la brasserie de 1767 et sa mousse).
- **67, « Pourquoi les feuilles tombent en automne ? »** : 1 min 53. Sept décors (le jardin en automne avec l'arbre
  feuillu puis nu, l'intérieur de la feuille, la branche de l'érable, le sol gelé en hiver, le pied de la feuille et son
  bouchon de liège, les aiguilles du sapin de très près, le sol sous les feuilles mortes puis l'arbre au printemps).
- **68, « Pourquoi les flamants roses sont roses ? »** : 1 min 39. Sept décors (le lac salé, les nids de boue et le
  poussin gris, sous l'eau avec les algues et les crevettes, le bec à l'envers qui filtre, le corps et ses plumes qui
  passent du gris au rose puis au blanc, le zoo, le lac avec les carottes).
- **69, « Pourquoi les manchots n'ont pas froid aux pieds ? »** : 1 min 42. Cinq décors (la banquise, la patte en coupe
  avec ses deux tuyaux de sang, le manteau en coupe avec la graisse et les plumes en tuiles, la tempête et la tortue,
  la nuit polaire avec l'œuf sur les pieds du papa).
- **70, « Pourquoi les zèbres ont des rayures ? »** : 1 min 42. Sept décors (la savane, ce que voit le lion dans ses
  jumelles, les taons sur le pelage brun et autour du zèbre, le pré de l'expérience avec les trois chevaux en manteau,
  l'atterrissage raté au ralenti, les trois zèbres et leurs cartes, la chambre la nuit).
- **71, « Comment l'escargot avance sans pattes ? »** : 1 min 36. Sept décors (la fenêtre et l'escargot vu par-dessous,
  le pied de très près, le jardin avec le sol, le mur, le plafond et la lame de rasoir, la règle et la chambre à
  traverser, la tête et ses quatre antennes, la langue en râpe, retour à la fenêtre et aux salades).

Contrôles des douze épisodes : `hyperframes check` sans erreur, son entre −14,1 et −14,2 LUFS, pic à −1,5 dB ou
moins, texte prononcé conforme au dialogue (seuls écarts : des nombres écrits en chiffres et des accords qu'on n'entend pas), aucune image
figée plus d'une demi-seconde, aucun silence de plus de 0,7 s. Les fiches (titre, description, chapitres, sous-titres,
miniature) sont dans `chaine/publication/ep60` à `ep71`. Rien n'a été publié sur YouTube.

Ce qui a progressé par rapport aux épisodes 53 à 59 :

- **Plus de décors et plus de cadrages** : neuf et dix décors dans les 60 et 61 (cinq dans le 59), plusieurs endroits et
  plusieurs époques dans un même décor, caméra qui recule de très près à très loin dans le même plan (de la Terre
  jusqu'à la Lune, de la carte entière jusqu'à l'hirondelle).
- **Profondeur et lumière** : calques de parallaxe, deux nouveaux grains de papier (`coton`, `roche`), lueurs et
  pénombres (la porte de la grange, la lanterne, le halo de Mars).
- **Une histoire qui boucle** : le 60 part de la lunette et y revient (la « chose verte » est le nounours) ; le 61 part
  du fil en automne et y revient au printemps ; le 62 part de la bulle carrée ratée et finit sur la bulle carrée
  réussie, dans un cube en pailles. Chaque fin annonce la question suivante.
- **Le nounours joue** : dans le 62, il tient la baguette, la trempe, souffle dans une paille, sursaute, se fait piquer.
  Les formes du concours (pyramide, cube, boule) ont des yeux et réagissent. Dans le 63, il manie la tapette, retient
  son souffle jusqu'à devenir violet, se gratte, pose un glaçon sur son nez, vide la soucoupe.
- **Les épisodes se suivent** : la piqûre de la fin du 62 ouvre le 63 ; les hirondelles du 61 reviennent chasser dans le
  63 ; chaque fin annonce le sujet suivant.
- **Une pièce `moustique()`** articulée (mâle ou femelle, posée ou en vol, ventre qui se remplit) sert à toutes les
  tailles dans les huit décors du 63.
- **Des faits vérifiés et montrés** : compteurs (6 000 km, 35 jours, 70 000 km, 11 jours), globe tracé en latitude et
  longitude, balance qui compare la balise et le trombone.
- **Dans le 64, des personnages pour l'invisible** : les levures sont de petits cuisiniers en toque, avec huit visages
  (elles dorment au frigo, se réveillent, ont faim, mangent, rotent, ont trop chaud). La pâte gonfle vraiment dans un
  saladier en verre (treize formes), la pendule file, le pain grandit puis dore dans le four, et le début (la pâte qui
  déborde) revient à la fin.
- **Dans le 65, une enquête** : le nounours est détective, la souris est accusée sous un projecteur, puis innocentée
  et devient enquêtrice ; on remonte la piste du lait à la meule, puis jusqu'à la poussière de foin trouvée par les
  chercheurs. Les trous deviennent des yeux qui clignent, la meule sans trous met des lunettes noires. Les 64 et 65 se
  répondent (même gaz, levures puis bactéries ; la levure du pain revient saluer).
- **Dans le 66, le gaz devient un personnage** : des bulles à yeux, serrées dans la canette comme dans un métro, qui
  filent dès qu'on ouvre ; quand le gaz se mélange à l'eau, il ne reste que les yeux. La souris ouvre son parapluie à
  chaque geyser. L'épisode ferme la série du gaz carbonique : il boucle sur les levures du 64 (la cuve de bière de 1767) et sur la poussière de foin du 65 (le point de départ des bulles).
- **Dans le 67, une couleur cachée derrière une autre** : chaque grain vert de chlorophylle (casque à panneaux
  solaires) cache un grain jaune ou orange, qui dépasse la tête quand Max le nomme et reste seul quand les verts s'en
  vont. L'arbre a un visage et une écharpe quand le sol gèle, les grains redescendent de la feuille avec leur valise,
  la goutte rebondit sur le bouchon de liège, et le tas de feuilles du début devient le lit du hérisson à la fin.
- **Dans le 68, un personnage articulé et une chute** : le flamant plie une patte, plonge le cou, se retourne ; on
  suit le colorant de l'algue à la crevette, de la crevette au bec, du ventre à chaque plume (un grain orange monte
  dans chaque plume qui rosit). La fin retourne la question vers Zoé : le nounours mange des carottes, son nez et ses
  mains deviennent orange, et la souris lui colle une carotte sur le nez.
- **Dans les 69, 70 et 71, un animal articulé par épisode et une idée montrée par une expérience** : le manchot
  (ailerons, tête, foule de quarante-quatre qui se serre en tortue et tourne), le zèbre (rayures tirées au sort, donc
  un dessin différent pour chacun, et la même pièce sert au cheval en manteau), l'escargot (de côté, par-dessous, la
  tête en gros plan, antennes qui rentrent). Le 70 raconte une vraie expérience (les chevaux en manteau rayé, noir ou
  blanc) avec un compteur d'atterrissages ; le 71 fait grimper l'escargot au mur, au plafond et sur une lame.
- **Une vérification de plus en fin de nuit** : bandes d'images à dix images par seconde tirées des vidéos finies des
  67 à 71, autour de quinze moments forts. Trois défauts trouvés et corrigés (le lion du 70 apparaissait sous la
  touffe d'herbe ; l'eau du 68 restait vide une seconde avant le plongeon ; à la fin du 71, l'escargot sortait du
  cadre), puis nouveaux rendus. Les 67 et 69 n'ont rien montré d'anormal.
- **Outillage** (détail dans `papier/README.md`) : très grands papiers fabriqués à part, décor coupé à son cadre pendant
  les passages filés, oiseau en vol à ailes de rechange, bruitages propres à chaque épisode.

Ce qui reste perfectible :

- Dans le 61, la balise « légère comme un trombone » vaut pour les sternes (environ 1,5 g). La barge rousse suivie
  pendant onze jours portait une balise à satellite d'environ 5 g : la phrase de Max raccourcit un peu.
- Dans le 61, la barge en vol ressemble peu à une vraie barge (ventre roux peu visible, corps trapu). Le vol en V
  occupe 15 secondes sur le même fond de champs.
- Dans le 61, les glaces des deux pôles sont agrandies sur le globe pour rester visibles.
- Dans le 60, le bras du robot et l'hélicoptère sont des formes simples ; la roche tachetée est un schéma.
- Dans le 62, la baguette est vue de face alors que la bulle part de côté : la sortie de la bulle est une convention de
  dessin. Le souffle vient du haut de l'image, on ne voit pas qui souffle.
- Dans le 62, les couleurs « rose, vert, bleu » selon l'épaisseur sont un exemple : l'ordre réel des couleurs sur une
  vraie bulle est plus compliqué. La bulle en cube est dessinée avec trois faces ; ses parois de savon sont simplifiées.
- Dans le 62, six décors seulement, et la scène des couleurs dure trente secondes sur le même fond sombre.
- Dans le 63, la salive qui « endort un peu la peau » est une explication courante, simplifiée. Les six outils sont
  montrés bien plus gros et plus écartés qu'en vrai. Le pot de fleurs se soulève tout seul quand on vide la soucoupe.
- Dans le 63, la chambre de la piste (lit rayé) ne ressemble pas tout à fait à la chambre des autres scènes
  (couverture en patchwork).
- Dans le 64, « dix milliards de levures dans un gramme » vaut pour la levure fraîche (pressée). Chiffre vérifié le
  24/12 : il figure sur une fiche de fabricant et sur le site de la Cofalec (les fabricants européens de levure).
  Je n'ai pas trouvé de source scientifique de première main.
- Dans le 64, deux raccourcis : les levures fabriquent aussi un peu d'alcool, qui s'en va à la cuisson (non dit), et le
  « sucre caché dans la farine » vient surtout de l'amidon, découpé en sucres dans la pâte. Le compteur de température
  dans le four (de 26 à 97 °C) est indicatif ; les levures s'arrêtent vers 50 à 55 °C.
- Dans le 64, le sac de farine, le pichet et la cuillère bougent tout seuls ; le trait rouge sur le saladier marque un
  niveau, pas un vrai volume doublé ; le fond « dans la pâte » est assez nu ; les trois dernières secondes bougent peu.
- Dans le 65, trois faits vérifiés le 24/12 : l'étude d'Agroscope et de l'Empa (communiqué du 28 mai 2015 : des
  particules de foin de moins d'un dixième de millimètre servent de point de départ aux trous) ; le poids d'une meule
  (60 à 130 kg dans le cahier des charges de l'emmental français Est-Central, 75 à 120 kg pour l'Emmentaler suisse :
  le « 75 kg » affiché est dans le bas de la fourchette) ; la cave chaude (19 à 24 °C dans le cahier des charges
  suisse : le « 22 °C » affiché convient). Un communiqué suisse précise qu'il faut les deux à la fois, les particules
  et les bactéries qui fabriquent le gaz : c'est bien ce que montre l'épisode.
- Dans le 65, deux raccourcis : les bactéries en question sont des bactéries propioniques, qui mangent l'acide laissé
  par d'autres bactéries (non dit) ; aujourd'hui les fromagers ajoutent parfois eux-mêmes un peu de poudre de foin,
  parce que la traite moderne en laisse trop peu (non dit).
- Dans le 65, l'épisode est plus court que les autres (1 min 52) ; le bidon de lait et le couteau bougent tout seuls ;
  la presse et l'étable ne restent que deux à trois secondes à l'écran.
- Dans le 66, trois faits vérifiés le 25/12 : Priestley et le bol d'eau au-dessus d'une cuve de bière à Leeds en 1767 ;
  environ 3,5 volumes de gaz par volume de cola (d'où « plus de trois canettes vides ») ; le rôle de l'acide sur la
  langue (étude publiée dans Science en 2009, faite sur la souris). Raccourci : Max dit « c'est lui qui pique » ; les
  bulles comptent aussi un peu dans la sensation.
- Dans le 66, Priestley porte la blouse blanche de la pièce `savant()` au lieu d'un habit de 1767 ; les bulles claires
  se voient peu sur la limonade claire dans le grand verre ; le tapis de l'usine ne reste que trois secondes.
- Dans le 67, faits tenus pour sûrs sans nouvelle recherche le 25/12 (connaissances de base de botanique) : le jaune
  et l'orange sont déjà dans la feuille en été, le rouge est fabriqué en automne et favorisé par des journées
  ensoleillées et des nuits fraîches, l'arbre récupère une partie du contenu de la feuille avant de la détacher, les
  aiguilles sont couvertes de cire et tombent peu à peu. Raccourcis : la couche qui détache la feuille et la couche de
  liège qui protège la branche sont montrées comme un seul bouchon ; les feuilles perdent leur eau par de petits trous
  (non dit) ; tous les arbres ne virent pas au rouge (dit).
- Dans le 67, la scène du sol gelé ne dure que quatre secondes et demie ; les aiguilles du sapin sont dessinées sur un
  fond assez nu ; les feuilles neuves du printemps flottent un peu à côté des branches.
- Dans le 68, faits vérifiés le 25/12 : les poussins naissent gris ou blancs, le rose vient des caroténoïdes des algues
  et des petits crustacés, il faut environ deux à trois ans (Live Science, Science Notes, le WWT, une réserve
  britannique d'oiseaux d'eau) ; un flamant de zoo pâlit sans caroténoïdes dans sa nourriture ; manger beaucoup de
  carottes teinte la peau (paumes, plantes des pieds, nez), sans danger, et cela disparaît en quelques semaines
  (Cleveland Clinic). Raccourcis : « le même colorant que celui des carottes » vaut pour l'algue (bêta-carotène) ; le
  flamant le transforme ensuite en pigments voisins, plus rouges (non dit). Au zoo, le flamant redevient rose en deux
  secondes à l'écran : en vrai il faut attendre que de nouvelles plumes poussent.
- Dans le 68, le poussin est une forme très simple ; le zoo ne reste que quatre secondes ; la fin (carottes, crevettes,
  carottes) se passe pendant trente secondes dans le même décor, avec des cadrages différents.
- Dans le 69, faits vérifiés le 25/12 : l'échange de chaleur entre le sang qui descend et le sang qui remonte dans les
  pattes, la température du corps (37 à 38 °C), les manchots serrés en tortue. Point à connaître : une étude par
  caméra thermique (publiée en 2013, lue sur le site des NIH) mesure la surface des pieds sous zéro par grand froid,
  alors qu'un article grand public parle d'un ou deux degrés au-dessus : Max dit « tout près de zéro », ce qui couvre
  les deux. « Deux mois sans manger » pour la couvaison et « moins quarante » sont des ordres de grandeur courants,
  non revérifiés cette nuit. La carte « 0 °C » est donc indicative.
- Dans le 70, faits vérifiés le 25/12 : l'étude de Tim Caro et Martin How (PLOS ONE, février 2019, lue sur les sites
  de l'université de Californie à Davis et de ScienceDaily) : les taons s'approchent autant des zèbres que des
  chevaux, mais se posent bien moins sur les zèbres ; ils ne ralentissent pas à l'approche et rebondissent ; les
  chevaux en manteau rayé reçoivent bien moins d'atterrissages qu'en manteau noir ou blanc. Non revérifié cette nuit :
  la peau noire sous les poils et le dessin unique de chaque zèbre (connaissances courantes). L'idée des taons est
  aujourd'hui la mieux étayée, mais d'autres idées existent (la chaleur) : l'épisode n'en parle pas. Les chiffres du
  compteur (0, 4 et 3) sont un exemple, pas les mesures de l'étude.
- Dans le 71, faits vérifiés le 25/12 (Wikipédia en anglais, article Land snail ; EarthSky) : les vagues de muscles
  sous le pied, la bave qui protège des arêtes vives (l'escargot passe sur une lame de rasoir), les yeux au bout des
  grandes antennes, la langue couverte de milliers de dents qui se renouvellent. Vitesse : environ 0,05 km/h pour
  l'escargot de jardin d'après une source pour enfants (Enchanted Learning), soit un peu plus d'un centimètre par
  seconde ; une autre source donne un millimètre par seconde pour une espèce voisine. Max dit « un escargot pressé » :
  c'est la vitesse haute.
- Dans les 69, 70 et 71, les épisodes font 1 min 36 à 1 min 42, moins que ceux du début de nuit ; les décors sont
  plus simples (moins d'objets au second plan) et la souris joue peu. Le 72e n'a pas été commencé : le temps restant
  a servi à revérifier les 68 à 71.
- Les repères de voix (`cue`) prennent toujours le premier mot qui contient le fragment : six erreurs de ce type
  corrigées à la main dans le 61. Un contrôle automatique reste à écrire.
- Un nom de bruitage inconnu ne donne aucun message d'erreur.
- Les fichiers vidéo restent lourds (75, 99, 84, 79, 88, 67 et 60 Mo environ) et ne sont pas dans le dépôt.
- Les voix n'ont toujours pas été écoutées par l'utilisateur avant production.

Épisode en cours : aucun. Les douze épisodes 60 à 71 sont terminés, contrôlés et envoyés (les 68, 70 et 71 ont été rendus une deuxième fois après correction ; le fichier garde le nom `-v1`).

Sujets prévus pour le jeudi suivant : la liste des sujets validés est épuisée. Les cinq derniers (67 à 71) ont été
choisis pendant la nuit, sans validation préalable. Propositions pour la suite, à valider : « Pourquoi les étoiles
filantes filent ? », « Pourquoi on éternue ? », « Comment le hérisson se met en boule ? », « Pourquoi les chiens
remuent la queue ? », « Pourquoi les arcs-en-ciel sont ronds ? ». Aucune fin d'épisode n'annonce le sujet suivant.

## Séance spéciale du dimanche 27/12/2026 : refonte des épisodes de moins de 2 min 30

Décision de l'utilisateur (25/12/2026) : refaire, du plus faible au moins faible, les épisodes 71, 68, 69, 70, 65, 67,
66, 64, 60, 62 et 61. Aucun n'est publié : la vidéo est remplacée dans le même dossier, sous le même numéro.

| Épisode | Titre                                             | Ancienne durée | Nouvelle durée | État           |
| ------- | ------------------------------------------------- | -------------- | -------------- | -------------- |
| 71      | Comment l'escargot avance sans pattes ?           | 1 min 36       | **3 min 04**   | refait, envoyé |
| 68      | Pourquoi les flamants roses sont roses ?          | 1 min 39       | **2 min 45**   | refait, envoyé |
| 69      | Pourquoi les manchots n'ont pas froid aux pieds ? | 1 min 42       | **3 min 31**   | refait, envoyé |
| 70      | Pourquoi les zèbres ont des rayures ?             | 1 min 42       | **2 min 52**   | refait, envoyé |
| 65      | Pourquoi le fromage a des trous ?                 | 1 min 52       | **2 min 42**   | refait, envoyé |
| 67      | Pourquoi les feuilles tombent en automne ?        | 1 min 53       | **3 min 19**   | refait, envoyé |
| 66      | Pourquoi le soda fait des bulles ?                | 2 min 00       | **2 min 56**   | refait, envoyé |
| 64      | Pourquoi le pain gonfle ?                         | 2 min 10       | **2 min 46**   | refait, envoyé |
| 62      | Pourquoi les bulles de savon sont rondes ?        | 2 min 21       | **2 min 44**   | refait, envoyé |
| 60      | Y a-t-il de la vie sur Mars ?                     | 2 min 16       | **2 min 48**   | refait, envoyé |
| 61      | Pourquoi les oiseaux migrent ?                    | 2 min 27       | **2 min 48**   | refait, envoyé |

### Épisode 71, l'escargot (refait)

- **Histoire** : 34 répliques et 463 mots (16 répliques et 229 mots avant). Trois étapes d'explication (un seul pied
  et ses vagues ; chaque vague est un pli, comme celui qu'on pousse d'un bout à l'autre d'un tapis ; la bave devient
  liquide sous la vague et reste épaisse ailleurs), une fausse piste (« il se tortille comme un serpent ? »), une
  expérience (le pli du tapis et les dominos), deux faits étonnants développés (la porte en bave séchée quand il fait
  sec ; le championnat du monde de course d'escargots), et une fin qui boucle sur la vitre et les salades, avec le
  dernier mot pour Zoé.
- **Faits vérifiés le 27/12/2026** : la bave se comporte comme un solide tant qu'on la pousse peu et comme un liquide
  quand on la pousse fort, et les vagues du pied s'en servent (Mark Denny, Nature, 1980 ; modèle de Chan, Balmforth et
  Hosoi, 2005) ; l'escargot de jardin ferme sa coquille avec une membrane de bave séchée par temps sec ou froid
  (Wikipédia en anglais, « Cornu aspersum ») ; le record du championnat de Congham (Angleterre) appartient à Archie,
  1995, sur un parcours de 13 pouces, soit 33 cm : 2 minutes selon le Guinness, 2 min 20 selon National Geographic et
  The Week (Max dit « deux minutes ») ; le départ se donne au cri de « Ready, steady, slow ! » (The Week) ; les yeux
  de l'escargot ne font pas la mise au point et donnent une image floue, surtout le clair et le sombre (revue de
  Zieger et Meyer-Rochow ; Muséum d'histoire naturelle de Londres).
- **Corrigé** : l'ancien épisode disait « un centimètre par seconde » pour un escargot pressé. Le champion du monde
  fait moins de trois millimètres par seconde : la phrase a été retirée. « Elle glisse quand il avance, elle colle
  quand il s'arrête » était approximatif : remplacé par la vraie explication.
- **Image** : 14 lieux (la chambre et sa fenêtre, le bureau et la planche, le pied à travers la vitre, l'allée vue de
  dessus, la chambre et son tapis, le pied en coupe, le mur et le dessous du toit, l'établi et la lame, le potager
  sous la pluie puis au soleil, le village anglais, la table de course vue de dessus, la tête en gros plan, la vue
  floue de l'escargot, la salade, la langue de très près, la cuisine et sa râpe). 2 389 papiers (408 avant).
  Un changement de cadrage ou de décor toutes les 2 à 8 secondes.
- **Défauts de l'audit corrigés** : l'escargot touche le mur, le plafond et la lame (corps souple qui suit un chemin) ;
  vu par-dessous, on reconnaît un escargot (coquille en spirale à côté du pied, antennes, bouche) ; plus de long
  passage sur la langue (quatre plans courts, dont la râpe de la cuisine) ; aucun texte coupé.
- **Contrôles** : `hyperframes check` sans erreur ; 184,2 s ; −14,1 LUFS, pic −1,8 dB ; texte entendu conforme à
  0,993 (« aux murs » entendu « au mur », « trente-trois » écrit « 33 ») ; aucun silence de plus de 0,7 s ; aucune
  image figée plus d'une demi-seconde ; bandes à 10 images/s sur dix moments forts, dont trois tirées de la vidéo finie.
- **Ce qui reste perfectible** : le corps souple de l'escargot sur le mur et la lame est fait de rondelles (son bord
  est un peu dentelé) ; le fond flou des gros plans de jardin est simple ; la lame de rasoir est montrée par la
  tranche, avec une carte pour la reconnaître ; le nounours passe de dos à face en une image ; les ambiances
  (pluie, jardin) sont posées par tranches de 6 à 7 s ; les voix n'ont toujours pas été écoutées par
  l'utilisateur.

### Épisode 68, les flamants roses (refait)

- **Histoire** : 30 répliques et 399 mots (16 répliques et 232 mots avant). Les 16 anciennes répliques sont gardées,
  14 nouvelles s'y ajoutent. Trois étapes d'explication (le colorant orange passe des algues aux crevettes puis aux
  plumes ; le bec filtre l'eau comme une passoire, avec des lamelles en peigne et une langue qui pompe ; sans
  crevettes, le flamant pâlit), deux fausses pistes de Zoé (un coup de soleil, un flamant timide qui rougit), une
  comparaison (la passoire de la cuisine), deux faits étonnants développés (le lait rouge que les parents donnent au
  poussin, et qui les fait pâlir ; le « maquillage » des flamants à l'huile rose), et une fin sur le saumon, rose
  lui aussi grâce aux crevettes.
- **Faits vérifiés le 27/12/2026** : les deux parents nourrissent le poussin avec un lait rouge fabriqué dans leur
  gorge, coloré par le même pigment, et ils pâlissent jusqu'à devenir presque blancs pendant l'élevage (Wikipédia en
  anglais, « Crop milk » ; Smithsonian National Zoo ; Discover Wildlife) ; les flamants étalent sur leurs plumes
  l'huile rose d'une glande située près de la queue, davantage à la saison des amours, et les plus colorés trouvent
  un partenaire plus tôt (Amat et collègues, Behavioral Ecology and Sociobiology, 2011 ; Chiale et collègues, 2021).
  Non revérifié ce jour : la chair rose du saumon vient aussi des crevettes qu'il mange (fait courant) ; la langue
  qui pompe « plusieurs fois par seconde » est dite sans chiffre.
- **Image** : 12 lieux (le lac et ses nids, le nuage des idées de Zoé avec la plage et le flamant timide, sous l'eau
  avec les algues et les crevettes, le bec dans l'eau, la cuisine et sa passoire, les lamelles du bec en très gros
  plan, la langue en coupe, les plumes de près, le nid et le lait rouge, le zoo, le lac au coucher du soleil avec la
  parade et le miroir, l'assiette de saumon puis le saumon en mer). 1 538 papiers (583 avant). Le poussin est
  redessiné (duvet, ailes, bec droit).
- **Défaut de l'audit corrigé** : les 30 dernières secondes ne restent plus sur le même plan du lac (cinq plans : le
  lac, le rêve du nounours rose, les plumes, le saumon, la fin).
- **Contrôles** : `hyperframes check` sans erreur ; 165,3 s ; −14,1 LUFS, pic −1,8 dB ; texte entendu conforme à
  0,989 (trois homophones) ; aucun silence de plus de 0,7 s ; aucune image figée plus d'une demi-seconde ; bandes à
  10 images/s sur huit moments, dont deux tirées de la vidéo finie.
- **Ce qui reste perfectible** : la langue en coupe est très schématique (un piston rose dans un tube) ; les flamants
  de la parade sont cinq copies du même dessin ; la dernière image (la carotte sur le nez du nounours) bouge peu ;
  les voix n'ont toujours pas été écoutées par l'utilisateur.

### Épisode 69, les manchots (refait)

- **Histoire** : 38 répliques et 532 mots (16 répliques et 235 mots avant). 15 anciennes répliques gardées telles
  quelles, une coupée (« Exactement. » retiré de l'ancienne c-3), 22 nouvelles. Trois étapes d'explication (des pieds
  froids exprès ; l'échange de chaleur entre le sang qui descend et le sang qui remonte ; la graisse et les plumes),
  une fausse piste (des pieds bien chauds : la glace fond et toute la chaleur s'en va, comme une main sur une vitre
  gelée), une comparaison (l'escalier où ceux qui descendent passent leur bouillotte à ceux qui remontent), une
  expérience racontée jusqu'au bout (une main nue dans l'eau glacée, l'autre dans un sac de beurre), des faits
  étonnants (il se tient sur les talons et la queue ; la neige ne fond pas sur son dos ; trente-sept degrés au milieu
  de la tortue ; la vague de petits pas ; la maman retrouve le papa à la voix), et une fin avec le dernier mot pour
  Zoé.
- **Faits vérifiés le 28/12/2026** : au repos, le manchot empereur se tient sur les talons et la queue, les doigts
  relevés (Le Maho, cité par Animal Diversity Web ; McCafferty et collègues, Biology Letters, 2013 : 15 % de chaleur
  perdue en moins par les pieds) ; le dessus de son plumage est plus froid que l'air d'environ 4 °C et reste sous
  zéro, seuls les yeux dépassent zéro (McCafferty 2013 ; communiqué de l'université de Glasgow) ; au cœur d'une
  tortue serrée, l'air monte jusqu'à 37,5 °C (Gilbert et collègues, Physiology & Behavior, 2006 ; un communiqué de
  2007 dit 35 °C) ; une vague de petits pas traverse la tortue toutes les 30 à 60 secondes (Zitterbart et collègues,
  PLoS ONE, 2011) ; le mâle jeûne jusqu'à quatre mois en comptant la parade (Le Maho, 1976), dont environ deux mois
  de couvaison (« deux mois sans manger » reste vrai).
- **À revoir** : « ses pieds restent très froids, tout près de zéro » est la formule courante pour l'intérieur du
  pied. Mais McCafferty 2013 mesure la _surface_ des pieds à −17 °C par un air à −18 °C. La phrase de Max (ancienne
  réplique gardée) simplifie : à corriger si on réenregistre. Non revérifiés ce jour : le pingouin torda vole et vit
  au nord ; l'expérience du sac de graisse (classique des écoles) ; la mer « à des dizaines de kilomètres » ; la
  reconnaissance à la voix (Aubin et Jouventin).
- **Image** : 17 lieux (la banquise, le globe, les pieds chauds dans le nuage des idées, la vitre gelée, la patte en
  coupe, l'escalier, le manchot de profil, le manteau en coupe, la cuisine, le saladier de près, la tempête vue de
  côté, la tortue vue de dessus, le milieu de la tortue, le bord de la tortue, la nuit polaire et l'œuf, la mer sous
  la glace, le retour de la maman, la colonie). 1 267 papiers (313 avant). Un changement de cadrage ou de décor
  toutes les 2 à 9 secondes.
- **Défauts de l'audit corrigés** : les 30 premières secondes ne restent plus sur la banquise avec un seul manchot
  (le globe à 10 s, puis la fausse piste) ; la tortue n'est plus un tas de pions qui se chevauchent (onze manchots
  détaillés vus de côté, puis une centaine vus de dessus, chacun à sa place) ; plus de traits blancs devant les
  manchots (la neige vole en flocons).
- **Contrôles** : `hyperframes check` sans erreur ; 211,4 s ; −14,1 LUFS, pic −1,8 dB ; texte entendu conforme à
  0,986 (les nombres sont transcrits en chiffres, « Brrr » entendu « beuh ») ; aucun silence de plus de 0,7 s ;
  aucune image figée plus d'une demi-seconde ; bandes à 10 images/s sur douze moments, dont quatre tirées de la vidéo
  finie.
- **Ce qui reste perfectible** : pendant les échanges bord-centre, des trous s'ouvrent dans la tortue vue de dessus ;
  la vague de petits pas est discrète ; les pattes du nounours dans le saladier sont deux planches arrondies ; le
  pingouin posé sur la glace du nord est peu lisible avant son envol ; la maman se relève en trois images ; l'image
  de la miniature coupe un peu la tête du manchot ; les voix n'ont toujours pas été écoutées par l'utilisateur.

### Épisode 70, les zèbres (refait)

- **Histoire** : 31 répliques et 396 mots (16 répliques et 212 mots avant). Les 16 anciennes répliques sont gardées,
  15 nouvelles s'y ajoutent. L'épisode devient une enquête à trois idées, sur un tableau où l'on barre celles qui ne
  marchent pas : se cacher des lions (raté), se rafraîchir (raté, c'est l'idée ajoutée), les mouches (la bonne).
  Deux expériences racontées jusqu'au bout (la feuille de traits très fins qui devient grise au fond du couloir, à
  faire chez soi ; les tonneaux d'eau au soleil), un chiffre étonnant (au-delà de cinquante mètres, le lion ne voit
  plus les rayures), un fait drôle (les vaches noires peintes en zèbres au Japon), et les rayures lues comme un
  code-barres par un ordinateur.
- **Faits vérifiés le 28/12/2026** : au-delà d'environ 50 m en plein jour, les rayures sont difficiles à distinguer
  pour l'œil d'un lion ou d'une hyène, pas pour l'œil humain (Melin et collègues, PLoS ONE, 2016 : un calcul d'après
  la vue des prédateurs, pas une observation de chasse) ; des tonneaux remplis d'eau et couverts de robes noire,
  blanche, grise ou rayée : le rayé n'est pas resté plus frais (Horváth et collègues, Scientific Reports, 2018) ; des
  chevaux en manteau rayé : presque aucun taon ne se pose, ils arrivent trop vite et ne freinent pas (Caro et
  collègues, PLoS ONE, 2019 ; résumé de l'université de Californie à Davis) ; six vaches noires japonaises peintes
  de rayures blanches : environ moitié moins de mouches piqueuses (Kojima et collègues, PLoS ONE, 2019 : 40 contre 87
  sur les pattes d'après le tableau corrigé) ; un logiciel reconnaît chaque zèbre à ses rayures sur une photo de son
  flanc, comme un code-barres (StripeSpotter, Lahiri et collègues, 2011). Les chiffres « 8 » et « 4 » posés
  au-dessus des vaches comptent les mouches dessinées : ils illustrent « deux fois moins », ce ne sont pas les
  chiffres de l'étude.
- **Image** : 17 lieux (la savane, la vue du lion, le flanc rayé de près, la piste et ses piquets à 10, 30 et 50 m, le
  bureau et la feuille, le couloir, le tableau des idées, le pelage au soleil, le zèbre « climatisé », le pré aux
  tonneaux, les taons sous l'acacia, le pré aux chevaux, le ralenti, la ferme du Japon, les trois zèbres et leurs
  codes-barres, la photo et l'écran de l'ordinateur, la chambre). 1 344 papiers (712 avant). Une pièce nouvelle : la
  vache, noire ou peinte.
- **Ce qui reste perfectible** : les deux thermomètres plantés dans le pelage (deuxième idée) portent une étiquette
  « 0° » inutile ; le pré aux chevaux et le ralenti sont ceux de la première version (corrects, mais moins riches
  que les nouveaux décors) ; les mouches du Japon sont petites ; la fiche « ZÈBRE N° 27 » est inventée pour
  l'image ; les voix n'ont toujours pas été écoutées par l'utilisateur.
- **Contrôles** : `hyperframes check` sans erreur ; 172,2 s ; −14,1 LUFS, pic −1,7 dB ; texte entendu conforme à
  0,990 (deux nombres transcrits en chiffres, « oui » entendu « ouais ») ; aucun silence de plus de 0,7 s ; aucune
  image figée plus d'une demi-seconde ; bandes à 10 images/s sur cinq moments, dont deux tirées de la vidéo finie.

### Épisode 65, les trous du fromage (refait)

- **Histoire** : 29 répliques et 413 mots (16 répliques et 269 mots avant). Les 16 anciennes répliques sont gardées,
  13 nouvelles s'y ajoutent : le lait qu'il faut pour une meule, une fausse piste (le fromager creuse les trous à la
  petite cuillère), la cave froide qui endort les bactéries, et surtout l'histoire derrière la découverte : pendant
  quinze ans les trous se faisaient rares, parce que les machines à traire modernes ne laissent plus rien tomber dans
  le lait, et les fromagers ajoutent maintenant une pincée de poudre de foin.
- **Faits vérifiés le 28/12/2026** : une meule d'environ 80 kg demande 960 litres de lait (INAO) ; les trous se
  forment en cave chaude, puis la meule passe en cave froide quand elle est assez « ouverte » (fiche de l'IGP
  Emmental français Est-Central) ; la raréfaction des trous depuis une quinzaine d'années vient du passage à la
  traite fermée, et l'on règle le nombre de trous en ajoutant de la poudre de foin, 5 à 10 milligrammes pour
  1 000 kilos de lait (communiqué d'Agroscope du 28 mai 2015 ; dépêche AP reprise par CBS News et Swissinfo).
  « Cinq baignoires » pour mille litres compte 200 litres par baignoire bien pleine : c'est un ordre de grandeur.
- **Image** : 5 décors ajoutés aux 7 d'origine (la cour de la ferme et ses bidons, les cinq baignoires, le fromager
  à la cuillère dans le nuage des idées, la pâte à pain qui lève, les deux caves, les tranches de moins en moins
  trouées, la machine à traire, le chaudron et la pincée de foin). 1 334 papiers (895 avant). Une pièce nouvelle : la
  vache laitière.
- **Défauts de l'audit corrigés** : les 40 secondes sur la pâte jaune (25 s à 63 s) sont coupées par quatre autres
  lieux (les bidons, la cuillère, la cave, le pain). Le tampon « INNOCENTE » est entier sur la planche de contrôle.
- **Contrôles** : `hyperframes check` sans erreur ; 162,0 s ; −14,1 LUFS, pic −1,7 dB ; texte entendu conforme à
  0,991 (nombres transcrits en chiffres) ; aucun silence de plus de 0,7 s ; aucune image figée plus d'une
  demi-seconde ; deux bandes à 10 images/s tirées de la vidéo finie.
- **Ce qui reste perfectible** : une réplique a été refusée par le service de voix (« Aussi lourd qu'un adulte ? Il
  en faut, du lait ! ») et remplacée par « Si lourde que ça ? Il doit en falloir, du lait ! » ; les décors d'origine
  (fromagerie, laboratoire, étable) n'ont pas été retouchés ; la meule reste encore 10 secondes en coupe pendant
  « le gaz est coincé » ; l'entrée du tampon « INNOCENTE » n'a pas été revue image par image.

### Épisode 67, les feuilles d'automne (refait)

- **Histoire** : 37 répliques et 532 mots (16 répliques et 281 mots avant). 15 anciennes répliques sont gardées,
  une est remplacée (la longue explication de la chute, coupée en répliques courtes), 21 nouvelles s'y ajoutent :
  une expérience racontée jusqu'au bout (la feuille écrasée dans l'alcool et la bande de filtre à café, qui fait
  apparaître le jaune caché), d'où vient le rouge (le sucre resté dans la feuille) et à quoi il sert peut-être (une
  crème solaire), une fausse piste (« c'est le vent qui les arrache »), le vrai souci (l'eau que perdent les
  feuilles), ce que l'arbre récupère avant de les lâcher, le jeune chêne qui garde ses feuilles mortes, et le mélèze.
- **Faits vérifiés le 28/12/2026** : un grand chêne rejette environ 151 000 litres d'eau par an par ses feuilles
  (USGS, Water Science School, page « Evapotranspiration and the Water Cycle ») ; avant la chute, les arbres
  reprennent en moyenne 62 % de l'azote et 65 % du phosphore de leurs feuilles (Vergutz et al., 2012, cité dans un
  article de 2024), d'où « plus de la moitié » ; les jeunes chênes gardent leurs feuilles mortes en hiver parce que
  la couche de séparation reste incomplète (fiches des universités de l'Illinois et de Clemson sur la marcescence) ;
  le mélèze est le seul résineux de nos régions à perdre ses aiguilles en automne (INRAE, RTBF) ; l'expérience du
  filtre à café demande 30 à 90 minutes (Science Buddies), d'où « une heure plus tard ». Le rôle de crème solaire
  du rouge est une hypothèse encore discutée (Hoch et al., 2001, pour ; une prépublication de 2021, contre) : Max
  dit « peut-être ».
- **Non vérifié, donc retiré** : le nombre de feuilles d'un grand chêne (aucune source trouvée) et l'ordre exact
  des bandes sur le filtre (l'image montre le jaune au-dessus du vert, le dialogue ne dit pas lequel est en haut).
- **Image** : 9 décors ajoutés aux 7 d'origine (la loupe sur la feuille, les jours qui raccourcissent avec le
  calendrier et la nuit qui gagne, la cuisine de l'expérience, la feuille rouge à lunettes de soleil, l'arbre
  d'été dans le vent, le dessous de la feuille puis le grand chêne, son compteur et la piscine, la branche où les
  réserves repartent valise à la main, le jeune chêne sous la neige, le mélèze à la montagne). 27 plans, 1 211
  papiers (653 avant). Trois pièces nouvelles dans l'épisode : la feuille de chêne, le soleil à frimousse, le
  coup de vent.
- **Défaut de l'audit corrigé** : les 32 secondes sur la grille de grains verts sont coupées en trois passages de
  7 à 13 secondes, séparés par la loupe et par le décor des jours qui raccourcissent.
- **Contrôles** : `hyperframes check` sans erreur ni avertissement ; 199,3 s ; −14,1 LUFS, pic −1,6 dB ; texte
  entendu conforme à 0,990 (« cent cinquante mille » transcrit en chiffres) ; aucun silence de plus de 0,7 s ;
  aucune image figée plus d'une demi-seconde ; planches à 2,5 images/s et bandes de chaque nouveau décor, plus
  deux bandes à 10 images/s tirées de la vidéo finie.
- **Ce qui reste perfectible** : le manche de la loupe ne touche pas tout à fait la patte du nounours ; les
  feuilles brunes du jeune chêne ont une texture tressée qui fait un peu « pomme de pin » ; la crème solaire
  n'a qu'une seconde et demie à l'écran ; « une piscine entière » est un ordre de grandeur (150 mètres cubes,
  soit deux à trois piscines de jardin) ; les décors d'origine (sol gelé, aiguilles, sous-sol) n'ont pas été
  retouchés.

### Épisode 66, les bulles du soda (refait)

- **Histoire** : 29 répliques et 442 mots (17 répliques et 282 mots avant). 16 anciennes répliques sont gardées,
  une est remplacée, 13 nouvelles s'y ajoutent : une comparaison pour la pression (un pneu de voiture), une fausse
  piste (tapoter la canette secouée), la vraie solution (attendre), le bonbon à la menthe et son geyser, le soda
  chaud qui devient plat, et la fin de l'expérience du raisin sec, qui s'arrêtait à « il danse » : on explique
  maintenant pourquoi (les rides, les bulles comme des bouées, elles éclatent en haut).
- **Faits vérifiés le 28/12/2026** : la pression dans une canette à 20 °C est d'environ 250 kPa, celle d'un pneu de
  voiture de 210 à 240 kPa (The Physics Factbook ; Wikipédia, « Cold inflation pressure ») ; tapoter une canette
  secouée ne réduit pas la perte de liquide, essai sur 1 031 canettes à l'université du Danemark du Sud en 2018,
  et la seule parade est d'attendre (Sopina et al., prépublication arXiv 1912.01999) ; la surface du bonbon à la
  menthe est couverte de milliers de petits creux qui servent de points de départ aux bulles (Coffey, American
  Journal of Physics, 2008, d'après ses résumés). Tenu pour sûr sans nouvelle recherche : l'eau froide garde mieux
  le gaz que l'eau chaude ; le raisin sec monte porté par ses bulles et redescend quand elles éclatent.
- **Image** : 6 décors ajoutés aux 8 d'origine (le pneu et la canette avec leurs deux cadrans, le laboratoire danois
  et sa table qui secoue, la canette en coupe où les bulles remontent, le jardin et le geyser géant puis la peau du
  bonbon, les deux verres au frais et au soleil puis le frigo, le raisin de très près avec ses bouées). 21 plans,
  1 424 papiers (737 avant).
- **Défauts de l'audit corrigés** : « GAZ carbonique » et « PRESSION » ne sont plus coupés par le bord de l'image
  (cadrages et place du cadran revus) ; la paroi du verre porte maintenant une étiquette à chaque point de départ
  (« une rayure », « une poussière », « un fil de torchon », « le bout du fil »).
- **Contrôles** : `hyperframes check` sans erreur ; 176,0 s ; −14,1 LUFS, pic −1,8 dB ; texte entendu conforme à
  0,971 (« canette » transcrit « cannette », nombres en chiffres) ; aucun silence de plus de 0,7 s ; aucune image
  figée plus d'une demi-seconde ; planches et bandes de chaque nouveau décor, deux bandes à 10 images/s tirées de
  la vidéo finie.
- **Ce qui reste perfectible** : la marque du bonbon n'est pas dite et la boisson reste une limonade jaune, alors
  que le geyser le plus connu se fait avec un soda sans sucre ; « tout plat » n'apparaît qu'une seconde sur le
  verre chaud ; le nounours tapote la canette avec un mouvement de bras assez discret ; les décors d'origine
  (usine, portrait de Priestley, brasserie) n'ont pas été retouchés.

### Épisode 64, le pain qui gonfle (refait)

- **Histoire** : 30 répliques et 409 mots (20 répliques et 305 mots avant). Les 20 anciennes répliques sont
  gardées, 10 nouvelles s'y ajoutent : une fausse piste (Max aurait gonflé la pâte à la pompe à vélo), un nombre
  étonnant (dans un cube de levure, cinquante fois plus de levures que d'humains sur la Terre), l'histoire (les
  Égyptiens faisaient lever leur pain sans comprendre, Pasteur a trouvé vers 1860), et une expérience devenue une
  vraie comparaison : deux bouteilles, l'une avec du sucre, l'autre sans.
- **Faits vérifiés le 28/12/2026** : un gramme de levure pressée contient environ 10 milliards de cellules (fiches
  de fournisseurs ; l'épisode d'origine l'affichait déjà), un cube pèse 42 g, soit environ 420 milliards de
  cellules pour 8,2 milliards d'humains : « cinquante fois plus » ; des cellules de levure ont été vues au
  microscope dans des pains égyptiens datés de 2000 à 1200 avant notre ère (Delwen Samuel, Science, 1996) : « il y
  a plus de trois mille ans » ; Pasteur montre en 1857 que la fermentation est due à la levure vivante et en fait
  une théorie générale en 1860 (Institut Pasteur, Universalis). Le chiffre de 10 milliards par gramme n'a pas été
  retrouvé chez un fabricant : c'est un ordre de grandeur.
- **Image** : 5 décors ajoutés aux 10 d'origine (la pompe à vélo dans le nuage des idées, le cube et les cinquante
  Terres, l'Égypte avec sa souris boulangère et son chat, le laboratoire de Pasteur et ses levures qui se
  réveillent, les deux bouteilles). 29 plans, 2 058 papiers.
- **Contrôles** : `hyperframes check` sans erreur ; 166,4 s ; −14,1 LUFS, pic −1,5 dB ; texte entendu conforme à
  0,988 ; aucun silence de plus de 0,7 s ; aucune image figée plus d'une demi-seconde ; planches, bandes des
  nouveaux décors, deux bandes à 10 images/s tirées de la vidéo finie.
- **Ce qui reste perfectible** : une réplique a été réenregistrée (« Même pas ! » était entendu « N'aime pas ») et
  dit maintenant « Pas du tout ! » ; dans la bouteille sans sucre, les levures affamées sont pâles sur fond pâle ;
  Pasteur porte la blouse blanche de la pièce `savant()` et des lunettes, pas un habit de 1860 ; les dix décors
  d'origine n'ont pas été retouchés.

### Épisode 62, les bulles de savon (refait)

- **Histoire** : 26 répliques et 434 mots (20 répliques et 362 mots avant). Les 20 anciennes répliques sont
  gardées, 6 nouvelles s'y ajoutent : deux bulles qui se collent partagent un mur (tout plat si elles ont la même
  taille), la bulle qui gèle par grand froid, et la plus grosse bulle du monde.
- **Faits vérifiés le 28/12/2026** : la plus grosse bulle de savon libre mesurait 96,27 mètres cubes (Gary
  Pearlman, Cleveland, 2015 ; Guinness World Records), soit une boule d'environ 5,70 m de large : « assez grande
  pour avaler une voiture ». Tenus pour sûrs sans nouvelle recherche (physique de base des films de savon) : le
  mur plat entre deux bulles de même taille, et la bulle qui gèle en cristaux par grand froid.
- **Image** : 3 décors ajoutés aux 6 d'origine (les deux bulles collées, leur mur et la règle qui le vérifie ; la
  bulle sur laquelle poussent des étoiles de glace ; le parc où la bulle géante avale une voiture). 13 plans,
  1 363 papiers.
- **Contrôles** : `hyperframes check` sans erreur ; 164,2 s ; −14,1 LUFS, pic −1,0 dB ; texte entendu conforme à
  0,991 ; aucun silence de plus de 0,7 s ; aucune image figée plus d'une demi-seconde ; bandes de chaque nouveau
  décor, deux bandes à 10 images/s tirées de la vidéo finie.
- **Ce qui reste perfectible** : c'est la refonte la plus légère de la séance (l'épisode durait déjà 2 min 21) ;
  les deux bulles collées sont deux disques qui se chevauchent, la partie commune n'est pas vraiment retirée ;
  l'ancienne réplique « Un sandwich à l'eau ? Sans moi ! » est toujours mal reconnue par la transcription
  automatique, à écouter ; les six décors d'origine n'ont pas été retouchés.

### Épisode 60, la vie sur Mars (refait)

- **Histoire** : 25 répliques et 439 mots (17 répliques et 345 mots avant). Les 17 anciennes répliques sont
  gardées, 8 nouvelles s'y ajoutent : pourquoi Mars est rouge (elle est rouillée), la fausse piste des canaux
  creusés par des Martiens, les tubes d'échantillons qui attendent une autre fusée, et le petit hélicoptère.
- **Faits vérifiés le 28/12/2026** : l'hélicoptère Ingenuity devait faire 5 vols d'essai et en a fait 72, jusqu'en
  janvier 2024 (NASA, Jet Propulsion Laboratory). Les « canaux » de Mars : Giovanni Schiaparelli les dessine en
  1877, Percival Lowell y voit l'œuvre de Martiens, et les photos des sondes montrent qu'il s'agissait d'une
  illusion d'optique. Les tubes de Perseverance ne reviendront sur Terre qu'avec une autre mission, pas encore
  lancée. Tenu pour sûr sans nouvelle recherche : la couleur rouge vient de l'oxyde de fer (la rouille) de la
  poussière.
- **Image** : 4 décors ajoutés (le clou qui rouille à côté de la planète ; l'observatoire, sa carte des canaux et
  les Martiens imaginés ; les tubes posés au sol et la fusée attendue ; l'hélicoptère avec son compteur de vols).
  20 plans.
- **Défaut corrigé avant l'envoi** : au premier rendu, le compteur de vols montait d'un coup à 72 sans s'arrêter
  sur 5. Corrigé, puis vidéo rendue une deuxième fois ; seule la bonne version a été envoyée.
- **Contrôles** : `hyperframes check` sans erreur ; 167,6 s ; −14,1 LUFS, pic −1,6 dB ; texte entendu conforme à
  0,985 (les écarts sont des nombres écrits en chiffres par la transcription) ; aucun silence de plus de 0,7 s ;
  aucune image figée plus d'une demi-seconde ; deux bandes tirées de la vidéo finie.
- **Ce qui reste perfectible** : dans l'observatoire, le savant bouge peu pendant deux secondes ; les décors
  d'origine n'ont pas été retouchés ; le retour des tubes dépend d'une mission dont le calendrier change souvent,
  la réplique reste donc vague exprès (« une autre fusée devra venir les chercher »).

### Épisode 61, les oiseaux migrateurs (refait)

- **Histoire** : 26 répliques et 447 mots (21 répliques et 381 mots avant). Les 21 anciennes répliques sont
  gardées, 5 nouvelles s'y ajoutent : les réserves avant le départ, et comment on a su que les oiseaux partaient
  (la fausse croyance des hirondelles endormies au fond des étangs, puis la cigogne à la flèche).
- **Faits vérifiés le 28/12/2026** : en mai 1822, une cigogne blanche est abattue près de Klütz, en Allemagne,
  avec une flèche d'Afrique centrale plantée dans le cou ; elle est conservée à l'université de Rostock (la
  « Pfeilstorch »). Avant cela, on a longtemps cru que les hirondelles passaient l'hiver endormies au fond des
  étangs. Tenu pour sûr sans nouvelle recherche : certains migrateurs doublent presque de poids avant le départ ;
  la réplique dit « certains », pas « les hirondelles ».
- **Image** : 2 décors ajoutés (la balance où l'hirondelle grossit en gobant des moucherons, avec la valise ;
  l'étang gelé vu en coupe avec le savant et les hirondelles endormies, puis le village de 1822 où la cigogne
  vient se poser sur son nid). 2 385 papiers.
- **Défauts corrigés avant l'envoi** : le village restait presque immobile près de 2 secondes avant l'arrivée de
  la cigogne (elle entre maintenant dans l'image dès la coupe, en passant sous l'étiquette) ; le « ! » de
  « PREUVE ! » était coupé par le bord de l'image (mot réduit et décalé) ; trois images montraient un rectangle
  beige parasite juste après la coupe, un reste d'un décor précédent laissé par le rendu long.
- **Comment le rectangle parasite a été retiré** : l'aperçu et un rendu court du même passage étaient propres.
  Le tronçon de 131,17 s à 144,17 s (390 images, entre deux images clés) a été rendu à part avec les mêmes
  réglages, puis greffé dans la vidéo sans réencoder le reste. À surveiller dans les prochains épisodes : ce
  défaut ne se voit que sur la vidéo finie, image par image, juste après une coupe où un groupe apparaît.
- **Contrôles** (sur la vidéo greffée) : `hyperframes check` sans erreur ; 168,4 s, 5 052 images ; −14,1 LUFS,
  pic −1,4 dB ; texte entendu conforme à 0,980 (nombres écrits en chiffres, accords) ; aucun silence de plus de
  0,7 s ; aucune image figée plus d'une demi-seconde ; les deux raccords et le passage de la cigogne regardés
  image par image.
- **Ce qui reste perfectible** : la cigogne passe devant la maison en vol, ses pattes croisent le toit ; les
  décors d'origine n'ont pas été retouchés ; l'avertissement connu du bruitage « compteur » en double à 158 s
  reste (inaudible).

### Résumé de la séance spéciale (dimanche 27/12 au soir, jusqu'au lundi 28/12/2026)

**Épisodes refaits** : les onze de la liste (aucun nouveau sujet commencé, comme demandé).

| Épisode | Titre                                             | Avant    | Après        | 2 min 30 atteintes ? |
| ------- | ------------------------------------------------- | -------- | ------------ | -------------------- |
| 71      | Comment l'escargot avance sans pattes ?           | 1 min 36 | **3 min 04** | oui                  |
| 68      | Pourquoi les flamants roses sont roses ?          | 1 min 39 | **2 min 45** | oui                  |
| 69      | Pourquoi les manchots n'ont pas froid aux pieds ? | 1 min 42 | **3 min 31** | oui                  |
| 70      | Pourquoi les zèbres ont des rayures ?             | 1 min 42 | **2 min 52** | oui                  |
| 65      | Pourquoi le fromage a des trous ?                 | 1 min 52 | **2 min 42** | oui                  |
| 67      | Pourquoi les feuilles tombent en automne ?        | 1 min 53 | **3 min 19** | oui                  |
| 66      | Pourquoi le soda fait des bulles ?                | 2 min 00 | **2 min 56** | oui                  |
| 64      | Pourquoi le pain gonfle ?                         | 2 min 10 | **2 min 46** | oui                  |
| 60      | Y a-t-il de la vie sur Mars ?                     | 2 min 16 | **2 min 48** | oui                  |
| 62      | Pourquoi les bulles de savon sont rondes ?        | 2 min 21 | **2 min 44** | oui                  |
| 61      | Pourquoi les oiseaux migrent ?                    | 2 min 27 | **2 min 48** | oui                  |

Chaque vidéo a été envoyée à l'utilisateur, sa fiche et sa miniature sont refaites dans `chaine/publication/`.
Cette séance n'a rien publié. Les onze fichiers s'appellent `renders/kidi-science-epNN-…-v1.mp4` (le champ
« fichier » des fiches les désigne) ; ils ne sont pas dans le dépôt et n'existent que sur la machine de la séance
et dans les envois à l'utilisateur.

**À savoir pour la mise en ligne** : pendant cette séance, une autre séance a envoyé les épisodes 71 et 68 sur
YouTube en privé (commits `c466764` et `1e1bca4`, `chaine/publication/etat.json`). À vérifier avant de publier :
que les vidéos en ligne sont bien les versions refaites (71 : 3 min 04 ; 68 : 2 min 45). Le jeton YouTube doit passer par le formulaire sécurisé, jamais par la
discussion.

**Ce qui s'est amélioré**

- Les histoires ont grandi (212 à 381 mots avant, 396 à 532 après) sans remplissage : chaque épisode a une
  deuxième étape d'explication ou une fausse piste de plus, et au moins un fait étonnant vérifié le jour même,
  avec sa source notée plus haut.
- L'image change de cadrage ou de décor toutes les 2 à 9 secondes ; 2 à 9 décors ajoutés par épisode.
- Les défauts de l'audit du 25/12 sont corrigés (l'escargot qui ne touchait pas le mur, les 30 secondes sur le
  même plan du lac, la tortue en tas de pions, les traits de vent en rayures, les textes coupés du soda).
- Les voix nouvelles se fondent avec les anciennes : silences coupés, volumes égalisés (deux outils ajoutés au
  moteur commun, `trimvo.py` et `egalvo.py`).
- Une erreur de l'ancien épisode 71 est retirée (« un centimètre par seconde »).

**Ce qui reste perfectible**

- Les voix n'ont toujours pas été écoutées par l'utilisateur.
- Les refontes des épisodes déjà longs (60, 61, 62, 64) sont plus légères : les anciennes répliques et les
  anciens décors sont gardés, seuls des passages sont ajoutés.
- 69 : « ses pieds restent tout près de zéro » est une ancienne réplique gardée, discutable (voir « À revoir » plus
  haut). La tortue vue de dessus s'ouvre un peu trop pendant les échanges.
- 70 : le pré aux chevaux et le ralenti sont restés ceux de la première version.
- 68 : la langue en coupe est très schématique.
- 71 : le corps souple de l'escargot a un bord un peu dentelé.
- Le détail par épisode est dans chaque section « (refait) » ci-dessus.
- Tout a été fait en une seule longue séance : un regard neuf sur chaque vidéo reste utile avant publication.

**Épisode en cours** : aucun. Les onze refontes demandées sont terminées, contrôlées, envoyées et poussées sur
`main`.

**Pour le jeudi suivant** : l'ordre est dans `production-jeudi.md` (voir aussi « Sujets ajoutés par l'utilisateur »
ci-dessous). Sujets proposés et encore à valider : « Pourquoi les étoiles filantes filent ? »,
« Pourquoi on éternue ? », « Comment le hérisson se met en boule ? », « Pourquoi les chiens remuent la queue ? »,
« Pourquoi les arcs-en-ciel sont ronds ? ».

## Sujets ajoutés par l'utilisateur (28/12/2026)

- « Comment marchent nos neurones ? » : **fait le 31/12/2026, épisode 72** (4 min 03).
- « Pourquoi les étoiles filantes filent ? » (sujet proposé le 28/12) : **fait le 31/12/2026, épisode 73** (2 min 47).
- « Que fait la cigarette à notre corps ? » (goudron dans les poumons, cils des bronches, monoxyde de carbone, nicotine) : **fait le 31/12/2026, épisode 74** (3 min 19).
- « Pourquoi on éternue ? » (sujet proposé le 28/12) : **fait le 31/12/2026, épisode 75** (3 min 26).
- « Que fait l'alcool à notre corps ? » (messages entre neurones perturbés, foie, neurones et connexions abîmés).
- « Comment marche une brosse à dents électrique ? » (ajouté le 29/12/2026 : moteur, recharge sans fil, vibrations, plaque dentaire, minuteur de 2 minutes).

Cigarette et alcool : ton factuel, jamais moralisateur, et au moins quatre épisodes entre les deux. L'ordre complet est dans
`production-jeudi.md` (point 5).

## Production du jeudi 31/12/2026 (production automatique)

Les onze refontes de la priorité 4 étaient terminées depuis le 28/12. La soirée a donc servi aux nouveaux sujets,
dans l'ordre fixé par l'utilisateur : les neurones d'abord, puis les étoiles filantes, puis la cigarette.

### Épisode 72 : « Comment marchent nos neurones ? » (4 min 03)

- **Histoire** : 40 répliques, 616 mots. Le nounours marche sur une brique dans le noir : « Aïe ! ». Zoé demande
  comment son pied a prévenu sa tête aussi vite. Étapes : le neurone est un fil vivant qui va de l'orteil au dos ;
  fausse piste de Zoé (« comme un câble électrique ? ») corrigée par la rangée de dominos qui se relèvent seuls ;
  les fils lents et les fils rapides (la myéline, le signal à saute-mouton) ; pourquoi on sent le choc avant la
  douleur (revu au ralenti dans la chambre) ; la synapse (les neurones ne se touchent pas, des clés dans des
  serrures, puis l'image du train, du bateau et du train) ; le réflexe (le dos décide avant le cerveau, qui est
  vexé) ; l'expérience de la règle à faire chez soi ; les 86 milliards de neurones (2 700 ans pour les compter) ;
  apprendre, c'est tracer un sentier dans l'herbe (et l'herbe repousse sur « 7 × 8 » pendant les vacances).
  La fin boucle sur le début : le nounours met des chaussons.
- **Faits vérifiés le 31/12/2026** : 86 milliards de neurones dans le cerveau humain (Azevedo et collègues, 2009) ;
  vitesses de conduction, de 0,5 à 2 m/s pour les fibres C et de 80 à 120 m/s pour les fibres A-alpha (tableaux
  de physiologie repris par l'université de Washington, « Neuroscience for Kids », Eric Chudler) ; le toucher
  (fibres A-bêta, 35 à 75 m/s) arrive avant la douleur (fibres A-delta et C), exemple de l'orteil cogné donné par
  la même source ; la myéline et la conduction « saltatoire » ; la fente de la synapse mesure environ
  20 nanomètres, un cheveu environ 70 micromètres, donc « des milliers de fois plus fin qu'un cheveu » ; le
  réflexe de retrait passe par la moelle épinière, et l'autre jambe se raidit (réflexe d'extension croisée) ;
  une règle lâchée tombe de 20 cm en 0,2 s (chute libre) ; 86 milliards de secondes font environ 2 725 ans.
  Tenus pour sûrs sans nouvelle recherche : des milliers de synapses par neurone, les liens qui se renforcent
  quand on apprend, quelques millièmes de seconde pour que le neurone soit prêt à repartir.
- **Simplifications assumées** : « les neurones ne se touchent pas » laisse de côté les synapses électriques ;
  le neurone « de l'orteil au dos » est le neurone sensitif, dont le corps se trouve près de la moelle épinière.
- **Image** : 13 décors (la chambre la nuit, la planche du corps, le câble, l'intérieur du neurone, les dominos,
  la course du promeneur et de la formule 1, la myéline et ses moutons, la synapse, le voyage en train et en
  bateau, le bureau et la règle, le compteur d'années, la forêt de neurones, le pré), 23 plans, 4 440 papiers.
  Le cerveau est un personnage (six visages) : il est vexé d'être prévenu en dernier.
- **Nouveautés du moteur** : `nounours()` sait lever un pied, porter des chaussons et changer de visage
  (sourire, peur, douleur, sommeil, réflexion) ; `build.mjs` n'embarque plus que les pièces de la bibliothèque
  utilisées par l'épisode (`index.html` : 374 Ko au lieu de 516 Ko) ; `checkcues.py` signale les repères de voix
  ambigus (« ans » trouvé dans « sans ») ; `debutvo.py` coupe le début d'une réplique ; les pièces `etincelle`,
  `fil`, `chemin`, `signe`, `carte`, `brique`, `aie`, `cadreNuages` et `lineStart` sont dans la bibliothèque.
- **Défauts corrigés avant le rendu** : la jambe du réflexe se levait en un dixième de seconde (anticipation
  ajoutée) ; des cartes de texte recouvraient un dessin ou la tête d'un personnage (déplacées) ; les pastilles
  numérotées du voyage passaient sous le cadre de nuages ; une herbe floue de premier plan cachait le nounours ;
  trois repères de voix tombaient sur le mauvais mot ; la jointure du tube du neurone se voyait.
- **Contrôles** (sur la vidéo finie) : `hyperframes check` sans erreur ; 243,8 s, 7 314 images ; −14,1 LUFS, pic
  −1,7 dB ; texte entendu conforme à 0,973 (nombres écrits en chiffres, accords) ; aucun silence de plus de 0,7 s ;
  aucune image figée plus d'une demi-seconde ; les 37 coupes regardées image par image (aucun rectangle
  parasite) ; six bandes à 10 images/s autour des temps forts.
- **Ce qui reste perfectible** : au passage de la forêt de neurones au compteur d'années (3 min 06), la plaque
  sombre du grand compteur reste deux images après ses chiffres, dans le flou du raccord ; la transcription
  automatique entend « Raccourci ? » sans « Un » et « gentil » pour « gentille », à écouter ; le fichier est lourd
  (163 Mo) à cause du grain du papier ; tout a été fait en une séance, un regard neuf reste utile avant publication.

### Épisode 73 : « Pourquoi les étoiles filantes filent ? » (2 min 47)

- **Histoire** : 30 répliques, 446 mots. Sur le toit, la nuit, le nounours voit une étoile filante, fait un vœu
  et cherche aux jumelles où elle est tombée. Étapes : ce n'est pas une étoile (une vraie étoile est un soleil,
  énorme et très loin) mais un grain de poussière gros comme un grain de sable, à cent kilomètres d'altitude ;
  il se voit parce qu'il fonce (70 km par seconde, Paris-Marseille en dix secondes) ; fausse piste de Zoé (« il
  frotte, comme une allumette ? ») corrigée : l'air, devant lui, n'a pas le temps de s'écarter, il est écrasé,
  et de l'air écrasé chauffe (l'expérience de la pompe à vélo dont on bouche le tuyau) ; là-haut, des milliers de
  degrés, l'air brille et le grain s'évapore ; d'où vient le grain (la comète, « un camion de sable qui fuit »,
  la Terre qui traverse cette route chaque année, la pluie d'août, cent à l'heure) ; la boule de feu et la
  météorite ; les 44 tonnes de poussière par jour (sept éléphants) retrouvées jusque dans les gouttières de
  Paris. La fin boucle sur le vœu : « ne plus jamais marcher sur une brique » (clin d'œil à l'épisode 72),
  « il suffit de ranger ta chambre », « j'aurais dû demander un robot », et une nouvelle étoile filante passe.
- **Faits vérifiés le 31/12/2026** : la lumière vient surtout de l'air comprimé devant le grain (pression
  dynamique), pas du frottement (Space.com et Popular Science, qui citent la NASA et l'American Meteor Society) ;
  vitesses d'entrée de 11 à 72 km/s (mêmes sources) ; Paris-Marseille, 660 km à vol d'oiseau, soit 9,4 s à
  70 km/s ; environ 44 tonnes (48,5 tonnes américaines) de matière météoritique par jour (NASA) ; les Perséides,
  poussières de la comète Swift-Tuttle, jusqu'à 100 par heure dans un ciel parfait, en août (NASA) ; des
  micrométéorites retrouvées dans les gouttières des toits de Paris, Oslo et Berlin (Genge, Larsen et collègues,
  revue Geology, 2017). Tenus pour sûrs sans source retrouvée ce soir : l'altitude d'environ 100 km et la taille
  d'un grain de sable (valeurs courantes des pages de vulgarisation). Sept éléphants : 44 tonnes divisées par
  6 tonnes environ pour un éléphant d'Afrique adulte.
- **Simplifications assumées** : « des milliers de degrés » sans chiffre précis ; l'orbite de la comète est
  dessinée à plat, dans le même plan que celle de la Terre ; la Terre fait un tour en une seconde et demie
  pendant que la comète passe ; le grain reste visible un instant à 100 km pour qu'on puisse le montrer.
- **Image** : 12 décors (le toit la nuit, l'espace avec le soleil et la loupe, la montée jusqu'à 100 km, la
  vitesse et la carte de France, les idées de Zoé dans un cadre de nuages, l'air écrasé, le garage et la pompe,
  le système solaire, la nuit d'août à la campagne, la Terre et la balance, les toits de Paris), 26 plans,
  3 060 papiers. Bruitages faits pour l'épisode : grillons, pompe, boule de feu, camion, matin sur la ville,
  barrissement, choc sourd, clic de l'aimant.
- **Défaut trouvé sur la première vidéo, et corrigé dans le moteur** : sur trois coupes franches, une plaque de
  compteur restait une image de trop (le « rectangle parasite » déjà vu le 28/12). Cause : les papiers sans
  mouvement ne sont replacés qu'une image sur deux ; si la coupe tombe avant une image impaire, ceux du plan
  d'avant restent une image. Remède : `coupeNette(t)` (dans `pieces.js`) place chaque coupe juste avant une image
  paire. L'épisode a été rendu une seconde fois ; les 36 coupes sont nettes.
- **Autres défauts corrigés avant l'envoi** : la lune ressemblait à une éclipse (vrai croissant) ; les pattes du
  vœu étaient écartées (jointes sur le ventre) ; les jumelles flottaient (tenues à deux pattes) ; l'échelle des
  altitudes écrasait la maison sous les nuages (60 px par km, maison minuscule, fenêtre montrée à part) ; la
  Terre était un polygone vert (vrais continents) ; les éléphants en parachute étaient minuscules ; la gouttière
  de Paris était hors de portée de l'aimant ; rien ne montrait « le grain qui s'évapore » (plan ajouté) ; un
  bruitage de la bibliothèque (`claquement`) est muet, il a été remplacé.
- **Contrôles** (sur la seconde vidéo) : `hyperframes check` sans erreur ni avertissement ; 167,6 s,
  5 028 images ; −14,1 LUFS, pic −1,4 dB ; texte entendu conforme à 0,960 (nombres en chiffres, élisions) ; aucun
  silence de plus de 0,7 s ; aucune image figée plus d'une demi-seconde ; les 36 coupes regardées image par
  image ; dix bandes à 10 images/s autour des temps forts.
- **Ce qui reste perfectible** : le nounours garde longtemps le même visage étonné pendant le trait de lumière
  (66 s à 74 s) ; dans le coussin d'air, les visages des molécules du bord sont penchés ; la tour Eiffel est une
  silhouette simple ; la poussière qui se pose sur le toit reste discrète ; tout a été fait en une séance.

### Épisode 74 : « Que fait la cigarette à notre corps ? » (3 min 19)

- **Ton** : factuel, sans sermon ni peur, comme demandé. On montre ce qui se passe dans le corps ; aucun mot sur
  la maladie ou la mort, aucune consigne. C'est Zoé qui tire la conclusion (« j'ai des millions de petits balais
  qui travaillent gratuitement ? Alors je les garde »). Le fumeur est un monsieur sympathique : il n'est ni
  moqué ni grondé, et Zoé comprend elle-même que « ce n'est pas qu'il ne veut pas arrêter, c'est son cerveau
  qui en redemande ».
- **Histoire** : 35 répliques, 537 mots. Dans un parc, le nounours et la souris voient un monsieur souffler de
  la fumée par le nez : « c'est un dragon ? ». Étapes : où va la fumée (les poumons, un arbre à l'envers, des
  centaines de millions de petits sacs) ; fausse idée de Zoé (« c'est juste de l'air gris ») corrigée : plus de
  sept mille produits, dont le goudron, « comme sur la route ? », qui se dépose à chaque bouffée (des poumons
  roses deviennent gris, avec des taches noires) ; qui fait le ménage : les cils, un tapis roulant de poils
  minuscules (« j'ai des balais dans les poumons ? Trop bien ! »), que la fumée endort, d'où la toux du matin ;
  le monoxyde de carbone, un gaz invisible qui vole les sièges de l'oxygène dans les globules rouges (de petits
  camions) et s'y accroche deux cents fois plus fort, d'où l'essoufflement dans les escaliers ; la nicotine, qui
  monte au cerveau en dix secondes : une fausse clé (rappel des clés et des serrures de l'épisode 72), le
  cerveau fabrique des serrures en plus et réclame : la dépendance ; et s'il arrête : le gaz est parti en
  quelques jours, les cils balaient à nouveau en quelques mois, les poumons ne redeviennent pas tout à fait
  roses, mais le souffle revient. La fin boucle : Zoé garde ses balais « pour te battre à la course », « dans
  les escaliers, chiche ? », et, dernier gag, un vrai petit dragon lit le journal sur le banc.
- **Faits vérifiés le 31/12/2026** : le monoxyde de carbone se fixe sur l'hémoglobine 200 à 250 fois plus fort
  que l'oxygène (revue StatPearls ; UCLA Health donne 200 à 300) ; les cils battent 7 à 8 fois par seconde en
  laboratoire (article PMC2721908), la fumée ralentit leur battement et peut l'arrêter (fiche de kinésithérapie
  du King's College de Londres), ils reprennent un peu pendant la nuit, d'où la toux du matin (Kenyon College) ;
  plus de 7 000 produits chimiques dans la fumée, et la nicotine atteint le cerveau en 10 secondes (NIDA,
  smokefree.gov) ; après l'arrêt, le monoxyde de carbone du sang redevient normal en quelques jours (American
  Cancer Society ; les CDC écrivent « plusieurs jours »), les cils retrouvent leur fonction en 1 à 12 mois et le
  risque d'infarctus baisse en 1 à 2 ans (American Cancer Society) ; les fumeurs ont plus de récepteurs à la
  nicotine (études d'imagerie de Yale, NIDA) ; 300 à 500 millions d'alvéoles (étude de 2004 : 480 millions en
  moyenne) ; le goudron de tabac est noir et collant, proche de celui des routes (MD Anderson).
- **Simplifications assumées** : un camion à quatre sièges pour un globule rouge (une molécule d'hémoglobine a
  bien quatre places, mais un globule en contient des centaines de millions : chiffre courant, non revérifié ce
  soir) ; les cils sont dessinés sur une seule rangée, et la couche de mucus qu'ils portent n'est pas nommée ;
  les dix secondes de la nicotine sont jouées en deux secondes, avec un chrono ; « une petite sensation
  agréable » résume l'effet de la nicotine sur le cerveau ; les poumons gris et leurs taches noires sont un
  dessin, pas une radio.
- **Image** : 7 décors (le parc et le banc, avec à part la fenêtre du matin ; les poumons, les petits sacs et la
  fumée sous la loupe ; le rouleau à goudron dans un cadre de nuages ; le tuyau tapissé de cils ; le sang, son
  quai et son muscle ; le trajet de la nicotine et l'espace entre deux neurones ; l'escalier de l'immeuble),
  19 plans de décor et une trentaine de cadrages, 1 689 papiers. Bruitages faits pour l'épisode : parc, toux,
  souffle court, cœur, frottement des petits balais, petit moteur, choc sourd.
- **Défauts trouvés sur les images clés et corrigés avant le rendu** : la bulle des « petits balais » était posée
  sur le nounours et cachait son visage (mise à côté) ; la main du monsieur dépassait dans le cadre des plans de
  fin (caméra décalée) ; les cils se croisaient en paquets (vague plus douce) ; la première toux arrivait une
  demi-seconde avant la coupe (avancée) ; le muscle ressemblait à un foie (vrai fuseau avec fibres et tendons) ;
  le quai avait une « porte » qui ressemblait à une baignoire (retirée) ; la bille d'oxygène « tirait » le voleur
  sans qu'on le comprenne (elle prend son élan et lui rentre dedans, il ne bouge pas) ; le plan des neurones
  commençait une demi-seconde avant la coupe, chrono compris ; les fausses clés arrivaient une seconde après le
  début de leur plan ; un « ? » restait deux images après deux coupes ; trois billes étaient encore en l'air à
  la coupe sur « il s'accroche » ; la silhouette du corps avait des angles.
- **Défaut trouvé sur la première vidéo** : le « KOF ! » de la dernière toux restait dix images sur le plan
  suivant (la fumée et le goudron). La toux a été avancée de 0,4 s et son carton raccourci ; l'épisode a été
  rendu une seconde fois et le passage revu image par image.
- **Contrôles** (sur la seconde vidéo) : `hyperframes check` sans erreur (un avertissement connu sur la taille
  du fichier) ; 199,2 s, 5 976 images, 1080p à 30 images/s ; −14,1 LUFS, pic −1,8 dB ; texte entendu conforme à
  0,989 ; aucun silence de plus de 0,7 s ; aucune image figée plus d'une demi-seconde ; les 47 coupes regardées
  image par image (sur la première vidéo, puis le passage corrigé sur la seconde) ; planche d'une image toutes
  les 3 secondes ; neuf bandes à 10 images/s autour des temps forts.
- **Ce qui reste perfectible** : dans la réplique e-5, la voix dit « c'est pas qu'il veut pas arrêter » au lieu
  de « ce n'est pas qu'il ne veut pas arrêter » (le sens est le même, la phrase est plus familière que le
  texte) ; le monsieur monte l'escalier à pieds joints, marche par marche (les personnages n'ont pas de jambes
  articulées) ; la couche collante posée sur les cils est une bande beige assez plate ; après la toux, le plan
  du tuyau reste presque vide pendant 0,7 s ; dans le dernier plan, le nounours sort du cadre quand la caméra
  s'approche du dragon ; la miniature montre les poumons et la fumée, sans personnage.

### Épisode 75 : « Pourquoi on éternue ? » (3 min 26)

- **Histoire** : 36 répliques, 521 mots. Dans la cuisine, le nounours (la voix de Zoé) met « juste un tout petit
  peu de poivre » dans sa soupe et éternue sur la souris (la voix de Max) : « À tes souhaits ! », « Mon
  souhait : savoir pourquoi mon nez vient d'exploser ». Étapes : le nez fait le ménage (l'air entre avec de la
  poussière, du pollen, du poivre ; les poils de l'entrée arrêtent les gros grains ; les petits tombent sur la
  paroi, couverte de capteurs « comme des sonnettes ») ; le message file par un nerf jusqu'au centre de
  l'éternuement, tout en bas du cerveau, dessiné comme un poste de commande avec son opérateur ; c'est un
  réflexe (rappel de la brique de l'épisode 72) ; le compte à rebours : trois, on inspire ; deux, la gorge se
  ferme comme une porte, les yeux aussi, les muscles serrent les poumons, la pression monte (la bouteille de
  soda qu'on secoue) ; un, la porte s'ouvre et l'air jaillit. Fausse piste 1 : « si je garde les yeux ouverts,
  ils s'envolent ? » (une légende : les paupières sont branchées sur le même poste). Fausse piste 2 : « plus
  vite qu'une voiture de course » (on l'a répété longtemps ; des chercheurs ont filmé : entre quinze et
  cinquante kilomètres à l'heure, « la vitesse d'un vélo ? Je suis déçue »). Puis le nuage de gouttelettes qui
  flotte jusqu'à sept ou huit mètres (mesuré sur le sol d'une classe), le coude, la main qui touche tout, le
  soleil (une personne sur quatre, à peu près), la nuit (on se réveille d'abord), et les lycaons qui éternuent
  pour décider de partir. La fin boucle : « Qui veut un goûter ? », trois éternuements, « c'est de la
  triche », « ce n'est pas moi, c'est le poivre », la souris éternue à son tour : « Quatre voix. Adopté ! ».
- **Faits vérifiés le 31/12/2026** : l'éternuement est un réflexe ; les capteurs de la paroi du nez préviennent,
  par le nerf trijumeau, un centre de l'éternuement situé dans le tronc cérébral, et la fermeture des paupières
  vient de ce câblage commun (article « Sneeze reflex: facts and fiction », référencé dans PubMed ; mini-revue
  de 2025 dans la revue Frontiers) ; vitesse mesurée : 4,5 m/s, soit 16 km/h, sur six volontaires filmés (Tang
  et collègues, PLoS ONE, 2013) et jusqu'à 14 m/s, soit 50 km/h, pour les gouttelettes (Bourouiba et
  collègues, Journal of Fluid Mechanics, 2014) ; l'ancien chiffre de 100 m/s n'a jamais été mesuré ; le nuage
  peut aller jusqu'à 7 ou 8 mètres (travaux de Lydia Bourouiba au MIT, repris par Nature et National
  Geographic) : c'est une borne haute, d'où « jusqu'à » ; l'éternuement au soleil touche entre 10 et 35 % des
  gens selon les études, et son mécanisme est discuté (PBS, Scientific American, Cleveland Clinic), d'où « une
  personne sur quatre, à peu près » et « on pense que » ; on n'éternue pas pendant le sommeil profond ni le
  sommeil paradoxal, on se réveille d'abord (Sleep Foundation, Cleveland Clinic, Science Focus) ; chez les
  lycaons, plus il y a d'éternuements, plus la meute a de chances de partir, et trois éternuements suffisent
  quand un dominant lance le mouvement (Walker et collègues, Proceedings of the Royal Society B, 2017).
- **Simplifications assumées** : « le centre de l'éternuement » est dessiné comme une salle avec un opérateur
  et un bouton rouge ; les capteurs sont des sonnettes sur tige ; la gorge est une porte de bois (c'est la
  glotte qui se ferme) ; le nombre de gouttelettes reste vague (« des milliers » : le chiffre de 40 000 qu'on
  lit partout n'a pas pu être confirmé) ; les chercheurs ne savent pas si les lycaons éternuent exprès, « comme
  un vote » est une comparaison ; le compte à rebours dure une vingtaine de secondes à l'écran ; en vrai,
  tout va beaucoup plus vite.
- **Image** : 10 décors (la cuisine, avec à part la patte et la poignée de porte ; le nez en coupe, les poils
  de l'entrée et la paroi aux sonnettes ; le poste de commande ; le corps de face ; quatre vignettes dans un
  cadre de nuages ; le laboratoire, la route et les gouttelettes vues de près ; la salle de classe ; la porte
  de la maison au soleil ; la chambre la nuit ; la savane), 28 plans de décor, 1 816 papiers. Bruitages faits
  pour l'épisode : trois éternuements, le moulin à poivre, un lycaon, la savane, une voiture de course, un
  ressort.
- **Défauts trouvés sur les images et corrigés avant le rendu** : neuf passages restaient figés de 0,7 à 1,5 s
  (repérés sur les bandes à 10 images par seconde, chacun a reçu une petite action qui prépare la suivante) ;
  le moulin passait de la patte à la table en une image, puis disparaissait à la fin (il saute maintenant de
  la patte et retombe sur la table) ; l'air sortait par le front du personnage vu de face (il sort par la
  bouche) ; le compteur de mètres arrivait quand le nuage était déjà à 5 m (il part de zéro) ; quatre cadrages
  coupaient un voisin (le coude, le soleil, les deux derniers gros plans) ; le carton « ATCHOUM ! » de la
  chambre restait pendant le passage vers la savane ; la revue de toutes les coupes, faite sur les images
  avant le rendu, a encore trouvé un carton qui restait cinq images sur le plan suivant (la route), un cadran
  qui arrivait deux images avant sa coupe et le moulin en l'air à une coupe.
- **Contrôles** : (sur la seconde vidéo) `hyperframes check` sans erreur (un avertissement connu sur la taille du
  fichier) ; 206,8 s, 6 204 images, 1080p à 30 images/s ; −14,1 LUFS, pic −1,4 dB ; texte entendu conforme à
  0,996 (seuls écarts : « quinze » et « cinquante » notés en chiffres) ; aucun silence de plus de 0,7 s ; aucune
  image figée plus d'une demi-seconde ; les 45 coupes regardées image par image ; planche d'une image toutes les
  3 secondes ; seize bandes à 10 images/s autour des temps forts ; `clignote.py` ne signale plus que des
  mouvements voulus (la bouteille secouée, le gâteau qui tombe).
- **Défaut trouvé sur la première vidéo** : la tête du chat manquait sur deux images juste après la coupe sur
  « une personne sur quatre ». Le défaut ne venait pas de l'animation : un des navigateurs du rendu avait pris sa
  photo avant que la tête soit peinte. `rendu.cjs` attend maintenant deux images du navigateur avant chaque
  photo, l'épisode a été rendu une seconde fois, et un nouveau contrôle (`papier/scripts/clignote.py`) cherche
  ce défaut dans toute la vidéo. Passé sur les épisodes 72, 73 et 74, il n'y trouve que des mouvements voulus.
- **Ce qui reste perfectible** : le bras plié dans le coude est un long bras dessiné exprès, qui passe devant le bol ; dans
  le plan des poumons serrés, le bas des deux muscles croise le diaphragme ; le poste de commande revient cinq
  fois, avec peu de changements d'un passage à l'autre ; le chat et le savant du plan « une personne sur
  quatre » ne font presque rien ; les homophones de la voix (« ils tombent », « ils sonnent ») n'ont pas pu être
  vérifiés à l'oreille par la machine ; la cause exacte de l'image mal peinte n'a pas été reproduite hors d'un
  rendu complet : le correctif a tenu sur ce rendu, `clignote.py` reste à lancer après chaque rendu.

### Résumé de la soirée du jeudi 31/12/2026

<!-- RESUME-3112 -->

- **Épisodes faits ce soir** (durées mesurées sur les fichiers, toutes au-dessus de 2 min 30) :
  épisode 72 « Comment marchent nos neurones ? » (4 min 03), épisode 73 « Pourquoi les étoiles filantes
  filent ? » (2 min 47), épisode 74 « Que fait la cigarette à notre corps ? » (3 min 19), épisode 75 « Pourquoi
  on éternue ? » (3 min 26). Les quatre vidéos ont été envoyées. Rien n'est publié sur YouTube ; les fiches
  (titre, description, chapitres, sous-titres, miniature) sont prêtes dans `chaine/publication/ep72` à `ep75`.
- **Ce qui a été amélioré** : la cause du « rectangle parasite » après une coupe est trouvée et corrigée dans le
  moteur (`coupeNette`) ; `index.html` ne contient plus que les pièces utilisées (il reste sous 500 Ko) ;
  `checkcues.py` signale les repères de voix ambigus ; chaque coupe de chaque épisode est regardée image par
  image sur la vidéo finie, et depuis l'épisode 75 aussi avant le rendu (`vues.cjs liste`) ; les bandes à
  10 images par seconde servent maintenant à chasser les plans figés (neuf trouvés et animés dans l'épisode 75) ; un nouveau contrôle, `clignote.py`, cherche dans la vidéo finie les papiers absents une image, et le
  rendu attend que chaque image soit peinte avant de la photographier ; les épisodes 73, 74 et 75 ont été
  rendus deux fois, parce qu'un défaut n'était visible que sur la vidéo ; la bibliothèque a gagné une vingtaine
  de pièces (étincelle, fil, chemin, carte, brique, cadre de nuages, croissant de lune, bille à visage, souffle,
  compte à rebours, bâtons de vote…) ; les règles tirées de ces quatre épisodes sont dans `papier/README.md`.
- **Ce qui reste perfectible** : les personnages n'ont ni coudes ni genoux (un bras tendu, une montée d'escalier
  à pieds joints, un bras plié dessiné exprès) ; l'épisode 73 est le plus court (2 min 47) ; dans l'épisode 72,
  une plaque de compteur reste deux images dans un passage filé à 3 min 06 ; dans l'épisode 74, une réplique
  est dite de façon plus familière que le texte ; dans l'épisode 75, le poste de commande revient cinq fois
  sans beaucoup changer ; les miniatures sont tirées d'une image de l'épisode, sans dessin fait exprès.
- **Épisode en cours** : aucun. L'épisode suivant (le hérisson) n'a pas été commencé : il ne restait pas assez
  de soirée pour le finir au même niveau.
- **Sujets prévus pour jeudi prochain**, dans l'ordre fixé : « Comment le hérisson se met en boule ? »,
  « Pourquoi les chiens remuent la queue ? », « Pourquoi les arcs-en-ciel sont ronds ? », puis « Que fait
  l'alcool à notre corps ? » (avec le hérisson, les chiens et les arcs-en-ciel, quatre épisodes le séparent de
  la cigarette : 75, 76, 77 et 78, l'alcool serait le 79), puis « Comment marche une brosse à dents
  électrique ? ».

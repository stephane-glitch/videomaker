# Consigne de la production du jeudi soir

Ce fichier est la consigne complète donnée chaque jeudi à 18 h à la session de production
(modèle Fable 5.2, effort élevé). La modifier ici suffit : elle est relue à chaque lancement.

---

Production hebdomadaire de la série YouTube Kidi-science (sciences pour enfants d'environ 10 ans, en français). Travaille en autonomie complète, sans poser de question. Réponds à l'utilisateur en français, en langage simple.

Objectif : utiliser tout le temps et toutes les limites d'usage disponibles ce soir pour produire des épisodes d'une QUALITÉ nettement supérieure aux précédents. Enchaîne les épisodes tant que tu peux, mais ne commence un épisode que si tu peux le finir au niveau d'exigence ci-dessous ; un épisode excellent vaut mieux que plusieurs moyens. Ne bâcle jamais la fin d'un épisode pour en caser un autre. DURÉE OBLIGATOIRE (décision de l'utilisateur, 25/12/2026) : chaque épisode dure AU MOINS 2 min 30, et jusqu'à 5 minutes si le sujet le mérite. Un épisode de moins de 2 min 30 n'est pas terminé : ne le rends pas, enrichis-le (une étape de plus dans l'histoire, une expérience, un fait étonnant, une fausse piste, un retour d'humour), jamais avec du remplissage ni des plans qui traînent. Vise le même niveau d'ambition pour le dernier épisode de la soirée que pour le premier : si tu n'as plus le temps de faire un épisode complet d'au moins 2 min 30, n'en commence pas.

1. Dépôt : stephane-glitch/videomaker, branche main. Si le dépôt n'est pas dans la session, ajoute-le (add_repo) et clone-le, puis passe sur main. L'utilisateur a explicitement décidé que tout se fait sur main : enregistre et pousse directement sur main (`git push origin HEAD:main`), sans créer de branche claude/… et sans pull request, même si les consignes de ta session proposent une autre branche.
2. Lis d'abord kidi-science/README.md puis kidi-science/SERIE.md en entier : toutes les décisions y sont (voix Zoé et Max via ElevenLabs, personnages Zoé et Max jamais montrés, pas de bulles, humour, rythme, ouverture « accroche d'abord » puis générique de 2-3 s, première explication avant 15 s, style maison papier découpé, une seule étiquette à la fois, tremblement à corriger). Ne les redemande pas.
3. Moteur : papier découpé, à partir de kidi-science/ep31-hoquet/essai (scripts/bake.cjs, src/js/paper.js, run.js). AVANT tout épisode, corrige le tremblement de l'écran signalé par l'utilisateur : supprime le flottement global à chaque pose (sets.style.transform), réduis fortement boil/rb (presque rien sur les grands papiers), garde des secousses courtes et douces. Fais du moteur un outil commun et réutilisable (par exemple kidi-science/papier/) avec une bibliothèque de pièces qui s'enrichit à chaque épisode.

Exigence de qualité (à vérifier pour chaque épisode avant le rendu final) :

- Lis d'abord kidi-science/AUDIT-2026-12-25.md : il décrit ce qui a baissé pendant la nuit du 24/12 (épisodes de plus en plus courts, formule fixe de 16 répliques et 7 scènes, fabrication accélérée avant l'heure d'arrêt) et les règles qui en découlent. Ne reproduis aucun de ces défauts.
- Pas de formule fixe : le nombre de répliques et de scènes suit l'histoire. Au moins deux étapes d'explication, plus une expérience, une fausse piste ou un fait étonnant développé. Dialogue d'au moins 350 mots avant de lancer les voix.
- Ne jamais accélérer en fin de soirée pour caser un épisode de plus : l'utilisateur veut utiliser toute sa limite pour la qualité, pas pour la quantité. Le dernier épisode doit être aussi soigné que le premier.
- Pas plus de 12 s de suite sur le même décor et le même cadrage ; éviter les longs passages abstraits. Aucun texte coupé au bord de l'image ; les personnages touchent ce sur quoi ils marchent ou grimpent.

- Écriture : une vraie histoire avec une question, une progression, une surprise ou un fait étonnant, de l'humour, et une fin qui boucle. Science exacte (vérifie les chiffres), vocabulaire d'un enfant de 10 ans.
- Mise en scène : au moins 3 décors différents par épisode et plusieurs cadrages par décor (plans larges, gros plans, zooms motivés par ce qui est dit). Aucune image immobile plus d'une demi-seconde. Les objets bougent avec des poses clés, de l'anticipation, du rebond, des formes de rechange, et les actions rapides sont animées à chaque image.
- Image : décors riches et soignés (plusieurs papiers, textures, premiers plans), lumière et ombres cohérentes, couleurs harmonieuses, textes lisibles, une seule étiquette à la fois.
- Avant d'animer, fais des images clés de chaque décor en qualité finale et critique-les honnêtement ; refais ce qui est pauvre ou confus.
- Contrôle : `npx hyperframes check` sans erreur, images fixes toutes les quelques secondes sur tout l'épisode, et bandes d'images à 10 par seconde autour de chaque moment fort pour vérifier le mouvement (pas de saccade, pas de tremblement, pas de chevauchement). Corrige et recontrôle jusqu'à ce que ce soit vraiment bon.

4. Sujets : suis l'ordre ci-dessous, en sautant un sujet seulement s'il est déjà fait (vérifie les dossiers kidi-science/epNN-\*). Numérote à la suite. Coche dans SERIE.md les sujets faits.
   1. « D'où vient le hoquet ? » (épisode 31, promis par les épisodes 27 et 28, essai déjà fait dans ep31-hoquet/essai)
   2. « Comment se forme un orage ? »
   3. « Pourquoi le pop-corn éclate ? »
   4. « Comment vivent les astronautes ? »
   5. Puis : « Pourquoi on bâille ? », « Comment un bateau flotte ? », « Pourquoi j'ai la chair de poule ? », « Comment marche un frigo ? », et les autres sujets validés de SERIE.md. Toujours scientifiques et intéressants.
5. Pour chaque épisode : dialogue, voix (scripts/vo.mjs puis checkvo.py), animation, contrôles ci-dessus, rendu MP4 1080p 30 i/s, contrôle qa.py (son, texte), compression libx264 crf 20. Envoie chaque vidéo terminée avec SendUserFile (status proactive). Ajoute l'épisode dans kidi-science/chaine/kit.py (liste EPS), lance `python3 -I kit.py` et `node miniatures.cjs` depuis kidi-science/chaine, mais n'enregistre pas les modifications que kit.py fait aux fiches des anciens épisodes (git checkout de ces fichiers).
6. Enregistre (commit) et pousse souvent, au moins après chaque étape importante, pour ne rien perdre si la session s'arrête. Règles strictes : n'enregistre JAMAIS les fichiers packages/producer/tests/\*/output/compiled.html ; pas de fichier de plus de 500 Ko ; messages de commit conventionnels.
7. YouTube : ne publie rien. N'utilise jamais un jeton collé dans la discussion. Prépare seulement les fiches ; l'utilisateur donnera un jeton plus tard via le formulaire sécurisé.
8. Quand tu t'arrêtes (limites atteintes ou plus assez de marge pour finir un épisode de qualité), écris un court résumé en français : épisodes faits (titre, durée, en vérifiant que chacun dure au moins 2 min 30), ce qui a été amélioré, ce qui reste perfectible, l'épisode en cours s'il y en a un (et où il en est), et les sujets prévus pour le jeudi suivant. Ajoute ce résumé en bas de kidi-science/SERIE.md et pousse-le.

# Fabrique le kit de publication YouTube de chaque épisode : python3 -I kit.py
# → publication/epNN/meta.json (titre, description avec chapitres, mots-clés), sous-titres.srt, image.jpg (image tirée de la vidéo, pour la miniature)
import glob, html, json, os, re, subprocess

EPS = [
    ("ep01-voiture", "Comment fonctionne une voiture ?", "Comment fonctionne une voiture ?",
     "Zoé veut savoir ce qui se passe sous le capot. Max ouvre le moteur à essence, puis le moteur électrique, et montre comment les freins arrêtent la voiture.",
     ["voiture", "moteur", "moteur électrique", "freins"], ("s2", 0.5)),
    ("ep02-atomes", "C'est quoi, un atome ?", "C’est quoi, un atome ?",
     "Si on coupe une tartine en deux, encore et encore, où est-ce qu'on s'arrête ? Zoé et Max descendent jusqu'aux atomes, puis remontent aux molécules, à la glace, à l'eau et à la vapeur.",
     ["atome", "molécule", "matière", "états de l'eau"], ("s2", 0.45)),
    ("ep03-electricite", "Comment marche l'électricité ?", "L’électricité, comment ça marche ?",
     "Qu'est-ce qui circule dans les câbles quand on appuie sur l'interrupteur ? Zoé et Max suivent le courant, de la pile jusqu'à l'ampoule.",
     ["électricité", "courant électrique", "circuit", "pile", "ampoule"], ("s2", 0.7)),
    ("ep04-gravite", "Pourquoi ça tombe ? La gravité", "Pourquoi ça tombe ?",
     "Pourquoi la tartine tombe-t-elle toujours vers le bas ? Et pourquoi la Lune, elle, ne tombe pas ? Zoé et Max découvrent la gravité, sur la Terre, sur la Lune et dans l'espace.",
     ["gravité", "pesanteur", "Terre", "Lune", "espace"], ("s1", 0.7)),
    ("ep05-son", "C'est quoi, un son ?", "C’est quoi, un son ?",
     "Un son, c'est une vibration qui voyage. Zoé et Max la suivent dans l'air jusqu'au fond de l'oreille, et comprennent le grave, l'aigu, l'écho… et le silence de l'espace.",
     ["son", "vibration", "oreille", "écho", "onde sonore"], ("s3", 0.8)),
    ("ep06-lumiere", "D'où viennent les couleurs ? La lumière", "D’où viennent les couleurs ?",
     "La lumière blanche cache toutes les couleurs. Zoé et Max la font passer dans un prisme, expliquent l'arc-en-ciel, le ciel bleu, et comment l'œil voit le jaune.",
     ["lumière", "couleurs", "arc-en-ciel", "ciel bleu", "œil"], ("s2", 0.75)),
    ("ep07-allergies", "Pourquoi j'éternue au printemps ? Les allergies", "Pourquoi j’éternue ?",
     "Le pollen n'a rien fait : c'est le corps qui en fait trop. Zoé et Max rencontrent les globules blancs, leurs antennes, et l'histamine qui fait éternuer.",
     ["allergie", "pollen", "globules blancs", "histamine", "système immunitaire"], ("s3", 0.55)),
    ("ep08-feu", "C'est quoi, une flamme ? Le feu", "C’est quoi, une flamme ?",
     "Quand on souffle une bougie, où va la flamme ? Zoé et Max découvrent le triangle du feu, ce qui brûle vraiment dans une bougie, pourquoi la flamme est bleue et jaune, et comment on éteint un feu.",
     ["feu", "flamme", "combustion", "bougie", "triangle du feu"], ("s3", 0.55)),
    ("ep09-mer", "Pourquoi la mer est salée ?", "Pourquoi la mer est salée ?",
     "Le sel de la mer vient… des montagnes. Zoé et Max suivent son voyage : la pluie qui grignote les rochers, les rivières, puis la mer, où l'eau s'évapore et où le sel reste.",
     ["mer", "sel", "eau de mer", "cycle de l'eau", "mer Morte"], ("s3", 0.6)),
    ("ep10-odorat", "Comment je sens les odeurs ? L'odorat", "Comment je sens les odeurs ?",
     "Une odeur, ce sont des molécules qui volent jusqu'au nez. Zoé et Max montent tout en haut du nez, là où des millions de capteurs fonctionnent comme des serrures, et comparent notre nez à celui du chien.",
     ["odorat", "odeur", "nez", "molécules", "les cinq sens"], ("s2", 0.7)),
    ("ep11-gout", "Pourquoi ça a du goût ? Le goût", "Pourquoi ça a du goût ?",
     "Le goût, c'est un travail d'équipe entre la langue et le nez. Zoé et Max découvrent les papilles, les cinq goûts, la fausse carte de la langue, pourquoi l'amer fait grimacer et comment le piment triche.",
     ["goût", "langue", "papilles", "umami", "les cinq sens"], ("s2", 0.3)),
    ("ep12-toucher", "Pourquoi ça chatouille ? Le toucher", "Pourquoi ça chatouille ?",
     "La peau est un emballage rempli de millions de capteurs. Zoé et Max les passent en revue, testent les doigts et le dos, expliquent le réflexe de la main qui se retire, et percent le secret des chatouilles.",
     ["toucher", "peau", "réflexe", "chatouilles", "les cinq sens"], ("s1", 0.8)),
    ("ep13-vue", "Pourquoi on a deux yeux ? La vue", "Pourquoi on a deux yeux ?",
     "Un œil, c'est presque un appareil photo. Zoé et Max suivent la lumière : la pupille, le cristallin, l'image à l'envers sur la rétine, le rôle des lunettes, et ce que deux yeux apportent de plus qu'un seul.",
     ["vue", "œil", "pupille", "lunettes", "les cinq sens"], ("s2", 0.5)),
    ("ep14-volcans", "Pourquoi les volcans crachent du feu ?", "Pourquoi les volcans crachent du feu ?",
     "Surprise : ce n'est pas du feu, c'est de la roche fondue. Zoé et Max descendent sous la croûte de la Terre, suivent le magma jusqu'à l'éruption, et découvrent que les volcans fabriquent des îles.",
     ["volcan", "magma", "lave", "éruption", "la Terre"], ("s2", 0.92)),
    ("ep15-pluie", "D'où vient la pluie ? Les nuages", "D’où vient la pluie ?",
     "Un nuage pèse aussi lourd qu'un troupeau d'éléphants, et pourtant il flotte. Zoé et Max suivent l'eau : elle s'évapore, monte, redevient gouttelettes, puis retombe en pluie… depuis le temps des dinosaures.",
     ["pluie", "nuages", "cycle de l'eau", "météo", "évaporation"], ("s3", 0.55)),
    ("ep16-coeur", "Pourquoi mon cœur bat ? Le cœur et le sang", "Pourquoi mon cœur bat ?",
     "Le cœur est une pompe grosse comme le poing, qui bat cent mille fois par jour. Zoé et Max suivent le sang, livreur d'oxygène : le grand circuit en huit, les artères et les veines, le boum-boum des valves.",
     ["cœur", "sang", "circulation", "pouls", "corps humain"], ("s2", 0.75)),
    ("ep17-digestion", "Où va ce que je mange ? La digestion", "Où va ce que je mange ?",
     "Une tartine part pour un voyage de sept mètres. Zoé et Max la suivent étape par étape : la bouche, l'œsophage, l'estomac, l'intestin grêle qui nourrit le sang, et le gros intestin avec ses milliards de bactéries.",
     ["digestion", "estomac", "intestin", "corps humain", "alimentation"], ("s3", 0.75)),
    ("ep18-sommeil", "Pourquoi on dort ? Le sommeil", "Pourquoi on dort ?",
     "Dormir, ce n'est pas ne rien faire. Zoé et Max découvrent les trois chantiers de la nuit : le cerveau range ce qu'on a appris, il fait le ménage, et le corps grandit. Avec les cycles du sommeil et le piège des écrans.",
     ["sommeil", "dormir", "rêves", "cerveau", "corps humain"], ("s4", 0.6)),
    ("ep19-saisons", "Pourquoi il fait froid en hiver ? Les saisons", "Pourquoi il fait froid en hiver ?",
     "Non, la Terre ne s'éloigne pas du Soleil en hiver : elle est penchée. Zoé et Max expliquent l'été et l'hiver avec une lampe de poche, les saisons inversées en Australie, et les six mois de jour des pôles.",
     ["saisons", "hiver", "été", "Terre", "Soleil"], ("s2", 0.2)),
    ("ep20-lune", "Pourquoi la Lune change de forme ? Les phases de la Lune", "Pourquoi la Lune change de forme ?",
     "Personne ne grignote la Lune, et ce n'est pas l'ombre de la Terre. Zoé et Max expliquent les phases de la Lune, l'astuce de la Lune menteuse, pourquoi on voit toujours la même face, et les pas des astronautes.",
     ["Lune", "phases de la Lune", "espace", "astronomie", "Terre"], ("s2", 0.85)),
    ("ep21-etoiles", "C'est quoi, une étoile ?", "C'est quoi, une étoile ?",
     "Les étoiles ne sont pas des petites lampes : ce sont des soleils, très loin. Zoé et Max découvrent les boules de gaz brûlant, la lumière qui voyage pendant des années, les couleurs des étoiles et les milliards de galaxies.",
     ["étoiles", "Soleil", "galaxie", "espace", "astronomie"], ("s4", 0.9)),
    ("ep22-avion", "Comment vole un avion ?", "Comment vole un avion ?",
     "Un avion pèse le poids de cent éléphants, et pourtant il tient en l'air. Zoé et Max expliquent la vitesse, le secret de l'aile, la portance, les quatre forces du vol, le décollage et les volets pour tourner.",
     ["avion", "voler", "portance", "aile", "transports"], ("s3", 0.5)),
    ("ep23-internet", "Internet, ça passe par où ?", "Internet, ça passe par où ?",
     "Internet n'est pas dans les nuages : ce sont surtout des câbles, jusqu'au fond des océans. Zoé et Max suivent une vidéo découpée en petits paquets, guidée par les routeurs, à la vitesse de la lumière.",
     ["Internet", "câbles sous-marins", "réseau", "numérique", "technologie"], ("s4", 0.5)),
    ("ep24-aimant", "Pourquoi l'aimant colle au frigo ?", "Pourquoi l'aimant colle au frigo ?",
     "Un aimant n'attire pas tout : il aime surtout le fer. Zoé et Max découvrent les deux pôles, le champ magnétique révélé par la limaille de fer, les mini-aimants bien rangés, et la Terre, aimant géant qui guide les boussoles.",
     ["aimant", "magnétisme", "boussole", "fer", "physique"], ("s3", 0.8)),
    ("ep25-dinosaures", "Où sont passés les dinosaures ?", "Où sont passés les dinosaures ?",
     "Les dinosaures ont régné plus de 150 millions d'années, puis une météorite a tout changé. Zoé et Max racontent le cratère, la poussière qui cache le Soleil, les petits mammifères survivants, et les oiseaux, descendants des dinosaures.",
     ["dinosaures", "météorite", "fossiles", "préhistoire", "oiseaux"], ("s0", 0.2)),
    ("ep26-plantes", "Comment une graine devient un arbre ?", "Comment pousse un arbre ?",
     "Un arbre ne mange pas la terre : il se fabrique surtout avec de l'air ! Zoé et Max suivent la graine qui se réveille, la recette de la photosynthèse (eau, air, soleil), le sucre qui devient bois, et l'oxygène offert par les plantes.",
     ["plantes", "photosynthèse", "arbre", "graine", "nature"], ("s2", 0.6)),
    ("ep27-abeilles", "Comment les abeilles font le miel ?", "Comment les abeilles font le miel ?",
     "Le miel ne sort pas d'une cuisine : tout commence dans une fleur. Zoé et Max suivent le nectar, de la langue de l'abeille jusqu'à l'alvéole de cire, le séchage à coups d'ailes, la réserve pour l'hiver, et le pollen qui fait naître les fruits.",
     ["abeilles", "miel", "ruche", "pollinisation", "nature"], ("s3", 0.3)),
    ("ep28-sous-nos-pieds", "Qu'y a-t-il sous nos pieds ?", "Qu'y a-t-il sous nos pieds ?",
     "Et si on creusait un trou tout droit dans le jardin ? Zoé et Max descendent en papier découpé : la terre, la croûte, le manteau, puis le noyau de fer. À chaque étage, la pression écrase un peu plus fort… jusqu'à fabriquer de la pierre et des diamants.",
     ["Terre", "croûte terrestre", "manteau", "noyau", "pression", "géologie"], ("s4", 0.75)),
    ("ep29-chenille-papillon", "Comment une chenille devient papillon ?", "Comment une chenille devient papillon ?",
     "Une chenille, c'est un bébé papillon ! Zoé et Max la suivent en dessin animé : l'œuf minuscule, les feuilles dévorées, les mues, la chrysalide où tout se reconstruit, puis les ailes fripées qui se gonflent avant le premier envol.",
     ["chenille", "papillon", "chrysalide", "métamorphose", "insectes", "nature"], ("s4", 0.62)),
    ("ep30-wifi", "Comment marche le Wi-Fi ?", "Comment marche le Wi-Fi ?",
     "Le Wi-Fi n'a pas de fil : il voyage dans l'air, sur des ondes invisibles. Zoé et Max suivent le signal, du câble caché dans le mur jusqu'à la box, puis en ondes jusqu'à la tablette, à travers les murs et jusqu'au fond du jardin.",
     ["Wi-Fi", "wifi", "ondes", "box internet", "Internet", "technologie"], ("s1", 0.8)),
    ("ep31-hoquet", "D'où vient le hoquet ?", "D'où vient le hoquet ?",
     "Hic ! Le hoquet vient d'un muscle caché sous les poumons : le diaphragme. Zoé et Max le suivent en papier découpé : le spasme, la petite porte de la gorge qui claque, l'estomac qui agace un nerf, le hoquet des bébés avant la naissance, le record de 68 ans… et les trucs pour l'arrêter.",
     ["hoquet", "diaphragme", "glotte", "réflexe", "respiration", "corps humain"], ("a", 0.2)),
    ("ep32-orage", "Comment se forme un orage ?", "Comment se forme un orage ?",
     "Un éclair, un BOUM… mais d'où vient l'orage ? Zoé et Max suivent l'air chaud qui monte, le nuage géant qui dépasse l'Everest, les glaçons qui se frottent et transforment le nuage en pile géante, l'éclair à 30 000 degrés, le tonnerre… et l'astuce pour savoir à quelle distance est l'orage.",
     ["orage", "éclair", "tonnerre", "foudre", "cumulonimbus", "météo", "électricité"], ("a", 0.13)),
    ("ep33-popcorn", "Pourquoi le pop-corn éclate ?", "Pourquoi le pop-corn éclate ?",
     "POP ! Chaque grain de maïs cache une minuscule goutte d'eau. Zoé et Max la suivent en papier découpé : l'eau qui devient vapeur, la coque qui tient bon comme une mini cocotte-minute, le « pop » au ralenti, le salto du grain, les grains qui n'éclatent jamais… et le pop-corn d'il y a 6 000 ans.",
     ["pop-corn", "popcorn", "maïs", "vapeur", "pression", "cuisine", "physique"], ("a", 0.2)),
    ("ep34-astronautes", "Comment vivent les astronautes ?", "Comment vivent les astronautes ?",
     "Une goutte d'eau qui flotte… Dans la station spatiale, à 400 km au-dessus de nos têtes, tout flotte : pourtant la gravité y est presque aussi forte qu'ici ! Zoé et Max expliquent pourquoi (la station tombe sans jamais atterrir), puis la vie à bord en papier découpé : dormir attaché, manger sans miettes, les toilettes-aspirateur, l'eau recyclée et deux heures de sport par jour.",
     ["astronautes", "station spatiale", "ISS", "espace", "apesanteur", "gravité", "orbite"], ("a", 0.62)),
    ("ep35-bailler", "Pourquoi on bâille ?", "Pourquoi on bâille ?",
     "Aaaah… Un élève bâille, et toute la classe y passe ! Zoé et Max regardent un bâillement au ralenti, démontent une vieille idée (non, on ne bâille pas pour faire le plein d'oxygène), suivent la piste du cerveau à rafraîchir, et découvrent pourquoi le bâillement est contagieux… même pour les chiens. Attention : tu vas sûrement bâiller en regardant.",
     ["bâiller", "bâillement", "cerveau", "contagieux", "sommeil", "corps humain", "animaux"], ("a", 0.22)),
    ("ep36-bateau", "Comment un bateau flotte ?", "Comment un bateau flotte ?",
     "Plouf ! Un petit caillou coule, et un paquebot géant en acier flotte… Zoé et Max enfoncent un ballon dans le bain, retrouvent Archimède il y a plus de 2 000 ans, font flotter de la pâte à modeler, regardent un paquebot en coupe (poids contre poussée de l'eau : égalité !), puis découvrent pourquoi un bateau peut couler… et comment le sous-marin coule exprès.",
     ["bateau", "flotter", "Archimède", "poussée d'Archimède", "paquebot", "sous-marin", "physique"], ("a", 0.5)),
    ("ep37-chair-de-poule", "Pourquoi j'ai la chair de poule ?", "Pourquoi j'ai la chair de poule ?",
     "Brrr ! Devant le frigo ouvert, tous les poils du bras se dressent. Zoé et Max plongent sous la peau : au pied de chaque poil, un muscle minuscule tire dessus quand il fait froid. À quoi ça sert ? Le chat en hiver et nos lointains ancêtres ont la réponse. Et aussi : la chair de poule de la peur, d'où vient ce drôle de nom, et le vrai chauffage du corps, le frisson.",
     ["chair de poule", "poils", "peau", "froid", "frisson", "réflexe", "corps humain"], ("a", 0.6)),
    ("ep38-frigo", "Comment marche un frigo ?", "Comment marche un frigo ?",
     "Brrr ! Dedans c'est froid… et derrière, c'est tout chaud ! Zoé et Max découvrent qu'un frigo ne fabrique pas de froid : il déménage la chaleur. Un doigt mouillé pour comprendre que s'évaporer refroidit, puis la grande boucle du tuyau : le liquide s'évapore, le compresseur l'écrase, la grille rejette la chaleur dans la cuisine. Et la question piège : porte ouverte, est-ce que ça rafraîchit la cuisine ?",
     ["frigo", "réfrigérateur", "froid", "chaleur", "compresseur", "évaporation", "machines"], ("a", 0.17)),
    ("ep39-glace", "Pourquoi la glace flotte ?", "Pourquoi la glace flotte ?",
     "Zoé enfonce son glaçon dans le verre… hop, il remonte ! Pourtant il est dur comme un caillou. Max explique : d'habitude, un liquide se serre en durcissant (la cire dure coule dans la cire fondue), mais l'eau fait le contraire. En gelant, ses molécules s'accrochent en anneaux à six côtés, avec un trou au milieu : la glace prend plus de place, elle est plus légère que l'eau. On comprend la bouteille qui craque au congélateur, le lac qui gèle par le dessus (et sauve les poissons), le flocon à six branches… et une devinette : un verre plein à ras bord déborde-t-il quand le glaçon fond ?",
     ["glace", "glaçon", "flotter", "eau", "molécules", "flocon de neige", "physique"], ("a", 0.31)),
    ("ep40-doigts-fripes", "Pourquoi mes doigts fripent dans le bain ?", "Pourquoi mes doigts fripent dans le bain ?",
     "Après un long bain, les doigts de Zoé ressemblent à des pruneaux ! Longtemps, on a cru que la peau buvait l'eau comme une éponge. Mais non : le doigt fripé est plus fin, et un doigt dont le nerf est abîmé reste lisse. C'est le corps qui commande : les nerfs font se resserrer les tout petits tuyaux du sang, le bout du doigt dégonfle et la peau, devenue trop grande, fait des plis. À quoi ça sert ? Comme les rainures d'un pneu sous la pluie, les plis chasseraient l'eau pour mieux tenir les objets mouillés. Et il reste un mystère que les chercheurs n'ont pas encore résolu…",
     ["doigts fripés", "bain", "peau", "nerfs", "sang", "corps humain", "pourquoi"], ("a", 0.5)),
    ("ep41-coupure", "Comment guérit une coupure ?", "Comment guérit une coupure ?",
     "Aïe ! Une page de livre, et le doigt de Zoé saigne… puis ça s'arrête tout seul. Max nous emmène sous la peau : le petit tuyau coupé se resserre, les plaquettes accourent et bouchent le trou, de longs fils tissent un filet qui retient les globules rouges : c'est le caillot, puis la croûte, le pansement que le corps fabrique tout seul. Les globules blancs avalent les microbes, la peau neuve repousse sous la croûte, et une semaine plus tard, elle tombe toute seule. Et aussi : pourquoi il ne faut pas gratter, d'où viennent les cicatrices, et les bons gestes (de l'eau, du savon, un pansement).",
     ["coupure", "cicatrisation", "sang", "plaquettes", "croûte", "globules blancs", "corps humain"], ("a", 0.25)),
    ("ep42-savon", "Comment marche le savon ?", "Comment marche le savon ?",
     "Du poivre sur l'eau, un doigt plein de savon… et tout le poivre s'enfuit ! Zoé et Max découvrent pourquoi l'eau seule ne lave pas (l'eau et le gras ne se mélangent pas), puis rencontrent la molécule de savon, un vrai têtard : une tête qui adore l'eau, une queue qui adore le gras. Les queues se plantent dans la tache, l'entourent et l'emballent dans une petite boule que l'eau emporte, avec la saleté. Et aussi : comment le savon vient à bout des microbes (en frottant 30 secondes), et le secret du poivre qui s'enfuit, la « peau » de l'eau. Une expérience à refaire à la maison !",
     ["savon", "eau", "gras", "molécules", "microbes", "se laver les mains", "expérience"], ("a", 0.6)),
    ("ep43-vagues", "Pourquoi il y a des vagues ?", "Pourquoi il y a des vagues ?",
     "Une vague qui monte, qui monte… et splash ! D'où viennent les vagues ? Du vent : il frotte la surface de la mer et la plisse. Plus il souffle fort, longtemps et sur une grande distance, plus les rides grossissent. Les vagues d'une tempête lointaine voyagent pendant des jours : c'est la houle. Mais attention, l'eau, elle, ne voyage presque pas : un canard en plastique monte, descend, fait un petit rond… et reste sur place, comme les spectateurs d'une ola dans un stade. Et pourquoi la vague se casse sur la plage ? Parce qu'elle se prend les pieds dans le sable !",
     ["vagues", "mer", "vent", "houle", "plage", "océan", "physique"], ("a", 0.52)),
    ("ep44-poissons", "Comment respirent les poissons ?", "Comment respirent les poissons ?",
     "Le poisson rouge ouvre la bouche, la ferme, l'ouvre, la ferme… Il boit toute la journée ? Non : il respire ! Dans l'eau, il y a un peu d'oxygène caché, dissous comme du sucre fondu dans un verre. L'eau entre par la bouche du poisson et ressort par les ouïes, sur les côtés de la tête. Entre les deux, elle traverse les branchies : des lames rouges pleines de sang, de vrais peignes à oxygène. Zoé et Max découvrent aussi pourquoi un poisson ne peut pas respirer hors de l'eau (ses branchies se collent comme les pages d'un livre mouillé), pourquoi nous ne pouvons pas respirer sous l'eau, et comment font les dauphins, qui ne sont pas des poissons.",
     ["poissons", "respirer", "branchies", "oxygène", "ouïes", "dauphin", "animaux"], ("a", 0.35)),
    ("ep45-chats", "Pourquoi les chats ronronnent ?", "Pourquoi les chats ronronnent ?",
     "Chut, écoute… On dirait que le chat a avalé un petit moteur ! En vrai, son ronron vient de sa gorge : dans le larynx, des muscles ouvrent et ferment une petite porte au moins 25 fois par seconde, et l'air qui passe se met à vibrer, quand le chat inspire comme quand il souffle. Zoé et Max découvrent aussi qu'un chat ne ronronne pas seulement quand il est content : il ronronne quand il a mal ou peur, pour se calmer, et les chatons, qui naissent sourds et aveugles, retrouvent leur maman grâce à ses vibrations. Et les lions ? Ils rugissent, mais ne ronronnent pas comme un chat. Le guépard, lui, ronronne comme un énorme matou !",
     ["chats", "ronronner", "ronron", "chatons", "larynx", "guépard", "lion", "animaux"], ("a", 0.3)),
    ("ep46-fourmis", "Comment les fourmis trouvent leur chemin ?", "Comment les fourmis trouvent leur chemin ?",
     "Les fourmis marchent en file, pile sur la même ligne, jusqu'à la miette de gâteau. Elles ont un GPS, ou quoi ? Non : elles suivent une odeur ! Une éclaireuse part au hasard, trouve à manger et rentre en posant de petites gouttes de parfum, les phéromones. Les autres suivent la piste avec leurs antennes et rajoutent du parfum au retour. Zoé et Max testent : que se passe-t-il si on efface la piste avec le doigt ? Pourquoi le chemin le plus court finit-il toujours par gagner ? Et dans le désert, où le parfum s'évapore, les fourmis regardent le soleil et comptent leurs pas : des scientifiques l'ont montré en leur collant de minuscules échasses !",
     ["fourmis", "phéromones", "insectes", "odeur", "fourmilière", "désert", "animaux"], ("a", 0.45)),
    ("ep47-trou-noir", "C'est quoi, un trou noir ?", "C'est quoi, un trou noir ?",
     "Une étoile s'étire, s'étire… comme un spaghetti, et pouf, avalée ! C'est quoi, un trou noir ? Pas vraiment un trou : un endroit de l'espace où tout est écrasé, et qui attire si fort que rien ne peut s'en échapper, même pas la lumière, pourtant championne du monde de vitesse. Zoé et Max découvrent d'où il vient (une étoile géante qui explose, et dont le cœur s'effondre), pourquoi il faudrait écraser la Terre jusqu'à la taille d'une bille pour en faire un, comment les astronomes ont réussi à le photographier alors qu'il est noir dans le noir… et pourquoi il ne risque pas de nous aspirer.",
     ["trou noir", "espace", "étoile", "gravité", "lumière", "astronomie", "univers"], ("a", 0.62)),
    ("ep48-ecran-tactile", "Comment marche un écran tactile ?", "Comment marche un écran tactile ?",
     "Avec le doigt, ça marche. Avec un gant, ça ne marche plus. Et avec une saucisse… ça marche ! Comment la tablette sait-elle où l'on pose le doigt ? Plongeons dans la vitre : juste en dessous se cache une grille de fils minuscules, des lignes et des colonnes, où circule un tout petit peu d'électricité. Ton corps, plein d'eau salée, laisse passer l'électricité : quand ton doigt touche la vitre, il en attire un peu, juste à cet endroit. La tablette repère la ligne et la colonne qui ont changé, comme à la bataille navale, environ cent fois par seconde. Et aussi : pourquoi le gant ne marche pas, pourquoi la saucisse marche, et comment on agrandit une image avec deux doigts.",
     ["écran tactile", "tablette", "électricité", "smartphone", "technologie", "comment ça marche", "expérience"], ("a", 0.66)),
    ("ep49-oignon", "Pourquoi on pleure en épluchant un oignon ?", "Pourquoi l'oignon fait pleurer ?",
     "On coupe un oignon pour la soupe… et c'est la fontaine, alors qu'on n'est même pas triste ! Pourquoi ? Parce que l'oignon se défend. Il est fait de millions de petits sacs, les cellules, où il range deux ingrédients bien séparés. Le couteau déchire les sacs, les ingrédients se mélangent et fabriquent un gaz qui pique. Dans l'eau de l'œil, ce gaz devient un tout petit peu d'acide : les nerfs préviennent le cerveau, qui ouvre les robinets, les glandes à larmes. Zoé et Max découvrent aussi pourquoi le nez coule quand on pleure, contre qui l'oignon se défend sous la terre, et trois astuces pour ne plus pleurer (dont les lunettes de piscine).",
     ["oignon", "larmes", "pleurer", "yeux", "cuisine", "corps humain", "astuce"], ("a", 0.47)),
    ("ep50-neige", "Comment se forme la neige ?", "Comment se forme la neige ?",
     "Un flocon se pose sur le gant de Zoé : une étoile à six branches. Et le suivant aussi : toujours six ! Pourquoi ? Grimpons dans le nuage, où il gèle. Pour faire un flocon, il faut une graine : une poussière minuscule, sur laquelle la vapeur d'eau vient se coller et geler. En gelant, les molécules d'eau se donnent la main en anneaux à six côtés : le petit cristal a six coins, et ses coins deviennent six branches. Puis il tombe pendant près d'une heure, à travers de l'air plus froid, plus doux, plus sec, plus humide : à chaque fois ses branches poussent autrement, et c'est pour ça qu'on ne trouve jamais deux flocons pareils. Et aussi : Wilson Bentley, le fermier qui a photographié plus de 5 000 flocons, pourquoi la neige est blanche alors que la glace est transparente, pourquoi tout devient silencieux quand il neige, et d'où vient la pluie d'hiver.",
     ["neige", "flocon", "hiver", "cristal", "glace", "météo", "nuage", "eau"], ("a", 0.42)),
    ("ep51-fusee", "Comment décolle une fusée ?", "Comment décolle une fusée ?",
     "Trois, deux, un… Zoé lâche son ballon, et il file comme une fusée ! Justement : un ballon et une fusée, c'est la même idée. Le ballon crache son air vers l'arrière, et l'air le pousse vers l'avant : c'est l'action et la réaction (le chat sur son skate le montre très bien). Une fusée fait pareil, en beaucoup plus fort : son moteur brûle du carburant, les gaz jaillissent par la tuyère à environ 10 000 km/h, et la fusée est poussée vers le haut. Encore faut-il que la poussée soit plus forte que le poids : Ariane 5 pesait autant que 130 éléphants ! Zoé et Max découvrent aussi sur quoi pousse la fusée (ni sur le sol, ni sur l'air), pourquoi elle emporte son oxygène, à quoi servent les étages, et comment on reste en orbite en fonçant à 28 000 km/h. Et à la fin, une expérience à faire au salon avec une ficelle, une paille et un ballon.",
     ["fusée", "espace", "Ariane", "décollage", "orbite", "action réaction", "satellite", "expérience"], ("c", 0.48)),
    ("ep52-cameleon", "Pourquoi le caméléon change de couleur ?", "Pourquoi le caméléon change de couleur ?",
     "Zoé a posé un caméléon sur son pull à carreaux, puis sur un coussin rose… et il est resté vert. En panne ? Pas du tout : le caméléon qui copie le décor, c'est une légende ! Vert ou brun, il est déjà bien caché. S'il change de couleur, c'est surtout pour parler : calme, il est vert ; face à un rival, il s'allume en jaune, orange, rouge ; et le perdant s'assombrit. Comment fait-il ? Sous sa peau, il y a de petits sacs jaunes et, en dessous, des cellules remplies de cristaux minuscules qui renvoient la lumière. Serrés, ils renvoient du bleu (et bleu + jaune = vert). Quand il s'énerve, sa peau se tend, les cristaux s'écartent et renvoient du jaune, de l'orange, du rouge : une découverte de chercheurs de Genève, en 2015. Et aussi : pourquoi il est sombre le matin et pâle à midi, pourquoi on le repère la nuit, et sa langue plus longue que lui.",
     ["caméléon", "animaux", "couleurs", "reptile", "camouflage", "lumière", "cristaux", "nature"], ("b", 0.63)),
    ("ep53-micro-ondes", "Comment marche un micro-ondes ?", "Comment marche un micro-ondes ?",
     "Trente secondes, et la pizza de Zoé est brûlante… mais l'assiette est à peine tiède, et il n'y a même pas de feu dans le four ! Dans la paroi se cache une petite machine, le magnétron. Elle fabrique des micro-ondes : des cousines de la lumière, invisibles, qui rebondissent sur les parois en métal. La pizza est pleine d'eau, et chaque molécule d'eau a un côté plus et un côté moins, comme un tout petit aimant. Les ondes les font pivoter plus de deux milliards de fois par seconde : elles se bousculent, se frottent, et ça chauffe. L'assiette, elle, n'a pas d'eau. Et aussi : pourquoi le plateau tourne, l'expérience de la tablette de chocolat qui fond par taches tous les six centimètres (à faire avec un adulte), à quoi sert la grille sur la vitre, et l'histoire de Percy Spencer, l'ingénieur qui a tout découvert en 1945 grâce à une barre de chocolat fondue dans sa poche. Jamais d'œuf entier ni de métal au micro-ondes !",
     ["micro-ondes", "four à micro-ondes", "ondes", "molécule d'eau", "cuisine", "Percy Spencer", "magnétron", "machines"], ("a", 0.93)),
    ("ep54-dents-de-lait", "Pourquoi les dents de lait tombent ?", "Pourquoi les dents de lait tombent ?",
     "Elle bouge, elle bouge… et hop, la dent de Zoé est tombée dans le lavabo ! Pourquoi ? Parce que Zoé grandit. À trois ans, elle avait vingt petites dents, blanches comme du lait. Mais une dent, une fois sortie, ne grandit plus, alors que la mâchoire, si. Il faut donc des dents plus grandes et plus nombreuses : trente-deux. Elles sont déjà là, cachées dans la mâchoire, juste sous les dents de lait : on les voit sur une radio. Quand une grande dent est prête, elle pousse, et de minuscules cellules grignotent la racine de la dent de lait. Sans racine, plus rien ne la tient : elle bouge, puis elle tombe. De six à douze ans environ, les vingt dents de lait tombent une par une. Et aussi : la dent de six ans, qui arrive derrière les autres, le requin qui use jusqu'à trente mille dents dans sa vie, et pourquoi il faut se brosser les dents deux fois par jour (l'émail est la matière la plus dure du corps, mais les microbes nourris au sucre arrivent à le percer).",
     ["dents de lait", "dents", "corps humain", "mâchoire", "requin", "brossage des dents", "petite souris", "santé"], ("a", 0.42)),
    ("ep55-bleus", "D'où viennent les bleus ?", "D'où viennent les bleus ?",
     "Hier soir, le genou de Zoé était tout rouge. Ce matin, il est bleu ! D'où ça vient ? De son sang. Sous la peau, des milliers de tuyaux minuscules, les vaisseaux, transportent le sang sans jamais le laisser sortir. Mais quand on se cogne, quelques-uns de ces petits tuyaux craquent. Le sang s'échappe… et comme la peau ne s'est pas ouverte, il reste coincé dessous : un bleu, c'est une petite flaque de sang sous la peau. Ce sang perd son oxygène, devient très sombre et, vu à travers la peau, paraît bleu-violet. Ensuite, le corps fait le ménage : des globules blancs avalent le sang renversé et le transforment, en vert, puis en jaune. Voilà pourquoi un bleu change de couleur, avant de disparaître en deux semaines environ. Et aussi : pourquoi on met du froid dessus (dans un linge !), et pourquoi on a une bosse quand on se cogne le front.",
     ["bleu", "ecchymose", "sang", "corps humain", "globules blancs", "vaisseaux sanguins", "bosse", "santé"], ("a", 0.9)),
    ("ep56-velo", "Pourquoi un vélo tient debout ?", "Pourquoi un vélo tient debout ?",
     "Quand Zoé roule, son vélo tient debout tout seul. Dès qu'elle s'arrête… patatras ! Pourquoi ? À l'arrêt, un vélo ne touche le sol qu'en deux petits points : comme un crayon posé sur sa pointe, il tombe au moindre penchant. Quand il roule, il penche aussi, tout le temps, mais il se rattrape à chaque fois. C'est le même geste que pour tenir un balai debout sur sa main : si le balai penche à gauche, on déplace vite la main à gauche pour la remettre en dessous. Sur un vélo, si on penche à gauche, la roue avant tourne à gauche, le vélo part de ce côté et les roues reviennent sous nous. Nos mains le font sans qu'on y pense, et le vélo aide : sa roue avant est fabriquée pour tourner toute seule du côté où il penche. La preuve : un vélo lancé tout seul, assez vite, roule droit et se redresse sans personne. Et aussi : pourquoi c'est si dur de rouler tout doucement, et le drôle de vélo que des savants ont construit en 2011 pour percer le mystère.",
     ["vélo", "équilibre", "bicyclette", "physique", "guidon", "apprendre à faire du vélo", "balai", "mouvement"], ("a", 0.1)),
    ("ep57-seisme", "Pourquoi la Terre tremble ?", "Pourquoi la Terre tremble ?",
     "La gelée de Zoé tremble dès qu'elle touche l'assiette : normal, c'est tout mou. Mais le sol, lui, c'est dur ! Alors pourquoi la Terre tremble ? Parce que sa surface est cassée en morceaux, comme la coquille fêlée d'un œuf dur : une douzaine de grandes plaques, qui avancent de quelques centimètres par an, aussi lentement que nos ongles poussent. Seulement, ces plaques se coincent. C'est comme quand on claque des doigts : on appuie, les doigts restent coincés, rien ne bouge… et d'un coup, ça lâche. Sous la terre, deux plaques se poussent pendant des dizaines d'années, la roche se tord, puis elle lâche d'un coup : c'est le tremblement de terre. La secousse part dans le sol comme les ronds d'un caillou jeté dans une mare : ce sont des ondes, qui filent à plusieurs kilomètres par seconde. Et aussi : comment naissent les montagnes, le sismographe qui dessine les secousses (des centaines de milliers par an, presque toutes trop petites pour être senties), les immeubles du Japon qui se balancent sans casser, et le bon réflexe si ça tremble : sous une table solide, loin des fenêtres.",
     ["tremblement de terre", "séisme", "plaques tectoniques", "Terre", "sismographe", "ondes sismiques", "montagnes", "géologie"], ("d", 0.4)),    ("ep58-araignee", "Comment l'araignée tisse sa toile ?", "Comment l'araignée tisse sa toile ?",
     "Hier soir, il n'y avait rien entre les pieds de la table. Ce matin : une toile toute ronde, parfaite ! Comment l'araignée fait-elle ? Avec un fil qu'elle fabrique elle-même : au bout de son ventre, de minuscules robinets, les filières, laissent sortir un liquide qui devient un fil solide dès qu'elle tire dessus. Un fil très fin, mais costaud : à poids égal, il est plus solide que l'acier. Pour commencer, elle laisse flotter un fil dans le vent ; dès qu'il s'accroche en face, elle a son pont. Ensuite, elle tend des rayons, comme ceux d'une roue de vélo, puis elle tourne, tourne, et pose une longue spirale collante. Elle-même ne reste pas collée : seule la spirale colle, et elle marche sur les rayons. Après, elle n'a pas besoin de voir : ses pattes sont posées sur les fils, et quand une mouche se prend dans la toile, les fils vibrent. Et aussi : il lui faut à peine une heure pour tout tisser, et beaucoup d'araignées recommencent chaque nuit… après avoir mangé l'ancienne toile, pour recycler leur fil.",
     ["araignée", "toile d'araignée", "soie", "insectes", "animaux", "jardin", "nature", "épeire"], ("a", 0.485)),
    ("ep59-rouille", "Pourquoi le fer rouille ?", "Pourquoi le fer rouille ?",
     "Zoé a retrouvé son vieux vélo au fond du garage. Avant, il était gris et brillant. Maintenant, il est tout orange, et il s'effrite ! Pourquoi le fer rouille ? Parce que le fer adore l'oxygène, un gaz qu'il y a dans l'air. Dès qu'un peu d'eau vient les aider, ils s'accrochent l'un à l'autre et fabriquent une nouvelle matière : la rouille. Ce n'est plus du fer : c'est du fer et de l'oxygène collés ensemble, et c'est beaucoup moins solide. Ça gonfle, ça s'écaille, et le fer du dessous rouille à son tour. L'expérience à faire à la maison, avec trois clous : le premier bien au sec, le deuxième dans l'eau sous une couche d'huile qui bloque l'air, le troisième avec de l'eau et de l'air. En quelques jours, seul le troisième est tout rouillé : il faut les deux. Et aussi : comment on protège le fer avec un manteau de peinture ou de graisse, la tour Eiffel repeinte tous les sept ans avec soixante tonnes de peinture, et Mars, la planète rouge, couverte de poussière de rouille.",
     ["rouille", "fer", "oxygène", "chimie", "expérience", "tour Eiffel", "Mars", "planète rouge"], ("a", 0.74)),
    ("ep60-mars", "Y a-t-il de la vie sur Mars ?", "Y a-t-il de la vie sur Mars ?",
     "Zoé regarde Mars dans sa lunette depuis une heure, et elle n'a pas vu un seul petit bonhomme vert ! Y a-t-il de la vie sur Mars ? Des bonshommes verts, non, c'est sûr : Mars est un désert glacé, où il fait en moyenne moins soixante degrés, avec plus de cent fois moins d'air que sur Terre. De l'eau, il n'en reste que sous forme de glace, aux pôles et sous le sol. Mais il y a plus de trois milliards d'années, Mars avait des rivières et des lacs : on voit encore les lits des rivières à sec, et des galets tout ronds, polis par l'eau. Où est passée toute cette eau ? Mars a perdu presque tout son air, emporté petit à petit par le vent du Soleil ; sans air, l'eau a gelé ou s'est envolée. Or là où il y a eu de l'eau, il y a peut-être eu de la vie : pas des bonshommes verts, des microbes. Alors on a envoyé des robots. Après sept mois de voyage, Perseverance s'est posé en 2021 au fond d'un ancien lac ; il perce les roches et range des échantillons dans des petits tubes. Il a trouvé des roches avec de drôles de taches, que les savants étudient de très près. Pour l'instant, aucune preuve de vie : personne ne sait encore. Les seuls habitants de Mars sont donc… des robots !",
     ["Mars", "vie sur Mars", "planète rouge", "Perseverance", "robot", "espace", "système solaire", "microbes"], ("b", 0.05)),
    ("ep61-oiseaux", "Pourquoi les oiseaux migrent ?", "Pourquoi les oiseaux migrent ?",
     "À l'automne, les hirondelles se rassemblent sur les fils, puis elles s'en vont. Où ? Et pourquoi ? Zoé pense que c'est à cause du froid. Raté : avec leurs plumes, elles sont au chaud comme dans une doudoune. Leur vrai souci, c'est le garde-manger : l'hirondelle mange des insectes attrapés en plein vol, et l'hiver, chez nous, il n'y en a presque plus. Alors elle part en Afrique : près de six mille kilomètres, la mer à traverser, puis le désert du Sahara, plus d'un mois de route. Sans carte ni téléphone : les oiseaux se repèrent avec le Soleil le jour, les étoiles la nuit, et ils sentent où est le nord, comme s'ils avaient une boussole dans la tête. Le jeune coucou fait même le voyage tout seul, sans avoir jamais vu ses parents. Et aussi : pourquoi les oies volent en V (comme les cyclistes du Tour de France), la sterne arctique et ses soixante-dix mille kilomètres par an, la balise légère comme un trombone qui a permis de suivre une barge rousse pendant onze jours de vol sans escale, et pourquoi les hirondelles reviennent au printemps, souvent dans le même nid.",
     ["oiseaux migrateurs", "migration", "hirondelle", "oies", "vol en V", "sterne arctique", "coucou", "animaux", "nature"], ("a", 0.76)),
    ("ep62-bulles", "Pourquoi les bulles de savon sont rondes ?", "Pourquoi les bulles sont rondes ?",
     "Zoé a fabriqué une baguette carrée pour souffler la première bulle carrée du monde. Raté : elle sort ronde ! Avec une étoile, un triangle ou un cœur, c'est pareil. Pourquoi ? Parce que c'est l'eau qui décide. Ses tout petits grains, les molécules, s'accrochent les uns aux autres ; à la surface, ils se tiennent si fort que l'eau a comme une peau élastique. Le gerris, un insecte des mares, marche dessus sans se mouiller les pattes, et c'est cette peau qui met une goutte de pluie en boule. Une bulle, c'est un sandwich : une couche de savon, une couche d'eau, une couche de savon, et de l'air dedans. Cette peau se resserre tant qu'elle peut, et la forme qui enferme l'air avec le moins de peau possible, c'est la boule : pour le même air, un cube en demanderait un quart de plus. Et aussi : d'où viennent les couleurs de la bulle (sa peau est cent fois plus fine qu'un cheveu, et la lumière rebondit dessus et dessous), pourquoi elle finit par éclater, comment la toucher avec un doigt mouillé sans la crever, et l'expérience du cube en pailles pour obtenir une bulle presque carrée.",
     ["bulles de savon", "bulle", "savon", "eau", "tension de surface", "expérience", "couleurs", "physique"], ("a", 0.72)),
    ("ep63-moustiques", "Pourquoi les moustiques nous piquent ?", "Pourquoi les moustiques nous piquent ?",
     "Trois piqûres rien que cette nuit ! Pourquoi les moustiques nous piquent ? D'abord, il faut dire « elle » : seules les femelles piquent. Le mâle boit le nectar des fleurs, comme un papillon, et la femelle aussi. Mais pour fabriquer ses œufs, il lui faut un ingrédient de plus : un peu de sang. Comment nous trouve-t-elle dans le noir ? Elle nous sent : notre souffle rejette du gaz carbonique, qu'elle repère à plus de dix mètres ; de plus près, elle sent notre chaleur et l'odeur de notre peau. Sa trompe cache six outils très fins : deux scies pour entrer dans la peau, deux pinces pour l'écarter, une paille pour boire et un petit tuyau pour envoyer de la salive. Cette salive empêche le sang de durcir et endort un peu la peau ; ensuite, le corps se défend, la peau gonfle, et ça gratte. Et aussi : pourquoi il vaut mieux ne pas gratter, d'où vient le bruit (ses ailes battent environ cinq cents fois par seconde), où elle pond ses œufs (dans l'eau qui ne bouge pas), pourquoi on vide les soucoupes, et qui mange des centaines de moustiques chaque soir.",
     ["moustique", "piqûre", "insectes", "pourquoi ça gratte", "larves", "hirondelles", "chauves-souris", "animaux", "nature"], ("a", 0.8)),
    ("ep64-pain", "Pourquoi le pain gonfle ?", "Pourquoi le pain gonfle ?",
     "Ce matin, la boule de pâte de Zoé était toute petite. Maintenant, elle déborde du saladier ! Qui l'a gonflée ? Des milliards de levures : de minuscules champignons, si petits qu'on ne les voit qu'au microscope. Dans un gramme de levure de boulanger, il y en a environ dix milliards. Au frais, elles dorment. Mélangées à la farine et à l'eau tiède, elles se réveillent, mangent le sucre caché dans la farine et rejettent un gaz : le gaz carbonique, le même que dans notre souffle. Ces bulles voudraient s'échapper, mais la pâte les retient : quand on la pétrit, il se forme un filet élastique, le gluten, et chaque bulle reste prise comme dans un petit ballon. En une heure ou deux, au chaud, la pâte double de taille. Dans le four, la chaleur dilate le gaz et le pain gonfle d'un coup ; puis il fait trop chaud pour les levures, la pâte durcit et la croûte dore. Les trous de la mie, ce sont les bulles. Et aussi : ce qui se passe si on oublie la levure, et une expérience à faire à la maison avec une bouteille, de l'eau tiède, du sucre, de la levure et un ballon.",
     ["pain", "levure", "pâte à pain", "gluten", "gaz carbonique", "boulanger", "expérience", "cuisine", "champignons"], ("a", 0.82)),
    ("ep65-fromage", "Pourquoi le fromage a des trous ?", "Pourquoi le fromage a des trous ?",
     "Le fromage de Zoé est plein de trous. C'est la souris qui l'a grignoté ? La souris est innocente : ces trous-là, le fromage les a faits tout seul. Au départ, c'est du lait. On le fait cailler, on le presse, et on obtient une énorme roue, la meule, qui pèse aussi lourd qu'un adulte et qui n'a pas un seul trou. Dans sa pâte vivent des milliards de bactéries. Dans une cave bien chaude, pendant des semaines, elles se régalent et rejettent un gaz : le gaz carbonique, comme les levures du pain. Le gaz est coincé dans la pâte serrée, sous la croûte épaisse. Il se rassemble en bulles qui grossissent, et la meule gonfle comme un coussin. Mais pourquoi une bulle ici, et aucune juste à côté ? Des chercheurs suisses ont trouvé la réponse en 2015 : chaque bulle démarre sur une minuscule poussière de foin, tombée dans le lait pendant la traite. Et aussi : pourquoi les fromagers appellent ces trous des yeux, ce qu'est un emmental aveugle, et comment on sait s'il y a des trous sans couper la meule.",
     ["fromage", "emmental", "trous du fromage", "bactéries", "gaz carbonique", "foin", "fromager", "lait", "cuisine"], ("d", 0.87)),
    ("ep66-soda", "Pourquoi le soda fait des bulles ?", "Pourquoi le soda fait des bulles ?",
     "Zoé ouvre sa canette et… pschitt ! Des bulles partout. Où étaient-elles cachées ? Dans le liquide ! À l'usine, une machine pousse du gaz carbonique dans l'eau, très fort : sous cette pression, le gaz se mélange à l'eau et on ne le voit plus. C'est le même gaz que dans le pain et le fromage, mais cette fois sans aucun microbe. Dans une canette, il y a assez de gaz pour remplir plus de trois canettes vides ! Tant qu'elle est fermée, le gaz reste sage. Dès qu'on l'ouvre, la pression tombe et il veut sortir. Mais une bulle a besoin d'un point de départ : une rayure du verre, une poussière, un fil de torchon. Là, le gaz se rassemble, la bulle grossit, se détache, et une autre prend sa place. Et aussi : pourquoi il ne faut pas secouer la canette, pourquoi le soda pique la langue (un peu de gaz s'y change en acide), qui a inventé l'eau gazeuse en 1767 au-dessus d'une cuve de bière, et une expérience à faire à la maison : le raisin sec qui danse dans le verre.",
     ["soda", "bulles", "gaz carbonique", "canette", "pression", "boisson gazeuse", "expérience", "Priestley", "cuisine"], ("a", 0.62)),
]
COMMON_TAGS = ["Kidi-science", "sciences pour enfants", "comment ça marche", "vulgarisation scientifique", "dessin animé éducatif", "école primaire"]
ts = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"

def srt_time(s):
    ms = int(round(s * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"

def cues(lines):
    # une ligne de dialogue → un ou plusieurs sous-titres d'environ 70 caractères, coupés de préférence après une ponctuation
    out = []
    for l in lines.values():
        cur = []
        for w in l["words"]:
            cur.append(w)
            text = " ".join(x[0] for x in cur)
            if len(text) >= 70 or (len(text) >= 38 and re.search(r"[.,!?…:;]$", w[0])):
                out.append(cur); cur = []
        if cur:
            if out and out[-1][0] in sum([l["words"]], []) and len(" ".join(x[0] for x in cur)) < 12: out[-1] = out[-1] + cur
            else: out.append(cur)
    return [(c[0][1], c[-1][2], " ".join(x[0] for x in c)) for c in out]

for n, (d, title, thumb, summary, tags, (shot_scene, shot_frac)) in enumerate(EPS, 1):
    v = f"../{d}/video"
    sch = json.load(open(f"{v}/src/schedule.json"))
    chapters = [(0, "La question du jour")]
    for sid, sc in sch["scenes"].items():
        f = f"{v}/src/scenes/{sid}.html"
        m = re.search(r'class="chap">([^<]+)<', open(f).read()) if os.path.exists(f) else None
        if m and sc["start"] - chapters[-1][0] >= 10: chapters.append((sc["start"], html.unescape(m.group(1)).replace("’", "'")))
    # épisodes en papier découpé (moteur commun kidi-science/papier) : les chapitres sont dans src/chapitres.json
    if os.path.exists(f"{v}/src/chapitres.json"):
        for sid, c in json.load(open(f"{v}/src/chapitres.json")).items(): chapters.append((sch["scenes"][sid]["start"], c))
    desc = f"{summary}\n\nKidi-science : les sciences expliquées aux enfants, en moins de 5 minutes. Dans chaque épisode, Zoé pose une question et Max l'aide à trouver la réponse.\n\nAu programme :\n" + "\n".join(f"{ts(t)} {c}" for t, c in chapters)
    out = f"publication/ep{n:02d}"; os.makedirs(out, exist_ok=True)
    mp4 = glob.glob(f"{v}/renders/*-v1.mp4")
    meta = {"episode": n, "fichier": mp4[0] if mp4 else None, "titre": f"{title} | Kidi-science", "titre_miniature": thumb, "description": desc, "mots_cles": tags + COMMON_TAGS,
            "playlist": "Kidi-science : tous les épisodes", "langue": "fr", "categorie": "27", "pour_enfants": True}
    json.dump(meta, open(f"{out}/meta.json", "w"), ensure_ascii=False, indent=1)
    cs = cues(sch["lines"])
    open(f"{out}/sous-titres.srt", "w").write("\n".join(f"{i}\n{srt_time(a)} --> {srt_time(max(b, a + 0.8))}\n{t}\n" for i, (a, b, t) in enumerate(cs, 1)))
    if mp4:
        sc = sch["scenes"][shot_scene]; at = sc["start"] + (sc["end"] - sc["start"]) * shot_frac
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{at:.2f}", "-i", mp4[0], "-frames:v", "1", "-vf", "crop=1660:680:130:180", "-q:v", "2", f"{out}/image.jpg"], check=True)
    print(n, meta["titre"], "|", len(chapters), "chapitres |", len(cs), "sous-titres")

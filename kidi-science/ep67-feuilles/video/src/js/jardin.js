/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 67 : pourquoi les feuilles tombent en automne ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  USINE1: cue("b-1", "Une") - 0.3, // dans la feuille : l'usine verte
  LOUPE1: cue("b-2", "Une") - 0.3, // la loupe : une usine toute verte
  CHLORO1: cue("b-3", "Verte") - 0.3, // dans la feuille : la chlorophylle
  LOUPE2: cue("b-4", "Elles") - 0.3, // la loupe : on ne les voit jamais
  JOURS1: cue("c-1", "Jamais") - 0.3, // les jours raccourcissent
  FANE1: cue("c-1", "l'arbre") - 0.3, // dans la feuille : le vert s'efface
  EXPE1: cue("x-1", "Cachées") - 0.3, // la cuisine : l'expérience du filtre à café
  ROUGE1: cue("c-2", "Et") - 0.3, // l'érable : le rouge
  SUCRE1: cue("r-2", "Avec") - 0.3, // la feuille rouge : le sucre coincé, la crème solaire
  TOMBE1: cue("d-1", "D'accord") - 0.2, // le jardin : pourquoi elles tombent
  ETE1: cue("v-3", "En") - 0.3, // l'été : le vent souffle, les feuilles tiennent
  EAU1: cue("w-1", "L'eau") - 0.3, // l'eau qui s'échappe des feuilles
  HIVER1: cue("w-4", "Or") - 0.3, // l'hiver : l'eau gèle dans le sol
  GACHIS1: cue("w-5", "Alors") - 0.3, // le jardin : quel gâchis
  VIDE1: cue("n-1", "D'abord") - 0.3, // la branche : l'arbre vide ses feuilles
  BOUCHON1: cue("n-2", "Et") - 0.3, // au pied de la feuille : le bouchon de liège
  GESTE1: cue("n-4", "Donc") - 0.3, // le jardin : le vent ne fait que le dernier geste
  CHENE1: cue("m-1", "La") - 0.3, // l'hiver : le jeune chêne garde ses feuilles mortes
  SAPIN1: cue("d-3", "Mais") - 0.25, // le jardin : le sapin
  AIG1: cue("d-4", "Ses") - 0.3, // les aiguilles de très près
  MELEZE1: cue("l-2", "Presque") - 0.3, // la montagne : le mélèze doré
  RATEAU1: cue("e-1", "Bon") - 0.3, // le jardin : on ratisse
  SOL1: cue("e-2", "Les") - 0.3, // sous les feuilles : vers de terre et champignons
  FIN1: cue("z-1", "Alors") - 0.3, // le jardin : le tas de feuilles et le hérisson
};
// ===== pièces communes à l'épisode =====
const VERT = "#5fae4c",
  JAUNE = "#edc13a",
  ORANGE = "#e9842c",
  ROUGE = "#cf3f2c",
  BRUN = "#a8763a",
  AUTOMNE = [JAUNE, ORANGE, ROUGE, BRUN, "#d9a02e", "#e06a2a"];
// contour d'une feuille en amande, pointe vers le haut ; (cx, cy) = son milieu
function feuillePts(cx, cy, s = 1, rot = 0) {
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const u = i / 12;
    pts.push([cx + Math.sin(u * Math.PI) * 44 * s * (1 - 0.3 * u), cy + 70 * s - u * 140 * s]);
  }
  for (let i = 1; i < 12; i++) {
    const u = 1 - i / 12;
    pts.push([cx - Math.sin(u * Math.PI) * 44 * s * (1 - 0.3 * u), cy + 70 * s - u * 140 * s]);
  }
  return rot ? tourne(pts, cx, cy, rot) : pts;
}
// une feuille : o : s, fill, rot, anim, show, layer, into, lift
const feuille = (x, y, o = {}) =>
  P({
    jmp: 0,
    flow: true,
    layer: o.layer,
    into: o.into,
    pts: feuillePts(x, y, o.s ?? 1),
    smooth: true,
    fill: o.fill || VERT,
    stock: "coton",
    lift: o.lift ?? 4,
    rot: o.rot || 0,
    pivot: o.pivot || [x, y],
    anim: o.anim,
    show: o.show,
    tin: o.tin,
    tout: o.tout,
    snd: false,
    extra: (w, h) =>
      `<path d="M${w / 2} ${h}V${h * 0.06}M${w / 2} ${h * 0.7}l${w * 0.28} ${-h * 0.14}M${w / 2} ${h * 0.7}l${-w * 0.28} ${-h * 0.14}M${w / 2} ${h * 0.46}l${w * 0.24} ${-h * 0.12}M${w / 2} ${h * 0.46}l${-w * 0.24} ${-h * 0.12}" stroke="#000" stroke-opacity=".18" stroke-width="${4 * (o.s ?? 1)}" fill="none" stroke-linecap="round"/>`,
  });
// un petit bonhomme rond (un grain de couleur) : o : fill, visage ("o" pour la bouche ronde), casque (couleur), anim, show
function grain(x, y, r, o = {}) {
  return group({ pivot: [x, y + r], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      jmp: 0,
      pts: oval(x, y, r, r * 1.04, 18),
      smooth: true,
      fill: o.fill || VERT,
      stock: "coton",
      lift: o.lift ?? 4,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.36}" cy="${h * 0.26}" rx="${w * 0.2}" ry="${h * 0.12}" fill="#fff" opacity=".3"/>`,
      over: (w, h) => frimousse(w, h, r / 44, { bouche: o.visage }),
    });
    if (o.casque)
      P({
        layer: o.layer,
        jmp: 0,
        pts: rrect(x - r * 0.8, y - r * 1.2, r * 1.6, r * 0.44, r * 0.14, 3),
        fill: o.casque,
        stock: "sugar",
        lift: 3,
        extra: (w, h) =>
          `<path d="M${w * 0.33} 0V${h}M${w * 0.66} 0V${h}M0 ${h / 2}H${w}" stroke="#fff" stroke-width="3" opacity=".6"/>`,
      });
    if (o.more) o.more();
  });
}
// le ciel et le sol d'automne
function fondJardin(x0, w, gy) {
  P({
    pts: rect(x0, -700, w, 1800),
    fill: "#cfe6f0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(x0, x0 + w, gy - 200, gy + 20, 5, 60, 220),
    fill: "#c9b46a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 20, gy + 700, 9, 14, 120),
    fill: "#8fae5a",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: 70 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 2 + 1) * W)}" cy="${f1(50 + rnd(i * 5 + 3) * 300)}" rx="24" ry="12" fill="${AUTOMNE[i % 6]}" opacity=".9" transform="rotate(${i * 37} ${f1(rnd(i * 2 + 1) * W)} ${f1(50 + rnd(i * 5 + 3) * 300)})"/>`,
      ).join(""),
  });
}
// des traits de vent qui traversent l'image de gauche à droite, entre t0 et t1
// o : n, x0, w, y0, dy, v (vitesse), layer
function coupDeVent(t0, t1, o = {}) {
  const n = o.n ?? 7,
    x0 = o.x0 ?? -500,
    w = o.w ?? 2900;
  for (let i = 0; i < n; i++)
    P({
      layer: o.layer,
      pts: rrect(0, 0, 360 - (i % 3) * 80, 14, 7, 2),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 - 0.2 && t < t1,
      anim: (t) => {
        const u = modulo((t - t0) * (o.v ?? 1.1) + i / n, 1);
        return {
          x: x0 + w * u,
          y: (o.y0 ?? 120) + i * (o.dy ?? 100) + 30 * Math.sin(u * 9 + i),
          a: 0.8 * Math.sin(Math.PI * u),
        };
      },
    });
}
// ===== Décor J : le jardin en automne =====
{
  const S = set(
    "J",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    G0 = T("g"),
    B0 = T("b"),
    END = SCHED.total,
    tRat = cue("a-1", "ratisse"),
    tTombe = cue("a-1", "tombe"),
    tEncore = cue("a-1", "encore"),
    tPourquoi = cue("a-1", "Pourquoi"),
    tJette = cue("a-1", "jette"),
    tHiver = cue("b-1", "l'hiver"),
    tCoul = cue("d-1", "couleurs"),
    tPq = cue("d-1", "pourquoi"),
    tAvis = cue("v-1", "avis"),
    tFacile = cue("v-2", "Facile"),
    tVentJ = cue("v-2", "vent"),
    tRate = cue("v-3", "Raté"),
    tJette2 = cue("w-5", "jette"),
    tGachis = cue("w-5", "gâchis"),
    tVite = cue("n-1", "Pas"),
    tDonc = cue("n-4", "Donc"),
    tDernier = cue("n-4", "dernier"),
    tSapin = cue("d-3", "sapin"),
    tGarde = cue("d-3", "garde"),
    tFinis = cue("e-1", "finis"),
    tLaisse = cue("e-2", "Laisses-en"),
    tTas = cue("z-1", "tas"),
    tRepas = cue("z-1", "repas"),
    tLit = cue("z-2", "lit"),
    tHerisson = cue("z-2", "hérisson"),
    GY = 880,
    AX = 520, // l'arbre
    NX = 1340, // le nounours
    TX = 960; // le tas de feuilles
  const debut = (t) => t < C.USINE1 + 0.5,
    tombe = (t) => t > C.TOMBE1 - 0.5 && t < C.ETE1 + 0.5,
    gachis = (t) => t > C.GACHIS1 - 0.5 && t < C.VIDE1 + 0.5,
    geste = (t) => t > C.GESTE1 - 0.5 && t < C.CHENE1 + 0.5,
    sapinT = (t) => t > C.SAPIN1 - 0.5 && t < C.AIG1 + 0.5,
    rateau = (t) => t > C.RATEAU1 - 0.5 && t < C.SOL1 + 0.5,
    fin = (t) => t > C.FIN1 - 0.5,
    nu = (t) => t > C.SAPIN1 - 0.5; // l'arbre a perdu ses feuilles
  fondJardin(-800, 3600, GY);
  // le soleil bas, quelques nuages
  lueur(1500, 160, 700, 500, "#fff0b8", { a: 0.6 });
  P({
    pts: oval(1500, 160, 90, 90, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  cloud(300, 150, 200, { drift: 14, wrap: 2400 });
  cloud(1100, 90, 150, { drift: 9, wrap: 2400 });
  // la barrière au fond
  for (let i = 0; i < 26; i++)
    P({
      pts: rect(-760 + i * 130, GY - 260, 70, 250, i, 3),
      fill: "#f3ead8",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
  P({ pts: rect(-800, GY - 190, 3600, 30), fill: "#e6dcc4", stock: "kraft", lift: 3, jmp: 0 });
  // le sapin, toujours vert
  const FXs = 1640;
  P({ pts: rect(FXs - 26, GY - 150, 52, 160), fill: "#7a4f24", stock: "kraft", lift: 3, jmp: 0 });
  for (let k = 0; k < 4; k++)
    P({
      pts: [
        [FXs - 230 + k * 40, GY - 120 - k * 150],
        [FXs, GY - 440 - k * 150],
        [FXs + 230 - k * 40, GY - 120 - k * 150],
      ],
      fill: k % 2 ? "#2f7d4a" : "#3a8f56",
      stock: "roche",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [FXs, GY - 120 - k * 150],
      anim: (t) => ({
        r: 1.5 * Math.sin(t * 1.6 + k),
        s: 1 + 0.08 * wob(t, tSapin + k * 0.05, 4, 6),
      }),
    });
  // ===== l'arbre : le tronc, les branches, le feuillage =====
  P({
    pts: [
      [AX - 70, GY + 10],
      [AX - 50, GY - 330],
      [AX - 190, GY - 520],
      [AX - 150, GY - 540],
      [AX - 20, GY - 420],
      [AX - 10, GY - 640],
      [AX + 30, GY - 640],
      [AX + 30, GY - 420],
      [AX + 170, GY - 560],
      [AX + 206, GY - 536],
      [AX + 60, GY - 330],
      [AX + 80, GY + 10],
    ],
    fill: "#7a4f24",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  // les petites branches, visibles quand l'arbre est nu
  P({
    pts: rect(AX - 300, GY - 760, 600, 300),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    show: nu,
    free: `<path d="M${AX - 170} ${GY - 530}l-110 -110M${AX - 230} ${GY - 590}l-10 -90M${AX + 10} ${GY - 640}l-60 -130M${AX + 10} ${GY - 640}l80 -120M${AX + 188} ${GY - 548}l120 -90M${AX + 250} ${GY - 594}l10 -100M${AX - 20} ${GY - 700}l-70 -40" stroke="#7a4f24" stroke-width="16" stroke-linecap="round" fill="none"/>`,
  });
  const BOULES = [
    [-250, -600, 190, 0],
    [-60, -760, 210, 1],
    [170, -640, 200, 2],
    [-140, -480, 150, 4],
    [90, -470, 150, 5],
    [300, -520, 130, 0],
    [40, -900, 130, 2],
  ];
  BOULES.forEach(([dx, dy, r, c], i) =>
    P({
      pts: blob(AX + dx, GY + dy, r, r * 0.86, 13, i * 3, 0.14),
      smooth: true,
      fill: AUTOMNE[c],
      stock: "coton",
      lift: 6,
      jmp: 0,
      flow: true,
      pivot: [AX, GY - 400],
      show: (t) => !nu(t),
      anim: (t) => ({ r: 1.6 * Math.sin(t * 1.4 + i), x: 6 * Math.sin(t * 1.9 + i * 2) }),
      extra: (w, h) =>
        Array.from(
          { length: 9 },
          (_, k) =>
            `<ellipse cx="${f1(w * (0.2 + 0.6 * rnd(k + i)))}" cy="${f1(h * (0.2 + 0.6 * rnd(k * 3 + i)))}" rx="26" ry="14" fill="${AUTOMNE[(c + k) % 6]}" opacity=".8" transform="rotate(${k * 40})"/>`,
        ).join(""),
    }),
  );
  // quelques dernières feuilles accrochées quand l'arbre est nu
  for (const [dx, dy, c] of [
    [-270, -650, 1],
    [70, -770, 0],
    [300, -640, 2],
  ])
    feuille(AX + dx, GY + dy, {
      s: 0.5,
      fill: AUTOMNE[c],
      rot: 150 + dx * 0.1,
      show: (t) => nu(t) && !fin(t),
      anim: (t) => ({ r: 12 * Math.sin(t * 3 + dx) }),
    });
  // ===== les feuilles qui tombent, sans fin =====
  for (let i = 0; i < 16; i++) {
    const x0 = AX - 320 + rnd(i * 3 + 1) * 700 + (i > 10 ? 500 : 0),
      per = 2.6 + rnd(i) * 1.6,
      ph = rnd(i * 7 + 2),
      fort = i > 9; // la grosse averse de feuilles
    feuille(x0, GY - 560, {
      s: 0.5 + 0.2 * rnd(i + 5),
      fill: AUTOMNE[i % 6],
      lift: 3,
      show: (t) =>
        !nu(t) &&
        (!fort ||
          (debut(t) && t > tPourquoi) ||
          (tombe(t) && t > tPq - 0.3) ||
          gachis(t) ||
          geste(t)),
      anim: (t) => {
        const u = modulo(t / per + ph, 1);
        return {
          y: 600 * u,
          x: 90 * Math.sin(u * 7 + i) + 160 * u * (i % 2 ? 1 : -0.4),
          r: 200 * Math.sin(u * 5 + i),
          a: 1 - E(u, 0.9, 1),
        };
      },
    });
  }
  // ===== le tas de feuilles (il grossit), et le hérisson =====
  const gros = (t) => (rateau(t) || fin(t) ? 1.3 : 1);
  // le hérisson, caché dans le tas
  {
    const HX = TX - 60,
      sort = (t) =>
        E(t, tLit - 0.2, tLit + 0.1) * (1 - 0.55 * E(t, tHerisson + 0.9, tHerisson + 1.5));
    group(
      {
        pivot: [HX, GY - 40],
        show: fin,
        anim: (t) => ({
          y: 150 * (1 - sort(t)) - 190 * sort(t) - 16 * wob(t, tLit + 0.1, 4, 6),
          r: 4 * Math.sin(t * 2.4),
        }),
      },
      () => {
        P({
          pts: starPts(HX, GY - 190, 130, 96, 15, 0.1),
          fill: "#7a5a3a",
          stock: "roche",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: oval(HX + 70, GY - 150, 70, 54, 16),
          smooth: true,
          fill: "#e9cfa6",
          stock: "coton",
          lift: 5,
          jmp: 0,
          over: (w, h) =>
            `<path d="M${w * 0.34} ${h * 0.4}q9 8 18 0M${w * 0.58} ${h * 0.4}q9 8 18 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${w * 0.94}" cy="${h * 0.56}" r="10" fill="${INK}"/><path d="M${w * 0.6} ${h * 0.72}q10 8 20 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
        });
        // son bonnet de nuit
        P({
          pts: [
            [HX + 20, GY - 196],
            [HX + 70, GY - 250],
            [HX + 126, GY - 190],
            [HX + 170, GY - 260],
            [HX + 140, GY - 170],
          ],
          smooth: true,
          fill: "#5a6ab0",
          stock: "coton",
          lift: 6,
          jmp: 0,
        });
      },
    );
    sfx(tLit, "pop", 0.3);
    sfx(tHerisson + 0.3, "baille-chien", 0.3);
  }
  P({
    pts: blob(TX, GY - 90, 300, 130, 14, 4, 0.12),
    smooth: true,
    fill: ORANGE,
    stock: "coton",
    lift: 6,
    jmp: 0,
    flow: true,
    pivot: [TX, GY],
    anim: (t) => ({ s: gros(t), sy: 1 + 0.05 * wob(t, tRat, 5, 8) + 0.06 * wob(t, tTas, 4, 6) }),
    extra: (w, h) =>
      Array.from({ length: 34 }, (_, k) => {
        const cx = f1(w * (0.08 + 0.84 * rnd(k * 3 + 1))),
          cy = f1(h * (0.2 + 0.7 * rnd(k * 5 + 2)));
        return `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="17" fill="${AUTOMNE[k % 6]}" transform="rotate(${k * 47} ${cx} ${cy})"/>`;
      }).join(""),
  });
  // la serviette nouée au tronc : c'est le repas de l'année prochaine
  P({
    pts: [
      [AX - 90, GY - 330],
      [AX + 90, GY - 330],
      [AX + 60, GY - 200],
      [AX, GY - 130],
      [AX - 60, GY - 200],
    ],
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 6,
    jmp: 0,
    tin: tRepas - 0.1,
    from: [0, -80, 10],
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".5"/>`,
  });
  // ===== la souris, sur le tas =====
  souris(TX + 150, GY - 150, {
    s: 0.9,
    bras: (t, d) =>
      debut(t)
        ? kf(t, [
            [tEncore, 14],
            [tEncore + 0.2, 150],
            [tJette, 150],
            [tJette + 0.4, 30],
          ])
        : fin(t)
          ? d > 0
            ? kf(t, [
                [tHerisson, 14],
                [tHerisson + 0.3, 120],
              ])
            : 14
          : sapinT(t)
            ? 150
            : gachis(t)
              ? kf(t, [
                  [tVite - 0.1, 14],
                  [tVite + 0.15, 150],
                ])
              : 14,
    peur: (t) => (debut(t) && t > tEncore && t < tJette + 0.3) || (tombe(t) && t > tVentJ),
    anim: (t) => ({
      y:
        -40 * (gros(t) - 1) * 3 -
        26 * wob(t, tEncore, 4, 6) +
        (sapinT(t) ? -14 * Math.abs(Math.sin((t - C.SAPIN1) * 6)) : 0) -
        40 * wob(t, tVite, 4, 6),
      x: sapinT(t) ? 420 : fin(t) ? 110 : 0,
    }),
  });
  // ===== le nounours et son râteau =====
  const ratisse = (t) =>
    (debut(t) && t < tTombe) || (rateau(t) && t < tLaisse)
      ? Math.sin((t - (debut(t) ? 0 : C.RATEAU1)) * (rateau(t) ? 11 : 7))
      : 0;
  const bras = (t, d) => {
    if (d < 0)
      return debut(t)
        ? 70 + 22 * ratisse(t) - 40 * E(t, tPourquoi, tPourquoi + 0.3)
        : tombe(t)
          ? kf(t, [
              [tCoul, 60],
              [tPq, 60],
              [tPq + 0.3, 140],
              [tAvis, 140],
              [tAvis + 0.3, 60],
            ])
          : gachis(t)
            ? kf(t, [
                [tGachis - 0.1, 60],
                [tGachis + 0.15, 150],
              ])
            : rateau(t)
              ? 70 + 24 * ratisse(t) + 70 * E(t, tLaisse, tLaisse + 0.2)
              : fin(t)
                ? 40
                : 30;
    return debut(t)
      ? kf(t, [
          [tPourquoi, 14],
          [tPourquoi + 0.3, 130],
          [G0, 120],
        ])
      : tombe(t)
        ? kf(t, [
            [tPq, 14],
            [tPq + 0.3, 140],
            [tAvis, 140],
            [tAvis + 0.3, 14],
            [tFacile - 0.1, 14],
            [tFacile + 0.15, 150],
            [tRate, 150],
            [tRate + 0.3, 14],
          ])
        : gachis(t)
          ? kf(t, [
              [tJette2 - 0.1, 14],
              [tJette2 + 0.2, 110],
              [tGachis - 0.1, 110],
              [tGachis + 0.15, 150],
            ])
          : geste(t)
            ? kf(t, [
                [tDonc, 14],
                [tDonc + 0.3, 120],
                [tDernier, 120],
                [tDernier + 0.2, 150],
              ])
            : fin(t)
              ? kf(t, [
                  [tHerisson, 14],
                  [tHerisson + 0.3, 110],
                ])
              : 14;
  };
  nounours(NX, GY + 30, {
    s: 2,
    bras,
    peur: (t) =>
      (debut(t) && t > tEncore + 0.2 && t < tHiver) ||
      (tombe(t) && t > tPq && t < tAvis) ||
      (tombe(t) && t > tRate) ||
      (gachis(t) && t > tGachis) ||
      (rateau(t) && t > tLaisse) ||
      (fin(t) && t > tLit && t < tHerisson + 1),
    anim: (t) => ({
      r: 2 * ratisse(t),
      y:
        -16 * wob(t, tLaisse, 4, 6) -
        30 * wob(t, tFacile, 4, 6) -
        30 * wob(t, tGachis, 4, 6) -
        24 * wob(t, tDernier, 4, 6),
    }),
  });
  // le râteau suit la patte gauche
  group(
    {
      pivot: [NX - 112, GY + 30 - 236],
      show: (t) => !sapinT(t),
      anim: (t) => ({ r: bras(t, -1) - 70 }),
    },
    () => {
      const hx = NX - 112 - 170,
        hy = GY + 30 - 236 + 60; // la patte, quand le bras est à 70°
      P({
        pts: rect(hx - 60, hy - 14, 26, 330),
        fill: "#b0763a",
        stock: "kraft",
        lift: 5,
        jmp: 0,
        rot: 24,
        pivot: [hx, hy],
      });
      P({
        pts: rect(hx - 122, hy + 300, 150, 60),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        rot: 24,
        pivot: [hx, hy],
        extra: (w, h) =>
          Array.from(
            { length: 6 },
            (_, k) =>
              `<rect x="${k * 26 + 12}" y="${h * 0.4}" width="8" height="${h * 0.6}" fill="#f4e4bf"/>`,
          ).join(""),
      });
    },
  );
  // les feuilles qui se posent sur le nounours
  [
    [NX - 20, GY - 450, 0, tEncore - 0.2],
    [NX + 70, GY - 400, 2, tPourquoi],
    [NX - 60, GY - 330, 1, tJette + 0.2],
  ].forEach(([x, y, c, t0], i) =>
    feuille(x, y, {
      s: 0.9,
      fill: AUTOMNE[c],
      rot: 100 + i * 60,
      lift: 6,
      show: (t) => debut(t) && t > t0 - 0.6,
      anim: (t) => ({
        y: -700 * (1 - E(t, t0 - 0.6, t0)) ** 2,
        x: 80 * Math.sin((t - t0) * 6) * (1 - E(t, t0 - 0.6, t0)),
        r: 120 * (1 - E(t, t0 - 0.6, t0)),
      }),
    }),
  );
  for (const t0 of [tEncore - 0.2, tPourquoi, tJette + 0.2]) sfx(t0, "tic", 0.24);
  // la feuille rouge qu'il regarde, puis le « ? »
  feuille(NX - 250, GY - 330, {
    s: 1.1,
    fill: ROUGE,
    rot: 20,
    lift: 7,
    show: (t) => tombe(t) && t < tPq + 0.2,
    anim: (t) => ({ r: 8 * Math.sin(t * 3) }),
  });
  for (const [x, y, ta, tb] of [
    [NX + 250, GY - 620, tPq + 0.1, tAvis + 0.7],
    [NX + 60, GY - 660, tPourquoi + 0.1, G0 + 0.4],
  ])
    P({
      pts: oval(x, y, 60, 60, 16),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: ta,
      tout: tb,
      from: [0, 60, -20],
      anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="86" fill="${INK}">?</text>`,
    });
  // « Laisses-en un peu ! » : une main levée
  P({
    pts: oval(TX - 300, GY - 480, 90, 90, 20),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tLaisse,
    tout: C.SOL1 + 0.5,
    snd: "chime",
    from: [0, 60, -20],
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="#fff">STOP</text>`,
  });
  sfx(0.3, "gratte", 0.3);
  sfx(1.3, "gratte", 0.3);
  sfx(C.RATEAU1 + 0.4, "gratte", 0.3);
  sfx(C.RATEAU1 + 1.3, "gratte", 0.3);
  sfx(tPq - 0.2, "vent", 0.3);
  // « C'est le vent ! » : un coup de vent traverse le jardin… et Max dit non
  coupDeVent(tVentJ - 0.2, C.ETE1 + 0.5, { y0: 200, dy: 90 });
  sfx(tVentJ - 0.3, "vent", 0.4);
  verdict(NX - 330, GY - 560, false, { r: 90, tin: tRate - 0.05, tout: C.ETE1 + 0.5 });
  // le dernier geste : encore un coup de vent, tout léger
  coupDeVent(tDernier - 0.4, C.CHENE1 + 0.5, { y0: 160, dy: 110, n: 5, v: 0.8 });
  sfx(tDernier - 0.4, "vent", 0.3);
  // quel gâchis : un gros point d'exclamation
  P({
    pts: oval(NX + 260, GY - 640, 62, 62, 16),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tGachis,
    tout: C.VIDE1 + 0.5,
    from: [0, 60, -20],
    snd: "pop",
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="88" fill="#fff">!</text>`,
  });
  // ===== la caméra =====
  S.cam = (t) =>
    t < G0 + 0.5
      ? camKeys([
          [0, { x: 1180, y: 600, z: 1.5 }],
          [tTombe, { x: 1160, y: 590, z: 1.56 }, "lin"],
          [tEncore + 0.3, { x: 900, y: 480, z: 1.06 }, "io"],
          [tPourquoi, { x: 900, y: 470, z: 1.1 }, "lin"],
          [tJette + 0.3, { x: 620, y: 360, z: 1.4 }, "io"],
          [G0 + 0.3, { x: 610, y: 350, z: 1.46 }, "lin"],
        ])(t)
      : t < C.USINE1 + 0.5
        ? camKeys([
            [B0 - 0.2, { x: 800, y: 440, z: 1.2 }],
            [tHiver + 0.3, { x: 640, y: 320, z: 1.7 }, "io"],
            [C.USINE1 - 0.15, { x: 560, y: 260, z: 2.4 }, "lin"],
            [C.USINE1 + 0.05, { x: 520, y: 200, z: 5 }, "in"],
          ])(t)
        : t < C.ETE1 + 0.5
          ? camKeys([
              [C.TOMBE1 - 0.2, { x: 1240, y: 520, z: 1.6 }],
              [tCoul + 0.6, { x: 1220, y: 520, z: 1.66 }, "lin"],
              [tPq + 0.2, { x: 940, y: 470, z: 1.06 }, "io"],
              [tFacile - 0.2, { x: 930, y: 460, z: 1.1 }, "lin"],
              [tFacile + 0.2, { x: 1240, y: 500, z: 1.6 }, "io"],
              [tVentJ - 0.2, { x: 1230, y: 500, z: 1.64 }, "lin"],
              [tVentJ + 0.3, { x: 860, y: 440, z: 1.1 }, "io"],
              [C.ETE1 + 0.3, { x: 840, y: 430, z: 1.16 }, "lin"],
            ])(t)
          : t < C.VIDE1 + 0.5
            ? camKeys([
                [C.GACHIS1 - 0.2, { x: 1000, y: 520, z: 1.2 }],
                [tGachis - 0.2, { x: 1010, y: 520, z: 1.26 }, "lin"],
                [tGachis + 0.2, { x: 1260, y: 500, z: 1.7 }, "io"],
                [tVite, { x: 1260, y: 500, z: 1.74 }, "lin"],
                [tVite + 0.3, { x: 1120, y: 620, z: 1.9 }, "io"],
                [C.VIDE1 + 0.3, { x: 1110, y: 620, z: 1.96 }, "lin"],
              ])(t)
            : t < C.CHENE1 + 0.5
              ? camKeys([
                  [C.GESTE1 - 0.2, { x: 1200, y: 520, z: 1.5 }],
                  [tDernier - 0.3, { x: 1180, y: 520, z: 1.56 }, "lin"],
                  [tDernier + 0.3, { x: 820, y: 440, z: 1.12 }, "io"],
                  [C.CHENE1 + 0.3, { x: 800, y: 430, z: 1.18 }, "lin"],
                ])(t)
              : t < C.AIG1 + 0.5
                ? camKeys([
                    [C.SAPIN1 - 0.2, { x: 1100, y: 480, z: 1.06 }],
                    [tSapin + 0.2, { x: 1480, y: 440, z: 1.5 }, "io"],
                    [tGarde + 0.5, { x: 1500, y: 420, z: 1.6 }, "lin"],
                    [C.AIG1 - 0.15, { x: 1600, y: 380, z: 2.2 }, "lin"],
                    [C.AIG1 + 0.05, { x: FXs, y: 300, z: 5 }, "in"],
                  ])(t)
                : t < C.SOL1 + 0.5
                  ? camKeys([
                      [C.RATEAU1 - 0.2, { x: 1160, y: 600, z: 1.4 }],
                      [tLaisse - 0.1, { x: 1140, y: 600, z: 1.5 }, "lin"],
                      [tLaisse + 0.2, { x: 1040, y: 560, z: 1.3 }, "out"],
                      [C.SOL1 - 0.2, { x: 1000, y: 640, z: 1.6 }, "lin"],
                      [C.SOL1 + 0.05, { x: TX, y: GY - 40, z: 4 }, "in"],
                    ])(t)
                  : camKeys([
                      [C.FIN1 - 0.2, { x: 960, y: 640, z: 1.7 }],
                      [tRepas, { x: 960, y: 620, z: 1.6 }, "lin"],
                      [tRepas + 0.6, { x: 900, y: 460, z: 1.06 }, "io"],
                      [tLit - 0.3, { x: 900, y: 450, z: 1.1 }, "lin"],
                      [tLit + 0.2, { x: 960, y: 640, z: 1.9 }, "io"],
                      [tHerisson + 1.2, { x: 960, y: 640, z: 2.0 }, "lin"],
                      [END + 1, { x: 1000, y: 520, z: 1.2 }, "io"],
                    ])(t);
  S.ones = (t) => t < tTombe || (t > C.RATEAU1 && t < tLaisse + 0.4);
}

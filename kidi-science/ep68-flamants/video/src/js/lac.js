/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 68 : pourquoi les flamants roses sont roses ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  NIDS: T("b"), // les nids de boue : le poussin gris
  IDEES: cue("b-7", "coup") - 0.35, // ce que Zoé imagine : un coup de soleil
  TIMIDE: cue("b-7", "Alors") - 0.25, // … ou un flamant timide
  REPAS: cue("b-3", "repas") - 0.4, // retour au nid : « son repas ! »
  ALGUE1: cue("b-3", "Dans") - 0.3, // sous l'eau : les algues minuscules
  BEC1: cue("c-1", "plonge") - 1.0, // le bec à l'envers : il filtre
  PASSOIRE: cue("c-4", "mange") - 0.55, // la cuisine : la passoire
  LAMELLES: cue("c-5", "Presque") - 0.2, // le bord du bec de très près : un peigne
  POMPE: cue("c-5", "langue") - 0.45, // dans le bec : la langue fait la pompe
  PLUME1: T("p"), // les plumes : le gris devient rose
  LAIT: T("f"), // le nid : le lait rouge
  DIETE: T("d"), // les plumes : sans crevettes, elles repoussent blanches
  ZOO1: cue("d-2", "zoo") - 0.5, // le zoo
  PARADE: cue("m-2", "Oui") - 0.25, // la parade au coucher du soleil
  CAROTTE1: T("e"), // le lac : les carottes
  REVE: cue("e-1", "rose") - 0.35, // le rêve : un nounours rose
  PLUMES2: cue("e-2", "Toi") - 0.2, // retour au lac : pas de plumes
  SAUMON: cue("e-4", "saumon") - 0.55, // l'assiette, puis la mer : le saumon
  FIN: T("z"), // retour au lac
};
// ===== pièces communes à l'épisode =====
const ROSE = "#f47a9c",
  ROSEF = "#e0577f",
  GRISP = "#b8b2ac",
  PALE = "#f9e3e7",
  CAROT = "#f08a24";
// un point d'interrogation sur sa pastille jaune
const pointInt = (x, y, o = {}) =>
  P({
    pts: oval(x, y, 64, 64, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    ...o,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 31}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="90" fill="${INK}">?</text>`,
  });
// un flamant ; (x, y) = ses pieds. o : s, d (1 = regarde à droite), fill, aile, cou(t) (angle du cou, 110 = le bec dans l'eau), plie, anim, show, layer
function flamant(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    fill = o.fill || ROSE,
    aile = o.aile || ROSEF,
    patte = o.patte || "#e9909c",
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    b = { layer: o.layer, jmp: 0, res: o.res };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: strip([q(-14, -250), q(-18, -120), q(-10, 0)], 13 * s),
      fill: patte,
      stock: "sugar",
      lift: 2,
    });
    P({
      ...b,
      pts: strip(
        o.plie ? [q(20, -250), q(78, -196), q(14, -168)] : [q(20, -250), q(24, -120), q(18, 0)],
        13 * s,
      ),
      fill: patte,
      stock: "sugar",
      lift: 2,
    });
    P({
      ...b,
      pts: oval(...q(-18, -122), 13 * s, 13 * s, 10),
      smooth: true,
      fill: patte,
      stock: "sugar",
      lift: 2,
    });
    // la queue
    P({
      ...b,
      pts: [q(-80, -340), q(-190, -262), q(-70, -256)],
      fill: aile,
      stock: "coton",
      lift: 3,
    });
    // le cou et la tête
    group(
      {
        pivot: q(64, -312),
        flow: true,
        anim: (t) => ({ r: (o.cou ? o.cou(t) : 3 * Math.sin(t * 1.3 + x)) * d }),
      },
      () => {
        P({
          ...b,
          pts: strip(
            [q(56, -300), q(124, -384), q(96, -480), q(70, -570), q(108, -636)],
            36 * s,
            24 * s,
          ),
          smooth: true,
          fill,
          stock: "coton",
          lift: 3,
        });
        // le bec : courbé vers le bas, le bout noir
        P({
          ...b,
          pts: [q(128, -676), q(204, -666), q(236, -620), q(216, -580), q(196, -616), q(140, -634)],
          smooth: true,
          fill: "#fdeef0",
          stock: "sugar",
          lift: 3,
          extra: (w, h) =>
            d > 0
              ? `<path d="M${w * 0.6} 0L${w} 0V${h}H${w * 0.5}Z" fill="${INK}"/>`
              : `<path d="M${w * 0.4} 0L0 0V${h}H${w * 0.5}Z" fill="${INK}"/>`,
        });
        P({
          ...b,
          pts: oval(...q(122, -650), 38 * s, 34 * s, 16),
          smooth: true,
          fill,
          stock: "coton",
          lift: 4,
          over: (w, h) =>
            `<circle cx="${w * (d > 0 ? 0.6 : 0.4)}" cy="${h * 0.42}" r="${8 * s}" fill="#fff"/><circle cx="${w * (d > 0 ? 0.63 : 0.37)}" cy="${h * 0.42}" r="${4.4 * s}" fill="${INK}"/>`,
        });
      },
    );
    // le corps et l'aile
    P({
      ...b,
      pts: oval(...q(0, -300), 124 * s, 80 * s, 22),
      smooth: true,
      fill,
      stock: "coton",
      lift: 5,
    });
    P({
      ...b,
      pts: oval(...q(-24, -308), 84 * s, 46 * s, 18),
      smooth: true,
      fill: aile,
      stock: "coton",
      lift: 3,
      over: (w, h) =>
        `<path d="M${w * 0.2} ${h * 0.5}q${w * 0.3} ${h * 0.3} ${w * 0.6} 0M${w * 0.3} ${h * 0.3}q${w * 0.2} ${h * 0.24} ${w * 0.4} 0" stroke="#000" stroke-opacity=".16" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
    });
    if (o.more) o.more(q, b);
  });
}
// un poussin de flamant : gris, tout en duvet, le bec droit ; (x, y) = ses pieds.
// o : s, d, tete(t) (angle de la tête), bec(t) (0..1 : le bec s'ouvre), ailes(t) (0..1 : il bat des ailes), anim, show, layer, fill
function poussin(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    b = { layer: o.layer, jmp: 0 },
    gris = o.fill || "#c4beb8",
    clair = o.fill2 || "#e6e2dc";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // les pattes : épaisses, avec un gros genou et un pied palmé
    for (const e of [-1, 1]) {
      P({
        ...b,
        pts: strip([q(e * 24, -78), q(e * 28, -4)], 15 * s),
        fill: "#8f8782",
        stock: "sugar",
        lift: 2,
      });
      P({
        ...b,
        pts: oval(...q(e * 26, -44), 12 * s, 12 * s, 10),
        smooth: true,
        fill: "#8f8782",
        stock: "sugar",
        lift: 2,
      });
      P({
        ...b,
        pts: [q(e * 28 - 26, 0), q(e * 28, -18), q(e * 28 + 34, 0)],
        fill: "#8f8782",
        stock: "sugar",
        lift: 2,
      });
    }
    // la queue en houppette
    P({
      ...b,
      pts: starPts(...q(-84, -120), 34 * s, 16 * s, 6, 0.5),
      smooth: true,
      fill: gris,
      stock: "coton",
      lift: 3,
    });
    // le corps : une boule de duvet, au bord ébouriffé
    P({
      ...b,
      pts: starPts(...q(0, -122), 96 * s, 84 * s, 15, 0.2),
      smooth: true,
      fill: gris,
      stock: "coton",
      lift: 4,
      over: (w, h) =>
        `<ellipse cx="${w * (d > 0 ? 0.56 : 0.44)}" cy="${h * 0.62}" rx="${w * 0.26}" ry="${h * 0.24}" fill="${clair}"/>`,
    });
    // les deux petites ailes
    for (const e of [-1, 1])
      P({
        ...b,
        pts: [q(e * 60, -150), q(e * 118, -128), q(e * 100, -86), q(e * 58, -104)],
        smooth: true,
        fill: "#aaa39d",
        stock: "coton",
        lift: e > 0 ? 5 : 2,
        pivot: q(e * 60, -140),
        flow: true,
        anim: (t) => ({
          r:
            e *
            d *
            (8 * Math.sin(t * 2.2 + e) -
              50 * (o.ailes ? o.ailes(t) : 0) * Math.abs(Math.sin(t * 16))),
        }),
      });
    // la tête, le bec droit, les yeux
    group(
      {
        pivot: q(30, -180),
        flow: true,
        anim: (t) => ({ r: d * (o.tete ? o.tete(t) : 4 * Math.sin(t * 2)) }),
      },
      () => {
        // la moitié du bas, qui s'ouvre
        P({
          ...b,
          pts: [q(92, -224), q(160, -216), q(94, -204)],
          fill: "#7d7570",
          stock: "sugar",
          lift: 2,
          pivot: q(92, -214),
          flow: true,
          anim: (t) => ({ r: d * 26 * (o.bec ? o.bec(t) : 0) }),
        });
        P({
          ...b,
          pts: [q(88, -244), q(166, -226), q(92, -218)],
          fill: "#9a918b",
          stock: "sugar",
          lift: 3,
          extra: (w, h) =>
            d > 0
              ? `<rect x="${w * 0.72}" width="${w * 0.3}" height="${h}" fill="${INK}"/>`
              : `<rect width="${w * 0.28}" height="${h}" fill="${INK}"/>`,
        });
        P({
          ...b,
          pts: starPts(...q(54, -232), 60 * s, 52 * s, 12, 0.3),
          smooth: true,
          fill: clair,
          stock: "coton",
          lift: 4,
          over: (w, h) => {
            const ex = w * (d > 0 ? 0.62 : 0.38);
            return `<circle cx="${ex}" cy="${h * 0.44}" r="${11 * s}" fill="${INK}"/><circle cx="${ex + 4 * s}" cy="${h * 0.41}" r="${4 * s}" fill="#fff"/><ellipse cx="${ex - d * 20 * s}" cy="${h * 0.62}" rx="${11 * s}" ry="${7 * s}" fill="#f0a8a8" opacity=".6"/>`;
          },
        });
        // la houppette sur la tête
        P({
          ...b,
          pts: [q(30, -280), q(44, -318), q(58, -284), q(70, -312), q(76, -276)],
          smooth: true,
          fill: clair,
          stock: "coton",
          lift: 3,
        });
      },
    );
  });
}
// une plume en amande, la pointe en haut ; (cx, cy) = son milieu
function plumePts(cx, cy, s = 1, rot = 0) {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    pts.push([cx + Math.sin(u * Math.PI) ** 0.8 * 40 * s, cy + 80 * s - u * 160 * s]);
  }
  for (let i = 1; i < 10; i++) {
    const u = 1 - i / 10;
    pts.push([cx - Math.sin(u * Math.PI) ** 0.8 * 40 * s, cy + 80 * s - u * 160 * s]);
  }
  return rot ? tourne(pts, cx, cy, rot) : pts;
}
// une carotte ; (x, y) = son milieu, la pointe en bas
const carotte = (x, y, o = {}) =>
  P({
    jmp: 0,
    flow: true,
    snd: false,
    ...o,
    pts: [
      [x - 26 * (o.s ?? 1), y - 70 * (o.s ?? 1)],
      [x + 26 * (o.s ?? 1), y - 70 * (o.s ?? 1)],
      [x + 14 * (o.s ?? 1), y + 20 * (o.s ?? 1)],
      [x, y + 84 * (o.s ?? 1)],
      [x - 14 * (o.s ?? 1), y + 20 * (o.s ?? 1)],
    ],
    fill: CAROT,
    stock: "coton",
    lift: o.lift ?? 4,
    pivot: o.pivot || [x, y],
    free: `<path d="M${x} ${y - 66 * (o.s ?? 1)}l-18 -44M${x} ${y - 66 * (o.s ?? 1)}v-52M${x} ${y - 66 * (o.s ?? 1)}l18 -44" stroke="#5f9a4c" stroke-width="11" stroke-linecap="round" fill="none"/>`,
    over: (w, h) =>
      `<path d="M${w * 0.3} ${h * 0.3}h${w * 0.3}M${w * 0.4} ${h * 0.46}h${w * 0.26}M${w * 0.36} ${h * 0.62}h${w * 0.2}" stroke="#000" stroke-opacity=".2" stroke-width="4" stroke-linecap="round"/>`,
  });
// le ciel, les montagnes, l'eau et la rive d'un lac salé ; la zone va de x0 à x0 + w
function fondLac(x0, w, gy, o = {}) {
  P({
    pts: rect(x0, -700, w, 1500),
    fill: o.ciel || "#fde6d2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(x0, x0 + w, 250, 520, 3, 90, 300),
    fill: "#d9b3cf",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, 330, 520, 8, 50, 220),
    fill: "#c79abf",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(x0, 450, w, gy - 380),
    fill: o.eau || "#8fd3d6",
    stock: "coton",
    lift: 1,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: 40 },
        (_, i) =>
          `<rect x="${f1(rnd(i * 2 + 1) * W)}" y="${f1(20 + rnd(i * 5 + 3) * (H - 60))}" width="${60 + (i % 4) * 40}" height="6" rx="3" fill="${i % 3 ? "#fff" : "#f7b6c8"}" opacity=".55"/>`,
      ).join(""),
  });
  // la troupe, tout au loin : une ligne de petits flamants
  if (o.troupe !== false)
    for (let i = 0; i < Math.round(w / 130); i++) {
      const fx = x0 + 60 + i * 130 + 70 * rnd(i * 3.7),
        fy = 492 + 26 * rnd(i * 5.3),
        k = 0.8 + 0.5 * rnd(i * 2.1);
      P({ pts: rect(fx - 2, fy, 4, 34 * k), fill: "#e9909c", stock: "none", lift: 0, jmp: 0 });
      P({
        pts: strip(
          [
            [fx + 8 * k, fy - 4],
            [fx + 16 * k, fy - 30 * k],
            [fx + 10 * k, fy - 48 * k],
          ],
          5 * k,
        ),
        fill: o.troupe || "#f47a9c",
        stock: "none",
        lift: 0,
        jmp: 0,
        pivot: [fx + 8 * k, fy],
        flow: true,
        anim: (t) => ({ r: 6 * Math.sin(t * 1.5 + i) }),
      });
      P({
        pts: oval(fx, fy, 15 * k, 9 * k, 10),
        smooth: true,
        fill: o.troupe || "#f47a9c",
        stock: "none",
        lift: 0,
        jmp: 0,
      });
    }
  P({
    pts: band(x0, x0 + w, gy - 40, gy + 700, 9, 14, 140),
    fill: o.rive || "#ecdcbc",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: 26 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 2 + 1) * W)}" cy="${f1(70 + rnd(i * 5 + 3) * 260)}" rx="${40 + (i % 4) * 16}" ry="${12 + (i % 3) * 4}" fill="#fff" opacity=".8"/>`,
      ).join(""),
  });
}
// ===== Décor L : le lac salé (zone 1), les nids (zone 2), le zoo (zone 3) =====
{
  const S = set(
    "L",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    B0 = T("b"),
    GY = 880,
    NX = 1440,
    tRegarde = cue("a-1", "Regarde"),
    tBonbon = cue("a-1", "bonbon"),
    tNe = cue("a-1", "né"),
    tPas = cue("b-1", "Pas"),
    tGris = cue("b-1", "gris"),
    tBoule = cue("b-1", "boule"),
    tGris2 = cue("b-2", "Gris"),
    tPeint = cue("b-2", "peint"),
    tRepas = cue("b-3", "repas"),
    tAjoute = cue("d-2", "ajoute"),
    tColorant = cue("d-2", "colorant"),
    tMoi = cue("d-3", "moi"),
    tPlein = cue("d-3", "plein"),
    tOrange = cue("d-3", "orange"),
    tUnPeu = cue("d-4", "peu"),
    tVraiment = cue("d-4", "vraiment"),
    tPeau = cue("d-4", "peau"),
    tMains = cue("d-4", "mains"),
    tNez = cue("d-4", "nez"),
    tMal = cue("d-4", "mal"),
    tRepart = cue("d-4", "repart"),
    tGenial = cue("e-1", "Génial"),
    tCrev = cue("e-1", "crevettes"),
    tRose = cue("e-1", "rose"),
    tRate = cue("e-2", "Raté"),
    tPlumes = cue("e-2", "plumes"),
    tBon = cue("z-1", "Bon"),
    tCar = cue("z-1", "carottes"),
    tOr2 = cue("z-1", "Orange"),
    tDemain = cue("z-2", "Demain"),
    tNez2 = cue("z-2", "nez"),
    tBonhomme = cue("z-2", "bonhomme"),
    E1 = T("e"),
    Z1 = T("z");
  const debut = (t) => t < B0 + 0.5,
    carot = (t) => t > C.CAROTTE1 - 0.5;
  // ---------- zone 1 : le lac ----------
  fondLac(-900, 3300, GY);
  lueur(400, 200, 800, 520, "#fff0c8", { a: 0.7 });
  P({
    pts: oval(400, 210, 100, 100, 22),
    smooth: true,
    fill: "#ffc070",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  cloud(1200, 130, 190, { drift: 10, wrap: 2600, fill: "#fff5ee" });
  cloud(-200, 200, 150, { drift: 7, wrap: 2600, fill: "#fff5ee" });
  // les flamants du fond
  flamant(-60, 640, { s: 0.42, d: 1, cou: (t) => 112 + 6 * Math.sin(t * 2.2) });
  flamant(190, 700, { s: 0.5, d: -1, plie: true });
  flamant(980, 650, { s: 0.44, d: -1, cou: (t) => 112 + 6 * Math.sin(t * 2 + 1) });
  flamant(1180, 690, { s: 0.5, d: 1, plie: true });
  flamant(1900, 660, { s: 0.46, d: -1 });
  flamant(2150, 700, { s: 0.5, d: 1, cou: (t) => 112 + 6 * Math.sin(t * 2.4 + 2) });
  // le flamant vedette : il prend la pose
  flamant(640, 850, {
    s: 0.98,
    plie: true,
    cou: (t) =>
      4 * Math.sin(t * 1.4) -
      14 * wob(t, tBonbon, 3, 5) +
      20 * E(t, tPlumes - 0.2, tPlumes + 0.2) * (1 - E(t, Z1, Z1 + 0.4)),
    anim: (t) => ({ y: -22 * wob(t, tRegarde + 0.2, 4, 6) }),
  });
  for (const [x, w] of [
    [640, 150],
    [190, 80],
    [1180, 80],
  ])
    P({
      pts: oval(x, x === 640 ? 852 : 702, w, w * 0.16, 16),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.5,
      stock: "none",
      lift: 0,
      jmp: 0,
    });
  // les roseaux
  for (let i = 0; i < 9; i++) {
    const rx = i < 5 ? -120 + i * 52 : 1820 + (i - 5) * 56;
    P({
      pts: strip(
        [
          [rx, GY + 60],
          [rx + 10, GY - 150],
          [rx + 34, GY - 330 - (i % 3) * 50],
        ],
        26,
        5,
      ),
      smooth: true,
      fill: i % 2 ? "#7fae5a" : "#5f9a4c",
      stock: "roche",
      lift: 3,
      jmp: 0,
      flow: true,
      pivot: [rx, GY + 60],
      anim: (t) => ({ r: 3 * Math.sin(t * 1.2 + i) }),
    });
  }
  // ----- les carottes (à partir de la question de Zoé) -----
  const TASX = 1010,
    bouche = [NX, GY + 30 - 316];
  for (let i = 0; i < 9; i++)
    carotte(TASX - 110 + (i % 5) * 52 + (i > 4 ? 26 : 0), GY + 40 - (i > 4 ? 44 : 0), {
      s: 0.9,
      rot: 90 + (i % 3) * 14 - 14,
      tin: C.CAROTTE1 + 0.25 + i * 0.05,
      from: [0, -300, 40],
      lift: 3,
      show: carot,
    });
  // les carottes que le nounours avale, une par une
  const MANGE = [
    tPlein,
    tPlein + 0.45,
    tOrange,
    tVraiment,
    tVraiment + 0.5,
    tPeau - 0.5,
    tCar,
    tCar + 0.5,
    tOr2,
  ];
  MANGE.forEach((tm, i) => {
    carotte(0, 0, {
      s: 0.8,
      lift: 6,
      show: (t) => t > tm - 0.45 && t < tm + 0.12,
      anim: (t) => {
        const u = E(t, tm - 0.45, tm);
        return {
          x: lerp(TASX, bouche[0], u),
          y: lerp(GY - 20, bouche[1], u) - 260 * Math.sin(Math.PI * u),
          r: 90 + 300 * u,
          s: 1 - 0.5 * E(t, tm, tm + 0.12),
        };
      },
    });
    sfx(tm, "pop", 0.26);
  });
  // l'assiette de crevettes
  group(
    {
      pivot: [TASX - 330, GY + 30],
      show: (t) => t > tCrev - 0.4 && t < Z1 + 0.3,
      flow: true,
      anim: (t) => ({ y: 400 * (1 - E(t, tCrev - 0.4, tCrev)) + 500 * E(t, Z1 - 0.2, Z1 + 0.3) }),
    },
    () => {
      P({
        pts: oval(TASX - 330, GY + 30, 150, 40, 20),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      for (let i = 0; i < 5; i++)
        P({
          pts: strip(
            [
              [TASX - 420 + i * 44, GY + 20],
              [TASX - 404 + i * 44, GY - 14],
              [TASX - 376 + i * 44, GY - 8],
              [TASX - 372 + i * 44, GY + 16],
            ],
            20,
            8,
          ),
          smooth: true,
          fill: "#f6a08a",
          stock: "coton",
          lift: 3,
          jmp: 0,
        });
    },
  );
  sfx(tCrev - 0.1, "pop", 0.3);
  // ----- la souris et le nounours -----
  const bras = (t, d) =>
    debut(t)
      ? d < 0
        ? kf(t, [
            [tRegarde - 0.2, 10],
            [tRegarde + 0.1, 120],
            [tNe, 120],
            [tNe + 0.4, 20],
          ])
        : 12
      : carot(t)
        ? d < 0
          ? 30 +
            60 * E(t, tMains - 0.2, tMains + 0.1) * (1 - E(t, tMal, tMal + 0.4)) +
            70 * E(t, tRose - 0.1, tRose + 0.1) * (1 - E(t, tRate, tRate + 0.3))
          : 20 +
            60 * E(t, tMains - 0.2, tMains + 0.1) * (1 - E(t, tMal, tMal + 0.4)) +
            70 * E(t, tRose - 0.1, tRose + 0.1) * (1 - E(t, tRate, tRate + 0.3))
        : 12;
  souris(NX + 250, GY + 40, {
    s: 0.9,
    bras: (t, d) => (t > tNez2 - 0.5 && d < 0 ? 150 : 14 + 10 * Math.sin(t * 2)),
    peur: (t) => (t > tOrange - 0.2 && t < tUnPeu + 0.6) || (t > tNez - 0.2 && t < tMal),
    anim: (t) => ({
      y:
        -30 * wob(t, tNez, 4, 6) -
        30 *
          Math.abs(Math.sin((t - tNez2) * 6)) *
          E(t, tNez2, tNez2 + 0.1) *
          (1 - E(t, tNez2 + 1, tNez2 + 1.2)),
    }),
  });
  nounours(NX, GY + 30, {
    s: 2,
    bras,
    peur: (t) =>
      (debut(t) && t > tBonbon - 0.1 && t < tNe) || (t > tRate - 0.1 && t < tPlumes + 0.6),
    anim: (t) => ({
      y:
        -14 * Math.abs(Math.sin(t * 9)) * (MANGE.some((tm) => t > tm && t < tm + 0.5) ? 1 : 0) -
        18 * wob(t, tGenial, 4, 6),
      r: 2 * Math.sin(t * 1.1),
    }),
  });
  // la peau qui devient un peu orange : le nez et les mains (puis ça repart)
  const teint = (t) =>
    t < E1
      ? E(t, tPeau - 0.2, tNez + 0.3) * (1 - E(t, tRepart, tRepart + 1.4))
      : E(t, tOr2, tOr2 + 0.8);
  P({
    pts: oval(NX, GY + 30 - 322, 56, 42, 16),
    smooth: true,
    fill: CAROT,
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    blend: "multiply",
    show: (t) => carot(t) && teint(t) > 0.01,
    anim: (t) => ({
      a: 0.85 * teint(t),
      y: -14 * Math.abs(Math.sin(t * 9)) * (MANGE.some((tm) => t > tm && t < tm + 0.5) ? 1 : 0),
    }),
  });
  for (const d of [-1, 1])
    group(
      {
        pivot: [NX + d * 112, GY + 30 - 236],
        flow: true,
        show: (t) => carot(t) && teint(t) > 0.01,
        anim: (t) => ({ r: -d * bras(t, d), a: 0.85 * teint(t) }),
      },
      () => {
        P({
          pts: oval(NX + d * 124, GY + 30 - 120, 30, 36, 14),
          smooth: true,
          fill: CAROT,
          stock: "none",
          lift: 0,
          jmp: 0,
          blend: "multiply",
        });
      },
    );
  // la carotte collée sur le nez : un nez de bonhomme de neige
  carotte(NX, GY + 30 - 322, {
    s: 0.9,
    lift: 8,
    rot: -100,
    pivot: [NX, GY + 30 - 322 - 60],
    show: (t) => t > tNez2 - 0.25,
    anim: (t) => ({
      x: 24,
      y: 60 + -300 * (1 - E(t, tNez2 - 0.25, tNez2)),
      s: 1 + 0.3 * wob(t, tNez2, 5, 7),
      r: 6 * Math.sin(t * 3),
    }),
  });
  sfx(tNez2, "boing", 0.4);
  // le « ? » de Zoé, au début
  P({
    pts: oval(900, 260, 66, 66, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tNe - 0.1,
    tout: T("g") - 0.1,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 32}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="94" fill="${INK}">?</text>`,
  });
  // la plume rose qui tombe sur la tête du nounours
  P({
    pts: plumePts(0, 0, 1.3),
    smooth: true,
    fill: ROSE,
    stock: "coton",
    lift: 8,
    jmp: 0,
    flow: true,
    show: (t) => t > tPlumes - 0.3 && t < Z1 + 0.4,
    anim: (t) => {
      const u = E(t, tPlumes - 0.3, tPlumes + 1.0);
      return {
        x: NX - 30 + 120 * Math.sin(u * 7) * (1 - u),
        y: lerp(GY - 900, GY + 30 - 450, u),
        r: 40 * Math.sin(u * 9) * (1 - u) + 70,
        a: 1 - E(t, Z1, Z1 + 0.4),
      };
    },
    over: (w, h) =>
      `<path d="M${w / 2} ${h * 0.04}V${h * 0.96}" stroke="#fff" stroke-opacity=".7" stroke-width="5"/>`,
  });
  // ---------- zone 2 : les nids de boue ----------
  const X2 = 3000;
  fondLac(X2 - 500, 2900, GY, { rive: "#d9cbb2" });
  lueur(X2 + 400, 200, 800, 520, "#fff0c8", { a: 0.7 });
  cloud(X2 + 1300, 150, 190, { drift: 10, wrap: 2600, fill: "#fff5ee" });
  flamant(X2 + 150, 690, { s: 0.5, d: 1, plie: true });
  flamant(X2 + 1750, 670, { s: 0.46, d: -1 });
  // un nid : un petit volcan de boue
  const nid = (x, y, s) =>
    P({
      pts: [
        [x - 190 * s, y],
        [x - 110 * s, y - 150 * s],
        [x - 60 * s, y - 130 * s],
        [x + 60 * s, y - 130 * s],
        [x + 110 * s, y - 150 * s],
        [x + 190 * s, y],
      ],
      fill: "#b59f80",
      stock: "roche",
      lift: 4,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".25"/>`,
    });
  nid(X2 + 330, GY - 40, 0.7);
  nid(X2 + 1560, GY - 30, 0.7);
  poussin(X2 + 330, GY - 130, { s: 0.6, tete: (t) => 6 * Math.sin(t * 2.4) });
  // le parent : il regarde son poussin
  flamant(X2 + 1420, GY + 40, {
    s: 1.0,
    d: -1,
    cou: (t) => 20 + 4 * Math.sin(t * 1.3) + 10 * wob(t, tGris2, 3, 5),
  });
  nid(X2 + 860, GY + 60, 1.1);
  // le poussin vedette
  poussin(X2 + 860, GY - 78, {
    s: 1.25,
    tete: (t) => 5 * Math.sin(t * 2) + 16 * wob(t, tPeint, 3, 5),
    anim: (t) => ({
      y:
        -40 * wob(t, tGris, 4, 6) -
        26 * Math.abs(Math.sin((t - tRepas) * 7)) * E(t, tRepas, tRepas + 0.1),
    }),
  });
  // qui l'a peint ? le pot de peinture rose et le pinceau
  group(
    {
      pivot: [X2 + 420, GY + 120],
      flow: true,
      show: (t) => t > tPeint - 0.4,
      anim: (t) => ({
        y: 500 * (1 - E(t, tPeint - 0.4, tPeint - 0.1)) - 30 * wob(t, tPeint - 0.1, 5, 7),
      }),
    },
    () => {
      P({
        pts: [
          [X2 + 300, GY - 60],
          [X2 + 540, GY - 60],
          [X2 + 520, GY + 130],
          [X2 + 320, GY + 130],
        ],
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<rect x="0" y="0" width="${w}" height="30" fill="${ROSE}"/><rect x="${w * 0.14}" y="${h * 0.36}" width="${w * 0.72}" height="70" fill="#fbf8f0"/><text x="${w / 2}" y="${h * 0.36 + 52}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${ROSEF}">ROSE</text>`,
      });
      P({
        pts: [
          [X2 + 470, GY - 70],
          [X2 + 620, GY - 250],
          [X2 + 640, GY - 234],
          [X2 + 492, GY - 54],
        ],
        fill: "#b0763a",
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(X2 + 650, GY - 262, 34, 30, 12),
        smooth: true,
        fill: ROSE,
        stock: "coton",
        lift: 5,
        jmp: 0,
      });
    },
  );
  sfx(tPeint - 0.1, "pop", 0.3);
  P({
    pts: oval(X2 + 1040, GY - 420, 62, 62, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tPeint,
    tout: tRepas - 0.1,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="88" fill="${INK}">?</text>`,
  });
  S.cam = camKeys([
    [0, { x: 760, y: 560, z: 1.5 }],
    [tRegarde, { x: 780, y: 560, z: 1.46 }, "lin"],
    [tRegarde + 0.5, { x: 960, y: 540, z: 1.0 }, "io"],
    [tBonbon, { x: 960, y: 540, z: 1.03 }, "lin"],
    [tBonbon + 0.4, { x: 700, y: 420, z: 1.5 }, "io"],
    [tNe - 0.2, { x: 710, y: 420, z: 1.56 }, "lin"],
    [tNe + 0.3, { x: 1000, y: 520, z: 1.1 }, "io"],
    [T("g") + 0.3, { x: 1010, y: 520, z: 1.14 }, "lin"],
    // les nids
    [B0 - 0.2, { x: X2 + 1100, y: 460, z: 1.3 }, "hold"],
    [tGris - 0.3, { x: X2 + 1080, y: 470, z: 1.34 }, "lin"],
    [tGris + 0.2, { x: X2 + 900, y: 640, z: 1.7 }, "io"],
    [tGris2 - 0.2, { x: X2 + 910, y: 640, z: 1.76 }, "lin"],
    [tGris2 + 0.3, { x: X2 + 960, y: 540, z: 1.0 }, "io"],
    [tPeint, { x: X2 + 960, y: 540, z: 1.04 }, "lin"],
    [tPeint + 0.4, { x: X2 + 700, y: 660, z: 1.4 }, "io"],
    [tRepas - 0.2, { x: X2 + 710, y: 660, z: 1.44 }, "lin"],
    [tRepas + 0.2, { x: X2 + 900, y: 620, z: 1.8 }, "io"],
    [C.ALGUE1 + 0.3, { x: X2 + 900, y: 620, z: 1.9 }, "lin"],
    // le lac : les carottes
    [C.CAROTTE1 - 0.2, { x: 1200, y: 600, z: 1.3 }, "hold"],
    [tPlein, { x: 1210, y: 600, z: 1.34 }, "lin"],
    [tOrange, { x: 1300, y: 560, z: 1.5 }, "io"],
    [tUnPeu, { x: 1300, y: 556, z: 1.54 }, "lin"],
    [tVraiment, { x: 1180, y: 600, z: 1.2 }, "io"],
    [tPeau - 0.2, { x: 1190, y: 600, z: 1.24 }, "lin"],
    [tPeau + 0.4, { x: NX, y: 600, z: 1.7 }, "io"],
    [tMal, { x: NX, y: 596, z: 1.76 }, "lin"],
    [tMal + 0.5, { x: 1200, y: 560, z: 1.15 }, "io"],
    [E1, { x: 1190, y: 560, z: 1.2 }, "lin"],
    [tCrev - 0.3, { x: 1000, y: 560, z: 1.1 }, "io"],
    [tRose - 0.2, { x: 990, y: 560, z: 1.14 }, "lin"],
    [tRose + 0.3, { x: 960, y: 540, z: 1.0 }, "io"],
    [tPlumes - 0.3, { x: 960, y: 540, z: 1.03 }, "lin"],
    [tPlumes + 0.3, { x: 1200, y: 480, z: 1.4 }, "io"],
    [Z1, { x: 1210, y: 480, z: 1.44 }, "lin"],
    [tCar, { x: 1200, y: 600, z: 1.25 }, "io"],
    [tDemain, { x: 1210, y: 600, z: 1.3 }, "lin"],
    [tNez2, { x: NX, y: 560, z: 1.7 }, "io"],
    [tNez2 + 1.6, { x: NX, y: 556, z: 1.76 }, "lin"],
    [tNez2 + 2.4, { x: 1000, y: 540, z: 1.0 }, "io"],
    [SCHED.total, { x: 1000, y: 536, z: 1.04 }, "lin"],
  ]);
}
// ===== Décor Z : le zoo =====
{
  const S = set(
    "Z",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    GY = 880,
    tAjoute = cue("d-2", "ajoute"),
    tColorant = cue("d-2", "colorant");
  // ---------- zone 3 : le zoo ----------
  const X3 = 0;
  P({
    pts: rect(X3 - 500, -700, 2900, 1500),
    fill: "#d6ecf5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(X3 - 500, X3 + 2400, 330, 620, 4, 60, 200),
    fill: "#6fa85a",
    stock: "roche",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(X3 - 500, X3 + 2400, 560, 1700, 9, 14, 140),
    fill: "#ecdcbc",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: oval(X3 + 620, 700, 520, 90, 26),
    smooth: true,
    fill: "#8fd3d6",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  cloud(X3 + 400, 150, 180, { drift: 8, wrap: 2600 });
  // le panneau
  P({ pts: rect(X3 + 250, 380, 30, 420), fill: "#8a5a2c", stock: "kraft", lift: 3, jmp: 0 });
  P({
    pts: rect(X3 + 100, 260, 330, 150, 3, 3),
    fill: "#fbf3dc",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    rot: -3,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="96" fill="${INK}">ZOO</text>`,
  });
  // le flamant du zoo : tout pâle, puis rose quand on ajoute le colorant
  const rosit = (t) => E(t, tColorant + 0.3, tColorant + 1.8),
    picore = (t) =>
      100 * E(t, tAjoute + 0.5, tAjoute + 0.9) * (1 - E(t, tColorant + 1.2, tColorant + 1.6)) +
      5 * Math.sin(t * 9) * E(t, tAjoute + 0.9, tAjoute + 1);
  flamant(X3 + 700, GY - 40, {
    s: 1.0,
    fill: PALE,
    aile: "#f3cfd6",
    patte: "#f1c3c8",
    cou: picore,
  });
  flamant(X3 + 700, GY - 40, {
    s: 1.0,
    cou: picore,
    anim: (t) => ({ a: rosit(t) }),
    show: (t) => rosit(t) > 0.01,
  });
  flamant(X3 + 1500, GY - 150, {
    s: 0.6,
    d: -1,
    fill: PALE,
    aile: "#f3cfd6",
    patte: "#f1c3c8",
    plie: true,
  });
  // la gamelle et ses granulés orange
  group(
    {
      pivot: [X3 + 1010, GY + 20],
      flow: true,
      show: (t) => t > tAjoute - 0.4,
      anim: (t) => ({
        x: 900 * (1 - E(t, tAjoute - 0.4, tAjoute + 0.1)),
        y: -24 * wob(t, tAjoute + 0.1, 5, 7),
      }),
    },
    () => {
      P({
        pts: [
          [X3 + 870, GY - 60],
          [X3 + 1150, GY - 60],
          [X3 + 1100, GY + 40],
          [X3 + 920, GY + 40],
        ],
        fill: "#5b8fd0",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      for (let i = 0; i < 9; i++)
        P({
          pts: oval(X3 + 900 + i * 28, GY - 66 - (i % 2) * 10, 17, 14, 10),
          smooth: true,
          fill: CAROT,
          stock: "sugar",
          lift: 2,
          jmp: 0,
        });
    },
  );
  sfx(tAjoute, "pop", 0.3);
  sfx(tColorant + 0.5, "chime", 0.3);
  // la barrière, devant
  for (let i = 0; i < 24; i++)
    P({
      pts: rect(X3 - 480 + i * 120, GY + 50, 44, 330, i, 3),
      fill: "#b0763a",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  P({ pts: rect(X3 - 500, GY + 110, 2900, 34), fill: "#9a6630", stock: "kraft", lift: 5, jmp: 0 });
  // « plus il est rose, mieux il a mangé ? » : trois gamelles, de la plus vide à la plus pleine, et le flamant qui va avec
  const tPlus = cue("m-1", "plus"),
    tMieux = cue("m-1", "mieux");
  P({
    layer: "hud",
    pts: rect(1060, 70, 760, 330, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: 2,
    tin: tPlus - 0.3,
    from: [80, -60, 10],
    over: (w, h) =>
      [0, 1, 2]
        .map((k) => {
          const cx = w * (0.2 + k * 0.3),
            col = ["#fbe6ea", "#f7b3c4", "#f55d8c"][k];
          return (
            `<ellipse cx="${cx}" cy="${h * 0.4}" rx="60" ry="40" fill="${col}" stroke="#d9a0ae" stroke-width="3"/><path d="M${cx + 40} ${h * 0.34}q30 -90 -10 -130" stroke="${col}" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="${cx + 26}" cy="${h * 0.34 - 134}" r="19" fill="${col}"/><path d="M${cx - 60} ${h * 0.74}h120l-16 46h-88Z" fill="#5b8fd0"/>` +
            Array.from(
              { length: k * 3 },
              (_, j) => `<circle cx="${cx - 40 + j * 16}" cy="${h * 0.72}" r="9" fill="#f08a24"/>`,
            ).join("")
          );
        })
        .join("") +
      `<path d="M${w * 0.1} ${h * 0.94}H${w * 0.88}m-24 -14l24 14l-24 14" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  // la souris soigneuse : elle verse le colorant
  souris(X3 + 1320, GY + 30, {
    s: 1.0,
    bras: (t, d) =>
      d < 0 ? 96 + 30 * E(t, tAjoute, tAjoute + 0.3) : 14 + 120 * E(t, tMieux, tMieux + 0.2),
    anim: (t) => ({
      x: 800 * (1 - E(t, tAjoute - 0.5, tAjoute + 0.05)),
      y: -24 * Math.abs(wob(t, tColorant + 0.6, 3, 5)),
    }),
  });
  S.cam = camKeys([
    [C.ZOO1 - 0.2, { x: X3 + 820, y: 520, z: 1.15 }],
    [tAjoute - 0.3, { x: X3 + 830, y: 520, z: 1.19 }, "lin"],
    [tAjoute + 0.2, { x: X3 + 980, y: 600, z: 1.36 }, "io"],
    [tColorant, { x: X3 + 990, y: 600, z: 1.4 }, "lin"],
    [tColorant + 0.6, { x: X3 + 780, y: 460, z: 1.4 }, "io"],
    [tPlus - 0.3, { x: X3 + 780, y: 450, z: 1.46 }, "lin"],
    [tPlus + 0.3, { x: X3 + 1000, y: 520, z: 1.08 }, "io"],
    [C.PARADE + 0.3, { x: X3 + 1020, y: 520, z: 1.14 }, "lin"],
  ]);
}

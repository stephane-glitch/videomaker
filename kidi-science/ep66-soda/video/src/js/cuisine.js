/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 66 : pourquoi le soda fait des bulles ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  USINE1: cue("b-1", "l'usine") - 0.35, // l'usine : la machine pousse le gaz dans l'eau
  PRESS1: cue("b-1", "Sous") - 0.3, // dans le liquide : le gaz se mélange à l'eau
  TRIO1: cue("b-2", "Encore") - 0.3, // la levure, la bactérie… et la machine
  CANS1: cue("b-3", "dans") - 0.6, // plus de trois canettes de gaz
  SERRE1: cue("b-4", "Tout") - 0.3, // dans la canette : le gaz est serré
  VERRE1: cue("c-2", "Mais") - 0.3, // le verre : les bulles partent des mêmes endroits
  SITES1: cue("c-3", "Une") - 0.3, // la paroi du verre de très près
  CYCLE1: cue("c-3", "Là") - 0.3, // au bout du fil : la bulle naît, grossit, se détache
  COMME1: cue("c-4", "Comme") - 0.3, // comme la poussière de foin
  SECOUE1: cue("d-1", "Et") - 0.3, // la cuisine : on secoue la canette
  LANGUE1: cue("d-3", "Sur") - 0.3, // sur la langue
  IDEE1: cue("e-1", "Et") - 0.3, // le portrait de Priestley
  CUVE1: cue("e-2", "Il") - 0.3, // la brasserie, en 1767
  LEV1: cue("e-2", "devine") - 0.4, // dans la mousse : les levures
  RAISIN1: cue("z-1", "Une") - 0.3, // la cuisine : le raisin sec qui danse
  PNEU1: cue("p-2", "À") - 0.3, // le garage : aussi fort que dans un pneu
  LABO1: cue("t-2", "Des") - 0.3, // le laboratoire danois : mille canettes secouées
  QUOI1: cue("t-3", "Mille") - 0.3, // la cuisine : alors on fait quoi ?
  ATTEND1: cue("t-4", "On") - 0.3, // dans la canette : on attend, les bulles remontent
  BONBON1: cue("m-1", "Et") - 0.3, // le jardin : le bonbon à la menthe et le geyser géant
  PEAU1: cue("m-2", "Parce") - 0.3, // la peau du bonbon de très près
  PIQUE1: cue("l-1", "Et") - 0.3, // la cuisine : ça pique la langue
  CHAUD1: cue("f-1", "Et") - 0.3, // le verre au soleil et le verre au frais
  RIDES1: cue("y-1", "Ses") - 0.3, // le raisin de très près : ses rides et ses bouées
  BAL1: cue("y-2", "Un") - 0.3, // la cuisine : le bal des raisins
};
// ===== pièces communes à l'épisode =====
const SODA = "#e9f3a6", // la limonade
  ROUGE = "#e4572e";
function fondCuisine(x0, w) {
  P({
    pts: rect(x0, -500, w, 1100),
    fill: "#f4e4bf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(x0, 480, w, 300),
    fill: "#8fcdc3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (W, H) =>
      `<rect width="${W}" height="${H}" fill="url(#p-tiles)" opacity=".9"/><rect width="${W}" height="12" fill="#f7f0dc"/>`,
  });
}
function planTravail(x0, w, gy) {
  P({
    pts: rect(x0, gy, w, 60, 3, 2),
    fill: "#c98f52",
    stock: "board",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (W, H) => `<rect width="${W}" height="14" fill="#e0ad72"/>`,
  });
  P({
    pts: rect(x0, gy + 56, w, 700),
    fill: "#e7d6b4",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: Math.ceil(W / 370) },
        (_, i) =>
          `<rect x="${40 + i * 370}" y="40" width="330" height="${H - 80}" rx="14" fill="none" stroke="#cdb98e" stroke-width="10"/><circle cx="${40 + i * 370 + 290}" cy="110" r="16" fill="#b0763a"/>`,
      ).join(""),
  });
}
// une canette ; (x, y) = le milieu du bas. o : s, fill, vide (vrai : grise, sans étiquette), anim, show, layer
function canette(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0 },
    w = 150 * s,
    h = 270 * s;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: rrect(x - w / 2, y - h, w, h, 22 * s, 4),
      fill: o.vide ? "#cfd6dc" : o.fill || ROUGE,
      stock: "sugar",
      lift: 6,
      extra: (W, H) =>
        (o.vide
          ? ""
          : `<path d="M0 ${H * 0.62}Q${W * 0.3} ${H * 0.44} ${W * 0.5} ${H * 0.6}T${W} ${H * 0.56}V${H * 0.78}Q${W * 0.7} ${H * 0.66} ${W * 0.5} ${H * 0.8}T0 ${H * 0.82}Z" fill="#fbf8f0"/><text x="${W / 2}" y="${H * 0.42}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${44 * s}" fill="#fbf8f0">SODA</text>`) +
        `<rect x="0" y="0" width="${W}" height="${20 * s}" fill="#aab3bc"/><rect x="0" y="${H - 16 * s}" width="${W}" height="${16 * s}" fill="#aab3bc"/><rect x="${W * 0.1}" y="${H * 0.1}" width="${10 * s}" height="${H * 0.8}" rx="5" fill="#fff" opacity=".4"/>`,
    });
    P({
      ...b,
      pts: rrect(x - 26 * s, y - h - 10 * s, 52 * s, 16 * s, 7 * s, 3),
      fill: "#8a939c",
      stock: "sugar",
      lift: 3,
    });
    if (o.more) o.more(b);
  });
}
// un geyser de mousse : la colonne jaillit de (x, y), monte de H, puis retombe ; avec des bulles qui partent partout
function geyser(x, y, t0, H, o = {}) {
  const dur = o.dur ?? 1.2,
    n = o.n ?? 16;
  P({
    layer: o.layer,
    pts: [
      [x - 46, y],
      [x - 60, y - H * 0.5],
      [x - 120, y - H * 0.9],
      [x - 70, y - H],
      [x, y - H * 1.04],
      [x + 80, y - H],
      [x + 126, y - H * 0.88],
      [x + 62, y - H * 0.5],
      [x + 46, y],
    ],
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 4,
    jmp: 0,
    pivot: [x, y],
    flow: true,
    show: (t) => t > t0 && t < t0 + dur + 0.8,
    anim: (t) => ({
      sy:
        0.05 +
        0.95 * E(t, t0, t0 + 0.14) +
        0.14 * wob(t, t0 + 0.14, 5, 6) -
        0.9 * E(t, t0 + dur, t0 + dur + 0.7),
      sx: 0.8 + 0.2 * Math.sin((t - t0) * 30) * (t < t0 + dur ? 1 : 0),
    }),
  });
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (rnd(i * 3 + x) - 0.5) * 2.6,
      v = 500 + rnd(i * 7 + 1) * 700,
      ti = t0 + rnd(i * 5 + 2) * 0.5;
    bulleGaz(x, y - 40, 20 + rnd(i) * 22, {
      layer: o.layer,
      flow: true,
      lift: 3,
      show: (t) => t > ti && t < ti + 1.5,
      anim: (t) => {
        const u = t - ti;
        return {
          x: Math.cos(a) * v * u * 0.8,
          y: Math.sin(a) * v * u + 500 * u * u,
          s: 0.5 + 0.6 * E(u, 0, 0.2),
          a: 1 - E(u, 1.1, 1.5),
        };
      },
    });
  }
  sfx(t0, "pschitt", o.vol ?? 0.5);
}
// une pastille « ? » ; elle entre à ta et sort à tb
const pastilleQ = (x, y, ta, tb, o = {}) =>
  P({
    layer: o.layer,
    pts: oval(x, y, o.r ?? 64, o.r ?? 64, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: ta,
    tout: tb,
    from: [0, 60, -20],
    snd: "pop",
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + (o.r ?? 64) * 0.5}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${(o.r ?? 64) * 1.4}" fill="${INK}">${o.signe || "?"}</text>`,
  });
// ===== Décor K : la cuisine =====
{
  const S = set(
    "K",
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
    tOuvre = cue("a-1", "J'ouvre"),
    tPsch = cue("a-1", "pschitt"),
    tPartout = cue("a-1", "partout"),
    tCachees = cue("a-1", "cachées"),
    tSec = cue("d-1", "secoues"),
    tFab = cue("d-1", "fabriques"),
    tMil = cue("d-1", "milliers"),
    tOuv = cue("d-1", "l'ouverture"),
    tSort = cue("d-1", "sort"),
    tGey = cue("t-1", "geyser"),
    tPique = cue("l-1", "pique"),
    tSauf = cue("t-1", "Sauf"),
    tTapote = cue("t-1", "tapote"),
    tOuvrir = cue("t-1", "d'ouvrir"),
    tCroit = cue("t-2", "croit"),
    tMilleK = cue("t-3", "Mille"),
    tQuoi = cue("t-3", "quoi"),
    tBouees = cue("y-2", "bouées"),
    tDix = cue("y-2", "dix"),
    tBal = cue("y-2", "bal"),
    tLaisse = cue("z-1", "laisse"),
    tRaisin = cue("z-1", "raisin"),
    tVerre = cue("z-1", "verre"),
    tMonte = cue("z-2", "monte"),
    tDesc = cue("z-2", "descend"),
    tRem = cue("z-2", "remonte"),
    tDanse = cue("z-2", "danse"),
    GY = 760,
    CX = 1040, // la canette
    NX = 1400,
    NY = 860, // le nounours
    SX = 680, // la souris
    VX = 900; // le grand verre de la fin
  const debut = (t) => t < C.USINE1 + 0.5,
    secoue = (t) => t > C.SECOUE1 - 0.5 && t < C.LABO1 + 0.5,
    quoi = (t) => t > C.QUOI1 - 0.5 && t < C.ATTEND1 + 0.5,
    piqueW = (t) => t > C.PIQUE1 - 0.5 && t < C.LANGUE1 + 0.5,
    tapote = (t) =>
      t > tTapote - 0.1 && t < tCroit - 0.2 ? Math.max(0, Math.sin((t - tTapote) * 20)) : 0,
    fin = (t) => t > C.RAISIN1 - 0.5;
  fondCuisine(-700, 3400);
  // la fenêtre
  fenetre(90, 80, 380, 330, {
    sky: "#a9dcf5",
    inside: (bx, x, y, w, h) => {
      P({
        into: bx,
        pts: oval(x + w * 0.74, y + h * 0.3, 50, 50, 18),
        smooth: true,
        fill: "#ffd84a",
        lift: 0,
        jmp: 0,
      });
      P({
        into: bx,
        pts: [
          [x, y + h],
          [x, y + h * 0.7],
          [x + w * 0.3, y + h * 0.56],
          [x + w * 0.6, y + h * 0.74],
          [x + w, y + h * 0.62],
          [x + w, y + h],
        ],
        smooth: true,
        fill: "#8fcf6a",
        lift: 0,
        jmp: 0,
      });
    },
  });
  lueur(280, 300, 560, 480, "#fff3c4", { a: 0.4 });
  // une étagère : verres et citrons
  P({ pts: rect(1560, 360, 400, 24, 6, 2), fill: "#8a5a2b", stock: "kraft", lift: 8, jmp: 0 });
  for (let i = 0; i < 3; i++)
    P({
      pts: [
        [1590 + i * 110, 230],
        [1670 + i * 110, 230],
        [1660 + i * 110, 360],
        [1600 + i * 110, 360],
      ],
      fill: "#d4ecf4",
      alpha: 0.6,
      stock: "none",
      lift: 4,
      jmp: 0,
    });
  for (let i = 0; i < 2; i++)
    P({
      pts: oval(1900 + i * 70, 326, 36, 30, 14),
      smooth: true,
      fill: "#f7d94a",
      stock: "coton",
      lift: 4,
      jmp: 0,
    });
  // ===== le nounours =====
  const tape = (t) => E(t, tSort - 0.12, tSort) * (1 - E(t, tSort + 0.2, tSort + 0.5));
  const bras = (t, d) => {
    if (debut(t))
      return d < 0
        ? kf(t, [
            [tOuvre - 0.3, 14],
            [tOuvre + 0.2, 104],
            [tPsch - 0.15, 100],
            [tPsch, 150],
            [tCachees, 140],
            [tCachees + 0.5, 40],
          ])
        : kf(t, [
            [tPsch - 0.1, 12],
            [tPsch + 0.1, 140],
            [tCachees, 130],
            [tCachees + 0.5, 20],
          ]);
    if (secoue(t))
      return d < 0
        ? kf(t, [
            [tSec - 0.3, 20],
            [tSec, 96],
            [tOuv, 96],
            [tOuv + 0.4, 100],
            [tSort + 0.1, 150],
            [tGey + 0.5, 140],
            [tSauf, 84],
          ]) -
            24 * tapote(t)
        : kf(t, [
            [tSort, 14],
            [tSort + 0.15, 146],
            [tGey + 0.5, 136],
            [tSauf, 20],
          ]);
    if (quoi(t))
      return kf(t, [
        [tMilleK - 0.1, 30],
        [tMilleK + 0.15, 150],
        [tQuoi - 0.3, 150],
        [tQuoi, 70],
      ]);
    if (piqueW(t))
      return d > 0
        ? kf(t, [
            [tPique - 0.25, 14],
            [tPique, 124],
          ])
        : 20;
    return d < 0
      ? kf(t, [
          [tLaisse - 0.2, 20],
          [tLaisse + 0.3, 126],
          [tRaisin + 0.3, 122],
          [tVerre + 0.3, 30],
          [tDanse, 30],
        ])
      : 14 + (t > tDanse ? 40 * Math.abs(Math.sin((t - tDanse) * 6)) : 0);
  };
  const peur = (t) =>
    (debut(t) && t > tPsch - 0.05 && t < tCachees + 0.4) ||
    (secoue(t) && t > tSort - 0.05 && t < tGey + 0.5) ||
    (quoi(t) && t < tQuoi - 0.2) ||
    (fin(t) && t > tMonte - 0.2 && t < tDanse);
  const sautN = (t) =>
    -26 * wob(t, tPsch, 3.5, 5) -
    30 * wob(t, tSort + 0.02, 3.5, 5) -
    18 * wob(t, tCroit - 0.1, 3.5, 5) -
    26 * wob(t, tMilleK, 3.5, 5) -
    20 * wob(t, tBal, 3.5, 5);
  nounours(NX, NY, {
    s: 2,
    bras,
    peur,
    anim: (t) => ({
      y: sautN(t) + (fin(t) && t > tDanse ? -14 * Math.abs(Math.sin((t - tDanse) * 6)) : 0),
      x: secoue(t) && t > tSec - 0.1 && t < tOuv - 0.3 ? 6 * Math.sin(t * 40) : 0,
    }),
  });
  // la langue qui pique
  P({
    pts: rrect(NX - 22, NY - 286, 44, 70, 20, 4),
    smooth: true,
    fill: "#e2687a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    flow: true,
    show: (t) => piqueW(t) && t > tPique - 0.15,
    anim: (t) => ({ sy: 0.3 + 0.7 * E(t, tPique - 0.15, tPique) + 0.1 * Math.sin(t * 30) }),
    pivot: [NX, NY - 286],
  });
  for (let k = 0; k < 4; k++)
    P({
      pts: starPts(NX + (k < 2 ? -1 : 1) * (56 + 26 * (k % 2)), NY - 270 + (k % 2) * 40, 16, 6, 4),
      fill: "#ffd84a",
      stock: "none",
      lift: 1,
      jmp: 0,
      show: (t) => piqueW(t) && t > tPique && Math.floor(t * 8 + k) % 2 === 0,
    });
  // ===== la souris et son parapluie =====
  const vole = (t) =>
    secoue(t) ? E(t, tSort, tSort + 0.25) * (1 - E(t, tGey + 0.3, tSauf + 0.4)) : 0;
  souris(SX, GY, {
    s: 1.1,
    bras: (t, d) =>
      fin(t)
        ? t > tDanse
          ? 70 + 60 * Math.sin((t - tDanse) * 6 + (d > 0 ? Math.PI : 0))
          : 14
        : d > 0
          ? debut(t)
            ? kf(t, [
                [tPsch, 14],
                [tPsch + 0.15, 150],
              ])
            : secoue(t)
              ? kf(t, [
                  [tOuv - 0.3, 14],
                  [tOuv, 150],
                ])
              : 14
          : 14,
    peur: (t) => (debut(t) && t > tPsch) || (secoue(t) && t > tSort - 0.05),
    anim: (t) => ({
      x: fin(t) ? -80 : secoue(t) ? -220 + 520 * vole(t) : 0,
      y:
        -24 * wob(t, tPsch, 4, 6) -
        380 * vole(t) +
        (fin(t) && t > tDanse ? -30 * Math.abs(Math.sin((t - tDanse) * 6)) : 0),
      r: secoue(t)
        ? 14 * Math.sin(t * 7) * vole(t)
        : fin(t) && t > tDanse
          ? 8 * Math.sin((t - tDanse) * 6)
          : 0,
    }),
    more: (q, b) => {
      // le parapluie : ouvert dès que ça éclabousse
      const ouvert = (t) => (debut(t) && t > tPsch + 0.1) || (secoue(t) && t > tOuv - 0.2);
      P({
        ...b,
        pts: rect(q(62, -300)[0], q(62, -300)[1], 8, 210),
        fill: INK,
        lift: 2,
        show: ouvert,
      });
      P({
        ...b,
        pts: (() => {
          const p = [];
          for (let i = 0; i <= 12; i++) {
            const a = Math.PI + (i / 12) * Math.PI;
            p.push(q(66 + Math.cos(a) * 150, -290 + Math.sin(a) * 100));
          }
          return p;
        })(),
        fill: "#3f7fb0",
        stock: "coton",
        lift: 6,
        show: ouvert,
        pivot: q(66, -290),
        anim: (t) => ({ s: 1 + 0.2 * wob(t, debut(t) ? tPsch + 0.1 : tOuv - 0.2, 5, 7) }),
        extra: (w, h) =>
          `<path d="M${w * 0.25} ${h}Q${w * 0.3} ${h * 0.3} ${w * 0.5} 0Q${w * 0.7} ${h * 0.3} ${w * 0.75} ${h}" stroke="#2c5f8a" stroke-width="6" fill="none"/>`,
      });
    },
  });
  // ===== la canette =====
  const tenue = (t) =>
    secoue(t) ? E(t, tSec - 0.3, tSec) * (1 - E(t, tOuv - 0.2, tOuv + 0.3)) : 0;
  canette(CX, GY, {
    show: (t) => !fin(t),
    anim: (t) => ({
      x:
        150 * tenue(t) +
        (secoue(t) && t > tSec - 0.05 && t < tFab - 0.1 ? 34 * Math.sin(t * 44) : 0),
      y:
        -250 * tenue(t) +
        (secoue(t) && t > tSec - 0.05 && t < tFab - 0.1 ? 22 * Math.cos(t * 37) : 0) -
        16 * wob(t, tPsch, 5, 8) -
        20 * wob(t, tSort, 5, 8),
      r: secoue(t) && t > tSec - 0.05 && t < tFab - 0.1 ? 14 * Math.sin(t * 40) : 0,
    }),
  });
  onomato("TOC TOC", tTapote, 250, 150, { size: 100, dur: 1.2 });
  for (let k = 0; k < 4; k++) sfx(tTapote + 0.08 + k * 0.314, "tic", 0.3);
  pastilleQ(NX + 270, NY - 600, tQuoi - 0.15, C.ATTEND1 + 0.5);
  geyser(CX, GY - 280, tPsch, 300, { dur: 0.9, n: 22 });
  geyser(CX, GY - 280, tSort, 720, { dur: 1.6, n: 30, vol: 0.6 });
  onomato("PSCHITT !", tPsch, 180, 120, { size: 110, halo: 1.4, dur: 1.2 });
  // la mousse sur la tête du nounours, après le geyser
  P({
    pts: blob(NX, NY - 470, 110, 50, 12, 3, 0.2),
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 5,
    jmp: 0,
    flow: true,
    show: (t) => (secoue(t) && t > tSort + 0.6) || quoi(t),
    anim: (t) => ({
      y: -300 * (1 - E(t, tSort + 0.6, tSort + 0.9)) ** 2,
      sy: 1 - 0.2 * wob(t, tSort + 0.9, 5, 8),
    }),
  });
  // la loupe sur la canette secouée : dedans, des milliers de petites bulles
  {
    const LX = 820,
      LY = 450,
      R = 170,
      vis = (t) => secoue(t) && t > tFab - 0.2 && t < tOuv - 0.1;
    P({
      pts: rect(LX + R * 0.6, LY - 13, R * 1.3, 26),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      rot: 14,
      pivot: [LX, LY],
      show: vis,
    });
    const lb = clipbox(LX - R, LY - R, 2 * R, 2 * R, "world", true);
    P({
      into: lb,
      pts: oval(LX, LY, R + 4, R + 4, 20),
      smooth: true,
      fill: SODA,
      stock: "coton",
      lift: 0,
      jmp: 0,
      show: vis,
    });
    for (let i = 0; i < 46; i++) {
      const t0 = tFab - 0.1 + rnd(i * 3) * (tMil + 0.6 - tFab);
      P({
        into: lb,
        pts: oval(
          LX + (rnd(i * 5 + 1) - 0.5) * 300,
          LY + (rnd(i * 7 + 2) - 0.5) * 300,
          9 + rnd(i) * 9,
          9 + rnd(i) * 9,
          10,
        ),
        smooth: true,
        fill: "#fbf8f0",
        stock: "none",
        lift: 0,
        jmp: 0,
        flow: true,
        show: (t) => vis(t) && t > t0,
        anim: (t) => ({
          s: E(t, t0, t0 + 0.12) + 0.3 * wob(t, t0 + 0.12, 5, 8),
          y: 6 * Math.sin(t * 5 + i),
        }),
      });
    }
    P({
      pts: bague(LX, LY, R + 13, 24),
      fill: "#3a3a44",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      show: vis,
    });
    sfx(tFab, "bulles", 0.34);
  }
  // ===== le grand verre de la fin, et le raisin sec =====
  {
    const HV = 430,
      WV = 250,
      haut = GY - HV + 60, // la surface
      fond = GY - 50,
      // la hauteur du raisin : 0 = au fond, 1 = à la surface
      niveau = (t) =>
        t < tMonte - 0.1
          ? 0
          : t < tDanse
            ? kf(t, [
                [tMonte - 0.1, 0],
                [tMonte + 0.5, 1],
                [tDesc, 1],
                [tDesc + 0.55, 0],
                [tRem - 0.1, 0],
                [tRem + 0.6, 1],
                [tDanse, 1],
              ])
            : 0.5 + 0.5 * Math.cos((t - tDanse) * 2.6),
      chute = (t) => E(t, tRaisin + 0.2, tVerre + 0.35);
    P({
      pts: [
        [VX - WV / 2 + 8, haut],
        [VX + WV / 2 - 8, haut],
        [VX + WV / 2 - 26, GY - 10],
        [VX - WV / 2 + 26, GY - 10],
      ],
      fill: SODA,
      stock: "none",
      lift: 0,
      jmp: 0,
      show: fin,
    });
    bubbles(VX - 90, haut, 180, fond - haut, 16, {
      r: 7,
      fill: "#fbf8f0",
      speed: 130,
      show: fin,
      jmp: 0,
    });
    // le raisin sec, et les bulles accrochées à ses plis
    group(
      {
        pivot: [VX, fond],
        show: (t) => fin(t) && t > tRaisin + 0.15,
        anim: (t) => ({
          y:
            t < tVerre + 0.35
              ? -(fond - (haut - 330)) * (1 - chute(t))
              : -(fond - haut - 40) * niveau(t),
          x: 30 * Math.sin(t * 2.2) * (t > tMonte ? 1 : 0),
          r: t > tDanse ? 40 * Math.sin((t - tDanse) * 5) : 20 * Math.sin(t * 3),
        }),
      },
      () => {
        P({
          pts: blob(VX, fond - 20, 40, 30, 11, 5, 0.22),
          smooth: true,
          fill: "#6b3a2e",
          stock: "roche",
          lift: 3,
          jmp: 0,
          extra: (w, h) =>
            `<path d="M${w * 0.2} ${h * 0.4}q${w * 0.2} ${h * 0.2} ${w * 0.5} 0M${w * 0.3} ${h * 0.7}q${w * 0.2} ${-h * 0.2} ${w * 0.4} 0" stroke="#4a241c" stroke-width="5" fill="none" stroke-linecap="round"/>`,
        });
        for (const [dx, dy, r] of [
          [-34, -44, 15],
          [0, -56, 18],
          [34, -42, 14],
          [-48, -14, 11],
          [50, -12, 12],
        ])
          bulleGaz(VX + dx, fond + dy, r, {
            flow: true,
            lift: 1,
            show: (t) =>
              t > tMonte - 0.5 &&
              (t < tDanse
                ? !(t > tMonte + 0.5 && t < tRem - 0.4)
                : Math.sin((t - tDanse) * 2.6) < 0.3),
            anim: (t) => ({ s: 0.6 + 0.4 * Math.abs(Math.sin(t * 5 + dx)) }),
          });
      },
    );
    // « J'en mets dix » : neuf autres raisins tombent dans le verre et dansent
    for (let i = 0; i < 9; i++) {
      const dx = -86 + (i % 5) * 43 + (i > 4 ? 20 : 0),
        ti = tDix + 0.1 + i * 0.09,
        ph = i * 0.7;
      P({
        pts: blob(VX + dx, fond - 14, 24, 18, 9, i + 2, 0.22),
        smooth: true,
        fill: i % 2 ? "#6b3a2e" : "#7d4636",
        stock: "roche",
        lift: 2,
        jmp: 0,
        flow: true,
        pivot: [VX + dx, fond - 14],
        show: (t) => t > ti,
        anim: (t) => {
          const tombe = E(t, ti, ti + 0.45),
            danse = E(t, ti + 0.5, ti + 0.9);
          return {
            y:
              -(fond - haut + 300) * (1 - tombe) ** 2 -
              (fond - haut - 40) * danse * (0.5 - 0.5 * Math.cos((t - ti) * 2.4 + ph)),
            r: 30 * Math.sin(t * 4 + i),
          };
        },
      });
      if (i % 3 === 0) sfx(ti + 0.4, "plouf", 0.2);
    }
    sfx(tVerre + 0.3, "plouf", 0.3);
    for (const t0 of [tMonte + 0.5, tRem + 0.6]) sfx(t0, "pop", 0.3);
    P({
      pts: [
        [VX - WV / 2, GY - HV],
        [VX + WV / 2, GY - HV],
        [VX + WV / 2 - 22, GY],
        [VX - WV / 2 + 22, GY],
      ],
      fill: "#d4ecf4",
      alpha: 0.38,
      stock: "none",
      lift: 5,
      jmp: 0,
      show: fin,
      extra: (w, h) =>
        `<path d="M${w * 0.14} ${h * 0.08}L${w * 0.2} ${h * 0.9}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".8"/><rect x="0" y="0" width="${w}" height="10" fill="#fff" opacity=".7"/>`,
    });
    sfx(C.RAISIN1 + 0.2, "bulles", 0.3);
  }
  planTravail(-700, 3400, GY);
  // ===== la caméra =====
  S.cam = (t) =>
    t < G0 + 0.5
      ? camKeys([
          [0, { x: 1160, y: 540, z: 1.5 }],
          [tOuvre, { x: 1140, y: 540, z: 1.6 }, "lin"],
          [tPsch - 0.1, { x: 1080, y: 520, z: 1.8 }, "lin"],
          [tPsch + 0.15, { x: 1000, y: 480, z: 1.16 }, "out"],
          [tCachees, { x: 990, y: 480, z: 1.22 }, "lin"],
          [G0 + 0.3, { x: 1040, y: 560, z: 1.6 }, "io"],
        ])(t)
      : t < C.USINE1 + 0.5
        ? camKeys([
            [B0 - 0.2, { x: 1060, y: 560, z: 1.7 }],
            [C.USINE1 - 0.2, { x: CX, y: 620, z: 2.6 }, "io"],
            [C.USINE1 + 0.05, { x: CX, y: 640, z: 5 }, "in"],
          ])(t)
        : t < C.LABO1 + 0.5
          ? camKeys([
              [C.SECOUE1 - 0.2, { x: 1160, y: 520, z: 1.5 }],
              [tFab - 0.3, { x: 1180, y: 510, z: 1.6 }, "lin"],
              [tFab + 0.1, { x: 960, y: 480, z: 1.5 }, "io"],
              [tOuv - 0.3, { x: 940, y: 470, z: 1.6 }, "lin"],
              [tOuv + 0.2, { x: 1040, y: 500, z: 1.3 }, "io"],
              [tSort - 0.1, { x: 1040, y: 500, z: 1.34 }, "lin"],
              [tSort + 0.2, { x: 1000, y: 430, z: 1.06 }, "out"],
              [tSauf - 0.2, { x: 1000, y: 430, z: 1.1 }, "lin"],
              [tSauf + 0.3, { x: 1200, y: 560, z: 1.7 }, "io"],
              [tCroit, { x: 1210, y: 560, z: 1.76 }, "lin"],
              [C.LABO1 + 0.3, { x: 1000, y: 500, z: 1.2 }, "io"],
            ])(t)
          : t < C.ATTEND1 + 0.5
            ? camKeys([
                [C.QUOI1 - 0.2, { x: 1300, y: 500, z: 1.5 }],
                [tQuoi - 0.3, { x: 1310, y: 500, z: 1.56 }, "lin"],
                [tQuoi + 0.1, { x: 1200, y: 520, z: 1.3 }, "io"],
                [C.ATTEND1 + 0.3, { x: 1190, y: 520, z: 1.34 }, "lin"],
              ])(t)
            : t < C.LANGUE1 + 0.5
              ? camKeys([
                  [C.PIQUE1 - 0.2, { x: 1220, y: 540, z: 1.4 }],
                  [tPique - 0.3, { x: 1240, y: 540, z: 1.46 }, "lin"],
                  [tPique, { x: 1380, y: 540, z: 2.0 }, "io"],
                  [C.LANGUE1 + 0.05, { x: NX, y: NY - 270, z: 5 }, "in"],
                ])(t)
              : t < C.RIDES1 + 0.5
                ? camKeys([
                    [C.RAISIN1 - 0.2, { x: 1040, y: 520, z: 1.3 }],
                    [tRaisin, { x: 1000, y: 500, z: 1.4 }, "lin"],
                    [tVerre + 0.4, { x: VX, y: 560, z: 1.9 }, "io"],
                    [tDanse - 0.2, { x: VX, y: 550, z: 2.0 }, "lin"],
                    [tDanse + 0.6, { x: 960, y: 510, z: 1.3 }, "io"],
                    [C.RIDES1 + 0.3, { x: 950, y: 520, z: 1.5 }, "lin"],
                  ])(t)
                : camKeys([
                    [C.BAL1 - 0.2, { x: 1100, y: 520, z: 1.3 }],
                    [tDix - 0.3, { x: 1080, y: 520, z: 1.36 }, "lin"],
                    [tDix + 0.2, { x: VX, y: 560, z: 1.9 }, "io"],
                    [tBal, { x: VX, y: 550, z: 1.96 }, "lin"],
                    [tBal + 0.6, { x: 960, y: 510, z: 1.3 }, "io"],
                    [END + 1, { x: 970, y: 500, z: 1.36 }, "lin"],
                  ])(t);
  S.ones = (t) =>
    (t > tPsch - 0.2 && t < tPsch + 1) ||
    (t > tSec - 0.2 && t < tFab) ||
    (t > tSort - 0.2 && t < tSort + 1.2) ||
    (t > tDanse && t < C.RIDES1) ||
    t > tDix;
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le parc, vu de profil. Le nounours pilote roule vers la gauche : c'est le paysage qui défile.
//           L'accroche (patatras), les deux points d'appui, le vélo lancé tout seul, l'escargot, et la fin (le sol tremble).
const boucle = (v, w) => ((v % w) + w) % w;
// distance parcourue (en px) pour une vitesse v(t) en px/s, additionnée image par image
const parcours = (v, t1) => {
  const n = Math.ceil(t1 * 30) + 2,
    d = [0];
  for (let i = 1; i <= n; i++) d.push(d[i - 1] + v((i - 0.5) / 30) / 30);
  return (t) => {
    const u = clamp(t * 30, 0, n - 1),
      i = Math.floor(u);
    return d[i] + (d[i + 1] - d[i]) * (u - i);
  };
};
const cadre = (x, y, w, h, r, th) => {
  const c = rrect(x, y, w, h, r, 5);
  return strip(c.concat([c[0], c[1]]), th);
};
// les instants où l'on change de décor (partagés par tous les décors)
const COUPE = {
  A2: T("b"),
  C1: cue("b-1", "crayon") - 0.42,
  B1: cue("b-2") - 0.3,
  C2: T("c"),
  B2: cue("c-2") - 0.3,
  C3: cue("c-4", "aide") - 0.62,
  A3: T("d"),
  B3: cue("d-1", "roule") - 0.4,
  A4: cue("d-1", "tombe") - 0.55,
  H1: cue("d-3") - 0.3,
  E1: T("e"),
  B4: cue("e-2") - 0.3,
  H2: cue("e-3") - 0.25,
  A5: T("z"),
};
{
  const S = set(
    "A",
    [
      ["sky", 0.25],
      ["far", 0.6],
      ["world", 1],
      ["front", 1.18, 2.4],
    ],
    { res: 2 },
  );
  const tRoule = cue("a-1", "roule"),
    tArrete = cue("a-1", "arrête"),
    tPat = cue("a-1", "patatras"),
    tMax = cue("a-1", "Max"),
    tPq = cue("a-1", "pourquoi"),
    G0 = T("g"),
    tArret = cue("b-1", "arrêt"),
    tDeux = cue("b-1", "deux"),
    tPoints = cue("b-1", "points"),
    tPreuve = cue("d-1", "preuve"),
    tLance = cue("d-1", "Lance"),
    tRal = cue("d-1", "ralentissant"),
    tFant = cue("d-2", "fantôme"),
    tPq2 = cue("d-2", "pourquoi"),
    tDouc = cue("d-2", "doucement"),
    tAlors = cue("z-1", "Alors"),
    tVite = cue("z-1", "vite"),
    tOh = cue("z-1", "Oh"),
    tAtt = cue("z-1", "attention"),
    tVibre = cue("z-1", "vibre"),
    tPqZ = cue("z-1", "pourquoi"),
    tTremble = cue("z-1", "tremble"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const BX = 1000,
    GY = 850,
    LENT = tPq2 - 0.22; // le nounours remonte en selle et roule au pas
  // la vitesse du vélo (px/s) : c'est elle qui fait défiler le parc
  const vA = (t) =>
    t < G0
      ? 540 * (1 - E(t, tArrete - 0.45, tArrete + 0.75))
      : t < COUPE.A3
        ? 0
        : t < COUPE.B3 + 0.5
          ? 980 * E(t, tLance + 0.05, tLance + 0.5)
          : t < LENT
            ? 430 * (1 - E(t, COUPE.A4, tRal + 0.1))
            : t < COUPE.H1 + 1
              ? 64
              : 1050 * (1 - E(t, tOh - 0.15, tAtt));
  const DIST = parcours(vA, END + 1);
  const chute = (t) =>
    t < G0 + 0.5
      ? E(t, tPat - 0.12, tPat + 0.2)
      : t < COUPE.A4
        ? 0
        : t < LENT
          ? E(t, tRal + 0.05, tRal + 0.38)
          : 0;
  const trem = (t) =>
    t < G0
      ? 3.2 * E(t, tArrete - 0.3, tPat - 0.1)
      : t < COUPE.A4
        ? 0
        : t < LENT
          ? 3.6 * E(t, COUPE.A4 + 0.3, tRal)
          : t < COUPE.H1 + 1
            ? 2.4
            : 0;
  // le sol tremble à la fin
  const secousse = (t) => (t < tOh + 0.4 ? 0 : E(t, tOh + 0.4, tAtt + 0.3)) * Math.sin(t * 38);
  const monte = (t) =>
    t < tPat - 0.08 ||
    (t >= COUPE.A2 - 0.3 && t < COUPE.C1 + 0.3) ||
    (t >= LENT && t < COUPE.H1 + 0.3) ||
    t >= COUPE.A5 - 0.3;
  const recul = (t) => 34 * E(t, tLance - 0.55, tLance - 0.18) * (1 - E(t, tLance, tLance + 0.14));
  const equip = (t) => {
    const c = chute(t);
    return {
      x: (t > COUPE.A3 - 1 && t < COUPE.B3 ? recul(t) : 0) + 3 * secousse(t),
      y: 6 * c + (vA(t) > 40 ? 1.4 * Math.sin(t * 23) : 0),
      r: (0.5 + trem(t)) * Math.sin(t * 8.5) * (1 - c) - 3 * c,
      sy: 1 - 0.74 * c,
    };
  };
  S.ones = (t) =>
    (t > tPat - 0.3 && t < tPat + 0.9) ||
    (t > tLance - 0.2 && t < tLance + 0.6) ||
    (t > tRal - 0.1 && t < tRal + 0.8) ||
    (t > tOh && t < tTremble + 0.5);
  const quakes = [];
  for (let t = tOh + 0.5; t < tTremble + 0.5; t += 0.3) quakes.push([t, 0.32]);
  S.jump = jumpAt([[tPat + 0.2, 0.8], [tRal + 0.38, 0.6], ...quakes]);
  sfx(0.15, "sonnette", 0.3);
  sfx(tPat + 0.1, "chute", 0.5);
  sfx(tPq, "pop", 0.4);
  sfx(tDeux, "pop", 0.45);
  sfx(tPoints, "pop", 0.45);
  sfx(tLance - 0.05, "whoosh", 0.4);
  sfx(tRal + 0.3, "chute", 0.45);
  sfx(tFant, "vent", 0.3);
  sfx(tPq2, "pop", 0.3);
  sfx(tAlors, "sonnette", 0.32);
  sfx(tOh + 0.3, "grondement", 0.5);
  sfx(tVibre, "craque", 0.4);
  sfx(tTremble, "pop", 0.4);
  S.cam = camKeys([
    [0, { x: BX - 110, y: 520, z: 1.04 }],
    [tArrete - 0.3, { x: BX - 60, y: 530, z: 1.18 }, "lin"],
    [tPat + 0.35, { x: BX + 70, y: 610, z: 1.34 }],
    [tMax, { x: BX + 80, y: 612, z: 1.4 }, "lin"],
    [tPq + 0.25, { x: BX + 300, y: 640, z: 1.78 }],
    [G0, { x: BX + 304, y: 636, z: 1.9 }, "lin"],
    [COUPE.A2, { x: BX + 20, y: 560, z: 1.22 }, "hold"],
    [tDeux - 0.75, { x: BX + 10, y: 566, z: 1.3 }, "lin"],
    [tDeux - 0.1, { x: BX, y: GY - 96, z: 1.9 }],
    [COUPE.C1, { x: BX, y: GY - 92, z: 2.04 }, "lin"],
    [COUPE.A3, { x: BX + 200, y: 570, z: 1.16 }, "hold"],
    [tLance - 0.1, { x: BX + 190, y: 566, z: 1.24 }, "lin"],
    [tLance + 0.75, { x: BX - 110, y: 540, z: 1.02 }],
    [COUPE.B3, { x: BX - 120, y: 540, z: 1.1 }, "lin"],
    [COUPE.A4, { x: BX - 20, y: 570, z: 1.22 }, "hold"],
    [tRal + 0.1, { x: BX - 10, y: 574, z: 1.3 }, "lin"],
    [tRal + 0.5, { x: BX, y: 640, z: 1.46 }],
    [tFant - 0.1, { x: BX, y: 636, z: 1.52 }, "lin"],
    [tFant + 0.5, { x: BX - 20, y: 500, z: 1.26 }],
    [LENT - 0.01, { x: BX - 20, y: 492, z: 1.32 }, "lin"],
    [LENT, { x: BX + 150, y: 580, z: 1.42 }, "hold"],
    [COUPE.H1, { x: BX - 10, y: 574, z: 1.56 }, "lin"],
    [COUPE.A5, { x: BX - 120, y: 540, z: 1.02 }, "hold"],
    [tOh, { x: BX - 110, y: 540, z: 1.1 }, "lin"],
    [tAtt + 0.1, { x: BX - 40, y: 584, z: 1.34 }],
    [tPqZ, { x: BX - 40, y: 580, z: 1.4 }, "lin"],
    [tTremble + 0.1, { x: BX - 150, y: 540, z: 1.28 }],
    [tProch - 0.3, { x: BX - 150, y: 538, z: 1.32 }, "lin"],
    [tProch + 0.5, { x: BX - 60, y: 600, z: 1.08 }],
    [END, { x: BX - 60, y: 596, z: 1.14 }, "lin"],
  ]);
  // un morceau de paysage qui défile et revient (k : sa vitesse par rapport au sol, W : longueur de la boucle)
  const defile = (x0, y0, k, W, fn, tremble = 0) =>
    group(
      {
        pivot: [x0, y0],
        flow: true,
        anim: (t) => ({
          x: boucle(x0 + DIST(t) * k, W) - 700 - x0,
          r: tremble * secousse(t),
        }),
      },
      () => fn(x0, y0),
    );
  // une longue bande de paysage, en deux moitiés qui se suivent sans couture
  const frise = (k, W, fn) => {
    for (const j of [0, 1])
      group(
        {
          pivot: [0, 0],
          flow: true,
          anim: (t) => ({ x: boucle(DIST(t) * k + j * W, 2 * W) - W - 600 }),
        },
        () => fn(j),
      );
  };
  // --- le ciel ---
  P({
    layer: "sky",
    pts: rect(-500, -400, 2920, 1700),
    fill: "#a9dcf4",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    defs: `<linearGradient id="cielA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ee"/><stop offset=".62" stop-color="#d3eefa"/><stop offset="1" stop-color="#f6f3d8"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielA)"/>`,
  });
  lueur(1500, 210, 620, 620, "#fff7c2", { layer: "sky", a: 0.85 });
  P({
    layer: "sky",
    pts: starPts(1500, 210, 128, 92, 14, 0.1),
    fill: "#f6b21a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: [1500, 210],
    flow: true,
    anim: (t) => ({ r: t * 9 }),
  });
  P({
    layer: "sky",
    pts: oval(1500, 210, 84, 84, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  cloud(200, 170, 230, { layer: "sky", drift: 16, wrap: 2700, seed: 3 });
  cloud(1100, 110, 170, { layer: "sky", drift: 11, wrap: 2700, seed: 8, alpha: 0.85 });
  cloud(1900, 250, 260, { layer: "sky", drift: 20, wrap: 2700, seed: 14 });
  // deux oiseaux
  for (let i = 0; i < 2; i++)
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({
          x: boucle(400 + i * 900 - t * (34 + i * 12), 2700) - 300,
          y: 300 + i * 90 + 18 * Math.sin(t * 1.3 + i * 2),
        }),
      },
      () => {
        for (const d of [-1, 1])
          P({
            layer: "sky",
            pts: strip(
              [
                [0, 0],
                [d * 22, -12],
                [d * 40, -2],
              ],
              6,
              2,
            ),
            fill: INK,
            lift: 2,
            jmp: 0,
            pivot: [0, 0],
            flow: true,
            anim: (t) => ({ r: d * 22 * Math.sin(t * 9 + i) }),
          });
      },
    );
  // --- les collines, au loin ---
  const colline = (j, y, amp, fill, seed, maisons) => {
    const W = 2600,
      pts = [];
    for (let x = 0; x <= W + 20; x += 65)
      pts.push([
        x,
        y -
          amp * Math.sin((x / W) * TAU * 2 + seed) -
          amp * 0.45 * Math.sin((x / W) * TAU * 5 + seed * 3),
      ]);
    pts.push([W + 20, 980], [0, 980]);
    P({
      layer: "far",
      pts,
      fill,
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 3,
      pad: 12,
      jmp: 0,
      over: maisons
        ? (w, h) =>
            [300, 1180, 1960]
              .map((mx, i) => {
                const my = 86 + 30 * Math.sin(i * 2.3);
                return (
                  `<rect x="${mx}" y="${my}" width="70" height="50" fill="#fbf1dc"/><path d="M${mx - 10} ${my}l45 -34l45 34z" fill="${["#d9642f", "#b4472a", "#e08a3c"][i]}"/><rect x="${mx + 28}" y="${my + 22}" width="14" height="28" fill="#8a5a3a"/>` +
                  `<circle cx="${mx + 130}" cy="${my + 10}" r="30" fill="#4f9a5c"/><rect x="${mx + 126}" y="${my + 30}" width="8" height="26" fill="#7a5a3a"/>` +
                  `<circle cx="${mx - 70}" cy="${my + 22}" r="22" fill="#5aa866"/>`
                );
              })
              .join("")
        : undefined,
    });
  };
  frise(0.16, 2600, (j) => colline(j, 560, 46, "#a6d49a", 0.4, false));
  frise(0.3, 2600, (j) => colline(j, 640, 38, "#84c27a", 2.1, true));
  // --- le pré derrière le chemin ---
  frise(1, 2800, (j) =>
    P({
      pts: rect(0, 716, 2802, 130),
      fill: "#74b95a",
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 1,
      over: (w, h) =>
        Array.from({ length: 90 }, (_, i) => {
          const x = rnd(i * 3 + 1) * w,
            y = 8 + rnd(i * 5 + 2) * (h - 30);
          return i % 6 === 0
            ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${["#fff6e0", "#ffd84a", "#f08aa8"][i % 3]}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="2.4" fill="#e4572e"/>`
            : `<path d="M${f1(x)} ${f1(y + 16)}l-5 -16l8 12l4 -15l3 19z" fill="#5da548"/>`;
        }).join(""),
    }),
  );
  // les arbres, les buissons, le banc, les réverbères
  for (const [x0, s] of [
    [240, 1.15],
    [1120, 0.95],
    [1680, 1.25],
    [2500, 1.05],
    [3050, 1.2],
  ])
    defile(x0, 770, 1, 3400, (x, y) => arbre(x, y, { s, jmp: 0 }), 1.6);
  for (const [x0, w, c] of [
    [620, 150, "#4f9a5c"],
    [1400, 190, "#3f8a55"],
    [2140, 140, "#5aa866"],
    [2860, 170, "#4f9a5c"],
  ])
    defile(
      x0,
      790,
      1,
      3400,
      (x, y) =>
        P({
          pts: blob(x, y - w * 0.3, w, w * 0.42, 12, x0, 0.14),
          smooth: true,
          fill: c,
          stock: "sugar",
          torn: 2,
          deckle: false,
          lift: 5,
          jmp: 0,
        }),
      0.8,
    );
  for (const x0 of [380, 2180])
    defile(
      x0,
      792,
      1,
      3400,
      (x, y) => {
        P({ pts: rect(x - 9, y - 420, 18, 420), fill: "#2f5d50", stock: "fine", lift: 5, jmp: 0 });
        P({
          pts: rrect(x - 46, y - 480, 92, 66, 22),
          fill: "#fff3b8",
          stock: "fine",
          lift: 7,
          jmp: 0,
        });
        P({
          pts: rrect(x - 56, y - 496, 112, 22, 8),
          fill: "#2f5d50",
          stock: "fine",
          lift: 8,
          jmp: 0,
        });
        P({
          pts: rrect(x - 22, y - 16, 44, 18, 6),
          fill: "#2f5d50",
          stock: "fine",
          lift: 6,
          jmp: 0,
        });
      },
      1.2,
    );
  // la barrière
  frise(1, 2800, (j) =>
    P({
      pts: rect(0, 690, 2802, 112),
      fill: "none",
      stock: "kraft",
      lift: 4,
      pad: 4,
      jmp: 0,
      res: 1.5,
      shade: 0,
      over: (w, h) =>
        `<rect x="0" y="26" width="${w}" height="15" fill="#f4ead2"/><rect x="0" y="66" width="${w}" height="15" fill="#f4ead2"/>` +
        Array.from(
          { length: 20 },
          (_, i) =>
            `<path d="M${i * 140 + 58} ${h}v-${h - 14}l12 -14l12 14v${h - 14}z" fill="#fbf4e2"/>`,
        ).join(""),
    }),
  );
  defile(
    1900,
    800,
    1,
    3400,
    (x, y) => {
      // un banc
      for (const d of [-1, 1])
        P({
          pts: rect(x + d * 100 - 9, y - 70, 18, 72),
          fill: "#55504a",
          lift: 3,
          jmp: 0,
        });
      P({
        pts: rrect(x - 140, y - 84, 280, 22, 8),
        fill: "#c98a4a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: rrect(x - 140, y - 150, 280, 20, 8),
        fill: "#c98a4a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: rrect(x - 140, y - 120, 280, 20, 8),
        fill: "#b97a3e",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
    },
    0.5,
  );
  // l'arbre contre lequel le vélo est appuyé, à l'arrêt
  group({ pivot: [0, 0], show: (t) => t >= COUPE.A2 - 0.3 && t < COUPE.C1 + 0.3 }, () => {
    P({
      pts: [
        [BX + 60, GY - 6],
        [BX + 84, GY - 300],
        [BX + 70, GY - 900],
        [BX + 190, GY - 900],
        [BX + 180, GY - 300],
        [BX + 214, GY - 6],
      ],
      fill: "#8a5a3a",
      stock: "kraft",
      lift: 6,
      jmp: 0,
      over: (w, h) =>
        `<path d="M${w * 0.4} ${h * 0.3}q14 60 0 130M${w * 0.62} ${h * 0.55}q-12 70 4 150M${w * 0.5} ${h * 0.82}q10 30 0 70" stroke="#6e4428" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.52}" cy="${h * 0.44}" rx="20" ry="30" fill="#6e4428"/>`,
    });
    P({
      pts: blob(BX + 130, GY - 800, 420, 240, 14, 5, 0.1),
      smooth: true,
      fill: "#3a9d6e",
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 9,
      jmp: 0,
    });
  });
  // --- le chemin ---
  frise(1, 2800, (j) =>
    P({
      pts: rect(0, 806, 2802, 112),
      fill: "#ecd6a6",
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 1.5,
      over: (w, h) =>
        `<rect width="${w}" height="9" fill="#c9b47c"/><rect y="${h - 7}" width="${w}" height="7" fill="#d8c08a"/>` +
        Array.from({ length: 70 }, (_, i) => {
          const x = rnd(i * 7 + 3) * w,
            y = 16 + rnd(i * 11 + 5) * (h - 34);
          return i % 3
            ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${5 + (i % 4) * 2}" ry="${3 + (i % 3)}" fill="${i % 2 ? "#cdb27a" : "#f6e7c2"}"/>`
            : `<path d="M${f1(x)} ${f1(y)}h${26 + (i % 5) * 8}" stroke="#d6bf8c" stroke-width="4" stroke-linecap="round"/>`;
        }).join(""),
    }),
  );
  // les fissures de la fin
  for (const [k, x0, x1, y0] of [
    [0, BX - 640, BX - 150, GY + 26],
    [1, BX + 250, BX + 620, GY + 40],
  ]) {
    const cl = [];
    for (let i = 0; i <= 9; i++)
      cl.push([lerp(x0, x1, i / 9), y0 + (i % 2 ? -13 : 11) * (0.5 + rnd(i + k * 9))]);
    P({
      pts: strip(cl, 13, 3),
      fill: "#5a4630",
      stock: "kraft",
      lift: 0,
      rim: false,
      jmp: 0,
      tin: tVibre + k * 0.55,
      from: [k ? 60 : -60, 0, 0],
      snd: false,
    });
  }
  // des cailloux qui sautent quand le sol tremble
  for (let i = 0; i < 9; i++) {
    const x = BX - 620 + i * 150 + rnd(i) * 60,
      y = GY + 14 + rnd(i + 4) * 44;
    P({
      pts: blob(x, y, 9 + (i % 3) * 3, 7 + (i % 2) * 2, 7, i, 0.2),
      smooth: true,
      fill: i % 2 ? "#b9a57a" : "#d9c9a0",
      lift: 2,
      jmp: 1.6,
      flow: true,
      show: (t) => t > COUPE.A5 && vA(t) < 30,
      anim: (t) => ({
        y: -Math.abs(secousse(t + i * 0.37)) * (14 + (i % 4) * 7),
        r: secousse(t + i) * 30,
      }),
    });
  }
  // --- le vélo et son pilote ---
  group({ pivot: [BX, GY], flow: true, anim: equip }, () => {
    velo(BX, GY, {
      res: 2,
      tourne: (t) =>
        (-DIST(t) / 112) * 57.3 -
        (t < G0 + 1 && t > tPat ? 420 * (1 - Math.exp(-(t - tPat) * 0.7)) : 0) -
        (t > tRal && t < LENT ? 380 * (1 - Math.exp(-(t - tRal) * 0.7)) : 0),
    });
    nounours(BX + 95, GY - 342, {
      s: 0.95,
      res: 2,
      show: monte,
      peur: (t) => trem(t) > 1.2 || (t > tOh + 0.3 && t < tProch),
      bras: (t) =>
        t > tProch
          ? 64 + 10 * Math.sin(t * 3)
          : t > tOh + 0.3
            ? 120 + 20 * Math.sin(t * 14)
            : 14 + trem(t) * 9 * (1 + Math.sin(t * 11)),
      anim: (t) => ({
        r: -0.8 * (0.5 + trem(t)) * Math.sin(t * 8.5 - 0.6),
        y: -2 * Math.abs(Math.sin(t * 11.5)) * (vA(t) > 40 ? 1 : 0),
      }),
    });
  });
  // le bras qui lance le vélo tout seul
  group(
    {
      pivot: [BX + 200, GY - 330],
      flow: true,
      show: (t) => t >= COUPE.A3 - 0.3 && t < COUPE.B3 + 0.3,
      anim: (t) => ({
        x:
          t < tLance
            ? 34 * E(t, tLance - 0.55, tLance - 0.18)
            : 34 -
              90 * E(t, tLance, tLance + 0.12) +
              (DIST(t) - DIST(tLance)) +
              60 * E(t, tLance + 0.15, tLance + 0.6),
        r: 8 * E(t, tLance + 0.1, tLance + 0.6),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [BX + 250, GY - 322],
            [BX + 520, GY - 250],
            [BX + 1100, GY - 150],
          ],
          74,
          96,
        ),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        extra: dots("p-raies", 0.5),
      });
      P({
        pts: rrect(BX + 228, GY - 366, 44, 86, 16),
        fill: "#fbf6ea",
        stock: "fine",
        lift: 10,
        jmp: 0,
      });
      P({
        pts: [
          [BX + 236, GY - 362],
          [BX + 190, GY - 370],
          [BX + 148, GY - 352],
          [BX + 140, GY - 326],
          [BX + 160, GY - 306],
          [BX + 200, GY - 296],
          [BX + 236, GY - 290],
        ],
        smooth: true,
        fill: "#f2c9a0",
        stock: "fine",
        lift: 11,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.3} ${h * 0.34}h${w * 0.3}M${w * 0.24} ${h * 0.56}h${w * 0.34}M${w * 0.3} ${h * 0.76}h${w * 0.3}" stroke="#c98f6a" stroke-width="4" stroke-linecap="round"/>`,
      });
    },
  );
  // --- l'herbe de devant ---
  frise(1, 2800, (j) =>
    P({
      pts: rect(0, 912, 2802, 520),
      fill: "#63ab4e",
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 1,
      over: (w, h) =>
        `<rect width="${w}" height="12" fill="#4f9440"/>` +
        Array.from({ length: 110 }, (_, i) => {
          const x = rnd(i * 13 + 7) * w,
            y = 10 + rnd(i * 17 + 9) * 200;
          return i % 7 === 0
            ? `<path d="M${f1(x)} ${f1(y + 34)}v-26" stroke="#3f8438" stroke-width="4"/><circle cx="${f1(x)}" cy="${f1(y + 4)}" r="11" fill="${["#fff6e0", "#ffd84a", "#f08aa8", "#e4572e"][i % 4]}"/><circle cx="${f1(x)}" cy="${f1(y + 4)}" r="4" fill="#f6b21a"/>`
            : `<path d="M${f1(x)} ${f1(y + 26)}l-7 -24l11 18l5 -26l5 30z" fill="#4f9440"/>`;
        }).join(""),
    }),
  );
  // les deux points d'appui
  for (const [d, tin] of [
    [-1, tDeux],
    [1, tPoints],
  ]) {
    P({
      pts: oval(BX + d * 180, GY - 1, 13, 13, 14),
      smooth: true,
      fill: "#e4342b",
      lift: 2,
      jmp: 0,
      tin,
      tout: COUPE.C1 + 0.3,
      snd: false,
    });
    P({
      pts: anneau(BX + d * 180, GY - 1, 34, 9),
      fill: "#e4342b",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      tin,
      tout: COUPE.C1 + 0.3,
      snd: false,
      flow: true,
      anim: (t) => ({ s: 1 + 0.16 * Math.sin((t - tin) * 7) }),
    });
    P({
      pts: arrowPts(BX + d * 180, GY + 150, 96, -90, 24),
      fill: "#e4342b",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tin + 0.07,
      tout: COUPE.C1 + 0.3,
      from: [0, 70, 0],
      snd: false,
      flow: true,
      anim: (t) => ({ y: 7 * Math.sin((t - tin) * 7) }),
    });
  }
  // le nounours tombé de sa selle (l'accroche), puis assis dans l'herbe quand on lance le vélo
  nounours(BX + 330, GY + 74, {
    s: 0.95,
    res: 2,
    show: (t) => (t >= tPat - 0.08 && t < G0 + 0.4) || (t >= COUPE.A3 - 0.3 && t < COUPE.B3 + 0.3),
    peur: (t) => t < tPat + 1.2 || (t > tLance - 0.1 && t < tLance + 1),
    bras: (t) =>
      t < G0 + 1
        ? 150 - 138 * E(t, tPat + 0.5, tPat + 0.9) + (t > tPq ? 70 * E(t, tPq, tPq + 0.25) : 0)
        : 12 + 126 * E(t, tLance + 0.1, tLance + 0.4) + 14 * Math.sin(t * 12),
    anim: (t) => {
      if (t > G0 + 1) return { x: 190 + (t > tLance ? DIST(t) - DIST(tLance) : 0), y: 0 };
      const u = lin(t, tPat - 0.08, tPat + 0.52);
      return {
        x: lerp(-235, 0, u),
        y: lerp(-416, 0, u * u) - 170 * Math.sin(Math.PI * u),
        r: -360 * EASES.out(u) + 7 * wob(t, tPat + 0.52, 3, 3),
        sy: 1 - 0.16 * wob(t, tPat + 0.52, 4, 5),
      };
    },
  });
  // les étoiles qui tournent autour de sa tête
  for (let i = 0; i < 3; i++)
    P({
      pts: starPts(BX + 330, GY - 170, 22, 10, 5, i),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      flow: true,
      show: (t) => t > tPat + 0.6 && t < tPq + 0.1,
      anim: (t) => ({
        x: 84 * Math.cos(t * 5 + (i * TAU) / 3),
        y: 20 * Math.sin(t * 5 + (i * TAU) / 3),
        r: t * 200,
        s: 0.8 + 0.2 * Math.sin(t * 5 + (i * TAU) / 3),
      }),
    });
  // la poussière des deux chutes
  for (const t0 of [tPat + 0.16, tRal + 0.36])
    for (let i = 0; i < 5; i++)
      P({
        pts: blob(BX - 190 + i * 100, GY + 6, 56, 40, 9, i + t0, 0.16),
        smooth: true,
        fill: "#f6ead0",
        stock: "sugar",
        alpha: 0.92,
        lift: 3,
        jmp: 0,
        flow: true,
        show: (t) => t >= t0 + i * 0.03 && t < t0 + 0.95,
        anim: (t) => {
          const u = lin(t, t0 + i * 0.03, t0 + 0.95);
          return {
            x: (i - 2) * 46 * EASES.out(u),
            y: -(30 + (i % 2) * 40) * EASES.out(u),
            s: 0.4 + 1.1 * EASES.out(u),
            a: 1 - u * u,
          };
        },
      });
  // le fantôme du vélo
  P({
    pts: [
      [BX - 100, GY - 60],
      [BX - 104, GY - 220],
      [BX - 60, GY - 300],
      [BX + 20, GY - 320],
      [BX + 90, GY - 290],
      [BX + 120, GY - 210],
      [BX + 122, GY - 60],
      [BX + 84, GY - 96],
      [BX + 48, GY - 56],
      [BX + 10, GY - 96],
      [BX - 28, GY - 56],
      [BX - 64, GY - 96],
    ],
    smooth: true,
    fill: "#fdfcf6",
    stock: "fine",
    alpha: 0.93,
    lift: 14,
    jmp: 0,
    flow: true,
    pivot: [BX, GY - 180],
    show: (t) => t >= tFant - 0.05 && t < LENT,
    anim: (t) => ({
      y: 120 - 330 * E(t, tFant - 0.05, tFant + 1.2) + 12 * Math.sin(t * 5),
      x: 36 * Math.sin(t * 2.6),
      r: 6 * Math.sin(t * 2.6 + 1),
      s: 0.5 + 0.5 * E(t, tFant - 0.05, tFant + 0.3),
      a: E(t, tFant - 0.05, tFant + 0.15) * (1 - E(t, LENT - 0.4, LENT - 0.05)),
    }),
    over: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.34}" rx="15" ry="22" fill="${INK}"/><ellipse cx="${w * 0.64}" cy="${h * 0.34}" rx="15" ry="22" fill="${INK}"/><ellipse cx="${w * 0.5}" cy="${h * 0.58}" rx="20" ry="26" fill="${INK}"/><circle cx="${w * 0.2}" cy="${h * 0.5}" r="12" fill="#f8c9d2" opacity=".8"/><circle cx="${w * 0.8}" cy="${h * 0.5}" r="12" fill="#f8c9d2" opacity=".8"/>`,
  });
  // l'escargot qui double le nounours
  escargot(BX + 640, GY + 84, {
    s: 0.9,
    res: 2,
    show: (t) => t >= LENT && t < COUPE.H1 + 0.3,
    anim: (t) => ({ x: -(t - LENT) * 400, y: -3 * Math.abs(Math.sin(t * 6)) }),
  });
  // les traits de vitesse
  for (let i = 0; i < 7; i++)
    P({
      pts: rrect(0, 330 + i * 78 + (i % 2) * 20, 190 + (i % 3) * 90, 9, 4, 2),
      fill: "#ffffff",
      stock: "none",
      alpha: 0.8,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => vA(t) > 700,
      anim: (t) => ({ x: boucle(i * 430 + t * 2100, 3000) - 500 }),
    });
  // les points d'interrogation
  letters("?", BX + 256, GY - 470, { size: 170, tin: tPq, tout: G0 + 0.4, n0: 2 });
  letters("?", BX - 420, GY - 640, { size: 190, tin: tTremble, n0: 4 });
  onomato("PATATRAS !", tPat + 0.02, 330, 120, { size: 124, dur: 1.25 });
  onomato("PAF !", tRal + 0.3, 700, 150, { size: 140, dur: 0.8, k: 1 });
  // --- tout devant, flou ---
  for (const [x0, w, c] of [
    [300, 240, "#2f7a3a"],
    [2050, 300, "#3b8a44"],
    [2700, 220, "#2f7a3a"],
  ])
    defile(
      x0,
      1100,
      1.5,
      3400,
      (x, y) =>
        P({
          layer: "front",
          pts: blob(x, y, w, w * 0.5, 12, x0, 0.18),
          smooth: true,
          fill: c,
          stock: "sugar",
          lift: 0,
          jmp: 0,
        }),
      0.6,
    );
  label(110, 70, "deux tout petits points d'appui", {
    tin: tDeux + 0.12,
    tout: COUPE.C1 - 0.2,
  });
  label(110, 70, "un vélo lancé tout seul", { tin: tLance + 0.7, tout: COUPE.B3 - 0.2 });
  label(250, 880, "la prochaine fois : pourquoi la Terre tremble ?", { tin: tProch });
}

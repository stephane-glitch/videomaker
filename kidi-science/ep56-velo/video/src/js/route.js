/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le chemin vu de dos. Le nounours s'éloigne de nous : on voit le vélo pencher, la roue avant tourner,
//           et les roues revenir sous lui. Le paysage vient vers nous (arbres, piquets, cailloux).
{
  const S = set(
    "B",
    [
      ["sky", 0.2],
      ["far", 0.5],
      ["world", 1],
    ],
    { res: 2 },
  );
  const tSi = cue("b-3", "Si"),
    tRattrape = cue("b-3", "rattrape"),
    tPenche = cue("c-2", "penche"),
    tRoue = cue("c-2", "roue"),
    tTourne = cue("c-2", "tourne"),
    tPart = cue("c-2", "part"),
    tRev = cue("c-2", "reviennent"),
    C3 = cue("c-3") - 0.3,
    C4 = cue("c-4"),
    tRedresse = cue("d-1", "redresse"),
    tTomber = cue("e-2", "tomber"),
    tRattraper = cue("e-2", "rattraper"),
    END = SCHED.total;
  const VPX = 960,
    HOR = 440,
    BOT = 1000,
    GYB = 934,
    H = 543, // hauteur du nounours au-dessus du sol : là où est « son poids »
    rad = Math.PI / 180;
  const ere = (t) => (t < COUPE.C2 ? 1 : t < COUPE.C3 + 0.3 ? 2 : t < COUPE.A4 + 0.3 ? 3 : 4);
  // l'angle dont le vélo penche (négatif : à gauche)
  const demo = (t) =>
    -18 * E(t, tPenche - 0.05, tPenche + 0.95) * (1 - E(t, tPart + 0.25, tRev + 0.75)) +
    2.5 * wob(t, tRev + 0.75, 1.4, 3);
  const balance = (t, A, T, t0) => A * Math.sin(((t - t0) / T) * TAU);
  const penche = (t) => {
    const e = ere(t);
    if (e === 1) return balance(t, 5.5 + 5 * E(t, tSi, tSi + 0.6), 1.5, COUPE.B1);
    if (e === 2)
      return t < C3
        ? demo(t) + balance(t, 2.2 * (1 - E(t, tPenche - 0.6, tPenche - 0.1)), 1.3, COUPE.B2)
        : balance(t, 5 * E(t, C3, C3 + 0.5), 1.1, C3);
    if (e === 3)
      return kf(t, [
        [COUPE.B3 + 0.3, 0],
        [tRedresse - 0.5, 10, "in"],
        [tRedresse - 0.05, 10],
        [tRedresse + 0.65, 0],
        [tRedresse + 0.9, -5],
        [tRedresse + 1.3, 0],
      ]);
    return balance(t, -9, 2.7, tTomber - 0.5);
  };
  // la roue avant : elle tourne du côté où le vélo penche
  const guidon = (t) => {
    const e = ere(t);
    if (e === 2 && t < C3)
      return (
        -27 * E(t, tTourne - 0.4, tTourne + 0.2) * (1 - E(t, tRev + 0.1, tRev + 0.8)) -
        (penche(t + 0.03) - penche(t - 0.03)) * 4 * (t < tPenche - 0.1 ? 1 : 0)
      );
    if (e === 3)
      return kf(t, [
        [tRedresse - 0.5, 0],
        [tRedresse - 0.1, 22],
        [tRedresse + 0.45, 22],
        [tRedresse + 0.7, 0],
        [tRedresse + 0.9, -11],
        [tRedresse + 1.2, -11],
        [tRedresse + 1.35, 0],
      ]);
    return -(penche(t + 0.03) - penche(t - 0.03)) * 7.5;
  };
  // où est « le poids » (le nounours), et où sont les roues
  const XFIN = H * Math.sin(-18 * rad);
  const poids = (t) => {
    const e = ere(t);
    if (e === 1) return 0;
    if (e === 2) return t < tPart + 0.25 ? H * Math.sin(demo(t) * rad) : XFIN;
    if (e === 3)
      return kf(t, [
        [COUPE.B3 + 0.3, 0],
        [tRedresse - 0.5, 94, "in"],
        [tRedresse + 0.65, 94],
        [tRedresse + 0.9, 47],
        [tRedresse + 1.3, 47],
      ]);
    return 0;
  };
  const roues = (t) => poids(t) - H * Math.sin(penche(t) * rad);
  // la vitesse à laquelle le paysage vient vers nous
  const vB = (t) => [0, 2, 1.5, 3.4, 2.2][ere(t)];
  const DISTB = parcours(vB, END + 1);
  const pilote = (t) => ere(t) !== 3 || t < COUPE.B3 - 0.3;
  S.ones = (t) => (t > tPenche - 0.1 && t < tRev + 1) || ere(t) === 3;
  sfx(tSi + 0.2, "sonnette", 0.25);
  sfx(tPenche, "whoosh", 0.25);
  sfx(tTourne - 0.3, "tic", 0.45);
  sfx(tPart, "whoosh", 0.3);
  sfx(tRev + 0.75, "chime", 0.35);
  sfx(C4 + 0.4, "tic", 0.3);
  sfx(tRedresse - 0.1, "tic", 0.4);
  sfx(tRedresse + 0.65, "chime", 0.3);
  sfx(tTomber, "whoosh", 0.25);
  sfx(tRattraper, "chime", 0.3);
  S.cam = camKeys([
    [COUPE.B1, { x: 960, y: 560, z: 1.0 }],
    [tSi, { x: 960, y: 556, z: 1.07 }, "lin"],
    [tSi + 0.55, { x: 960, y: 500, z: 1.26 }],
    [COUPE.C2, { x: 960, y: 496, z: 1.33 }, "lin"],
    [COUPE.B2, { x: 960, y: 560, z: 1.02 }, "hold"],
    [tPenche - 0.1, { x: 955, y: 558, z: 1.08 }, "lin"],
    [tPenche + 0.7, { x: 900, y: 570, z: 1.2 }],
    [tRoue - 0.2, { x: 896, y: 572, z: 1.24 }, "lin"],
    [tRoue + 0.45, { x: 900, y: 730, z: 1.62 }],
    [tPart - 0.15, { x: 896, y: 734, z: 1.68 }, "lin"],
    [tPart + 0.6, { x: 870, y: 590, z: 1.12 }],
    [C3 - 0.01, { x: 850, y: 586, z: 1.18 }, "lin"],
    [C3, { x: 960 + XFIN, y: 400, z: 1.72 }, "hold"],
    [COUPE.C3, { x: 960 + XFIN, y: 394, z: 1.9 }, "lin"],
    [COUPE.B3, { x: 960, y: 610, z: 1.1 }, "hold"],
    [COUPE.A4, { x: 1010, y: 600, z: 1.24 }, "lin"],
    [COUPE.B4, { x: 960, y: 550, z: 1.0 }, "hold"],
    [COUPE.H2, { x: 960, y: 520, z: 1.2 }, "lin"],
  ]);
  // --- le ciel ---
  P({
    layer: "sky",
    pts: rect(-500, -400, 2920, 1500),
    fill: "#a9dcf4",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    defs: `<linearGradient id="cielB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbdea"/><stop offset=".5" stop-color="#cdebf9"/><stop offset=".62" stop-color="#fbf3d0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielB)"/>`,
  });
  lueur(480, 250, 560, 560, "#fff7c2", { layer: "sky", a: 0.85 });
  P({
    layer: "sky",
    pts: starPts(480, 250, 118, 86, 14, 0.1),
    fill: "#f6b21a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: [480, 250],
    flow: true,
    anim: (t) => ({ r: t * 9 }),
  });
  P({
    layer: "sky",
    pts: oval(480, 250, 78, 78, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  cloud(1300, 150, 240, { layer: "sky", drift: 14, wrap: 2700, seed: 5 });
  cloud(300, 90, 170, { layer: "sky", drift: 9, wrap: 2700, seed: 11, alpha: 0.85 });
  cloud(2100, 230, 200, { layer: "sky", drift: 18, wrap: 2700, seed: 21 });
  // --- l'horizon : collines, village, éolienne ---
  {
    const pts = [];
    for (let x = -500; x <= 2440; x += 70)
      pts.push([x, 400 - 50 * Math.sin(x / 330 + 1) - 26 * Math.sin(x / 120)]);
    pts.push([2440, 620], [-500, 620]);
    P({
      layer: "far",
      pts,
      fill: "#a6d49a",
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 3,
      jmp: 0,
    });
    const p2 = [];
    for (let x = -500; x <= 2440; x += 70)
      p2.push([x, 446 - 30 * Math.sin(x / 260 + 3) - 14 * Math.sin(x / 90 + 1)]);
    p2.push([2440, 640], [-500, 640]);
    P({
      layer: "far",
      pts: p2,
      fill: "#84c27a",
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 3,
      jmp: 0,
      over: (w, h) =>
        [380, 1500, 2300]
          .map(
            (mx, i) =>
              `<rect x="${mx}" y="${22 + i * 8}" width="56" height="40" fill="#fbf1dc"/><path d="M${mx - 8} ${22 + i * 8}l36 -28l36 28z" fill="${["#d9642f", "#b4472a", "#e08a3c"][i]}"/><circle cx="${mx + 100}" cy="${30 + i * 8}" r="24" fill="#4f9a5c"/><circle cx="${mx - 50}" cy="${40 + i * 8}" r="18" fill="#5aa866"/>`,
          )
          .join(""),
    });
    // l'éolienne
    P({
      layer: "far",
      pts: strip(
        [
          [1420, 420],
          [1420, 250],
        ],
        12,
        6,
      ),
      fill: "#fbf6ea",
      stock: "fine",
      lift: 3,
      jmp: 0,
    });
    group({ pivot: [1420, 250], flow: true, anim: (t) => ({ r: t * 50 }) }, () => {
      for (let i = 0; i < 3; i++)
        P({
          layer: "far",
          pts: tourne(
            [
              [1420, 250],
              [1428, 200],
              [1420, 150],
              [1412, 200],
            ],
            1420,
            250,
            i * 120,
          ),
          fill: "#fbf6ea",
          stock: "fine",
          lift: 4,
          jmp: 0,
        });
    });
  }
  // --- les prés et le chemin ---
  P({
    pts: rect(-700, HOR - 6, 3320, 1100),
    fill: "#74b95a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    defs: `<linearGradient id="preB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccf7c"/><stop offset=".5" stop-color="#6fb556"/><stop offset="1" stop-color="#5aa246"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#preB)"/>`,
  });
  // un champ de blé à droite, un pré plus sombre à gauche
  P({
    pts: [
      [VPX + 60, HOR],
      [2620, HOR],
      [2620, HOR + 150],
      [VPX + 330, HOR + 150],
    ],
    fill: "#e9cf6a",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    extra: dots("p-raies", 0.5),
  });
  P({
    pts: [
      [-700, HOR + 40],
      [VPX - 130, HOR + 40],
      [VPX - 420, HOR + 210],
      [-700, HOR + 210],
    ],
    fill: "#5fa84c",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    extra: dots("p-hach", 0.5),
  });
  const bord = (d, w0, w1) => [
    [VPX + d * w0, HOR],
    [VPX + d * (w0 + (w1 - w0) * 1.75), HOR + (BOT - HOR) * 1.75],
  ];
  P({
    pts: [
      [VPX - 24, HOR],
      [VPX + 24, HOR],
      [VPX + 24 + 500 * 1.75, HOR + 560 * 1.75],
      [VPX - 24 - 500 * 1.75, HOR + 560 * 1.75],
    ],
    fill: "#ecd6a6",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1.5,
    defs: `<linearGradient id="cheminB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e7c2"/><stop offset=".45" stop-color="#ecd6a6"/><stop offset="1" stop-color="#dcc28c"/></linearGradient>`,
    over: (w, h) => `<path d="M${w / 2 - 24} 0h48L${w} ${h}H0z" fill="url(#cheminB)"/>`,
  });
  for (const d of [-1, 1])
    P({
      pts: strip(bord(d, 24, 524), 4, 46),
      fill: "#c9b47c",
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
    });
  // ce qui vient vers nous : `lat` = écart au milieu du chemin (en px, à la hauteur du vélo), z0 = son tour dans la file
  const ZF = 14,
    ZN = 0.62;
  const passe = (lat, z0, fn) =>
    group(
      {
        pivot: [VPX + lat, BOT],
        flow: true,
        anim: (t) => {
          const p = 1 / (ZF - boucle(z0 + DISTB(t), ZF - ZN));
          return {
            x: lat * (p - 1),
            y: (BOT - HOR) * (p - 1),
            s: p,
            a: E(p, 0.074, 0.105),
          };
        },
      },
      () => fn(VPX + lat, BOT),
    );
  // des cailloux et des taches sur le chemin
  for (let i = 0; i < 12; i++) {
    const lat = (i % 2 ? 1 : -1) * (150 + rnd(i * 3) * 280);
    passe(lat, i * 1.12 + rnd(i) * 0.5, (x, y) =>
      P({
        pts: blob(x, y, 26 + (i % 3) * 16, 9 + (i % 2) * 5, 8, i, 0.2),
        smooth: true,
        fill: i % 3 ? "#d6bf8c" : "#f6e7c2",
        stock: "sugar",
        lift: i % 3 ? 0 : 2,
        rim: false,
        jmp: 0,
      }),
    );
  }
  // des touffes de fleurs au bord
  for (let i = 0; i < 8; i++) {
    const d = i % 2 ? 1 : -1;
    passe(d * (600 + rnd(i * 7) * 160), i * 1.67 + 0.4, (x, y) =>
      P({
        pts: blob(x, y - 26, 70, 34, 9, i, 0.2),
        smooth: true,
        fill: "#4f9440",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        over: (w, h) =>
          Array.from(
            { length: 5 },
            (_, k) =>
              `<circle cx="${f1(w * (0.16 + k * 0.17))}" cy="${f1(h * (0.3 + 0.3 * rnd(i + k)))}" r="9" fill="${["#fff6e0", "#ffd84a", "#f08aa8", "#e4572e"][(i + k) % 4]}"/>`,
          ).join(""),
      }),
    );
  }
  // les piquets de la barrière, à gauche
  for (let i = 0; i < 9; i++)
    passe(-600, i * 1.487, (x, y) =>
      P({
        pts: [
          [x - 17, y],
          [x - 17, y - 170],
          [x, y - 196],
          [x + 17, y - 170],
          [x + 17, y],
        ],
        fill: "#fbf4e2",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      }),
    );
  // les arbres, des deux côtés, et deux réverbères à droite
  for (let i = 0; i < 6; i++) {
    const d = i % 2 ? 1 : -1;
    passe(d * (860 + (i % 3) * 90), i * 2.23 + 0.8, (x, y) =>
      arbre(x, y, { s: 1.5 + (i % 3) * 0.15, jmp: 0, wind: 0.6 }),
    );
  }
  for (let i = 0; i < 2; i++)
    passe(640, i * 6.7 + 4, (x, y) => {
      P({ pts: rect(x - 11, y - 640, 22, 640), fill: "#2f5d50", stock: "fine", lift: 5, jmp: 0 });
      P({
        pts: rrect(x - 56, y - 716, 112, 80, 26),
        fill: "#fff3b8",
        stock: "fine",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: rrect(x - 68, y - 734, 136, 26, 10),
        fill: "#2f5d50",
        stock: "fine",
        lift: 8,
        jmp: 0,
      });
    });
  // la trace des pneus derrière le vélo
  P({
    pts: [
      [VPX - 9, GYB],
      [VPX + 9, GYB],
      [VPX + 30, 1400],
      [VPX - 30, 1400],
    ],
    fill: "#cdb27a",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    flow: true,
    pivot: [VPX, GYB],
    anim: (t) => ({ x: roues(t), r: -(roues(t) - roues(t - 0.4)) * 0.16 }),
  });
  // le fil à plomb : là où est le poids du nounours
  group(
    {
      pivot: [VPX, GYB],
      flow: true,
      show: (t) => t > tPenche - 0.4 && t < C3,
      anim: (t) => ({ x: poids(t) }),
    },
    () => {
      P({
        pts: rect(VPX - 4, GYB - H, 8, H + 6),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        tin: tPenche - 0.35,
        snd: false,
        over: (w, h) =>
          `<path d="M${w / 2} 0V${h}" stroke="#e4342b" stroke-width="7" stroke-dasharray="20 14" stroke-linecap="round"/>`,
      });
      P({
        pts: oval(VPX, GYB + 8, 30, 12, 14),
        smooth: true,
        fill: "#e4342b",
        stock: "sugar",
        lift: 0,
        rim: false,
        jmp: 0,
        tin: tPenche - 0.3,
        snd: false,
        flow: true,
        anim: (t) => ({ s: 1 + 0.14 * Math.sin(t * 7) }),
      });
    },
  );
  // --- le vélo, vu de dos ---
  veloDos(VPX, GYB, {
    res: 2,
    anim: (t) => ({
      x: roues(t),
      r: penche(t),
      y: 1.6 * Math.sin(t * 21),
    }),
    guidon,
    more: (q) =>
      nounours(...q(0, -448), {
        s: 1.25,
        res: 2,
        dos: true,
        show: pilote,
        bras: (t, d) => 46 + d * guidon(t) * 0.35,
        anim: (t) => ({ r: -0.35 * penche(t), y: -2.5 * Math.abs(Math.sin(t * 10.5)) }),
      }),
  });
  // les flèches « il penche » / « il se rattrape »
  for (const d of [-1, 1])
    P({
      pts: curveStrip(
        [
          [VPX + d * 150, 250],
          [VPX + d * 250, 300],
          [VPX + d * 310, 400],
        ],
        22,
      ).concat([]),
      fill: "#e4342b",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      flow: true,
      show: (t) => (ere(t) === 1 || ere(t) === 4) && d * penche(t) > 3.2,
      anim: (t) => ({ x: roues(t) * 0.4, s: 1 + 0.06 * Math.sin(t * 16) }),
      free: `<path d="M${VPX + d * 286} ${410}l${d * 24} ${44}l${d * 26} ${-50}z" fill="#e4342b"/>`,
    });
  // les petits coups de guidon
  for (const d of [-1, 1])
    for (let k = 0; k < 2; k++)
      P({
        pts: curveStrip(
          [
            [VPX + XFIN + d * (214 + k * 34), GYB - 566],
            [VPX + XFIN + d * (232 + k * 38), GYB - 528],
            [VPX + XFIN + d * (214 + k * 34), GYB - 490],
          ],
          9,
        ),
        fill: "#e4342b",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        flow: true,
        show: (t) => t > C4 + 0.3 && t < COUPE.C3 + 0.3 && d * guidon(t) > 2.5,
      });
  label(110, 70, "il penche… et il se rattrape", { tin: tSi + 0.45, tout: COUPE.C2 - 0.25 });
  label(110, 70, "il penche à gauche", { tin: tPenche + 0.15, tout: tRoue - 0.3 });
  label(110, 70, "la roue avant tourne à gauche", { tin: tRoue + 0.1, tout: tPart - 0.3 });
  label(110, 70, "les roues reviennent sous lui", { tin: tRev - 0.2, tout: C3 - 0.25 });
  label(110, 70, "de tout petits coups de guidon", { tin: C4 + 0.45, tout: COUPE.C3 - 0.25 });
  label(110, 70, "il se redresse tout seul !", { tin: tRedresse - 0.1, tout: COUPE.A4 - 0.2 });
}

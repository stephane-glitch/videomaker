/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor H : le pré. Entre deux petites maisons-neurones, de l'herbe haute. Le nounours passe une fois (une trace),
//       puis repasse, repasse… : un vrai chemin. Quand il n'y passe plus, l'herbe repousse.
//       Plus loin dans le même décor : le panneau des tables de multiplication, mangé par l'herbe pendant les vacances. =====
{
  const S = set(
    "H",
    [
      ["world", 1],
      ["front", 1.25, 3],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const H0 = COUPE.PRE,
    tSentier = cue("h-2", "sentier"),
    tPremiere = cue("h-2", "première"),
    tPeine = cue("h-2", "peine"),
    tForce = cue("h-2", "force", 1), // (le premier « force » est dans « renforcent »)
    tRepasser = cue("h-2", "repasser"),
    tVrai = cue("h-2", "vrai"),
    P0 = COUPE.POESIE,
    tRepete = cue("h-3", "répète"),
    tPoesie = cue("h-3", "poésie"),
    tTrace = cue("h-3", "trace"),
    tTete = cue("h-3", "tête"),
    tVoila = cue("h-4", "Voilà"),
    G0 = COUPE.REPOUSSE,
    tHerbe = cue("h-4", "herbe"),
    tRepousse = cue("h-4", "repousse"),
    V0 = COUPE.TABLES,
    tTables = cue("h-5", "tables"),
    tDisparu = cue("h-5", "disparu"),
    tVacances = cue("h-5", "vacances"),
    H1 = COUPE.FIN,
    HOR = 430, // la ligne d'horizon
    CY = 720, // l'axe du chemin
    OX0 = 7000, // le coin des vacances, plus loin dans le même décor
    XA = 520, // devant la maison de gauche
    XB = 2140; // devant la maison de droite
  // ---------- les passages du nounours : [départ, arrivée, sens] ----------
  const PASSES = [
    [tPremiere - 0.25, tPeine + 0.45, 1], // la première fois : il passe à peine
    [tForce - 0.1, tForce + 0.42, -1], // à force de repasser…
    [tForce + 0.42, tForce + 0.9, 1],
    [tForce + 0.9, tRepasser + 0.5, -1],
    [tRepasser + 0.5, tVrai - 0.15, 1],
  ];
  // le moment où le passage p arrive en x
  const quand = (p, x) => {
    const [a, b, dir] = PASSES[p],
      u = dir > 0 ? (x - XA) / (XB - XA) : (XB - x) / (XB - XA);
    return lerp(a, b, clamp(u));
  };
  // l'herbe repousse : du bord vers le milieu
  const tPousse = (thr) => G0 + 0.25 + (5 - thr) * 0.42;
  // où est le nounours
  const nx = (t) => {
    if (t >= P0 && t < G0) return lerp(XA + 200, XB - 260, lin(t, P0 - 0.3, G0 + 0.2)); // il récite en marchant
    if (t >= G0) return XA - 40; // il s'est assis devant la maison : il ne passe plus
    let x = XA;
    for (const [a, b, dir] of PASSES) {
      if (t < a) break;
      const u = EASES.io(lin(t, a, b));
      x = dir > 0 ? lerp(XA, XB, u) : lerp(XB, XA, u);
    }
    if (t > tVrai - 0.15) x = lerp(XB, 1330, E(t, tVrai - 0.15, tVrai + 0.5)); // il revient au milieu, tout fier
    return x;
  };
  const marche = (t) =>
    PASSES.some(([a, b]) => t > a && t < b) ||
    (t > tVrai - 0.15 && t < tVrai + 0.5) ||
    (t > P0 - 0.3 && t < G0);
  // =============== le ciel, les collines, le pré ===============
  const paysage = (ox, ciel, pre) => {
    P({
      pts: rect(ox - 900, -500, 4000, 1100),
      fill: ciel,
      stock: "coton",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.4,
    });
    P({
      pts: band(ox - 900, ox + 3100, 330, 620, 5 + ox, 50, 300),
      smooth: true,
      fill: "#a9d08a",
      stock: "coton",
      lift: 2,
      jmp: 0,
      res: 0.5,
    });
    P({
      pts: rect(ox - 900, HOR, 4000, 1300, 2, 0),
      fill: pre,
      stock: "coton",
      lift: 3,
      pad: 0,
      jmp: 0,
      res: 0.4,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".22"/>`,
    });
  };
  paysage(0, "#bfe3f2", "#8cc46e");
  lueur(1300, 120, 1100, 520, "#fff6dc", { a: 0.6 });
  cloud(400, 140, 220, { lift: 2, drift: 10, wrap: 3000 });
  cloud(1700, 220, 170, { lift: 2, drift: 7, wrap: 3000 });
  // le soleil : il file dans le ciel quand le temps passe (« si tu n'y passes plus… »)
  P({
    pts: oval(600, 200, 80, 80, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      x: 1500 * E(t, G0, V0),
      y: -120 * Math.sin(Math.PI * E(t, G0, V0)),
      s: 1 + 0.03 * Math.sin(t * 3),
    }),
  });
  // ---------- les deux maisons-neurones : rondes, avec des yeux, un toit, une cheminée ----------
  const maison = (x, c1, c2, toit, regard) => {
    P({ pts: rect(x + 60, HOR - 250, 50, 110, 2, 2), fill: toit, stock: "sugar", lift: 3, jmp: 0 });
    P({
      pts: oval(x, HOR + 100, 210, 190, 24),
      smooth: true,
      fill: c1,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [x, HOR + 290],
      anim: (t) => ({
        s:
          1 +
          0.012 * Math.sin(t * 2 + x) +
          0.05 *
            Math.abs(Math.sin((t - P0) * 3.2 + (x > 1000 ? 1.6 : 0))) *
            (t > tTrace - 0.2 && t < G0 ? 1 : 0),
      }),
    });
    P({
      pts: [
        [x - 250, HOR - 30],
        [x, HOR - 230],
        [x + 250, HOR - 30],
      ],
      smooth: false,
      fill: toit,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      extra: dots("p-raies", 0.3),
    });
    P({ pts: rrect(x - 44, HOR + 150, 88, 142, 40, 4), fill: c2, stock: "sugar", lift: 3, jmp: 0 });
    for (const d of [-1, 1]) {
      P({
        pts: oval(x + d * 76, HOR + 60, 36, 39, 14),
        smooth: true,
        fill: "#fff",
        stock: "none",
        lift: 1,
        jmp: 0,
      });
      P({
        pts: oval(x + d * 76, HOR + 60, 18, 18, 12),
        smooth: true,
        fill: INK,
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        flow: true,
        anim: (t) => ({ x: clamp((nx(t) - x) / 500, -1, 1) * 14, y: 5 }),
      });
    }
  };
  maison(300, NEUR, NEUR3, "#c96f6a", 1);
  maison(2360, RECV, RECV2, "#5f9f8f", -1);
  // quelques arbres, au fond
  for (const x of [-300, 760, 1320, 1900, 2900]) {
    P({
      pts: rect(x - 14, HOR - 150, 28, 170, x, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: blob(x, HOR - 200, 100, 110, 12, x, 0.12),
      smooth: true,
      fill: "#5fa85a",
      stock: "coton",
      lift: 5,
      jmp: 0,
      pivot: [x, HOR - 100],
      flow: true,
      anim: (t) => ({ r: 1.6 * Math.sin(t * 1.3 + x) }),
    });
  }
  // ---------- le chemin : une trace d'herbe couchée, puis de la terre, puis un vrai chemin (formes de rechange) ----------
  const etape = (t) => {
    if (t >= G0) return t < tPousse(4) ? 4 : t < tPousse(2) ? 2 : t < tPousse(1) + 0.3 ? 1 : 0;
    let e = 0;
    PASSES.forEach(([a, b], p) => {
      if (t > b) e = p + 1;
    });
    return e;
  };
  // la trace : elle s'allonge derrière lui pendant le premier passage
  P({
    pts: rect(XA, CY - 24, XB - XA, 48, 3, 4),
    fill: "#a6d684",
    stock: "coton",
    lift: 1,
    jmp: 0,
    pivot: [XA, CY],
    flow: true,
    show: (t) => t > PASSES[0][0] + 0.1 && (t < G0 || etape(t) >= 1),
    anim: (t) => ({ sx: Math.max(0.01, lin(t, PASSES[0][0], PASSES[0][1])) }),
  });
  [
    [70, "#dcc590", 2],
    [140, "#e3cf9c", 4],
  ].forEach(([h, c, e0]) =>
    P({
      pts: rect(XA - 20, CY - h / 2, XB - XA + 40, h, 3, 5),
      fill: c,
      stock: "coton",
      lift: 2,
      jmp: 0,
      pivot: [(XA + XB) / 2, CY],
      flow: true,
      show: (t) => etape(t) >= e0,
      anim: (t) => ({ sy: 1 + 0.25 * Math.max(0, wob(t, PASSES[e0 - 1][1], 3, 6)) }),
      extra:
        e0 === 4
          ? (w, hh) =>
              Array.from(
                { length: 40 },
                (_, k) =>
                  `<ellipse cx="${f1(rnd(k * 3) * w)}" cy="${f1(hh * (0.15 + 0.7 * rnd(k * 7)))}" rx="${f1(10 + 12 * rnd(k))}" ry="${f1(6 + 5 * rnd(k + 2))}" fill="#c9b27c"/>`,
              ).join("")
          : undefined,
    }),
  );
  sfx(PASSES[1][1], "pop", 0.24);
  sfx(PASSES[3][1], "pop", 0.3);
  // ---------- l'herbe : des touffes partout ; celles du chemin se couchent à chaque passage, puis repoussent ----------
  const touffe = (x, y, s, k, o = {}) =>
    P({
      pts: [
        [x - 34 * s, y],
        [x - 28 * s, y - 50 * s - 20 * s * rnd(k)],
        [x - 14 * s, y - 16 * s],
        [x - 4 * s, y - 78 * s - 20 * s * rnd(k + 2)],
        [x + 8 * s, y - 18 * s],
        [x + 22 * s, y - 58 * s - 20 * s * rnd(k + 4)],
        [x + 32 * s, y],
      ],
      fill: ["#5fa85a", "#6fb86a", "#4f9a50"][k % 3],
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [x, y],
      ...o,
    });
  // les touffes du pré (hors du chemin) : elles ondulent
  for (let k = 0; k < 90; k++) {
    const x = -500 + rnd(k * 3 + 1) * 3700,
      y = HOR + 90 + rnd(k * 7 + 2) * 760;
    if (Math.abs(y - CY) < 120 && x > XA - 120 && x < XB + 120) continue;
    if (Math.abs(x - 300) < 280 && y < HOR + 330) continue;
    if (Math.abs(x - 2360) < 280 && y < HOR + 330) continue;
    touffe(x, y, 0.8 + 0.6 * ((y - HOR) / 800), k, {
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.6 + k) }),
    });
  }
  // des fleurs dans le pré
  for (let k = 0; k < 46; k++) {
    const ox = k < 30 ? 0 : OX0,
      x = ox + -300 + rnd(k * 5 + 11) * (k < 30 ? 3300 : 1900),
      y = HOR + 110 + rnd(k * 9 + 4) * 740;
    if (ox === 0 && Math.abs(y - CY) < 130 && x > XA - 120 && x < XB + 120) continue;
    const r = 13 + 9 * ((y - HOR) / 800);
    P({
      pts: starPts(x, y - r * 2.2, r, r * 0.55, 5, k),
      smooth: true,
      fill: ["#fffdf6", "#ffd84a", "#ff8fb0", "#e0473a"][k % 4],
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 1.4 + k) }),
      over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${r * 0.3}" fill="#f2b134"/>`,
    });
  }
  // deux papillons
  for (let k = 0; k < 2; k++)
    for (const d of [-1, 1])
      P({
        pts: [
          [0, 0],
          [d * 30, -26],
          [d * 34, 4],
          [d * 16, 16],
        ],
        smooth: true,
        fill: k ? "#ff8fb0" : "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({
          x: 900 + k * 900 + 320 * Math.sin(t * 0.5 + k * 2),
          y: HOR + 150 + k * 60 + 60 * Math.sin(t * 1.3 + k),
          sx: 0.3 + 0.7 * Math.abs(Math.sin(t * 11 + k)),
        }),
      });
  // les touffes du chemin : rangées de plus en plus loin de l'axe (1 = au milieu … 5 = au bord)
  let nt = 0;
  for (let thr = 1; thr <= 5; thr++)
    for (const cote of thr === 1 ? [0] : [-1, 1])
      for (let x = XA + 30 + 22 * thr; x < XB - 20; x += 86) {
        const k = nt++,
          dy = cote * (thr - 1) * 22 + 6 * (rnd(k) - 0.5),
          xx = x + 30 * (rnd(k * 3) - 0.5),
          p = Math.min(thr - 1, PASSES.length - 1),
          tCouche = quand(p, xx),
          tRev = tPousse(thr) + 0.3 * rnd(k * 5);
        touffe(xx, CY + 28 + dy, 1.0, k, {
          flow: true,
          show: (t) => t < tCouche + 0.12 || t > tRev,
          anim: (t) => ({
            // elle se couche quand il passe ; elle repousse d'un coup, avec un petit rebond
            sy:
              t < tCouche
                ? 1
                : t < tRev
                  ? 1 - lin(t, tCouche, tCouche + 0.12)
                  : kf(t, [
                      [tRev, 0.05],
                      [tRev + 0.2, 1.2, "out"],
                      [tRev + 0.36, 1, "io"],
                    ]),
            r: 4 * Math.sin(t * 1.6 + k) + (t < tCouche ? 0 : 0),
          }),
        });
        if (k % 9 === 0) sfx(tRev, "pop", 0.14);
      }
  // ---------- le panneau « vrai chemin » : il sort de terre quand le chemin est fait ----------
  const PX = 1560;
  group(
    {
      pivot: [PX, CY - 80],
      flow: true,
      show: (t) => t > tVrai - 0.05 && t < tPousse(2),
      anim: (t) => ({
        sy: kf(t, [
          [tVrai - 0.05, 0.02],
          [tVrai + 0.18, 1.1, "out"],
          [tVrai + 0.32, 1, "io"],
        ]),
        r: 3 * wob(t, tVrai + 0.18, 3, 4) + 26 * E(t, G0 + 0.4, tPousse(2)),
      }),
    },
    () => {
      P({
        pts: rect(PX - 10, CY - 330, 20, 250, 3, 2),
        fill: "#8a5a2c",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      for (const [dy, d, c] of [
        [-340, 1, NEUR],
        [-270, -1, RECV],
      ])
        P({
          pts:
            d > 0
              ? [
                  [PX - 90, CY + dy],
                  [PX + 80, CY + dy],
                  [PX + 120, CY + dy + 28],
                  [PX + 80, CY + dy + 56],
                  [PX - 90, CY + dy + 56],
                ]
              : [
                  [PX + 90, CY + dy],
                  [PX - 80, CY + dy],
                  [PX - 120, CY + dy + 28],
                  [PX - 80, CY + dy + 56],
                  [PX + 90, CY + dy + 56],
                ],
          fill: c,
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
    },
  );
  sfx(tVrai, "pop-gros", 0.3);
  // ---------- l'étincelle : quand il récite, elle va et vient sur le chemin, d'une maison à l'autre ----------
  etincelle(
    (t) => {
      if (t < tTrace - 0.3 || t > G0 + 0.1) return null;
      const u = 0.5 - 0.5 * Math.cos((t - tTrace) * 3.2);
      return [lerp(XA - 60, XB + 80, u), CY - 60 + 8 * Math.sin(t * 9), E(t, tTrace - 0.3, tTrace)];
    },
    { r: 30, yeux: true },
  );
  for (let k = 0; k < 3; k++) sfx(tTrace - 0.2 + k * 0.98, "zap", 0.16);
  // ---------- le nounours ----------
  const pasN = (t) => t * 9;
  nounours(0, CY + 34, {
    s: 1.25,
    piedsDevant: true,
    show: (t) => t < V0,
    visage: (t) => (t >= G0 + 0.5 ? 3 : t > tVrai - 0.1 && t < P0 ? 0 : t < PASSES[0][1] ? 4 : 0),
    bras: (t, d) =>
      t >= G0
        ? 14
        : t >= P0
          ? d > 0
            ? 96
            : 20 + 40 * Math.abs(Math.sin(t * 3))
          : t > tVrai && t < P0
            ? kf(t, [
                [tVrai, 20],
                [tVrai + 0.4, 150, "back"],
              ])
            : 14 + 30 * Math.sin(pasN(t) + (d > 0 ? 0 : Math.PI)) * (marche(t) ? 1 : 0),
    pied: (t, d) => ({
      y: marche(t) ? -26 * Math.max(0, Math.sin(pasN(t) + (d > 0 ? 0 : Math.PI))) : 0,
    }),
    anim: (t) => ({
      x: nx(t),
      y:
        (marche(t) ? -8 * Math.abs(Math.sin(pasN(t))) : 0) -
        40 * Math.max(0, wob(t, tVrai + 0.45, 2.4, 4)) +
        (t >= G0 ? 20 : 0),
      r: (marche(t) ? 3 * Math.sin(pasN(t)) : 0) + (t >= G0 + 0.5 ? 10 : 0),
    }),
  });
  for (let k = 0; k < 4; k++) sfx(PASSES[0][0] + 0.2 + k * 0.45, "tic", 0.16);
  for (let k = 1; k < 5; k++) sfx(PASSES[k][0], "whoosh", 0.16);
  // sa feuille de poésie, tenue devant lui
  group(
    {
      pivot: [0, CY - 150],
      flow: true,
      show: (t) => t > P0 - 0.3 && t < G0,
      anim: (t) => ({
        x: nx(t) + 108,
        y: -8 * Math.abs(Math.sin(pasN(t))),
        r: 6 * Math.sin(t * 3),
      }),
    },
    () => {
      P({
        pts: rect(-60, CY - 240, 120, 150, 3, 2),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.24}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="24" fill="${ROUGE}">Poésie</text>` +
          [0.38, 0.5, 0.62, 0.74, 0.86]
            .map(
              (u, i) =>
                `<rect x="${w * 0.12}" y="${h * u}" width="${w * (i % 2 ? 0.6 : 0.76)}" height="6" rx="3" fill="#9aa4ae"/>`,
            )
            .join(""),
      });
    },
  );
  // les vers qu'il récite : de petits traits qui s'envolent de sa bouche
  for (let k = 0; k < 6; k++) {
    const t0 = tRepete + k * 0.62;
    P({
      pts: rrect(-30, CY - 330, 60 + 30 * (k % 2), 12, 6, 2),
      fill: "#fbf8f0",
      stock: "none",
      lift: 3,
      jmp: 0,
      pivot: [0, CY - 330],
      flow: true,
      show: (t) => t > t0 && t < t0 + 1.0 && t < G0,
      anim: (t) => {
        const u = lin(t, t0, t0 + 1.0);
        return { x: nx(t0) + 40 - 120 * u, y: -130 * u + 14 * Math.sin(u * 9), a: 1 - u * u };
      },
    });
  }
  // il s'est endormi devant la maison : Zzz
  letters("Zzz", XA + 40, CY - 330, {
    size: 64,
    tin: G0 + 0.7,
    tout: V0,
    dt: 0.28,
    snd: false,
    anim: (t, st, i) => ({ y: -10 * Math.sin(t * 2 + i), r: 6 * Math.sin(t * 1.7 + i) }),
  });
  // =============== plus loin : le coin des vacances, et le panneau des tables de multiplication ===============
  const OX = 7000;
  paysage(OX, "#9fd6f2", "#8cc46e");
  lueur(OX + 1500, 150, 900, 500, "#fff6dc", { a: 0.7 });
  P({
    pts: oval(OX + 1560, 190, 96, 96, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.04 * Math.sin(t * 3) }),
  });
  for (let k = 0; k < 12; k++)
    P({
      pts: rrect(OX + 1560 - 7, 190 - 160, 14, 44, 7, 2),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [OX + 1560, 190],
      rot: k * 30,
      flow: true,
      anim: (t) => ({ r: t * 16 }),
    });
  // le parasol, le ballon, le seau
  P({
    pts: rect(OX + 1490, HOR + 30, 16, 420, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: [
      [OX + 1250, HOR + 70],
      [OX + 1330, HOR - 30],
      [OX + 1498, HOR - 80],
      [OX + 1666, HOR - 30],
      [OX + 1746, HOR + 70],
    ],
    smooth: true,
    fill: ROUGE,
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    pivot: [OX + 1498, HOR + 70],
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.5) }),
    extra: (w, h) =>
      `<path d="M${w * 0.2} 0V${h}M${w * 0.4} 0V${h}M${w * 0.6} 0V${h}M${w * 0.8} 0V${h}" stroke="#fbf8f0" stroke-width="${w * 0.1}" opacity=".9"/>`,
  });
  P({
    pts: oval(OX + 1700, HOR + 420, 70, 70, 22),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w / 2} 0A${w / 2} ${h / 2} 0 0 1 ${w} ${h / 2}L${w / 2} ${h / 2}Z" fill="${ROUGE}"/><path d="M${w / 2} ${h}A${w / 2} ${h / 2} 0 0 1 0 ${h / 2}L${w / 2} ${h / 2}Z" fill="#3d7fb8"/>`,
  });
  P({
    pts: [
      [OX + 1290, HOR + 400],
      [OX + 1410, HOR + 400],
      [OX + 1390, HOR + 500],
      [OX + 1310, HOR + 500],
    ],
    fill: "#f2b134",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // le grand panneau des tables : « 7 × 8 = 56 »… mais l'herbe a tout mangé
  const BX = OX + 760,
    BY = HOR + 40;
  for (const dx of [-250, 250])
    P({
      pts: rect(BX + dx - 16, BY + 40, 32, 460, 3, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  P({
    pts: rect(BX - 380, BY - 60, 760, 300, 4, 4),
    fill: "#33524a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="none" stroke="#a8683a" stroke-width="16"/><text x="${w / 2}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="150" fill="#f4f1e6">7 × 8 = 56</text>`,
  });
  // les herbes folles qui recouvrent le résultat (et grimpent sur le panneau)
  const pousseV = (k) => V0 + 0.2 + k * 0.05;
  for (let k = 0; k < 16; k++) {
    const x = BX + 110 + (k % 8) * 34 + 10 * rnd(k),
      y = BY + 250 - Math.floor(k / 8) * 40;
    touffe(x, y, 2.3 + 0.8 * rnd(k * 3), k + 40, {
      lift: 8,
      flow: true,
      anim: (t) => ({
        sy: kf(t, [
          [pousseV(k), 0.9],
          [pousseV(k) + 0.25, 1.1, "out"],
          [pousseV(k) + 0.4, 1, "io"],
        ]),
        r: 5 * Math.sin(t * 1.5 + k),
      }),
    });
  }
  for (let k = 0; k < 60; k++) {
    const x = OX + 150 + rnd(k * 3 + 5) * 1700,
      y = HOR + 300 + rnd(k * 7 + 9) * 560;
    touffe(x, y, 1.1 + 1.0 * ((y - HOR) / 800), k + 7, {
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.6 + k) }),
    });
  }
  // le nounours en lunettes de soleil, devant le panneau : il se gratte la tête
  const VX = BX - 620;
  nounours(VX, HOR + 560, {
    s: 1.6,
    visage: (t) => (t < tDisparu ? 1 : 4),
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [V0, 20],
            [tTables - 0.2, 20],
            [tTables + 0.1, 120, "back"],
            [tDisparu, 120],
            [tDisparu + 0.3, 30],
          ])
        : kf(t, [
            [tDisparu - 0.1, 14],
            [tDisparu + 0.2, 150, "back"],
          ]),
    anim: (t) => ({
      y: -34 * Math.max(0, wob(t, V0 + 0.5, 2.4, 4)) + 3 * Math.sin(t * 2.2),
      r: 3 * Math.sin(t * 2.2) + 5 * Math.sin(t * 9) * E(t, tDisparu, tDisparu + 0.2) * 0.4,
    }),
  });
  // ses lunettes de soleil (posées par-dessus son visage)
  P({
    pts: rrect(VX - 82, HOR + 560 - 300, 164, 44, 16, 3),
    fill: "#2a2a32",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      y:
        -34 * Math.max(0, wob(t, V0 + 0.5, 2.4, 4)) +
        3 * Math.sin(t * 2.2) -
        46 * E(t, tDisparu - 0.1, tDisparu + 0.2),
      r: -6 * E(t, tDisparu - 0.1, tDisparu + 0.2),
    }),
    over: (w, h) =>
      `<rect x="${w * 0.44}" y="${h * 0.2}" width="${w * 0.12}" height="${h * 0.3}" fill="#f4f1e6" opacity=".0"/><path d="M${w * 0.1} ${h * 0.3}l${w * 0.14} ${h * 0.3}M${w * 0.62} ${h * 0.3}l${w * 0.14} ${h * 0.3}" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`,
  });
  signe(VX + 190, HOR + 110, "?", { tin: tDisparu, tout: H1 + 0.4 });
  // premier plan flou : des herbes hautes
  for (const [x, c] of [
    [-300, "#3f8a44"],
    [2700, "#3f8a44"],
    [OX - 420, "#3f8a44"],
    [OX + 1900, "#3f8a44"],
  ])
    P({
      layer: "front",
      pts: [
        [x - 200, 1300],
        [x - 150, 800],
        [x - 60, 1100],
        [x, 700],
        [x + 80, 1100],
        [x + 160, 820],
        [x + 220, 1300],
      ],
      fill: c,
      stock: "sugar",
      lift: 0,
      jmp: 0,
    });
  // ---------- la caméra ----------
  const keys = camKeys([
    [H0 - 0.3, { x: 1330, y: 600, z: 0.82 }],
    [tPremiere - 0.3, { x: 1330, y: 610, z: 0.88 }, "lin"],
    [tPeine + 0.4, { x: 1420, y: 640, z: 1.0 }, "lin"],
    [tForce, { x: 1330, y: 640, z: 0.9 }, "io"],
    [tVrai, { x: 1330, y: 640, z: 0.94 }, "lin"],
    [tVrai + 0.5, { x: 1400, y: 600, z: 1.3 }, "io"],
    [P0 - 0.02, { x: 1410, y: 600, z: 1.36 }, "lin"],
    // la poésie : on marche avec lui
    [P0, { x: 900, y: 600, z: 1.6 }, "hold"],
    [tTrace - 0.3, { x: nx(tTrace - 0.3) + 110, y: 610, z: 1.5 }, "lin"],
    [tTrace + 0.5, { x: 1330, y: 620, z: 0.95 }, "io"],
    [G0 - 0.02, { x: 1340, y: 620, z: 0.98 }, "lin"],
    // l'herbe repousse
    [G0, { x: 1100, y: 640, z: 1.0 }, "hold"],
    [tHerbe, { x: 1200, y: 650, z: 1.1 }, "lin"],
    [V0 - 0.02, { x: 1420, y: 680, z: 1.3 }, "lin"],
    // les vacances
    [V0, { x: OX + 760, y: 600, z: 0.95 }, "hold"],
    [tTables, { x: OX + 780, y: 590, z: 1.0 }, "lin"],
    [tDisparu + 0.4, { x: OX + 650, y: 560, z: 1.18 }, "io"],
    [H1 + 0.3, { x: OX + 660, y: 556, z: 1.24 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = keys(t);
    // pendant la première traversée et la poésie, la caméra accompagne le nounours
    if (t > PASSES[0][0] && t < tForce) {
      const w = E(t, PASSES[0][0], PASSES[0][0] + 0.5) * (1 - E(t, tForce - 0.5, tForce));
      return { x: lerp(c.x, nx(t) + 80, w * 0.6), y: c.y, z: c.z };
    }
    if (t >= P0 && t < tTrace - 0.3) return { x: nx(t) + 110, y: c.y, z: c.z };
    return c;
  };
  S.jump = jumpAt([[tVrai + 0.2, 0.4]]);
  S.ones = (t) => (t > tForce - 0.2 && t < tVrai + 0.6) || (t > G0 && t < V0);
}

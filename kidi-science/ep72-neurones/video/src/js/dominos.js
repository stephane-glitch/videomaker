/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor D : la salle de jeux, le jour. Une longue rangée de dominos sur le plancher.
//       1) le nounours pousse le premier : chacun fait tomber le suivant, jusqu'à la sonnette
//       2) « et après, qui relève les dominos ? » : la souris essaie d'en relever un… =====
{
  const S = set(
    "D",
    [
      ["world", 1],
      ["front", 1.25, 3],
    ],
    { res: 1.5 },
  );
  const SOL = 860,
    D0 = COUPE.DOMINOS,
    D1 = COUPE.RELEVE,
    tRangee = cue("b-3", "rangée"),
    tChaque = cue("b-3", "chaque"),
    tSuivant = cue("b-3", "suivant"),
    tApres = cue("b-4", "après"),
    tReleve = cue("b-4", "relève"),
    X0 = 620,
    PAS = 96,
    ND = 22,
    HD = 150, // la hauteur d'un domino
    tPousse = tRangee - 0.05,
    tFin = tSuivant + 0.25, // le dernier tombe
    dt = (tFin - tPousse) / ND,
    tk = (k) => tPousse + k * dt,
    XF = X0 + ND * PAS; // la sonnette
  // ---------- la pièce : le mur, la plinthe, le plancher ----------
  P({
    pts: rect(-700, -500, 4400, 1400),
    fill: "#f3ddb0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".4"/>`,
  });
  lueur(1700, 200, 1500, 800, "#fff6dc", { a: 0.5 });
  P({
    pts: rect(-700, SOL - 60, 4400, 66, 2, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-700, SOL, 4400, 800),
    fill: "#c99a62",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  // ---------- les meubles : une étagère à jouets, une fenêtre, un tableau noir, un coffre ----------
  const fb = fenetre(1500, 60, 560, 430, { sky: "#a8d5ee" });
  cloud(1640, 190, 150, { into: fb, lift: 2, drift: 14, wrap: 600 });
  cloud(1900, 320, 110, { into: fb, lift: 2, drift: 9, wrap: 600 });
  // la tache de soleil sur le plancher
  P({
    pts: [
      [1560, SOL + 10],
      [2040, SOL + 10],
      [2360, SOL + 240],
      [1800, SOL + 240],
    ],
    fill: "#fff3c8",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.3,
    rim: false,
  });
  // l'étagère
  for (const y of [250, 470])
    P({ pts: rect(260, y, 620, 28, y, 2), fill: "#a8683a", stock: "kraft", lift: 8, jmp: 0 });
  [
    [300, 250, 70, 150, "#c7503f"],
    [380, 250, 56, 120, "#e0a23a"],
    [446, 250, 64, 170, "#3d7fb8"],
    [560, 250, 150, 110, "#5f9a4c"],
    [740, 250, 90, 140, "#7a5aa0"],
    [300, 470, 120, 100, "#e86a8a"],
    [450, 470, 80, 150, "#3d7fb8"],
    [560, 470, 60, 120, "#e0a23a"],
    [650, 470, 180, 90, "#c7503f"],
  ].forEach(([x, y, w, h, c], k) =>
    P({
      pts: k === 3 || k === 8 ? rrect(x, y - h, w, h, 30, 4) : rect(x, y - h, w, h, k, 2),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (W, H) =>
        `<rect y="${H * 0.18}" width="${W}" height="${H * 0.1}" fill="#fff" opacity=".45"/>`,
    }),
  );
  // le tableau noir, avec un neurone dessiné à la craie
  P({
    pts: rect(2360, 110, 640, 420, 4, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rect(2390, 140, 580, 360, 5, 2),
    fill: "#33524a",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    over: (w, h) =>
      `<g stroke="#f4f1e6" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"><circle cx="${w * 0.2}" cy="${h * 0.48}" r="${h * 0.14}"/><path d="M${w * 0.29} ${h * 0.48}H${w * 0.82}M${w * 0.82} ${h * 0.48}l${w * 0.07} ${-h * 0.14}M${w * 0.82} ${h * 0.48}l${w * 0.09} 0M${w * 0.82} ${h * 0.48}l${w * 0.07} ${h * 0.14}M${w * 0.13} ${h * 0.38}l${-w * 0.07} ${-h * 0.16}M${w * 0.12} ${h * 0.56}l${-w * 0.07} ${h * 0.16}M${w * 0.22} ${h * 0.33}l${w * 0.03} ${-h * 0.18}M${w * 0.22} ${h * 0.63}l${w * 0.03} ${h * 0.18}"/></g><path d="M${w * 0.5} ${h * 0.3}l${-w * 0.03} ${h * 0.1}h${w * 0.03}l${-w * 0.02} ${h * 0.1}" stroke="#ffe14d" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  // le coffre à jouets, à droite
  P({
    pts: rrect(3060, SOL - 250, 420, 258, 18, 3),
    fill: "#d09a36",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<rect y="${h * 0.3}" width="${w}" height="10" fill="#7a5a2c" opacity=".6"/><circle cx="${w / 2}" cy="${h * 0.52}" r="16" fill="#7a5a2c"/>`,
  });
  // le tapis rond, vu de côté
  P({
    pts: rrect(-200, SOL - 6, 760, 22, 10, 3),
    fill: "#5f8fb5",
    stock: "coton",
    lift: 2,
    jmp: 0,
    extra: dots("p-raies", 0.5),
  });
  // ---------- les dominos : chacun bascule sur le suivant ----------
  const COLS = ["#fffdf6", "#f2b134", "#2c7fb8", "#5f9a4c", "#e86a8a", "#d9503f"];
  // l'angle d'un domino : il bascule en accélérant, puis repose sur son voisin
  const angle = (k, t) => (k === ND - 1 ? 84 : 67) * EASES.in(lin(t, tk(k), tk(k) + dt * 1.7));
  // la souris soulève le domino n° 8 (elle peine)
  const KS = 8,
    effort = (t) =>
      kf(t, [
        [tReleve - 0.3, 0],
        [tReleve + 0.2, 0.42, "io"],
        [tReleve + 0.45, 0.3, "io"],
        [tReleve + 0.8, 0.5, "io"],
        [D1 + 0.3, 0.36, "io"],
      ]);
  for (let k = 0; k < ND; k++) {
    const x = X0 + k * PAS;
    P({
      pts: rrect(x - 13, SOL - HD, 26, HD, 7, 2),
      fill: COLS[k % COLS.length],
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [x + 13, SOL],
      flow: true,
      anim: (t) => ({
        r: angle(k, t) * (k === KS ? 1 - effort(t) : 1) + 3 * wob(t, tk(k) + dt * 1.7, 6, 9),
      }),
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h * 0.2}" r="5.5" fill="${INK}"/><circle cx="${w / 2}" cy="${h * 0.34}" r="5.5" fill="${INK}"/><path d="M3 ${h / 2}H${w - 3}" stroke="${INK}" stroke-width="3" opacity=".6"/><circle cx="${w / 2}" cy="${h * 0.74}" r="5.5" fill="${INK}"/>`,
    });
    if (k % 2 === 0) sfx(tk(k) + dt * 1.5, "tic", 0.3);
  }
  // l'étincelle qui court au-dessus du front : « chaque bout du fil réveille le suivant »
  etincelle(
    (t) => {
      if (t < tChaque - 0.3 || t > tFin + 0.1) return null;
      const k = (t - tPousse) / dt;
      return [
        X0 + k * PAS + 30,
        SOL - HD - 70 - 14 * Math.abs(Math.sin(k * Math.PI)),
        E(t, tChaque - 0.3, tChaque),
      ];
    },
    { r: 30, yeux: true },
  );
  // ---------- la sonnette, au bout : le dernier domino tombe dessus ----------
  P({
    pts: rrect(XF + 60, SOL - 26, 150, 30, 10, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: [
      [XF + 76, SOL - 24],
      [XF + 84, SOL - 80],
      [XF + 135, SOL - 110],
      [XF + 186, SOL - 80],
      [XF + 194, SOL - 24],
    ],
    smooth: true,
    fill: "#e6c36a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    pivot: [XF + 135, SOL - 24],
    flow: true,
    anim: (t) => ({
      r: 9 * wob(t, tFin + 0.05, 7, 5),
      sy: 1 - 0.1 * Math.max(0, wob(t, tFin + 0.05, 4, 8)),
    }),
    over: (w, h) => `<circle cx="${w / 2}" cy="6" r="12" fill="#c79a3a"/>`,
  });
  sfx(tFin + 0.05, "sonnette", 0.34);
  onomato("DING !", tFin + 0.06, 1100, 170, { size: 130, dur: 0.8 });
  // ---------- le nounours : assis au début de la rangée, il pousse le premier domino ----------
  nounours(X0 - 260, SOL + 6, {
    s: 1.75,
    visage: (t) => (t < tPousse + 0.2 ? 0 : t < tApres - 0.2 ? 1 : 4),
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [D0, 20],
            [tPousse - 0.4, 60, "io"],
            [tPousse - 0.15, 40, "io"],
            [tPousse + 0.05, 96, "in"],
            [tPousse + 0.6, 70, "io"],
            [tApres, 30],
            [tApres + 0.3, 140, "back"],
          ])
        : kf(t, [
            [tPousse + 0.3, 14],
            [tPousse + 0.6, 150, "back"],
            [tApres - 0.3, 150],
            [tApres, 20],
          ]),
    anim: (t) => ({
      r:
        5 * E(t, tPousse - 0.3, tPousse) * (1 - E(t, tPousse + 0.2, tPousse + 0.6)) +
        2 * Math.sin(t * 2.4),
      y: -20 * Math.max(0, wob(t, tPousse + 0.3, 2.4, 4)) + 3 * Math.sin(t * 2.4),
    }),
  });
  signe(X0 - 120, SOL - 520, "?", { tin: tApres + 0.2, tout: D1 + 0.4 });
  // ---------- la souris : au bout de la rangée, elle sursaute au « ding », puis elle court relever un domino ----------
  const SX0 = XF + 330,
    SX1 = X0 + KS * PAS + 150,
    court = (t) => E(t, tApres - 0.4, tReleve - 0.3);
  souris(SX0, SOL + 4, {
    s: 1.0,
    peur: (t) => (t > tFin && t < tApres - 0.4) || t > tReleve,
    bras: (t, d) =>
      d < 0
        ? 14 +
          126 * E(t, tReleve - 0.35, tReleve - 0.1) +
          8 * Math.sin(t * 14) * E(t, tReleve, tReleve + 0.2)
        : 14 +
          126 * E(t, tFin + 0.05, tFin + 0.2) * (1 - E(t, tApres - 0.5, tApres - 0.3)) +
          100 * E(t, tReleve - 0.35, tReleve - 0.1),
    anim: (t) => ({
      x: (SX1 - SX0) * court(t),
      y:
        -46 * Math.max(0, wob(t, tFin + 0.05, 2.6, 4)) -
        18 * Math.abs(Math.sin(t * 13)) * (court(t) > 0.02 && court(t) < 0.98 ? 1 : 0),
      r: -8 * E(t, tReleve - 0.3, tReleve) + 3 * Math.sin(t * 16) * E(t, tReleve, tReleve + 0.2),
    }),
  });
  // ses gouttes de sueur
  for (let k = 0; k < 3; k++) {
    const t0 = tReleve + 0.15 + k * 0.3;
    P({
      pts: gouttePts(SX1 - 40 + k * 40, SOL - 250, 13),
      fill: "#9fd8ff",
      stock: "none",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.6,
      anim: (t) => ({
        x: (k - 1) * 60 * lin(t, t0, t0 + 0.6),
        y: -70 * Math.sin(Math.PI * lin(t, t0, t0 + 0.6)) + 60 * lin(t, t0, t0 + 0.6),
      }),
    });
  }
  // premier plan flou : une toupie, un cube
  P({
    layer: "front",
    pts: rrect(-420, 900, 420, 420, 40, 4),
    fill: "#b9503f",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(3620, 1180, 300, 260, 20),
    smooth: true,
    fill: "#3d6fa0",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  // ---------- la caméra : elle suit le front des dominos, puis elle recule pour montrer le désastre ----------
  const keys = camKeys([
    [D0 - 0.3, { x: 640, y: 620, z: 1.3 }],
    [tPousse, { x: 700, y: 640, z: 1.44 }, "lin"],
    [tFin + 0.2, { x: XF - 60, y: 640, z: 1.44 }, "lin"],
    [tApres - 0.3, { x: XF - 40, y: 630, z: 1.5 }, "lin"],
    [tApres + 0.5, { x: 1500, y: 600, z: 0.84 }, "io"],
    [tReleve, { x: 1520, y: 610, z: 0.9 }, "lin"],
    [tReleve + 0.6, { x: SX1 - 40, y: 680, z: 1.7 }, "io"],
    [D1 + 0.3, { x: SX1 - 40, y: 690, z: 1.8 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = keys(t);
    if (t > tPousse && t < tFin + 0.2) {
      const k = (t - tPousse) / dt,
        w = E(t, tPousse, tPousse + 0.4);
      return { x: lerp(c.x, Math.min(X0 + k * PAS + 160, XF - 60), w), y: c.y, z: c.z };
    }
    return c;
  };
  S.jump = jumpAt([[tFin + 0.06, 0.5]]);
  S.ones = (t) => t > tPousse - 0.3 && t < tFin + 0.8;
}

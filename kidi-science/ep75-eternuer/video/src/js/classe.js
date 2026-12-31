/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor H : la salle de classe, vue de côté. Le nounours éternue près du tableau ;
//       le nuage flotte au-dessus des tables jusqu'au fond : huit mètres, mesurés sur le sol. =====
{
  const S = set(
    "H",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const CL = COUPE.CLASSE,
    AT = CL + 0.5,
    tFlotter = cue("d-4", "flotter"),
    tHuit = cue("d-4", "huit"),
    tBout = cue("d-4", "bout"),
    CD = COUPE.COUDE,
    SOL = 900,
    X0 = 320, // le zéro de la règle : là où le nounours éternue
    M = 290, // un mètre
    ARR = tHuit + 0.45, // le nuage arrive au fond
    nx = (t) => X0 + 60 + (8 * M - 40) * EASES.out(lin(t, AT, ARR)),
    metres = (t) => Math.min(8, Math.floor((nx(t) - X0) / M + 0.08));
  // ---------- le mur, le sol ----------
  P({
    layer: "sky",
    pts: rect(-1200, -1200, 5600, 3400),
    fill: "#f4e7c6",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  P({
    pts: rect(-1200, SOL - 330, 5600, 340, 2, 1),
    fill: "#cfe0d6",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(-1200, SOL, 5600, 900, 3, 2),
    fill: "#c99a66",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 0.5,
    extra: dots("p-planches", 0.35),
  });
  // le tableau, à gauche
  P({ pts: rect(-420, 180, 620, 400, 3, 2), fill: "#8a5a34", stock: "kraft", lift: 5, jmp: 0 });
  P({
    pts: rect(-396, 204, 572, 352, 3, 2),
    fill: "#2f6f5a",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.1} ${h * 0.3}h${w * 0.5}M${w * 0.1} ${h * 0.48}h${w * 0.7}M${w * 0.1} ${h * 0.66}h${w * 0.4}" stroke="#fff6e0" stroke-width="8" stroke-linecap="round" opacity=".7"/>`,
  });
  // les fenêtres, l'horloge, les portemanteaux, la porte du fond
  fenetre(700, 150, 420, 330, {});
  fenetre(1500, 150, 420, 330, {});
  horloge(1310, 250, 70, {});
  P({ pts: rect(2460, 180, 300, 720, 3, 2), fill: "#6fa3b8", stock: "sugar", lift: 4, jmp: 0 });
  P({
    pts: oval(2500, 560, 18, 18, 10),
    smooth: true,
    fill: "#e6cf80",
    stock: "fine",
    lift: 2,
    jmp: 0,
  });
  // la règle au sol : huit mètres
  P({
    pts: rect(X0, SOL + 26, 8 * M + 30, 54, 2, 1),
    fill: "#f2c230",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) =>
          `<rect x="${f1(i * M * (w / (8 * M + 30)))}" y="0" width="6" height="${h * 0.5}" fill="${INK}"/>` +
          (i
            ? `<text x="${f1(i * M * (w / (8 * M + 30)) - 12)}" y="${h * 0.9}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="${h * 0.62}" fill="${INK}">${i} m</text>`
            : ""),
      ).join(""),
  });
  // ---------- les tables des élèves (de profil) ----------
  const table = (x) => {
    P({
      pts: rect(x - 110, SOL - 230, 220, 22, 3, 2),
      fill: "#d9a56c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
    for (const d of [-1, 1])
      P({
        pts: rect(x + d * 90 - 8, SOL - 210, 16, 210, 2, 1),
        fill: "#7f958e",
        stock: "fine",
        lift: 2,
        jmp: 0,
      });
    // la chaise
    P({
      pts: rect(x + 130, SOL - 140, 110, 16, 3, 2),
      fill: "#5fa39a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: rect(x + 226, SOL - 280, 14, 280, 2, 1),
      fill: "#5fa39a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: rect(x + 136, SOL - 130, 12, 130, 2, 1),
      fill: "#5fa39a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
  };
  [820, 1280, 1740, 2200].forEach(table);
  // un cartable, une trousse, un livre sur les tables
  P({
    pts: rrect(760, SOL - 290, 100, 62, 12, 2),
    fill: "#d9486e",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: rect(1230, SOL - 250, 110, 20, 3, 2),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: rrect(1700, SOL - 254, 90, 26, 12, 2),
    fill: "#f2c230",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // au fond, la souris, prudente sous son parapluie
  souris(2390, SOL - 124, {
    s: 0.8,
    peur: (t) => t > ARR - 1.2,
    bras: (t, d) => (d < 0 ? 150 : 14),
    anim: (t) => ({ r: 3 * Math.sin(t * 2.2) - 6 * Math.max(0, wob(t, ARR - 0.3, 3, 4)) }),
  });
  {
    const ux = 2350,
      uy = SOL - 124 - 260;
    group(
      {
        pivot: [ux, uy + 150],
        flow: true,
        anim: (t) => ({ r: -8 + 3 * Math.sin(t * 2.2) - 20 * E(t, ARR - 1.2, ARR - 0.8) }),
      },
      () => {
        P({
          pts: strip(
            [
              [ux - 20, uy + 170],
              [ux, uy],
            ],
            8,
          ),
          fill: "#5a4a3a",
          stock: "kraft",
          lift: 2,
          jmp: 0,
        });
        const pts = [];
        for (let i = 0; i <= 12; i++) {
          const a = Math.PI + (i / 12) * Math.PI;
          pts.push([ux + 150 * Math.cos(a), uy + 90 * Math.sin(a)]);
        }
        P({ pts, smooth: true, fill: "#2f6f8f", stock: "sugar", lift: 5, jmp: 0 });
      },
    );
  }
  // ---------- le nounours, près du tableau ----------
  group(
    {
      pivot: [X0 - 70, SOL],
      flow: true,
      anim: (t) => ({
        r: -6 * E(t, AT - 0.45, AT - 0.05) * (t < AT ? 1 : 0) + 10 * Math.max(0, wob(t, AT, 3, 6)),
        y: -22 * Math.max(0, wob(t, AT, 3, 6)),
      }),
    },
    () =>
      nounours(X0 - 70, SOL - 6, {
        s: 1.5,
        visage: (t) => (t > AT - 0.5 && t < AT ? 1 : t >= AT && t < AT + 0.4 ? 2 : t > ARR ? 1 : 0),
        bras: (t, d) => 12,
      }),
  );
  // ---------- le nuage : il part d'un coup, puis flotte de plus en plus lentement, en s'étalant ----------
  souffle(AT, X0 + 10, SOL - 300, 0, { n: 5, portee: 260, dur: 0.6, gouttes: 10 });
  sfx(AT - 0.02, "tchoum", 0.4);
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > AT + 0.1,
      anim: (t) => ({ x: nx(t), y: SOL - 330 - 60 * lin(t, AT, ARR) + 10 * Math.sin(t * 2) }),
    },
    () => {
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * TAU;
        P({
          pts: blob(
            70 * Math.cos(a) * (k ? 1 : 0),
            44 * Math.sin(a) * (k ? 1 : 0),
            74,
            58,
            10,
            k + 2,
            0.14,
          ),
          smooth: true,
          fill: k % 2 ? "#e4f1fb" : "#ffffff",
          stock: "coton",
          lift: 2,
          jmp: 0,
          alpha: 0.86,
          pivot: [70 * Math.cos(a) * (k ? 1 : 0), 44 * Math.sin(a) * (k ? 1 : 0)],
          flow: true,
          anim: (t) => {
            const u = lin(t, AT, ARR);
            return {
              x: 46 * u * Math.cos(a) * (k ? 1 : 0),
              y: 30 * u * Math.sin(a) * (k ? 1 : 0),
              s: 0.7 + 0.5 * u + 0.06 * Math.sin(t * 3 + k),
            };
          },
        });
      }
    },
  );
  // les plus grosses gouttes tombent en route
  for (let k = 0; k < 9; k++) {
    const u0 = 0.06 + 0.1 * k,
      t0 = AT + u0 * (ARR - AT) * 0.7;
    P({
      pts: oval(0, 0, 8 - 0.5 * k, 6 - 0.4 * k, 8),
      smooth: true,
      fill: "#d7ecfa",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.9,
      anim: (t) => {
        const v = lin(t, t0, t0 + 0.9);
        return { x: nx(t0) + 60 * v, y: SOL - 300 + 300 * v * v, a: 1 - v * v };
      },
    });
  }
  // ---------- le compteur de mètres ----------
  P({
    layer: "hud",
    pts: rrect(1420, 56, 380, 196, 28, 3),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: tFlotter - 0.3,
    tout: CD,
    from: [90, 0, 5],
    over: (w, h) =>
      `<text x="${w * 0.72}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="#fff6e0">m</text>`,
  });
  compteur(1470, 86, 1, metres, {
    layer: "hud",
    w: 110,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    g: { tin: tFlotter - 0.25, tout: CD, res: 1 },
  });
  sfx(tFlotter - 0.2, "compteur", 0.2);
  // ---------- la caméra ----------
  S.cam = camKeys([
    [CL, { x: X0 + 340, y: 560, z: 1.16 }],
    [AT, { x: X0 + 360, y: 560, z: 1.2 }, "lin"],
    // elle suit le nuage
    [ARR - 0.9, { x: X0 + 6.2 * M, y: 560, z: 1.2 }, "io"],
    [ARR, { x: X0 + 6.6 * M, y: 560, z: 1.16 }, "out"],
    // d'un bout à l'autre de la classe
    [tBout + 0.5, { x: 1380, y: 520, z: 0.7 }, "io"],
    [CD + 0.3, { x: 1390, y: 520, z: 0.74 }, "lin"],
  ]);
  S.jump = jumpAt([[AT, 0.5]]);
  S.ones = (t) => t > AT - 0.1 && t < AT + 0.7;
}

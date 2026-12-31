/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor Z : les toits de Paris, au petit matin. Un chercheur fouille une gouttière avec un aimant :
//       de minuscules grains noirs viennent s'y coller. Puis on recule : les toits gris, les cheminées, la tour au loin. =====
{
  const S = set(
    "Z",
    [
      ["sky", 0.1],
      ["far", 0.45],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const Z0 = COUPE.PARIS,
    tChercheurs = cue("e-6", "chercheurs"),
    tRetrouve = cue("e-6", "retrouvé"),
    tGouttieres = cue("e-6", "gouttières"),
    tToits = cue("e-6", "toits"),
    tParis = cue("e-6", "Paris"),
    Z1 = COUPE.MONTOIT,
    TOIT = 760, // la terrasse où se tient le chercheur
    CX = 880, // le chercheur
    SS = 0.62,
    // l'angle de son bras droit : il descend l'aimant dans la gouttière, puis le remonte
    bras = (t) =>
      kf(t, [
        [Z0 - 0.3, 34],
        [tChercheurs + 0.3, 24, "io"],
        [tRetrouve - 0.1, 22],
        [tRetrouve + 0.35, 78, "back"],
        [tGouttieres + 0.6, 84, "lin"],
      ]),
    main = (t) => {
      const a = (bras(t) * Math.PI) / 180;
      return [
        CX + (106 + 4 * Math.cos(a) + 238 * Math.sin(a)) * SS,
        TOIT + (-462 - 4 * Math.sin(a) + 238 * Math.cos(a)) * SS,
      ];
    },
    pris = (t) => t > tRetrouve - 0.12; // les grains sont collés à l'aimant
  // ---------- le ciel du petit matin ----------
  P({
    layer: "sky",
    pts: rect(-1200, -900, 4400, 2600),
    fill: "url(#cielZ)",
    defs: `<linearGradient id="cielZ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7ab8"/><stop offset=".55" stop-color="#e8a8a0"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>`,
    stock: "none",
    rim: false,
    shade: 0,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(1500, 760, 900, 520, "#fff0c0", { layer: "sky", a: 0.7 });
  cloud(300, 180, 300, {
    layer: "sky",
    fill: "#ffd9d0",
    lift: 1,
    drift: 8,
    wrap: 2600,
    alpha: 0.9,
  });
  cloud(1300, 300, 240, {
    layer: "sky",
    fill: "#ffe6d8",
    lift: 1,
    drift: 6,
    wrap: 2600,
    alpha: 0.9,
  });
  // quelques étoiles qui s'attardent
  semis(-400, -500, 2400, 200, 16, { layer: "sky", r: 7, seed: 81 });
  // ---------- au loin : la tour, les toits serrés ----------
  const EX = 1560,
    EY = 800;
  P({
    layer: "far",
    pts: [
      [EX - 120, EY],
      [EX - 60, EY - 150],
      [EX - 34, EY - 150],
      [EX - 22, EY - 330],
      [EX - 14, EY - 330],
      [EX - 6, EY - 500],
      [EX + 6, EY - 500],
      [EX + 14, EY - 330],
      [EX + 22, EY - 330],
      [EX + 34, EY - 150],
      [EX + 60, EY - 150],
      [EX + 120, EY],
      [EX + 70, EY],
      [EX, EY - 110],
      [EX - 70, EY],
    ],
    fill: "#5a5a7a",
    stock: "none",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      `<rect x="${w * 0.2}" y="${h * 0.72}" width="${w * 0.6}" height="8" fill="#3a3a5a"/><rect x="${w * 0.38}" y="${h * 0.4}" width="${w * 0.24}" height="7" fill="#3a3a5a"/>`,
  });
  P({
    layer: "far",
    pts: rect(EX - 2, EY - 540, 4, 44),
    fill: "#5a5a7a",
    stock: "none",
    lift: 1,
    jmp: 0,
    rim: false,
    shade: 0,
  });
  // les immeubles du fond : des toits gris-bleu en pente, avec leurs lucarnes et leurs cheminées
  const immeuble = (layer, x, y, w, h, col, k) => {
    P({
      layer,
      pts: rect(x, y, w, 900, k, 2),
      fill: "#e9dfcc",
      stock: "coton",
      lift: 2,
      jmp: 0,
      res: 0.8,
    });
    P({
      layer,
      pts: [
        [x - 10, y + 10],
        [x + 30, y - h],
        [x + w - 30, y - h],
        [x + w + 10, y + 10],
      ],
      fill: col,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      over: (W, H) =>
        Array.from(
          { length: Math.max(1, Math.round(w / 150)) },
          (_, i) =>
            `<rect x="${f1(W * ((i + 0.5) / Math.max(1, Math.round(w / 150))) - 24)}" y="${H * 0.3}" width="48" height="${H * 0.5}" fill="#f4eede"/><rect x="${f1(W * ((i + 0.5) / Math.max(1, Math.round(w / 150))) - 16)}" y="${H * 0.4}" width="32" height="${H * 0.34}" fill="#5a6a8a"/>`,
        ).join(""),
    });
    // les cheminées : un muret et ses pots orange
    const cx = x + w * (0.25 + 0.5 * rnd(k * 3));
    P({
      layer,
      pts: rect(cx - 50, y - h - 50, 100, 60, k, 2),
      fill: "#d9cdb8",
      stock: "coton",
      lift: 3,
      jmp: 0,
    });
    for (let i = 0; i < 4; i++)
      P({
        layer,
        pts: rect(cx - 44 + i * 24, y - h - 84, 16, 38, i, 1),
        fill: "#d9703f",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
  };
  [
    [-300, 720, 380, 110, "#7a88a8"],
    [100, 760, 300, 90, "#8a96b0"],
    [420, 700, 420, 120, "#7a88a8"],
    [860, 770, 340, 100, "#8a96b0"],
    [1220, 730, 260, 110, "#7a88a8"],
    [1700, 750, 420, 100, "#8a96b0"],
    [2140, 710, 400, 120, "#7a88a8"],
  ].forEach(([x, y, w, h, c], k) => immeuble("far", x, y, w, h, c, k + 1));
  // ---------- devant : le grand toit de zinc, sa terrasse, la gouttière ----------
  P({
    pts: [
      [-500, TOIT + 40],
      [-380, TOIT - 190],
      [520, TOIT - 190],
      [600, TOIT + 40],
    ],
    fill: "#8f9bb5",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, i) => `<path d="M${f1(40 + i * 92)} 0l${-16} ${h}" stroke="#6f7b95" stroke-width="6"/>`,
      ).join(""),
  });
  // une lucarne, une cheminée et ses pots
  P({
    pts: rect(60, TOIT - 150, 150, 170, 3, 2),
    fill: "#f4eede",
    stock: "coton",
    lift: 5,
    jmp: 0,
  });
  P({ pts: rect(84, TOIT - 126, 102, 120, 3, 1), fill: "#ffe9a0", stock: "none", lift: 0, jmp: 0 });
  P({
    pts: [
      [40, TOIT - 140],
      [135, TOIT - 220],
      [230, TOIT - 140],
    ],
    fill: "#6f7b95",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rect(-330, TOIT - 300, 190, 130, 3, 2),
    fill: "#d9cdb8",
    stock: "coton",
    lift: 5,
    jmp: 0,
    extra: dots("p-briques", 0.25),
  });
  for (let i = 0; i < 5; i++)
    P({
      pts: rect(-318 + i * 36, TOIT - 356, 24, 62, i, 1),
      fill: "#d9703f",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
  // un pigeon sur la cheminée
  group(
    {
      pivot: [-190, TOIT - 356],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 2.3), y: -4 * Math.abs(Math.sin(t * 3.1)) }),
    },
    () => {
      P({
        pts: oval(-190, TOIT - 386, 40, 28, 14),
        smooth: true,
        fill: "#8a94a8",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(-158, TOIT - 414, 18, 18, 12),
        smooth: true,
        fill: "#6a7488",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) => `<circle cx="${w * 0.62}" cy="${h * 0.42}" r="3.4" fill="${INK}"/>`,
      });
      P({
        pts: [
          [-142, TOIT - 416],
          [-124, TOIT - 410],
          [-142, TOIT - 406],
        ],
        fill: "#e0a23a",
        stock: "none",
        lift: 2,
        jmp: 0,
      });
    },
  );
  // la terrasse (le haut du mur), la gouttière le long du bord
  P({
    pts: rect(520, TOIT, 1900, 700, 3, 2),
    fill: "#e9dfcc",
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.8,
    extra: dots("p-briques", 0.14),
  });
  P({
    pts: rect(500, TOIT - 14, 1940, 34, 3, 2),
    fill: "#d0c4ae",
    stock: "coton",
    lift: 6,
    jmp: 0,
  });
  const GY = TOIT + 14; // la gouttière, juste sous le rebord
  P({
    pts: rrect(-520, GY, 2960, 54, 24, 4),
    fill: "#7f8ba5",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-520, GY + 4, 2960, 16),
    fill: "#4a5468",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
  });
  // ce qui traîne dans la gouttière : des feuilles mortes, un peu de boue
  for (let k = 0; k < 9; k++)
    P({
      pts: blob(700 + k * 62 + 20 * rnd(k), GY + 6, 22, 10, 8, k, 0.3),
      smooth: true,
      fill: k % 3 ? "#8a6a3a" : "#b98a3a",
      stock: "kraft",
      lift: 1,
      jmp: 0,
      rot: 40 * (rnd(k) - 0.5),
    });
  // ---------- les grains noirs : dans la gouttière, puis collés à l'aimant ----------
  const AX = (t) => main(t)[0],
    AY = (t) => main(t)[1] + 150; // le bas de l'aimant, au bout de sa ficelle
  for (let k = 0; k < 9; k++) {
    const gx = 940 + k * 26 + 14 * rnd(k * 3),
      r = 6 + 4 * rnd(k);
    P({
      pts: blob(gx, GY + 4, r, r * 0.9, 8, k, 0.2),
      fill: "#1f1c1a",
      stock: "none",
      lift: 2,
      jmp: 0,
      pivot: [gx, GY + 4],
      flow: true,
      anim: (t) => {
        if (!pris(t)) return { s: 1 + 0.25 * Math.abs(Math.sin(t * 5 + k)) };
        // il saute vers l'aimant, et y reste collé
        const u = E(t, tRetrouve - 0.12, tRetrouve + 0.06),
          tx = AX(t) - 34 + (k % 5) * 17,
          ty = AY(t) + 6 + (k > 4 ? 14 : 0);
        return { x: (tx - gx) * u, y: (ty - (GY + 4)) * u };
      },
    });
  }
  sfx(tRetrouve - 0.1, "clac", 0.36);
  // ---------- le chercheur ----------
  savant(CX, TOIT, {
    s: SS,
    hair: "#6a4a2c",
    pose: (t) => ({
      aR: bras(t),
      aL: 12 + 30 * E(t, tRetrouve + 0.2, tRetrouve + 0.5),
      head: t < tRetrouve ? 10 : -6,
      brows: t > tRetrouve ? 1 : 0.2,
      eyes: t > tRetrouve && t < tRetrouve + 0.9 ? 2 : 0,
      mouth: t > tRetrouve ? 1 : 0,
      look: t < tRetrouve ? [0.6, 0.8] : [0.7, 0.2],
    }),
    anim: (t) => ({
      y: -16 * Math.max(0, wob(t, tRetrouve + 0.05, 2.6, 4)),
      r: 1.2 * Math.sin(t * 1.6),
    }),
  });
  // l'aimant, au bout de sa ficelle : il suit la main
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const m = main(t);
        return { x: m[0], y: m[1] };
      },
    },
    () => {
      P({
        pts: rect(-2, 0, 4, 84),
        fill: "#3a3a3a",
        stock: "none",
        lift: 1,
        jmp: 0,
        rim: false,
        shade: 0,
      });
      // un aimant en fer à cheval, rouge, aux bouts gris
      P({
        pts: [
          [-44, 150],
          [-44, 110],
          [-30, 86],
          [0, 78],
          [30, 86],
          [44, 110],
          [44, 150],
          [22, 150],
          [22, 116],
          [0, 102],
          [-22, 116],
          [-22, 150],
        ],
        fill: "#d9342b",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<rect x="0" y="${h * 0.76}" width="${w * 0.25}" height="${h * 0.24}" fill="#c9d0dc"/><rect x="${w * 0.75}" y="${h * 0.76}" width="${w * 0.25}" height="${h * 0.24}" fill="#c9d0dc"/>`,
      });
    },
  );
  // son bocal, posé sur le muret, et sa loupe
  P({
    pts: rrect(CX - 250, TOIT - 118, 86, 106, 14, 3),
    fill: "#bfe6ff",
    stock: "none",
    lift: 4,
    jmp: 0,
    alpha: 0.6,
    over: (w, h) => `<rect y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="#3a3430"/>`,
  });
  P({
    pts: rrect(CX - 256, TOIT - 132, 98, 22, 8, 3),
    fill: "#e0a23a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // de petits éclats : « retrouvé ! »
  aie(CX + 130, GY - 40, tRetrouve + 0.05, { n: 6, R: 130, r: 16 });
  // ---------- la caméra ----------
  S.cam = camKeys([
    [Z0 - 0.3, { x: CX + 80, y: TOIT - 130, z: 1.5 }],
    [tRetrouve - 0.2, { x: CX + 110, y: TOIT - 80, z: 1.7 }, "io"],
    [tGouttieres, { x: CX + 120, y: TOIT - 110, z: 1.8 }, "io"],
    [tToits - 0.2, { x: CX + 120, y: TOIT - 120, z: 1.84 }, "lin"],
    [tParis + 0.3, { x: 900, y: 540, z: 0.96 }, "io"],
    [Z1 + 0.3, { x: 920, y: 530, z: 0.94 }, "lin"],
  ]);
  S.ones = (t) => t > tRetrouve - 0.3 && t < tRetrouve + 0.6;
}

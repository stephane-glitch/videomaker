/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 61, refonte du 28/12/2026 : les décors ajoutés
// (les réserves avant le départ ; ce que l'on croyait autrefois, et la cigogne à la flèche de 1822)
const txt61 = (w, h, t, fs, fill = INK, dy = 0) =>
  `<text x="${w / 2}" y="${h / 2 + fs * 0.35 + dy}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${fill}">${t}</text>`;
const signe61 = (x, y, r, s, o = {}) =>
  P({
    pts: oval(x, y, r, r, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    from: [0, 60, -20],
    snd: "pop",
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    ...o,
    over: (w, h) => txt61(w, h, s, r * 1.4, o.ink || INK),
  });
const carte61 = (x, y, w, h, t, o = {}) =>
  P({
    pts: rect(x, y, w, h, 3, 3),
    fill: o.fill || "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    ...o,
    over: (W, H) => txt61(W, H, t, o.fs ?? 44, o.ink || INK),
  });
// ===== Décor W : avant le départ, on fait des réserves =====
{
  const S = set("W", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    W0 = C.RES1,
    tMangent = cue("w-1", "mangent"),
    tReserves = cue("w-2", "réserves"),
    tPartir = cue("w-2", "partir"),
    tDoublent = cue("w-2", "doublent"),
    tPoids = cue("w-2", "poids"),
    GY = 820,
    BX = 900, // la balance
    gros = (t) => E(t, tReserves - 0.2, tPoids + 0.2);
  P({
    pts: rect(-600, -700, 3200, 2500),
    fill: "#f6e3bf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(400, 200, 900, 600, "#fff6d0", { a: 0.5 });
  P({
    pts: rect(-600, GY, 3200, 70, 3, 2),
    fill: "#b0763a",
    stock: "kraft",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(-600, GY + 66, 3200, 800),
    fill: "#d9c39a",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // la balance : le socle, le cadran, le plateau qui s'enfonce un peu
  P({
    pts: rrect(BX - 240, GY - 170, 480, 170, 30, 5),
    fill: "#e4572e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: oval(BX, GY - 90, 66, 66, 22),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      `<text x="${w * 0.16}" y="${h * 0.62}" font-family="Fredoka" font-weight="700" font-size="22" fill="${INK}">×1</text><text x="${w * 0.62}" y="${h * 0.62}" font-family="Fredoka" font-weight="700" font-size="22" fill="#d9342b">×2</text>`,
  });
  P({
    pts: [
      [BX - 6, GY - 86],
      [BX, GY - 146],
      [BX + 6, GY - 86],
    ],
    fill: INK,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [BX, GY - 90],
    flow: true,
    anim: (t) => ({
      r: -62 + 124 * gros(t) + 4 * Math.sin(t * 20) * gros(t) * (1 - E(t, tPoids, tPoids + 0.5)),
    }),
  });
  P({
    pts: rrect(BX - 300, GY - 214, 600, 40, 16, 4),
    fill: "#c9ccd2",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 14 * gros(t) }),
  });
  // l'hirondelle sur le plateau : elle gonfle à vue d'œil
  hirondelle(BX - 20, GY - 214, {
    s: 2.6,
    gonfle: gros,
    tete: (t) => 10 * Math.sin(t * 6) * (t > tReserves - 0.3 && t < tPoids ? 1 : 0),
    anim: (t) => ({ y: 14 * gros(t) - 16 * wob(t, tPoids, 4, 6), sx: 1 + 0.16 * gros(t) }),
  });
  // les moucherons : ils filent droit dans son bec
  for (let i = 0; i < 9; i++) {
    const t0 = tReserves - 0.4 + i * 0.26,
      y0 = 160 + rnd(i * 5 + 1) * 400;
    mouche(0, 0, {
      s: 0.8,
      vol: () => 1,
      show: (t) => t > t0 - 0.9 && t < t0,
      anim: (t) => {
        const u = E(t, t0 - 0.9, t0);
        return {
          x: lerp(1900, BX + 130, u),
          y: lerp(y0, GY - 560, u) + 60 * Math.sin(u * 9 + i) * (1 - u),
        };
      },
    });
    sfx(t0, "tic", 0.2);
  }
  // la petite valise : on fait le plein avant de partir
  P({
    pts: rrect(1380, GY - 150, 220, 150, 20, 4),
    fill: "#8a5a2b",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    tin: tPartir - 0.3,
    from: [0, -400, 14],
    snd: "tic",
    extra: (w, h) =>
      `<rect x="${w * 0.36}" y="-22" width="${w * 0.28}" height="26" rx="10" fill="none" stroke="#5a3a22" stroke-width="10"/><rect x="0" y="${h * 0.42}" width="${w}" height="14" fill="#5a3a22"/>`,
  });
  carte61(1260, 250, 420, 100, "poids × 2", {
    tin: tDoublent,
    from: [0, -120, 6],
    snd: "pop",
    fs: 60,
    fill: "#ffd84a",
    rot: 4,
  });
  signe61(1500, 220, 70, "?", { tin: tMangent - 0.1, tout: tReserves - 0.3 });
  sfx(tPoids, "pop-gros", 0.3);
  label(110, 70, "des réserves avant de partir", { tin: tReserves - 0.1, tout: tDoublent - 0.4 });
  S.cam = camKeys([
    [W0 - 0.2, { x: 1000, y: 500, z: 1.2 }],
    [tReserves - 0.3, { x: 1010, y: 500, z: 1.26 }, "lin"],
    [tReserves + 0.3, { x: BX + 60, y: 440, z: 1.6 }, "io"],
    [tDoublent - 0.3, { x: BX + 70, y: 440, z: 1.66 }, "lin"],
    [tDoublent + 0.2, { x: 1020, y: 520, z: 1.1 }, "io"],
    [C.CIE1 + 0.3, { x: 1030, y: 516, z: 1.16 }, "lin"],
  ]);
}
// ===== Décor Q : avant les balises (zone 1 : l'étang gelé, ce que l'on croyait ; zone 2 : la cigogne de 1822) =====
{
  const S = set(
    "Q",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    Q0 = C.AVANT1,
    tAvant = cue("q-1", "avant"),
    tCroyait = cue("q-2", "croyait"),
    tDorm = cue("q-2", "dormaient"),
    tEtangs = cue("q-2", "étangs"),
    tPuis = cue("q-2", "Puis"),
    t1822 = cue("q-2", "1822"),
    tCigogne = cue("q-2", "cigogne"),
    tAllemagne = cue("q-2", "Allemagne"),
    tFleche = cue("q-2", "flèche"),
    tCou = cue("q-2", "cou"),
    tPauvre = cue("q-3", "pauvre"),
    tPreuve = cue("q-3", "preuve"),
    Z2 = tPuis - 0.3,
    X2 = 3400,
    GLACE = 300,
    FOND = 820;
  // ---------- zone 1 : l'étang gelé, vu en coupe ----------
  P({
    pts: rect(-600, -700, 3200, 1000),
    fill: "#dce8ef",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(-600, GLACE, 3200, 1400),
    fill: "#3f6f8f",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-600, 2600, GLACE - 30, GLACE + 46, 5, 8, 180),
    fill: "#eef8fc",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // les roseaux gelés et la neige qui tombe
  for (const [x, h] of [
    [200, 220],
    [260, 170],
    [1640, 240],
    [1710, 180],
  ])
    P({
      pts: strip(
        [
          [x, GLACE - 10],
          [x + 10, GLACE - h],
        ],
        14,
        8,
      ),
      fill: "#a8935a",
      stock: "kraft",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [x, GLACE - 10],
      anim: (t) => ({ r: 3 * Math.sin(t * 1.4 + x) }),
    });
  neigeTombe(14, { r: 8, y1: GLACE - 20 });
  // un savant d'autrefois, sur la glace : où sont-elles passées ?
  savant(1180, GLACE - 6, {
    s: 0.62,
    hair: "#d9d4c8",
    moustache: true,
    tie: "#7a2f2f",
    pose: (t) => ({
      aR: 130 + 14 * Math.sin(t * 7) * (t < tCroyait ? 1 : 0),
      aL: kf(t, [
        [tCroyait, 10],
        [tCroyait + 0.3, 70],
      ]),
      head: 10 * Math.sin(t * 1.6),
      brows: 1,
      eyes: t > tEtangs ? 2 : 0,
      mouth: t > tEtangs ? 1 : 0,
      look: [0, 4],
    }),
  });
  P({
    pts: band(-600, 2600, FOND - 30, FOND + 800, 7, 16, 150),
    fill: "#6b4a2e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // les hirondelles « endormies » dans la vase, bonnet sur la tête
  [
    [480, FOND + 10, 1],
    [820, FOND - 4, -1],
    [1180, FOND + 14, 1],
    [1500, FOND, -1],
  ].forEach(([x, y, v], i) => {
    const t0 = tDorm - 0.4 + i * 0.14;
    hirondelle(x, y, {
      s: 1.5,
      vers: v,
      gonfle: () => 0.6,
      show: (t) => t > t0,
      anim: (t) => ({
        y: 220 * (1 - E(t, t0, t0 + 0.3)),
        sy: 1 + 0.04 * Math.sin(t * 2 + i),
        r: v * 6,
      }),
    });
    // les « z » du sommeil
    for (let k = 0; k < 2; k++)
      P({
        pts: rect(-20, -20, 40, 40),
        fill: "none",
        stock: "none",
        lift: 0,
        jmp: 0,
        flow: true,
        show: (t) => t > t0 + 0.4,
        anim: (t) => {
          const u = modulo(t * 0.6 + i * 0.3 + k / 2, 1);
          return {
            x: x + v * 40 + 50 * u,
            y: y - 260 - 130 * u,
            a: Math.sin(Math.PI * u),
            s: 0.7 + 0.6 * u,
          };
        },
        over: (w, h) => txt61(w, h, "z", 44, "#fbf8f0"),
      });
    sfx(t0 + 0.2, "pop", 0.2);
  });
  // un poisson très étonné passe par là
  poisson(0, 0, {
    s: 1.1,
    big: (t) => t > tEtangs - 0.3,
    wag: (t) => 18 * Math.sin(t * 9),
    anim: (t) => ({ x: -300 + 380 * (t - Q0), y: 560 + 20 * Math.sin(t * 3) }),
  });
  bubbles(200, GLACE + 60, 1500, 420, 10, { r: 8, fill: "#cfeaf6", speed: 60, jmp: 0 });
  verdict(1560, 520, false, { r: 110, tin: tEtangs + 0.25, tout: Z2 });
  signe61(1500, 150, 70, "?", { tin: tAvant, tout: tCroyait });
  label(110, 70, "ce que l'on croyait autrefois", { tin: tCroyait - 0.1, tout: tEtangs + 0.3 });
  // ---------- zone 2 : un village d'Allemagne, en 1822 ----------
  P({
    pts: rect(X2 - 600, -900, 3200, 2700),
    fill: "#cfe6f5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(X2 + 400, 200, 900, 600, "#fff6d0", { a: 0.5 });
  cloud(X2 + 1500, 150, 220, { drift: 10, wrap: 2400 });
  P({
    pts: band(X2 - 600, X2 + 2600, 860, 1700, 9, 14, 130),
    fill: "#8fbf5e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  maison(X2 + 420, 900, { s: 1.5, jmp: 0 });
  // l'église et son clocher
  P({
    pts: rect(X2 + 1500, 480, 180, 420, 2, 2),
    fill: "#e8dcc4",
    stock: "coton",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: [
      [X2 + 1480, 480],
      [X2 + 1590, 240],
      [X2 + 1700, 480],
    ],
    fill: "#7a4f3a",
    stock: "roche",
    lift: 5,
    jmp: 0,
  });
  // la cheminée et le nid
  const NX = X2 + 960,
    NY = 560; // le dessus du nid
  P({
    pts: rect(NX - 110, NY + 20, 220, 400, 2, 2),
    fill: "#b5532a",
    stock: "roche",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".3"/>`,
  });
  P({
    pts: blob(NX, NY + 20, 210, 50, 14, 4, 0.2),
    smooth: true,
    fill: "#a8763a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  // la cigogne : elle arrive d'Afrique et se pose sur son nid… une flèche plantée dans le cou
  // elle entre dans l'image dès la coupe : le village ne reste jamais seul à l'écran
  const arrive = (t) => E(t, Z2 + 0.05, tAllemagne + 0.1);
  group(
    {
      pivot: [NX, NY],
      flow: true,
      show: (t) => t > Z2 - 0.05,
      anim: (t) => ({
        x: -1120 * (1 - arrive(t)),
        y:
          320 * Math.sqrt(1 - arrive(t)) +
          22 * Math.sin(t * 8) * (1 - arrive(t)) -
          20 * wob(t, tAllemagne + 0.1, 4, 6),
        r: -10 * (1 - arrive(t)) + 3 * wob(t, tPreuve, 4, 6),
      }),
    },
    () => {
      // les pattes
      for (const dx of [-24, 24])
        P({
          pts: strip(
            [
              [NX + dx, NY - 10],
              [NX + dx + 6, NY - 230],
            ],
            12,
          ),
          fill: "#d9342b",
          stock: "sugar",
          lift: 2,
          jmp: 0,
        });
      // la flèche, derrière le cou
      P({
        pts: strip(
          [
            [NX - 60, NY - 560],
            [NX + 330, NY - 420],
          ],
          14,
        ),
        fill: "#5a3a22",
        stock: "kraft",
        lift: 2,
        jmp: 0,
        extra: (w, h) => `<path d="M0 0l40 -6l-10 30Z" fill="#d9342b"/>`,
      });
      P({
        pts: [
          [NX + 320, NY - 446],
          [NX + 390, NY - 400],
          [NX + 312, NY - 396],
        ],
        fill: "#8a939c",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      // le corps, l'aile noire
      P({
        pts: oval(NX, NY - 300, 150, 100, 22),
        smooth: true,
        fill: "#fbf8f0",
        stock: "coton",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: [
          [NX - 170, NY - 300],
          [NX - 40, NY - 350],
          [NX + 40, NY - 290],
          [NX - 60, NY - 240],
          [NX - 210, NY - 230],
        ],
        smooth: true,
        fill: "#2e2e36",
        stock: "coton",
        lift: 4,
        jmp: 0,
        pivot: [NX + 20, NY - 300],
        flow: true,
        anim: (t) => ({
          r: -50 * Math.abs(Math.sin(t * 9)) * (1 - arrive(t)) + 4 * Math.sin(t * 2),
        }),
      });
      // le cou, la tête, le long bec rouge
      P({
        pts: strip(
          [
            [NX + 100, NY - 340],
            [NX + 130, NY - 470],
            [NX + 150, NY - 600],
          ],
          56,
          40,
        ),
        smooth: true,
        fill: "#fbf8f0",
        stock: "coton",
        lift: 4,
        jmp: 0,
      });
      group(
        {
          pivot: [NX + 150, NY - 620],
          flow: true,
          anim: (t) => ({ r: 6 * Math.sin(t * 2.4) - 14 * wob(t, tPauvre, 4, 6) }),
        },
        () => {
          P({
            pts: [
              [NX + 180, NY - 640],
              [NX + 400, NY - 610],
              [NX + 180, NY - 600],
            ],
            fill: "#d9342b",
            stock: "sugar",
            lift: 3,
            jmp: 0,
          });
          P({
            pts: oval(NX + 150, NY - 620, 52, 46, 18),
            smooth: true,
            fill: "#fbf8f0",
            stock: "coton",
            lift: 5,
            jmp: 0,
            over: (w, h) =>
              `<circle cx="${w * 0.62}" cy="${h * 0.42}" r="8" fill="${INK}"/><path d="M${w * 0.46} ${h * 0.24}l${w * 0.3} ${h * 0.06}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
          });
        },
      );
    },
  );
  sfx(Z2 + 0.5, "whoosh", 0.24);
  sfx(tAllemagne + 0.1, "tic", 0.3);
  // l'étiquette de la flèche
  carte61(NX + 260, NY - 330, 250, 76, "AFRIQUE", {
    tin: tFleche + 0.2,
    from: [80, -60, 8],
    snd: "pop",
    fs: 40,
    fill: "#ffd84a",
    rot: 6,
  });
  onomato("PREUVE !", tPreuve, 1250, 130, { size: 76, dur: 1.2 });
  label(110, 70, "en Allemagne, en 1822", { tin: t1822 - 0.2, tout: tFleche - 0.2 });
  S.cam = camKeys([
    [Q0 - 0.2, { x: 1000, y: 330, z: 1.1 }],
    [tCroyait, { x: 980, y: 350, z: 1.14 }, "lin"],
    [tDorm, { x: 960, y: 640, z: 1.3 }, "io"],
    [tEtangs + 0.4, { x: 980, y: 640, z: 1.36 }, "lin"],
    [tEtangs + 0.9, { x: 1000, y: 540, z: 1.05 }, "io"],
    [Z2 - 0.02, { x: 1010, y: 536, z: 1.08 }, "lin"],
    [Z2, { x: X2 + 900, y: 480, z: 1.0 }, "hold"],
    [tAllemagne, { x: X2 + 960, y: 450, z: 1.1 }, "lin"],
    [tFleche, { x: NX + 150, y: NY - 440, z: 1.7 }, "io"],
    [tCou + 0.4, { x: NX + 160, y: NY - 440, z: 1.78 }, "lin"],
    [tPauvre + 0.3, { x: NX + 100, y: NY - 300, z: 1.3 }, "io"],
    [C.SAV2 + 0.3, { x: NX + 110, y: NY - 300, z: 1.36 }, "lin"],
  ]);
}

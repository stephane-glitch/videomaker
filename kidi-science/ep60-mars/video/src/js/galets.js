/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor L : le lit de la rivière, de tout près. Des galets tout ronds ; l'eau revient un instant pour montrer
//           comment elle arrondit une pierre pointue ; puis elle s'en va (« elle est passée où ? »).
{
  const S = set(
    "L",
    [
      ["far", 0.4, 5],
      ["world", 1],
      ["front", 1.3, 4],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.GAL1,
    tGalets = cue("c-1", "galets"),
    tRonds = cue("c-1", "ronds"),
    tPolis = cue("c-1", "polis"),
    tEauG = cue("c-1", "l'eau"),
    tToute = cue("p-1", "toute"),
    tPassee = cue("p-1", "passée"),
    FIN = COUPE.ESP2;
  // --- au loin, flou : le ciel et les falaises ---
  P({
    layer: "far",
    pts: rect(-500, -600, 3000, 2000),
    fill: "#ecc199",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    defs: `<linearGradient id="cielL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c6248"/><stop offset=".4" stop-color="#d49a72"/><stop offset=".62" stop-color="#f6dcbd"/><stop offset="1" stop-color="#f6dcbd"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielL)"/>`,
  });
  for (const [x, w, h, c] of [
    [200, 700, 250, "#b8683f"],
    [1250, 520, 200, "#c27245"],
    [2000, 600, 280, "#b8683f"],
  ])
    P({
      layer: "far",
      pts: [
        [x - w * 0.6, 900],
        [x - w * 0.5, 560 - h * 0.3],
        [x - w * 0.42, 560 - h],
        [x + w * 0.4, 560 - h * 0.96],
        [x + w * 0.5, 560 - h * 0.3],
        [x + w * 0.62, 900],
      ],
      fill: c,
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 0.5,
    });
  // --- le sable du lit de la rivière ---
  P({
    pts: [
      [-500, 1500],
      [-500, 420],
      [200, 404],
      [900, 416],
      [1600, 400],
      [2400, 414],
      [2400, 1500],
    ],
    smooth: false,
    fill: "#e6b184",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gSable" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1c79c"/><stop offset=".45" stop-color="#e0a574"/><stop offset="1" stop-color="#c98556"/></linearGradient>`,
    extra: (w, h) => {
      let d = `<rect width="${w}" height="${h}" fill="url(#gSable)"/>`;
      for (let i = 0; i < 260; i++) {
        const y = h * rnd(i * 5 + 1) ** 0.8,
          k = 0.4 + (1.6 * y) / h;
        d += `<ellipse cx="${f1(rnd(i * 3 + 2) * w)}" cy="${f1(y)}" rx="${f1(5 * k)}" ry="${f1(3 * k)}" fill="${i % 3 ? "#c98556" : "#f8e3c6"}" opacity=".7"/>`;
      }
      return d;
    },
  });
  // --- les galets : ronds, lisses, de toutes les couleurs ---
  const COUL = ["#b9aa98", "#8f6a52", "#c98556", "#7d6f6a", "#d9c2a0", "#a8553a", "#9aa3a8"];
  const galet = (x, y, r, sd, o = {}) => {
    ombreSol(x + r * 0.22, y + r * 0.56, r * 1.16, r * 0.3, { layer: o.layer, a: 0.55 });
    return P({
      pts: blob(x, y, r, r * (0.66 + 0.12 * rnd(sd)), 12, sd, 0.07),
      smooth: true,
      fill: COUL[sd % COUL.length],
      stock: "roche",
      lift: 5,
      jmp: 0,
      rot: (rnd(sd + 2) - 0.5) * 30,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.26}" ry="${h * 0.13}" fill="#fff" opacity=".28"/><path d="M${w * 0.2} ${h * 0.62}Q${w * 0.5} ${h * 0.52} ${w * 0.82} ${h * 0.66}" stroke="#fff" stroke-width="${Math.max(3, r * 0.07)}" fill="none" opacity=".22"/><ellipse cx="${w * 0.6}" cy="${h * 0.86}" rx="${w * 0.5}" ry="${h * 0.24}" fill="#3a1c0c" opacity=".2"/>`,
      ...o,
    });
  };
  const saut = (ts) => (t) => ({
    y: -34 * Math.abs(Math.sin((t - ts) * 9)) * (E(t, ts, ts + 0.05) - E(t, ts + 0.5, ts + 0.7)),
    r: 14 * wob(t, ts, 3, 5),
  });
  let n = 0;
  for (const [y, r0, step] of [
    [452, 24, 150],
    [520, 36, 210],
    [820, 66, 300],
    [960, 100, 420],
  ])
    for (let x = -300 + rnd(y) * 100; x < 2300; x += step * (0.8 + 0.4 * rnd(n))) {
      n++;
      const r = r0 * (0.8 + 0.5 * rnd(n * 3)),
        hop =
          n === 19
            ? saut(tGalets)
            : n === 21
              ? saut(tGalets + 0.3)
              : n === 20
                ? saut(tRonds)
                : undefined;
      galet(x, y + (rnd(n * 7) - 0.5) * r0 * 0.9, r, n, hop ? { flow: true, anim: hop } : {});
    }
  sfx(tGalets, "tic", 0.5);
  sfx(tGalets + 0.3, "tic", 0.5);
  sfx(tRonds, "tic", 0.5);
  // --- l'eau revient : un ruban bleu traverse l'image, et roule une pierre pointue jusqu'à l'arrondir ---
  const tArr = tPolis - 0.55, // l'eau arrive
    tPart = tToute + 0.1, // l'eau s'en va
    WY = 650,
    eauL = (t) => E(t, tArr, tArr + 0.45) - E(t, tPart, tPart + 0.9);
  const ruban = crLigne(
    -400,
    2300,
    70,
    (x) => WY - 52 + 9 * Math.sin(x / 130),
    (x) => WY + 56 + 9 * Math.sin(x / 110 + 2),
  );
  P({
    pts: ruban,
    smooth: true,
    fill: "#eaf5fa",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
    pivot: [950, WY],
    flow: true,
    show: (t) => eauL(t) > 0.01,
    anim: (t) => ({
      sy: 1.14 * eauL(t),
      x: t < tPart ? -2400 * (1 - E(t, tArr, tArr + 0.45)) : 2600 * E(t, tPart, tPart + 0.9),
    }),
  });
  P({
    pts: ruban,
    smooth: true,
    fill: "#4aa3d9",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
    alpha: 0.94,
    pivot: [950, WY],
    flow: true,
    show: (t) => eauL(t) > 0.01,
    anim: (t) => ({
      sy: eauL(t),
      x: t < tPart ? -2400 * (1 - E(t, tArr, tArr + 0.45)) : 2600 * E(t, tPart, tPart + 0.9),
    }),
  });
  // les vaguelettes qui filent sur l'eau
  for (let i = 0; i < 16; i++)
    P({
      pts: strip(
        curve(
          [
            [-30, 0],
            [-10, -7],
            [10, 0],
            [30, -7],
          ],
          4,
        ),
        6,
      ),
      fill: "#dff1fb",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => eauL(t) > 0.9,
      anim: (t) => ({ x: -300 + modulo(i * 173 + t * 520, 2500), y: WY - 34 + ((i * 37) % 76) }),
    });
  // la pierre : quatre formes de rechange, de la plus pointue à la plus ronde
  const tRoule = tPolis - 0.25,
    tStop = tEauG + 0.75,
    HR = 74,
    px = (t) => lerp(330, 1500, EASES.io(lin(t, tRoule, tStop))),
    forme = (t) => clamp(Math.floor(lin(t, tRoule + 0.15, tStop - 0.1) * 4), 0, 3);
  ombreSol(330, WY + 44, HR * 1.1, 20, { a: 0.5, flow: true, anim: (t) => ({ x: px(t) - 330 }) });
  for (let k = 0; k < 4; k++)
    P({
      pts: blob(
        330,
        WY - 12,
        HR * (1 - k * 0.05),
        HR * (0.84 - k * 0.04),
        k < 2 ? 8 + k * 2 : 12,
        41 + k,
        [0.36, 0.22, 0.12, 0.05][k],
      ),
      smooth: k >= 2,
      fill: "#5f6670",
      stock: "roche",
      lift: 7,
      jmp: 0,
      res: 2,
      flow: true,
      show: (t) => forme(t) === k,
      anim: (t) => ({
        x: px(t) - 330,
        y:
          -16 * Math.abs(Math.sin((px(t) - 330) / 62)) * (t < tStop ? 1 : 0) -
          20 * wob(t, tStop, 3, 6),
        r: ((px(t) - 330) / HR) * 57.3,
      }),
      extra: (w, h) =>
        `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.26}" ry="${h * 0.13}" fill="#fff" opacity=".3"/><ellipse cx="${w * 0.6}" cy="${h * 0.86}" rx="${w * 0.5}" ry="${h * 0.24}" fill="#2a2c33" opacity=".22"/>`,
    });
  // les éclats qui sautent à chaque fois qu'elle s'use, et l'écume devant elle
  for (let k = 0; k < 3; k++) {
    const tk = tRoule + 0.15 + ((k + 1) / 4) * (tStop - 0.1 - tRoule - 0.15);
    for (let i = 0; i < 5; i++)
      P({
        pts: [
          [0, -9],
          [8, 4],
          [-7, 6],
        ],
        fill: "#c3c8cd",
        stock: "none",
        lift: 2,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => t > tk && t < tk + 0.5,
        anim: (t) => {
          const u = lin(t, tk, tk + 0.5),
            a = -2.6 + i * 0.5;
          return {
            x: px(tk) + 130 * Math.cos(a) * u,
            y: WY - 40 + 150 * Math.sin(a) * u + 190 * u * u,
            r: 500 * u,
            a: 1 - u,
            s: 1.4 - 0.6 * u,
          };
        },
      });
    sfx(tk, "craque", 0.3);
  }
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(0, 0, 13 + (i % 3) * 5, 13 + (i % 3) * 5, 12),
      smooth: true,
      fill: "#f2fafd",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tRoule && t < tStop,
      anim: (t) => {
        const u = modulo(t * 3.3 + i / 5, 1);
        return {
          x: px(t) + HR * 0.8 + 36 * u,
          y: WY + 30 - 50 * u * (1 - u) * 4 * 0.5 - i * 5,
          a: 0.9 * (1 - u),
          s: 0.5 + u,
        };
      },
    });
  // --- premier plan flou ---
  for (const [x, r, sd] of [
    [-180, 230, 3],
    [1100, 170, 5],
    [2180, 250, 8],
  ])
    galet(x, 1150, r, sd, { layer: "front", lift: 0, rim: false });
  label(110, 70, "des galets tout ronds", { tin: tGalets - 0.15, tout: tPolis - 0.25 });
  label(110, 70, "l'eau les a arrondis", { tin: tPolis + 0.25, tout: tToute - 0.2 });
  sfx(tArr, "plouf", 0.4);
  sfx(tArr + 0.2, "bulles", 0.45);
  sfx(tPart, "souffle", 0.4);
  S.cam = camKeys([
    [t0 - 0.2, { x: 620, y: 740, z: 1.3 }],
    [tPolis - 0.4, { x: 900, y: 720, z: 1.22 }, "lin"],
    [tPolis + 0.3, { x: 820, y: 660, z: 1.2 }, "io"],
    [tEauG + 0.75, { x: 1290, y: 650, z: 1.42 }, "io"],
    [tToute, { x: 1310, y: 650, z: 1.46 }, "lin"],
    [tPassee, { x: 1180, y: 600, z: 1.12 }, "io"],
    [FIN + 0.2, { x: 1180, y: 80, z: 1.0 }, "in"],
  ]);
  S.ones = (t) =>
    (t > tArr && t < tStop + 0.5) ||
    (t > tPart && t < tPart + 1) ||
    (t > tGalets - 0.1 && t < tRonds + 0.7);
}

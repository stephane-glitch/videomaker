/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : sous la terre. L'oignon ne peut pas s'enfuir : quand un mulot le croque, il lui envoie son gaz dans le museau.
{
  const S = set("D", [
    ["board", 0.94],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const D2 = cue("d-2") - 0.25,
    tTerre = cue("d-2", "terre"),
    tEnfuir = cue("d-2", "s'enfuir"),
    tBete = cue("d-2", "bête"),
    tCroque = cue("d-2", "croque"),
    tEnvoie = cue("d-2", "envoie"),
    tMuseau = cue("d-2", "museau"),
    tFile = cue("d-2", "file"),
    tReste = cue("d-2", "reste"),
    E0 = T("e");
  const SOLY = 330, // l'herbe
    OX = 1180,
    OY = 640;
  // le mulot : il arrive, il croque, il reçoit le gaz, il repart à toute vitesse
  const mx = (t) =>
      lerp(-300, OX - 330, EASES.out(lin(t, D2 + 0.6, tCroque - 0.2))) +
      40 * Math.max(0, wob(t, tCroque - 0.1, 3, 6)) -
      2400 * EASES.in(lin(t, tFile - 0.1, tReste + 0.3)),
    touche = (t) => E(t, tEnvoie, tMuseau);
  S.ones = (t) => t > tFile - 0.2;
  sfx(D2 + 0.2, "vent", 0.12);
  sfx(tBete, "tic", 0.4);
  sfx(tCroque, "craque", 0.5);
  sfx(tEnvoie + 0.2, "souffle", 0.5);
  sfx(tMuseau + 0.2, "zap", 0.25);
  sfx(tFile - 0.1, "whoosh", 0.45);
  S.cam = camKeys([
    [D2, { x: 1100, y: 500, z: 1.0 }, "hold"],
    [tEnfuir, { x: OX - 40, y: OY - 40, z: 1.5 }, "lin"],
    [tBete, { x: 900, y: 620, z: 1.25 }],
    [tCroque, { x: OX - 220, y: OY, z: 1.9 }],
    [tMuseau + 0.4, { x: OX - 240, y: OY - 10, z: 2.1 }, "lin"],
    [tFile + 0.3, { x: 860, y: 600, z: 1.1 }],
    [E0, { x: 900, y: 590, z: 1.2 }, "lin"],
  ]);
  // --- le ciel, l'herbe, la terre ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 900),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  cloud(300, 80, 340, { layer: "board" });
  cloud(1400, 40, 300, { layer: "board" });
  P({
    pts: rect(-600, SOLY, 3200, 1500),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 12; i++)
    P({
      pts: blob(
        rnd(i * 3 + 1) * 1920,
        SOLY + 80 + rnd(i * 5 + 2) * 620,
        26 + rnd(i) * 30,
        20 + rnd(i + 3) * 18,
        8,
        i,
        0.2,
      ),
      smooth: true,
      fill: i % 3 ? "#6d4a2a" : "#a8703a",
      stock: "kraft",
      lift: 1,
      jmp: 0,
    });
  // le tunnel du mulot
  P({
    pts: strip(
      curve(
        [
          [-400, OY + 30],
          [300, OY + 60],
          [700, OY + 20],
          [OX - 100, OY + 10],
        ],
        8,
      ),
      230,
    ),
    fill: "#5a3a26",
    stock: "kraft",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(-600, 2700, SOLY - 26, SOLY + 30, 4, 14, 40),
    fill: "#6aa84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 14; i++)
    P({
      pts: [
        [40 + i * 140, SOLY],
        [60 + i * 140 + (i % 3) * 10, SOLY - 70 - (i % 4) * 16],
        [80 + i * 140, SOLY],
      ],
      fill: i % 2 ? "#58983a" : "#7ab85a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [60 + i * 140, SOLY],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.4 + i) }),
    });
  // --- l'oignon dans la terre : ses racines, ses feuilles vertes qui dépassent ---
  [-1, 0, 1].forEach((k) =>
    P({
      pts: curveStrip(
        [
          [OX + k * 20, OY - 120],
          [OX + k * 50, SOLY - 60],
          [OX + k * 110, SOLY - 230 - Math.abs(k) * -40],
        ],
        26,
      ),
      fill: k ? "#58983a" : "#7ab85a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [OX + k * 20, OY - 100],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.5 + k) + 10 * Math.max(0, wob(t, tCroque, 3, 4)) }),
    }),
  );
  [-2, -1, 0, 1, 2].forEach((k) =>
    P({
      pts: curveStrip(
        [
          [OX + k * 16, OY + 110],
          [OX + k * 40, OY + 190],
          [OX + k * 60 + 10, OY + 260],
        ],
        8,
      ),
      fill: "#e8d8b0",
      lift: 1,
      jmp: 0,
    }),
  );
  oignon(OX, OY, {
    s: 1.25,
    anim: (t) => ({
      r: 6 * Math.max(0, wob(t, tCroque, 3, 4)),
      s: 1 + 0.08 * Math.max(0, wob(t, tEnvoie, 2.5, 4)),
    }),
  });
  // la morsure
  P({
    pts: oval(OX - 118, OY + 16, 30, 34, 12),
    smooth: true,
    fill: CHAIR,
    stock: "sugar",
    lift: 1,
    jmp: 0,
    show: (t) => t > tCroque,
  });
  // le gaz : un jet droit dans le museau, puis un nuage
  gaz(0, 0, {
    n: 7,
    v: 1.2,
    show: (t) => t > tEnvoie - 0.1 && t < tReste + 0.6,
    vers: (u, i, t) => [
      OX - 130 - 260 * u + 30 * Math.sin(i * 2 + t * 3),
      OY + 10 - 60 * u * (i % 3) + 20 * Math.sin(i),
    ],
  });
  // --- le mulot ---
  group(
    {
      pivot: [0, OY + 60],
      flow: true,
      anim: (t) => ({
        x: mx(t),
        y: 6 * Math.abs(Math.sin(t * 11)) * (t < tCroque - 0.2 || t > tFile - 0.1 ? 1 : 0),
        sx: t > tFile - 0.1 ? -1 : 1,
      }),
    },
    () => {
      // la queue
      P({
        pts: curveStrip(
          [
            [-150, OY + 70],
            [-250, OY + 40],
            [-320, OY + 90],
          ],
          12,
        ),
        fill: "#e8a0a0",
        lift: 1,
        jmp: 0,
        pivot: [-150, OY + 70],
        flow: true,
        anim: (t) => ({ r: 10 * Math.sin(t * 5) }),
      });
      // le corps, les pattes
      P({
        pts: oval(-40, OY + 50, 130, 76, 18),
        smooth: true,
        fill: "#a8927a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      [-110, -40, 40].forEach((dx, k) =>
        P({
          pts: oval(dx, OY + 122, 22, 12, 10),
          smooth: true,
          fill: "#e8a0a0",
          lift: 1,
          jmp: 0,
          pivot: [dx, OY + 110],
          flow: true,
          anim: (t) => ({
            r: 20 * Math.sin(t * 14 + k * 2) * (t < tCroque - 0.2 || t > tFile - 0.1 ? 1 : 0),
          }),
        }),
      );
      // les oreilles, la tête
      [0, 1].forEach((k) =>
        P({
          pts: oval(60 + k * 36, OY - 34, 34, 36, 14),
          smooth: true,
          fill: k ? "#a8927a" : "#8a765e",
          stock: "sugar",
          lift: 3 + k,
          jmp: 0,
          over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.26}" fill="#e8a0a0"/>`,
        }),
      );
      P({
        pts: [
          [30, OY - 20],
          [110, OY - 30],
          [190, OY + 30],
          [110, OY + 70],
          [30, OY + 80],
        ],
        smooth: true,
        fill: "#b8a28a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(190, OY + 30, 13, 13, 10),
        smooth: true,
        fill: "#e0607a",
        lift: 1,
        jmp: 0,
        pivot: [190, OY + 30],
        flow: true,
        anim: (t) => ({ s: 1 + 0.25 * Math.sin(t * 16) }),
      });
      // l'œil : normal, puis tout plissé (ça pique !)
      P({
        pts: oval(120, OY + 8, 12, 14, 10),
        smooth: true,
        fill: INK,
        lift: 1,
        jmp: 0,
        show: (t) => touche(t) < 0.3,
      });
      P({
        pts: rect(100, OY - 8, 44, 34),
        fill: "#b8a28a",
        lift: 0,
        pad: 0,
        jmp: 0,
        show: (t) => touche(t) >= 0.3,
        over: (w, h) =>
          `<path d="M6 ${h * 0.3}l${w * 0.5} ${h * 0.3}l${-w * 0.5} ${h * 0.3}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      });
      // les moustaches
      P({
        pts: rect(150, OY + 20, 60, 30),
        fill: "none",
        lift: 0,
        jmp: 0,
        pad: 6,
        free: `<path d="M160 ${OY + 34}l44 -14M160 ${OY + 40}l48 4M160 ${OY + 46}l40 18" stroke="#fbf8f0" stroke-width="4" stroke-linecap="round"/>`,
      });
    },
  );
  // les larmes du mulot (elles suivent sa tête)
  fontaines(0, OY, {
    show: (t) => touche(t) > 0.5 && t < tReste + 0.6,
    at: (t) => [mx(t) + (t > tFile - 0.1 ? -120 : 120), 0],
  });
  onomato("CROC !", tCroque, 300, 90, { size: 150, dur: 0.9 });
  label(110, 930, "sous la terre, l'oignon ne peut pas s'enfuir", {
    tin: tEnfuir - 0.2,
    tout: tCroque - 0.3,
    fs: 54,
  });
  label(110, 930, "alors il se défend : il envoie son gaz qui pique", {
    tin: tMuseau,
    tout: E0 - 0.2,
    fs: 52,
  });
}

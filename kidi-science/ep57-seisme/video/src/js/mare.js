/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : la mare. Un caillou tombe dans l'eau : des ronds partent dans tous les sens, et font danser
//           la grenouille, puis le bateau en papier, plus loin.
{
  const S = set(
    "E",
    [
      ["world", 1],
      ["front", 1.14, 2.4],
    ],
    { res: 2 },
  );
  const tLance = cue("d-2", "Lance"),
    tCaillou = cue("d-2", "caillou"),
    tMare = cue("d-2", "mare"),
    tRonds = cue("d-2", "ronds"),
    tSens = cue("d-2", "sens");
  const CX = 900,
    CY = 600,
    tPlouf = tMare + 0.25,
    VR = 300, // vitesse des ronds (px/s)
    arrive = (x, y) => tPlouf + Math.hypot(x - CX, (y - CY) / 0.55) / VR,
    danse = (t, x, y) => {
      const a = arrive(x, y);
      return t < a ? 0 : Math.sin((t - a) * 9) * Math.exp(-(t - a) * 0.5);
    };
  S.ones = (t) => t > tCaillou - 0.2 && t < tPlouf + 0.8;
  S.jump = jumpAt([[tPlouf, 0.4]]);
  sfx(tLance, "whoosh", 0.3);
  sfx(tPlouf, "plouf", 0.5);
  sfx(tRonds, "goutte", 0.3);
  S.cam = camKeys([
    [COUPE.E1, { x: 1060, y: 600, z: 1.22 }],
    [tPlouf - 0.1, { x: 1000, y: 596, z: 1.3 }, "lin"],
    [tPlouf + 0.6, { x: 930, y: 580, z: 1.02 }],
    [COUPE.D3, { x: 924, y: 576, z: 1.08 }, "lin"],
  ]);
  // --- l'herbe, la mare ---
  P({
    pts: rect(-500, -400, 2920, 1900),
    fill: "#74b95a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    over: (w, h) =>
      Array.from({ length: 160 }, (_, i) => {
        const x = rnd(i * 3 + 1) * w,
          y = rnd(i * 7 + 2) * h;
        return i % 6 === 0
          ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="8" fill="${["#fff6e0", "#ffd84a", "#f08aa8"][i % 3]}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#e4572e"/>`
          : `<path d="M${f1(x)} ${f1(y + 18)}l-6 -18l9 13l5 -17l4 22z" fill="#5da548"/>`;
      }).join(""),
  });
  P({
    pts: blob(CX, CY + 10, 830, 440, 16, 3, 0.07),
    smooth: true,
    fill: "#d8c08a",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  P({
    pts: blob(CX, CY, 780, 400, 16, 3, 0.07),
    smooth: true,
    fill: "#4f9fd0",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0,
    defs: `<radialGradient id="eauE" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#7cc4ea"/><stop offset="1" stop-color="#3f8fc4"/></radialGradient>`,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#eauE)"/>`,
  });
  // des reflets qui glissent
  for (let i = 0; i < 6; i++)
    P({
      pts: rrect(CX - 500 + i * 190, CY - 200 + ((i * 97) % 380), 120, 10, 5, 2),
      fill: "#e6f4fa",
      stock: "none",
      alpha: 0.6,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 30 * Math.sin(t * 0.8 + i), sx: 1 + 0.2 * Math.sin(t * 1.3 + i * 2) }),
    });
  // --- les ronds ---
  const eau = clipbox(CX - 800, CY - 420, 1600, 840, "world");
  for (let i = 0; i < 6; i++)
    P({
      into: eau,
      pts: oval(CX, CY, 510, 510, 36),
      smooth: true,
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      pad: 30,
      res: 1,
      free: `<circle cx="${CX}" cy="${CY}" r="500" fill="none" stroke="#e6f4fa" stroke-width="30"/>`,
      pivot: [CX, CY],
      flow: true,
      show: (t) => t > tPlouf + i * 0.42,
      anim: (t) => {
        const age = boucle(t - tPlouf - i * 0.42, 2.9);
        return {
          s: Math.max(0.01, (age * VR) / 500),
          sy: 0.55,
          a: 0.9 * clamp(1 - age / 2.9) * clamp(age * 5),
        };
      },
    });
  // --- ce qui flotte : les nénuphars, la grenouille, le bateau, le canard ---
  for (const [x, y, r] of [
    [520, 470, 60],
    [1320, 760, 70],
    [1180, 420, 50],
    [640, 780, 46],
  ])
    P({
      pts: oval(x, y, r, r * 0.6, 14),
      smooth: true,
      fill: "#4f9a5c",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ y: -12 * danse(t, x, y), r: 4 * danse(t, x, y) }),
      over: (w, h) =>
        `<path d="M${w / 2} ${h / 2}L${w} ${h * 0.3}" stroke="#3f8fc4" stroke-width="7"/>`,
    });
  group(
    {
      pivot: [520, 470],
      flow: true,
      anim: (t) => ({
        y: -16 * danse(t, 520, 470) - 60 * Math.abs(wob(t, arrive(520, 470), 2.2, 2.6)),
        r: 5 * danse(t, 520, 470),
      }),
    },
    () => {
      // la grenouille
      for (const d of [-1, 1])
        P({
          pts: oval(520 + d * 34, 462, 22, 14, 10),
          smooth: true,
          fill: "#5aa02e",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
      P({
        pts: oval(520, 440, 40, 32, 14),
        smooth: true,
        fill: "#6fb53a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      for (const d of [-1, 1])
        P({
          pts: oval(520 + d * 20, 412, 13, 13, 10),
          smooth: true,
          fill: "#fdfcf6",
          stock: "fine",
          lift: 6,
          jmp: 0,
          over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="6" fill="${INK}"/>`,
        });
    },
  );
  group(
    {
      pivot: [1360, 560],
      flow: true,
      anim: (t) => ({
        y: -14 * danse(t, 1360, 560),
        r: 9 * danse(t, 1360, 560) + 2 * Math.sin(t * 1.1),
        x: 10 * Math.sin(t * 0.5),
      }),
    },
    () => {
      // le bateau en papier
      P({
        pts: [
          [1280, 540],
          [1440, 540],
          [1404, 584],
          [1316, 584],
        ],
        fill: "#fdfcf6",
        stock: "fine",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: [
          [1322, 540],
          [1360, 468],
          [1398, 540],
        ],
        fill: "#f1efe6",
        stock: "fine",
        lift: 5,
        jmp: 0,
        over: (w, h) => `<path d="M${w / 2} 0V${h}" stroke="#cfc8b4" stroke-width="3"/>`,
      });
    },
  );
  // les roseaux et les pierres du bord
  for (const [x, y, n] of [
    [180, 420, 4],
    [1640, 500, 5],
    [300, 860, 3],
  ])
    for (let k = 0; k < n; k++) {
      const xx = x + k * 26;
      P({
        pts: strip(
          [
            [xx, y + 120],
            [xx + 6, y - k * 16],
          ],
          9,
          5,
        ),
        fill: "#3f8438",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        pivot: [xx, y + 120],
        flow: true,
        anim: (t) => ({ r: 3 * Math.sin(t * 1.5 + k + x) }),
      });
      P({
        pts: rrect(xx - 3, y - k * 16 - 44, 18, 52, 9),
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 5,
        jmp: 0,
        pivot: [xx, y + 120],
        flow: true,
        anim: (t) => ({ r: 3 * Math.sin(t * 1.5 + k + x) }),
      });
    }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + 0.3;
    P({
      pts: blob(
        CX + Math.cos(a) * 800,
        CY + Math.sin(a) * 420,
        46 + (i % 3) * 14,
        30 + (i % 2) * 10,
        8,
        i,
        0.18,
      ),
      smooth: true,
      fill: i % 2 ? "#aab0b6" : "#c3c7cc",
      stock: "sugar",
      lift: 5,
      jmp: 0.5,
    });
  }
  // --- le caillou : il part du bord, en bas à droite, et tombe au milieu ---
  P({
    pts: blob(CX, CY, 26, 20, 8, 5, 0.2),
    smooth: true,
    fill: "#6c7a80",
    stock: "sugar",
    lift: 14,
    jmp: 0,
    flow: true,
    show: (t) => t > tCaillou - 0.25 && t < tPlouf,
    anim: (t) => {
      const u = lin(t, tCaillou - 0.25, tPlouf);
      return {
        x: 900 * (1 - u),
        y: 520 * (1 - u) - 380 * Math.sin(Math.PI * u),
        r: 500 * u,
        s: 1.5 - 0.5 * u,
      };
    },
  });
  eclabousse(tPlouf, CX, CY, 9, {});
  // la main qui a lancé
  group(
    {
      pivot: [1800, 1100],
      flow: true,
      show: (t) => t < tPlouf + 0.6,
      anim: (t) => ({
        r: -26 * E(t, tCaillou - 0.5, tCaillou - 0.25) + 18 * E(t, tCaillou - 0.25, tCaillou - 0.1),
        x: 500 * E(t, tPlouf - 0.1, tPlouf + 0.5),
        y: 300 * E(t, tPlouf - 0.1, tPlouf + 0.5),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [1700, 1010],
            [2000, 1200],
            [2400, 1500],
          ],
          120,
          150,
        ),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 12,
        jmp: 0,
        extra: dots("p-raies", 0.5),
      });
      P({
        pts: blob(1650, 980, 80, 66, 10, 4, 0.08),
        smooth: true,
        fill: "#f2c9a0",
        stock: "fine",
        lift: 14,
        jmp: 0,
      });
    },
  );
  P({
    layer: "front",
    pts: blob(60, 1060, 330, 200, 12, 4, 0.16),
    smooth: true,
    fill: "#3b8a44",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  onomato("PLOUF !", tPlouf, 520, 130, { size: 130, dur: 0.9, k: 2 });
  label(110, 70, "des ronds, dans tous les sens", { tin: tRonds + 0.3, tout: COUPE.D3 - 0.25 });
}

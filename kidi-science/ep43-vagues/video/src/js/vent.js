/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor W : le bol d'eau sur lequel on souffle (les petites rides).
// Décor B : la mer, de très loin. À gauche le vent (puis la tempête) plisse la surface ; les rides grossissent avec la
// distance et deviennent des vagues ; la houle voyage pendant des jours jusqu'à une plage sans vent, tout à droite.
// Une surface qui ondule : quatre formes de rechange décalées d'un quart de vague (le papier « avance » de pose en pose).
function houle(o) {
  const n = 4,
    step = o.step ?? 10,
    th = [];
  let acc = 0;
  for (let x = o.x0; x <= o.x1; x += step) {
    th.push(acc);
    acc += (TAU / o.lambda(x)) * step;
  }
  const phase = (t) => Math.floor(t * (o.fps ?? 5)) % n;
  // la bande ondulée descend assez bas pour rester jointive avec le corps de l'eau, même quand le gain l'aplatit
  const deep = (o.body === false ? o.bas - o.y : 110) / (o.gmin ?? 1);
  for (let j = 0; j < n; j++) {
    const pts = [];
    let i = 0;
    for (let x = o.x0; x <= o.x1; x += step)
      pts.push([x, o.y + o.amp(x) * Math.sin(th[i++] - (j * TAU) / n)]);
    pts.push([o.x1, o.y + deep], [o.x0, o.y + deep]);
    P({
      layer: o.layer,
      into: o.into,
      pts,
      fill: o.fill || MER,
      stock: "sugar",
      lift: 0,
      pad: 4,
      jmp: 0,
      res: 1,
      pivot: [o.x0, o.y],
      flow: true,
      show: (t) => phase(t) === j && (!o.show || o.show(t)),
      anim: o.gain ? (t) => ({ sy: o.gain(t) }) : undefined,
    });
  }
  // le corps de l'eau, fixe, sous la bande qui ondule
  if (o.body !== false)
    P({
      layer: o.layer,
      into: o.into,
      pts: rect(o.x0, o.y + 100, o.x1 - o.x0, o.bas - o.y - 100),
      fill: o.fill || MER,
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 1,
      extra: o.extra,
    });
  // la hauteur de la surface en x à l'instant t (pour poser un bateau, une bouée…)
  return (x, t) => {
    const i = clamp(Math.round((x - o.x0) / step), 0, th.length - 1);
    return o.y + (o.gain ? o.gain(t) : 1) * o.amp(x) * Math.sin(th[i] - (phase(t) * TAU) / n);
  };
}
{
  const S = set("W", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const B0 = T("b"),
    tVent = cue("b-1", "vent"),
    tSouffle = cue("b-1", "Souffle"),
    tRides = cue("b-1", "rides"),
    W1 = cue("b-1", "mer") - 0.6;
  const TABLE = 820,
    LV = 560;
  const blow = (t) => E(t, tSouffle, tSouffle + 0.5);
  sfx(tSouffle, "souffle", 0.55);
  sfx(tRides, "bulles", 0.3);
  S.cam = camKeys([
    [B0, { x: 960, y: 560, z: 1.1 }, "hold"],
    [tSouffle, { x: 960, y: 556, z: 1.16 }, "lin"],
    [tRides - 0.2, { x: 1000, y: 540, z: 1.6 }],
    [W1, { x: 1010, y: 536, z: 1.7 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f8e9bf",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  fenetre(1380, 90, 320, 340, { layer: "board" });
  P({
    pts: band(-500, 2420, TABLE, 1500, 4, 5, 200),
    fill: "#c98a4a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  // le bol, en coupe, et son eau qui se ride quand on souffle
  const cb = clipbox(520, 380, 880, TABLE - 392);
  houle({
    into: cb,
    x0: 500,
    x1: 1420,
    y: LV,
    bas: TABLE,
    lambda: () => 110,
    amp: (x) => 16 * clamp((x - 560) / 300),
    gain: (t) => 0.25 + 0.85 * blow(t),
    gmin: 0.25,
    body: false,
    fill: "#5fb0e0",
    fps: 7,
  });
  P({
    pts: rect(500, 370, 920, TABLE - 360),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 24,
    free: `<path d="M520 390V${TABLE - 50}Q520 ${TABLE - 10} 560 ${TABLE - 10}H1360Q1400 ${TABLE - 10} 1400 ${TABLE - 50}V390" fill="#ffffff" fill-opacity=".14" stroke="#fbfcfe" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>`,
  });
  // le souffle (bleu clair : l'air)
  for (let i = 0; i < 7; i++)
    P({
      pts: curveStrip(
        [
          [0, 0],
          [90, -14],
          [180, 10],
          [270, 0],
        ],
        12,
        8,
      ),
      fill: AIRC,
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tSouffle - 0.1,
      anim: (t) => {
        const u = (((t * 1.2 + i / 7) % 1) + 1) % 1;
        return {
          x: -200 + 1500 * u,
          y: 400 + i * 22 + 60 * u,
          a: Math.sin(u * Math.PI) * blow(t),
          r: 6,
        };
      },
    });
  label(110, 930, "on souffle : de petites rides", { tin: tRides - 0.3, tout: W1 - 0.2, fs: 56 });
}
{
  const S = set("B", [
    ["sky", 0.25],
    ["board", 0.7],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const B1 = cue("b-1", "mer") - 0.6,
    tFrotte = cue("b-1", "frotte"),
    tPlisse = cue("b-1", "plisse"),
    B2 = cue("b-2"),
    tFort = cue("b-2", "fort"),
    tLongtemps = cue("b-2", "longtemps"),
    tDistance = cue("b-2", "distance"),
    tGrossissent = cue("b-2", "grossissent"),
    tVagues = cue("b-2", "vagues"),
    B3 = cue("b-3"),
    tLoin = cue("b-3", "loin"),
    B4 = cue("b-4"),
    tTempete = cue("b-4", "tempête"),
    tOcean = cue("b-4", "océan"),
    tVoyagent = cue("b-4", "voyagent"),
    tJours = cue("b-4", "jours"),
    tHoule = cue("b-4", "houle"),
    tPlage = cue("b-4", "plage"),
    tSans = cue("b-4", "sans"),
    C0 = T("c");
  const SEA = 600,
    X0 = -600,
    X1 = 5700,
    BEACH = 4900;
  const storm = (t) => E(t, B4 - 0.3, tTempete);
  const gain = (t) =>
    0.3 +
    0.2 * E(t, tFort - 0.2, tFort + 0.5) +
    0.22 * E(t, tLongtemps - 0.2, tLongtemps + 0.6) +
    0.28 * E(t, tDistance, tGrossissent + 0.5) +
    0.35 * storm(t);
  S.ones = (t) => t > tVoyagent - 0.2 && t < tHoule + 1;
  sfx(B1 + 0.1, "vent", 0.4);
  sfx(tFort, "vent", 0.5);
  sfx(tFort - 0.1, "pop", 0.5);
  sfx(tLongtemps - 0.1, "pop", 0.5);
  sfx(tDistance - 0.1, "pop", 0.5);
  sfx(tTempete - 0.2, "tonnerre", 0.5);
  sfx(tTempete, "pluie", 0.4);
  sfx(tVoyagent, "whoosh", 0.35);
  sfx(tPlage - 0.3, "chime", 0.4);
  S.cam = camKeys([
    [B1, { x: 760, y: 520, z: 1.2 }, "hold"],
    [tFrotte, { x: 700, y: 540, z: 1.5 }],
    [B2, { x: 720, y: 542, z: 1.56 }, "lin"],
    [tFort, { x: 900, y: 520, z: 1.1 }],
    [tDistance, { x: 1100, y: 520, z: 1.0 }, "lin"],
    [tGrossissent + 0.6, { x: 1700, y: 520, z: 1.15 }],
    [B3, { x: 1740, y: 520, z: 1.2 }, "lin"],
    [tLoin + 0.3, { x: 1400, y: 500, z: 0.85 }],
    [B4, { x: 1380, y: 500, z: 0.87 }, "lin"],
    [tTempete, { x: 560, y: 440, z: 1.0 }],
    [tVoyagent - 0.1, { x: 640, y: 450, z: 1.06 }, "lin"],
    [tJours + 0.6, { x: 3300, y: 500, z: 0.95 }, "lin"],
    [tHoule + 0.4, { x: 3900, y: 510, z: 1.0 }, "lin"],
    [tPlage, { x: 4660, y: 500, z: 1.1 }, "out"],
    [C0, { x: 4700, y: 496, z: 1.18 }, "lin"],
  ]);
  // --- le ciel ---
  P({
    layer: "sky",
    pts: rect(-1500, -900, 9000, 3000),
    fill: "#bfe3f7",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // le ciel de tempête, à gauche (il s'assombrit au début de b-4)
  P({
    layer: "sky",
    pts: rect(-1500, -900, 9000, 3000),
    fill: "#59606e",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => storm(t) > 0.02,
    anim: (t) => ({ a: 0.75 * storm(t) * (1 - E(t, tVoyagent, tJours)) }),
  });
  cloud(2300, 160, 320, { layer: "board", drift: 8, wrap: 3000, seed: 3, jmp: 0 });
  cloud(3500, 110, 260, { layer: "board", drift: 6, wrap: 2600, seed: 9, jmp: 0 });
  // le soleil, au-dessus de la plage
  P({
    layer: "board",
    pts: starPts(4950, 160, 150, 104, 14, 0.1),
    fill: "#ffe98a",
    alpha: 0.6,
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 8 * t }),
  });
  P({
    layer: "board",
    pts: oval(4950, 160, 90, 90, 30),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // --- le nuage qui souffle (le vent), puis la tempête ---
  const NX = 260,
    NY = 300;
  group(
    {
      pivot: [NX, NY],
      flow: true,
      anim: (t) => ({
        y: 8 * Math.sin(t * 1.3),
        s: 1 + 0.04 * Math.sin(t * 6) + 0.12 * E(t, tFort - 0.2, tFort + 0.3),
        x: 4 * Math.sin(t * 9) * storm(t),
      }),
    },
    () => {
      [0, 1].forEach((dark) =>
        P({
          pts: blob(NX, NY, 300, 150, 12, 4, 0.16),
          smooth: true,
          fill: dark ? "#4a5060" : "#fbfdff",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          res: 1,
          flow: true,
          show: (t) => (dark ? storm(t) > 0.02 : true),
          anim: dark ? (t) => ({ a: storm(t) }) : undefined,
        }),
      );
      // les yeux, les joues gonflées, la bouche qui souffle
      [-70, 20].forEach((dx) =>
        P({ pts: oval(NX + dx, NY - 20, 13, 16, 10), smooth: true, fill: INK, lift: 0, jmp: 0 }),
      );
      P({
        pts: oval(NX + 150, NY + 34, 44, 40, 14),
        smooth: true,
        fill: "#f7b3a2",
        alpha: 0.8,
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ s: 1 + 0.12 * Math.sin(t * 8) }),
      });
      P({
        pts: oval(NX + 214, NY + 60, 22, 26, 12),
        smooth: true,
        fill: INK,
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ s: 0.9 + 0.2 * Math.sin(t * 8) }),
      });
    },
  );
  // le souffle du vent, le long de la surface (bleu clair : l'air)
  for (let i = 0; i < 12; i++)
    P({
      pts: curveStrip(
        [
          [0, 0],
          [110, -16],
          [220, 12],
          [330, 0],
        ],
        13,
        8,
      ),
      fill: AIRC,
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * (0.5 + 0.3 * gain(t)) + i / 12) % 1) + 1) % 1;
        return {
          x: 480 + 1700 * u,
          y: 380 + (i % 6) * 26 + 120 * u,
          a: Math.sin(u * Math.PI) * (0.5 + 0.5 * gain(t)),
          r: 5,
        };
      },
    });
  // l'éclair et la pluie de la tempête
  P({
    pts: [
      [330, 420],
      [400, 420],
      [356, 500],
      [410, 500],
      [300, 640],
      [336, 540],
      [290, 540],
    ],
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    show: (t) => storm(t) > 0.5 && t < tJours + 1 && Math.floor(t * 3) % 3 === 0,
    anim: (t) => ({ x: (Math.floor(t * 3) % 2) * 160 - 60 }),
  });
  for (let i = 0; i < 14; i++)
    P({
      pts: rect(0, 0, 6, 60),
      fill: "#dff3ff",
      lift: 0,
      pad: 2,
      jmp: 0,
      rot: 16,
      flow: true,
      show: (t) => storm(t) > 0.3 && t < tJours + 1.5,
      anim: (t) => {
        const u = (((t * 1.6 + rnd(i * 3 + 1)) % 1) + 1) % 1;
        return { x: 20 + rnd(i * 7 + 2) * 900 - 80 * u, y: 400 + 260 * u, a: 0.8 * storm(t) };
      },
    });
  // --- la mer : au loin (calque du fond), puis la surface qui ondule ---
  P({
    layer: "board",
    pts: band(-1500, 7000, SEA - 50, 1500, 6, 3, 300),
    fill: "#6fb0e0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  const lambda = (x) =>
      x < 300
        ? 90
        : x < 1800
          ? lerp(90, 230, (x - 300) / 1500)
          : x < 2200
            ? lerp(230, 420, (x - 1800) / 400)
            : 420,
    amp = (x) =>
      x < 200
        ? 6
        : x < 1800
          ? lerp(6, 62, (x - 200) / 1600)
          : x < 2200
            ? lerp(62, 44, (x - 1800) / 400)
            : x < 4500
              ? 44
              : lerp(44, 70, clamp((x - 4500) / 350));
  const surf = houle({
    x0: X0,
    x1: X1,
    y: SEA,
    bas: 1700,
    lambda,
    amp,
    gain,
    gmin: 0.3,
    fps: 5,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.22}" width="${w}" height="${h}" fill="#1f5f96" opacity=".35"/>`,
  });
  // un petit voilier sur la houle : la vague passe, lui reste là
  [
    [2700, "#e4572e"],
    [3700, "#f2b134"],
  ].forEach(([bx, fill], n) =>
    group(
      {
        pivot: [bx, SEA],
        flow: true,
        anim: (t) => ({ y: surf(bx, t) - SEA - 6, r: 8 * Math.sin(t * 2 + n) }),
      },
      () => {
        P({
          pts: [
            [bx, SEA - 130],
            [bx + 60, SEA - 26],
            [bx - 50, SEA - 26],
          ],
          fill: "#fbf8f0",
          stock: "fine",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: [
            [bx - 80, SEA - 24],
            [bx + 80, SEA - 24],
            [bx + 54, SEA + 16],
            [bx - 54, SEA + 16],
          ],
          fill,
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
      },
    ),
  );
  // --- la plage, tout à droite : le sable, le palmier, le drapeau qui pend (pas de vent) ---
  P({
    pts: [
      [BEACH - 500, 1100],
      [BEACH - 60, SEA + 20],
      [BEACH + 260, SEA - 60],
      [7000, SEA - 150],
      [7000, 1900],
      [BEACH - 500, 1900],
    ],
    fill: SABLE,
    stock: "kraft",
    lift: 4,
    jmp: 0,
    res: 1,
  });
  const TX = 5260,
    TY = SEA - 90;
  P({
    pts: strip(
      curve(
        [
          [TX, TY],
          [TX + 30, TY - 160],
          [TX + 10, TY - 330],
        ],
        6,
      ),
      34,
      22,
    ),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [TX + 10, TY - 330],
        [TX + 110, TY - 400],
        [TX + 230, TY - 330],
        [TX + 120, TY - 350],
      ],
      smooth: true,
      fill: i % 2 ? "#3a9d6e" : "#2f7a55",
      stock: "sugar",
      lift: 6,
      jmp: 0.3,
      pivot: [TX + 10, TY - 330],
      rot: -30 - i * 44,
      flow: true,
      anim: (t) => ({ r: 1.5 * Math.sin(t * 1.1 + i) }),
    });
  P({ pts: rect(5040, SEA - 330, 10, 290), fill: "#8b95a6", lift: 4, jmp: 0 });
  P({
    pts: rect(5050, SEA - 326, 26, 110, 3, 2),
    fill: "#d9486e",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [5050, SEA - 326],
    flow: true,
    anim: (t) => ({ r: 2 * Math.sin(t * 1.2) }),
  });
  // --- les trois ingrédients des grosses vagues : fort, longtemps, loin ---
  const badge = (x, t0, svg) =>
    P({
      layer: "fixed",
      res: 1,
      pts: oval(x, 150, 92, 92, 26),
      smooth: true,
      fill: "#fbf8f0",
      stock: "fine",
      lift: 10,
      jmp: 0,
      tin: t0,
      tout: B3 + 0.2,
      from: [0, -200, -20],
      to: [0, -220, 20],
      snd: false,
      over: (w, h) => `<g transform="translate(${w / 2} ${h / 2})">${svg}</g>`,
    });
  badge(
    1380,
    tFort - 0.15,
    `<g stroke="#4a7fd0" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-50 -28h70l-20 -18M-50 4h96l-20 -18M-50 36h70l-20 -18"/></g>`,
  );
  badge(
    1580,
    tLongtemps - 0.15,
    `<circle r="56" fill="none" stroke="${INK}" stroke-width="10"/><path d="M0 0V-38M0 0l26 16" stroke="#d9482f" stroke-width="10" stroke-linecap="round"/>`,
  );
  badge(
    1780,
    tDistance - 0.15,
    `<g stroke="#3a9d6e" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-58 0h116M-58 0l20 -18M-58 0l20 18M58 0l-20 -18M58 0l-20 18"/></g>`,
  );
  // le calendrier du voyage de la houle
  const day = (t) => 1 + Math.min(3, Math.floor(4 * lin(t, tVoyagent, tHoule + 0.4)));
  for (let d = 1; d <= 4; d++)
    P({
      layer: "fixed",
      res: 1,
      pts: rrect(1500, 80, 320, 150, 16),
      fill: "#fbf8f0",
      stock: "fine",
      lift: 9,
      jmp: 0,
      tin: tVoyagent - 0.2,
      tout: tPlage - 0.2,
      from: [380, 0, 4],
      to: [420, 0, 4],
      snd: d === 1 ? "pop" : false,
      show: (t) => day(t) === d,
      over: (w, h) =>
        `<rect x="0" y="0" width="${w}" height="38" fill="#d9482f"/><text x="${w / 2}" y="${h / 2 + 46}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="80" fill="${INK}">jour ${d}</text>`,
    });
  label(110, 930, "le vent frotte la mer et la plisse", {
    tin: tFrotte + 0.2,
    tout: B2 + 0.2,
    fs: 54,
  });
  label(110, 930, "fort, longtemps, loin : les rides deviennent des vagues", {
    tin: tGrossissent,
    tout: B3 + 0.4,
    fs: 48,
  });
  label(110, 930, "une tempête, au milieu de l'océan", {
    tin: tTempete + 0.2,
    tout: tVoyagent - 0.1,
    fs: 54,
  });
  label(110, 930, "la houle voyage pendant des jours", {
    tin: tJours - 0.3,
    tout: tPlage - 0.3,
    fs: 54,
  });
  label(110, 930, "des vagues sur la plage, même sans vent", {
    tin: tPlage + 0.2,
    tout: C0 - 0.3,
    fs: 52,
  });
}

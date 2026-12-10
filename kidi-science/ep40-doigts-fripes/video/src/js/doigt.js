/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : dans le bout du doigt, en coupe, sous l'eau. Le nerf (jaune) apporte l'ordre, les tuyaux du sang (rouges)
// se resserrent, le bout du doigt dégonfle, et la peau, devenue trop grande, fait des plis. Puis le ballon qui se dégonfle.
{
  const S = set("C", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const C0 = T("c"),
    tCinq = cue("c-1", "cinq"),
    tNerfs = cue("c-1", "nerfs"),
    tOrdre = cue("c-1", "ordre"),
    tBout = cue("c-1", "bout", 1),
    tSerrez = cue("c-1", "serrez"),
    C2 = cue("c-2"),
    tTuyaux = cue("c-2", "tuyaux"),
    tResserrent = cue("c-2", "resserrent"),
    tLeBout = cue("c-2", "bout"),
    tDegonfle = cue("c-2", "dégonfle"),
    tPeau = cue("c-2", "peau"),
    tGrande = cue("c-2", "grande"),
    tPlis = cue("c-2", "plis"),
    C3 = cue("c-3"),
    tBallon = cue("c-3", "ballon"),
    tDegonfleZ = cue("c-3", "dégonfle"),
    D0 = T("d");
  const CY = 540,
    R0 = 250,
    XC = 1230,
    XL = -500;
  const squeeze = (t) => E(t, tSerrez, tResserrent + 0.5); // les tuyaux se resserrent
  const fr = (t) =>
    0.5 * E(t, tDegonfle - 0.3, tDegonfle + 1.3) + 0.5 * E(t, tGrande - 0.2, tPlis + 0.4); // le doigt dégonfle, la peau plisse
  const LV = 6;
  const lvl = (t) => Math.round(fr(t) * (LV - 1));
  // le contour du doigt (k = 0 lisse … 1 fripé), rentré de `inset` vers l'intérieur
  const contour = (k, inset) => {
    const R = R0 * (1 - 0.1 * k) - inset,
      A = (inset ? 11 : 18) * k,
      pts = [];
    let s = 0;
    const wave = (w) => A * w * Math.sin((s / 104) * TAU);
    for (let x = XL; x <= XC; x += 26) pts.push([x, CY - R]);
    for (let i = 1; i <= 30; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / 30;
      s += (Math.PI * R) / 30;
      const w = clamp((a + 0.9) / 0.8),
        r = R + wave(w);
      pts.push([XC + r * Math.cos(a), CY + r * Math.sin(a)]);
    }
    for (let x = XC - 26; x >= XL; x -= 26) {
      s += 26;
      pts.push([x, CY + R + wave(clamp((x - 250) / 300))]);
    }
    return pts;
  };
  S.ones = (t) => t > tSerrez - 0.1 && t < tSerrez + 0.6;
  sfx(C0 + 0.2, "bulles", 0.4);
  sfx(tCinq, "tic", 0.6);
  sfx(tNerfs, "zap", 0.3);
  sfx(tSerrez, "zap", 0.45);
  sfx(tResserrent, "gonfle", 0.35);
  sfx(tDegonfle, "souffle", 0.4);
  sfx(tPlis - 0.2, "craque", 0.25);
  sfx(tDegonfleZ - 0.2, "souffle", 0.6);
  S.cam = camKeys([
    [C0, { x: 1000, y: 540, z: 1.0 }, "hold"],
    [tCinq, { x: 1000, y: 540, z: 1.05 }, "lin"],
    [tNerfs + 0.3, { x: 500, y: 500, z: 1.4 }],
    [tOrdre, { x: 520, y: 505, z: 1.44 }, "lin"],
    [tBout + 0.2, { x: 900, y: 580, z: 1.45 }],
    [tSerrez + 0.5, { x: 905, y: 610, z: 1.55 }],
    [C2, { x: 908, y: 612, z: 1.6 }, "lin"],
    [tResserrent + 0.4, { x: 1000, y: 630, z: 1.7 }],
    [tLeBout, { x: 1004, y: 632, z: 1.74 }, "lin"],
    [tLeBout + 0.8, { x: 1080, y: 540, z: 1.05 }],
    [tPeau, { x: 1085, y: 545, z: 1.1 }, "lin"],
    [tGrande, { x: 1180, y: 700, z: 1.55 }],
    [C3, { x: 1186, y: 706, z: 1.64 }, "lin"],
    [C3 + 0.7, { x: 900, y: 380, z: 0.88 }],
    [D0, { x: 900, y: 372, z: 0.92 }, "lin"],
  ]);
  // --- l'eau du bain ---
  P({
    layer: "board",
    pts: rect(-1100, -900, 4200, 2900),
    fill: "#3f8fcf",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 6; i++)
    P({
      layer: "board",
      pts: blob(
        100 + i * 360,
        -100 + ((i * 431) % 1100),
        300 + (i % 3) * 60,
        150 + (i % 2) * 50,
        10,
        i + 5,
        0.2,
      ),
      smooth: true,
      fill: i % 2 ? "#5aa5de" : "#2f7fc4",
      alpha: 0.5,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.5 + i), y: 24 * Math.cos(t * 0.4 + i * 2) }),
    });
  bubbles(-200, -300, 2300, 1400, 9, {
    layer: "board",
    r: 12,
    speed: 50,
    fill: "#cfeaff",
    alpha: 0.7,
    jmp: 0,
  });
  // --- la peau et la chair du doigt : six formes, de lisse à fripé ---
  for (let k = 0; k < LV; k++) {
    P({
      pts: contour(k / (LV - 1), 0),
      smooth: true,
      fill: PEAU,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      res: 1.2,
      show: (t) => lvl(t) === k,
    });
    P({
      pts: contour(k / (LV - 1), 34),
      smooth: true,
      fill: "#f7b3a2",
      stock: "sugar",
      lift: 0,
      jmp: 0,
      res: 1.2,
      show: (t) => lvl(t) === k,
    });
  }
  // l'ongle
  P({
    pts: rrect(XC - 330, CY - R0 - 18, 470, 34, 16),
    fill: "#fde9e4",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 26 * fr(t) }),
  });
  // l'os
  P({
    pts: rrect(XL, CY - 62, 880, 124, 60),
    fill: "#fbf3dc",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(XL + 920, CY - 54, 560, 108, 54),
    fill: "#fbf3dc",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // --- les tuyaux du sang : une artère (en bas), une veine (en haut), des petites boucles vers la peau ---
  const LOOP = curve(
    [
      [XL, 668],
      [300, 668],
      [900, 664],
      [1180, 640],
      [1330, 540],
      [1180, 440],
      [900, 420],
      [300, 414],
      [XL, 414],
    ],
    12,
  );
  const SMALL = [520, 800, 1060].map((x) =>
    curve(
      [
        [x - 50, 666],
        [x - 30, 708],
        [x, 722],
        [x + 30, 708],
        [x + 50, 666],
      ],
      6,
    ),
  );
  const WIDE = [34, 27, 21, 15];
  const sq = (t) => Math.round(squeeze(t) * 3);
  WIDE.forEach((w, n) => {
    P({
      pts: strip(LOOP, w),
      fill: SANG,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      res: 1.2,
      show: (t) => sq(t) === n,
    });
    SMALL.forEach((c) =>
      P({
        pts: strip(c, w * 0.55),
        fill: SANG,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        show: (t) => sq(t) === n,
      }),
    );
  });
  // le sang qui circule : de moins en moins
  for (let i = 0; i < 30; i++)
    P({
      pts: oval(0, 0, 8, 8, 8),
      smooth: true,
      fill: "#ffc4b8",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => i % 3 === 0 || squeeze(t) < 0.5 + (i % 3) * 0.2,
      anim: (t) => {
        const u = (((t * 0.09 + i / 30) % 1) + 1) % 1,
          p = along(LOOP, u);
        return { x: p[0], y: p[1], s: 1 - 0.4 * squeeze(t) };
      },
    });
  // les petits muscles qui serrent les tuyaux
  const RINGS = [420, 700, 960];
  RINGS.forEach((x, i) =>
    [-1, 1].forEach((d) =>
      P({
        pts: rrect(x - 9, 668 + d * 24 - 12, 18, 24, 8),
        fill: "#8f2a1c",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        flow: true,
        anim: (t) => ({
          y: -d * 13 * squeeze(t) + d * 3 * wob(t, tSerrez + i * 0.08, 4, 6),
          s: 1 + 0.3 * Math.max(0, wob(t, tSerrez + i * 0.08, 3, 5)),
        }),
      }),
    ),
  );
  // --- le nerf (jaune) : il vient de la main, et ses branches descendent vers les tuyaux ---
  const NERVE = curve(
    [
      [XL, 540],
      [200, 536],
      [700, 530],
      [1000, 532],
    ],
    8,
  );
  P({ pts: strip(NERVE, 14, 9), fill: NERF, stock: "sugar", lift: 5, jmp: 0, res: 1 });
  const BR = RINGS.map((x) =>
    curve(
      [
        [x - 60, 536],
        [x - 30, 560],
        [x - 6, 600],
        [x, 632],
      ],
      5,
    ),
  );
  BR.forEach((c) => P({ pts: strip(c, 9, 6), fill: NERF, stock: "sugar", lift: 5, jmp: 0 }));
  // l'ordre : des éclats jaunes qui filent le long du nerf, puis descendent vers les tuyaux
  const tGo = tNerfs - 0.1;
  for (let i = 0; i < 7; i++) {
    const t0 = tGo + i * 0.32,
      b = i % 3;
    P({
      pts: starPts(0, 0, 20, 9, 6, 0.3),
      fill: "#fff6c4",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 2.0,
      anim: (t) => {
        const u = (t - t0) / 2.0,
          stop = (RINGS[b] - 60 - XL) / (1000 - XL);
        if (u < 0.75) {
          const p = along(NERVE, (u / 0.75) * stop);
          return { x: p[0], y: p[1], r: 300 * t };
        }
        const p = along(BR[b], (u - 0.75) / 0.25);
        return { x: p[0], y: p[1], r: 300 * t };
      },
    });
  }
  RINGS.forEach((x, i) =>
    P({
      pts: starPts(x, 650, 60, 26, 9, 0.2),
      fill: NERF,
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tSerrez + i * 0.08,
      tout: tSerrez + 0.6 + i * 0.08,
      from: [0, 0, -30],
      to: [0, 0, 30],
      snd: false,
    }),
  );
  // « la peau, devenue trop grande » : deux flèches qui montrent le bout du doigt qui rétrécit
  [
    [XC + R0 + 150, CY, 180],
    [XC - 100, CY + R0 + 150, -90],
  ].forEach(([x, y, deg], i) =>
    force(x, y, 110, deg, "#fbf8f0", {
      tin: tDegonfle - 0.1 + i * 0.1,
      tout: tPeau + 0.3,
      w: 36,
      snd: false,
    }),
  );
  // --- le minuteur : cinq minutes dans l'eau ---
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(90, 60, 300, 120, 20),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    rot: -3,
    tin: tCinq - 0.2,
    tout: tSerrez - 0.2,
    from: [-200, 0, -8],
    to: [-240, 0, -8],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="72" fill="#8cf0a0">5 min</text>`,
  });
  // --- le ballon qui se dégonfle (au-dessus du doigt) ---
  const BX = 520,
    BY = -40;
  const defl = (t) => E(t, tBallon + 0.3, tDegonfleZ + 0.9);
  [0, 1].forEach((k) =>
    P({
      pts: blob(BX, BY, 170, 200, 14, 3, k ? 0.1 : 0.02),
      smooth: true,
      fill: "#d9486e",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      pivot: [BX, BY + 200],
      flow: true,
      show: (t) => t > tBallon - 0.3 && (defl(t) > 0.45 ? k === 1 : k === 0),
      anim: (t) => ({
        s: EASES.back(lin(t, tBallon - 0.3, tBallon + 0.1)) * (1 - 0.42 * defl(t)),
        r: 6 * Math.sin(t * 9) * (defl(t) > 0.02 && defl(t) < 0.98 ? 1 : 0.2),
        x: 30 * Math.sin(t * 7) * (defl(t) > 0.02 && defl(t) < 0.98 ? 1 : 0),
      }),
      over: (w, h) =>
        `<path d="M${w * 0.28} ${h * 0.22}q${w * 0.1} ${-h * 0.08} ${w * 0.2} ${-h * 0.06}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>` +
        (k
          ? [0, 1, 2, 3, 4]
              .map(
                (j) =>
                  `<path d="M${w * (0.2 + j * 0.15)} ${h * 0.3}q${-w * 0.05} ${h * 0.2} 0 ${h * 0.4}" stroke="#a52f52" stroke-width="7" fill="none" stroke-linecap="round"/>`,
              )
              .join("")
          : ""),
    }),
  );
  P({
    pts: [
      [BX - 22, BY + 196],
      [BX + 22, BY + 196],
      [BX + 30, BY + 236],
      [BX - 30, BY + 236],
    ],
    fill: "#a52f52",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    show: (t) => t > tBallon - 0.2,
  });
  // l'air qui s'échappe
  for (let i = 0; i < 5; i++)
    cloud(0, 0, 60 + (i % 2) * 20, {
      seed: i + 71,
      fill: "#eaf6ff",
      alpha: 0.8,
      torn: 1,
      lift: 3,
      jmp: 0,
      show: (t) => defl(t) > 0.02 && defl(t) < 0.98,
      anim: (t) => {
        const u = (((t * 2 + i / 5) % 1) + 1) % 1;
        return {
          x: BX + 20 * Math.sin(i * 2 + t * 5),
          y: BY + 250 + 170 * u,
          a: 1 - u,
          s: 0.6 + 0.8 * u,
        };
      },
    });
  label(110, 930, "les nerfs donnent l'ordre : serrez les tuyaux !", {
    tin: tOrdre + 0.2,
    tout: C2 + 0.4,
    fs: 52,
  });
  label(110, 930, "moins de sang : le bout du doigt dégonfle", {
    tin: tDegonfle + 0.2,
    tout: tPeau + 0.5,
    fs: 52,
  });
  label(110, 930, "la peau, trop grande, fait des plis", {
    tin: tGrande + 0.3,
    tout: C3 + 0.5,
    fs: 54,
  });
}

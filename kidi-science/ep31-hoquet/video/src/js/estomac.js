/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : l'intérieur du corps, sur deux hauteurs d'écran. En bas l'estomac sous le diaphragme, en haut le cerveau.
// Un nerf jaune monte porter le message, un autre redescend porter l'ordre : la caméra les suit.
{
  const S = set("D", [
    ["board", 0.94],
    ["back", 0.97],
    ["world", 1],
    ["front", 1.1, 2.6],
  ]);
  const D0 = T("d"),
    tSurs = cue("d-1", "sursaute"),
    tDessous = cue("d-2", "dessous"),
    tEstomac = cue("d-2", "estomac"),
    tMange = cue("d-2", "mangé"),
    tLimo = cue("d-2", "limonade"),
    tGonfle = cue("d-2", "gonfle"),
    tBallon = cue("d-2", "ballon"),
    tChat = cue("d-3", "chatouille"),
    tAgace = cue("d-4", "agace"),
    tNerf = cue("d-4", "nerf"),
    tPrev = cue("d-4", "prévient"),
    tCerv = cue("d-4", "cerveau"),
    tRenvoie = cue("d-4", "renvoie"),
    tRefl = cue("d-4", "réfléchir"),
    tContr = cue("d-4", "Contracte"),
    tRien = cue("d-5", "rien"),
    tReflexe = cue("d-6", "réflexe"),
    tSeul = cue("d-6", "corps"),
    tEtern = cue("d-6", "éternues"),
    DEND = scn("d").end;
  const UP1 = [tPrev, tPrev + 1.25], // le message monte
    DN1 = [tContr + 0.2, tContr + 1.35], // l'ordre descend
    tSnap = DN1[1] + 0.05,
    UP2 = [tSeul - 0.3, tSeul + 0.25],
    DN2 = [tSeul + 0.3, tSeul + 0.95],
    tSnap2 = DN2[1] + 0.05;
  const spasms = [tSurs, tSnap, tSnap2];
  S.jump = jumpAt([
    [tSurs, 0.45],
    [tSnap, 0.9],
    [tSnap2, 0.6],
    [tEtern, 0.5],
  ]);
  sfx(tSurs - 0.05, "hic-zoe", 0.35);
  sfx(tSnap - 0.05, "hic-zoe", 0.5);
  sfx(tSnap2 - 0.05, "hic-zoe", 0.4);
  sfx(UP1[0], "zap", 0.3);
  sfx(DN1[0], "whoosh", 0.25);
  sfx(UP2[0], "zap", 0.25);
  sfx(tGonfle - 0.05, "gonfle", 0.45);
  sfx(tLimo - 0.2, "bulles", 0.35);
  const near = (t, a, pre = 0.08, post = 0.45) => t > a - pre && t < a + post;
  S.ones = (t) =>
    spasms.some((a) => near(t, a)) ||
    (t > tMange - 0.1 && t < tMange + 1.3) ||
    (t > tGonfle - 0.1 && t < tGonfle + 1.1);
  S.cam = camKeys([
    [D0, { x: 960, y: 1500, z: 1.0 }],
    [tDessous - 0.2, { x: 960, y: 1490, z: 1.08 }, "lin"],
    [tEstomac + 0.3, { x: 900, y: 1770, z: 1.36 }],
    [tMange - 0.5, { x: 900, y: 1765, z: 1.4 }, "lin"],
    [tMange + 0.1, { x: 840, y: 1580, z: 1.12 }],
    [tLimo - 0.3, { x: 845, y: 1590, z: 1.15 }, "lin"],
    [tLimo + 0.5, { x: 900, y: 1790, z: 1.42 }],
    [tGonfle + 0.2, { x: 900, y: 1785, z: 1.46 }, "lin"],
    [tBallon + 0.5, { x: 920, y: 1650, z: 1.14 }],
    [tChat - 0.4, { x: 920, y: 1645, z: 1.17 }, "lin"],
    [tChat + 0.4, { x: 900, y: 1500, z: 1.62 }],
    [tAgace - 0.1, { x: 905, y: 1500, z: 1.68 }, "lin"],
    [tNerf, { x: 1240, y: 1560, z: 1.3 }],
    [UP1[0] + 0.1, { x: 1245, y: 1550, z: 1.33 }, "lin"],
    [UP1[1] + 0.1, { x: 1010, y: 600, z: 1.16 }],
    [tRenvoie - 0.2, { x: 1005, y: 590, z: 1.2 }, "lin"],
    [tRenvoie + 0.7, { x: 960, y: 470, z: 1.34 }],
    [tContr - 0.4, { x: 960, y: 480, z: 1.38 }, "lin"],
    [tContr + 0.15, { x: 900, y: 800, z: 1.3 }],
    [DN1[0] + 0.15, { x: 880, y: 810, z: 1.3 }, "lin"],
    [DN1[1], { x: 720, y: 1400, z: 1.22 }],
    [tSnap + 0.5, { x: 800, y: 1440, z: 1.12 }, "out"],
    [tRien, { x: 960, y: 1540, z: 1.0 }],
    [tReflexe + 0.4, { x: 960, y: 1530, z: 1.06 }, "lin"],
    [UP2[0], { x: 1100, y: 1540, z: 1.12 }],
    [UP2[1], { x: 1000, y: 640, z: 1.12 }],
    [DN2[0], { x: 990, y: 650, z: 1.12 }, "lin"],
    [DN2[1], { x: 800, y: 1440, z: 1.12 }],
    [tEtern, { x: 900, y: 1500, z: 1.04 }],
    [DEND, { x: 920, y: 1510, z: 1.08 }, "lin"],
  ]);
  // --- le fond ---
  P({
    layer: "board",
    pts: rect(-800, -700, 3520, 3600),
    fill: "#5a2338",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  // les deux poumons, en arrière-plan
  for (const [cx, seed] of [
    [520, 3],
    [1400, 9],
  ])
    P({
      layer: "back",
      pts: blob(cx, 1010, 370, 400, 22, seed, 0.05),
      smooth: true,
      fill: "#c9647e",
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 6,
      jmp: 0.2,
      extra: dots("p-alv", 0.7),
      flow: true,
      pivot: [cx, 1300],
      anim: (t) => ({
        sy: 1 + 0.025 * Math.sin((t - D0) * 1.9),
        sx: 1 + 0.015 * Math.sin((t - D0) * 1.9),
      }),
    });
  // le cœur, qui bat
  P({
    layer: "back",
    pts: [
      [960, 1200],
      [880, 1110],
      [880, 1040],
      [925, 1010],
      [960, 1040],
      [995, 1010],
      [1040, 1040],
      [1040, 1110],
    ],
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 7,
    jmp: 0.4,
    anim: (t) => ({
      s:
        1 +
        0.09 * Math.max(0, wob(t, Math.floor(t / 0.85) * 0.85, 2.4, 7)) +
        ((t / 0.85) % 1 < 0.12 ? 0.06 : 0),
    }),
  });
  // --- en haut : le crâne et le cerveau qui somnole ---
  P({
    pts: strip(
      curve(
        [
          [330, 760],
          [300, 420],
          [540, 110],
          [960, 20],
          [1380, 110],
          [1620, 420],
          [1590, 760],
        ],
        7,
      ),
      70,
    ),
    fill: "#f3ead2",
    stock: "sugar",
    lift: 8,
    jmp: 0.15,
  });
  const brainPulse = (t) =>
    0.05 * (wob(t, UP1[1], 4, 4) + wob(t, UP2[1], 4, 5)) + 0.012 * Math.sin((t - D0) * 1.6);
  // l'œsophage : il descend de la gorge jusqu'à l'estomac
  const EP = curve(
    [
      [985, 680],
      [900, 800],
      [740, 960],
      [680, 1200],
      [720, 1400],
      [800, 1570],
      [850, 1660],
    ],
    8,
  );
  P({
    pts: strip(EP, 120, 130),
    fill: "#e98a9a",
    stock: "sugar",
    lift: 5,
    jmp: 0.3,
    extra: dots("p-rings", 0.8),
  });
  // le tronc, par où passent le message et l'ordre
  P({
    pts: strip(
      [
        [1000, 610],
        [1004, 760],
        [990, 930],
      ],
      130,
      80,
    ),
    fill: "#e98a9a",
    stock: "sugar",
    lift: 5,
    jmp: 0.3,
    extra: dots("p-rings", 0.5),
  });
  group({ pivot: [960, 420], anim: (t) => ({ s: 1 + brainPulse(t) }) }, () => {
    P({
      pts: blob(1270, 640, 170, 110, 16, 5, 0.05),
      smooth: true,
      fill: "#e58aa2",
      stock: "sugar",
      lift: 6,
      extra: (w, h) =>
        Array.from(
          { length: 9 },
          (_, i) =>
            `<path d="M${10} ${i * 26 + 14}q${w / 2} 22 ${w - 20} 0" stroke="#c4546a" stroke-width="5" fill="none"/>`,
        ).join(""),
    });
    P({
      pts: blob(960, 400, 450, 290, 26, 21, 0.05),
      smooth: true,
      fill: "#f4a6b8",
      stock: "sugar",
      lift: 9,
      over: (w, h) =>
        `<g fill="none" stroke="#c4546a" stroke-width="12" stroke-linecap="round"><path d="M70 ${h * 0.34}q60 -80 130 -20t130 -30 120 30 120 -20 130 20"/><path d="M110 ${h * 0.84}q70 -50 130 -6t130 -16 130 20 130 -20"/><path d="M60 ${h * 0.6}q40 -40 90 -10"/><path d="M${w - 170} ${h * 0.6}q50 -40 100 -6"/><path d="M${w * 0.3} ${h * 0.14}q60 -36 120 0t120 -6"/></g>`,
    });
    // il dort : deux yeux fermés, un petit sourire
    for (const ex of [850, 1070])
      P({
        pts: strip(
          curve(
            [
              [ex - 44, 420],
              [ex, 446],
              [ex + 44, 420],
            ],
            6,
          ),
          12,
        ),
        fill: INK,
        lift: 2,
      });
    P({
      pts: strip(
        curve(
          [
            [925, 500],
            [960, 518],
            [995, 500],
          ],
          6,
        ),
        9,
      ),
      fill: INK,
      lift: 2,
    });
    for (const ex of [800, 1120])
      P({ pts: oval(ex, 480, 34, 22, 12), smooth: true, fill: "#f4978e", alpha: 0.6, lift: 1 });
  });
  // les « z » du sommeil
  [0, 1, 2].forEach((i) =>
    letters("z", 1330 + i * 50, 250 - i * 60, {
      size: 46 + i * 16,
      n0: 3 + i,
      snd: false,
      jmp: 0.3,
      show: (t, st) => Math.floor(st / 6 + 0.01) % 4 > i,
      anim: (t) => ({ y: -8 * Math.sin(t * 1.4 + i), r: 6 * Math.sin(t + i) }),
    }),
  );
  // --- les deux nerfs (jaune = l'électricité) ---
  const NU = curve(
    [
      [1130, 1660],
      [1300, 1570],
      [1480, 1380],
      [1530, 1100],
      [1440, 890],
      [1230, 830],
      [1050, 880],
    ],
    8,
  );
  const ND = curve(
    [
      [960, 900],
      [760, 850],
      [520, 900],
      [400, 1080],
      [420, 1280],
      [560, 1436],
    ],
    8,
  );
  const active = (t, [a, b]) => t > a - 0.05 && t < b + 0.1;
  for (const [path, wins, k] of [
    [NU, [UP1, UP2], 0],
    [ND, [DN1, DN2], 1],
  ]) {
    P({
      pts: strip(path, 34),
      fill: "#fff3a0",
      alpha: 0.75,
      lift: 2,
      jmp: 0.3,
      show: (t, st) => wins.some((w) => active(t, w)) && st % 2 === 0,
    });
    P({ pts: strip(path, 17), fill: "#ffe14d", stock: "sugar", lift: 7, jmp: 0.3 });
  }
  // le message qui monte : une étincelle et sa traîne
  for (let i = 0; i < 4; i++)
    P({
      pts: i ? oval(0, 0, 16 - i * 3, 16 - i * 3, 10) : starPts(0, 0, 44, 19, 6, 0.3),
      smooth: i > 0,
      fill: i ? "#ffe14d" : "#fff7c0",
      lift: 12,
      flow: true,
      jmp: 0,
      anim: (t) => {
        const w = [UP1, UP2].find((x) => active(t, x));
        if (!w) return { o: 0 };
        const u = ease(lin(t - i * 0.045, w[0], w[1]));
        const [x, y] = along(NU, u);
        return { x, y, r: t * 500, o: u <= 0 || u >= 1 ? 0 : 1 };
      },
    });
  // --- en bas : l'estomac, le diaphragme ---
  // la sortie de l'estomac, vers l'intestin
  P({
    pts: strip(
      curve(
        [
          [1060, 1860],
          [1200, 1900],
          [1300, 2010],
          [1290, 2200],
        ],
        6,
      ),
      120,
      100,
    ),
    fill: "#e8953c",
    stock: "sugar",
    lift: 6,
    jmp: 0.3,
  });
  // l'estomac : cinq formes de rechange, de tranquille à gonflé comme un ballon
  const lvl = (t) => {
    if (t < tGonfle - 0.1) return 0;
    return Math.min(4, Math.floor((t - tGonfle + 0.1) / 0.17));
  };
  const stomY = (t) =>
    (t > tChat - 0.2 && t < tAgace ? -14 * Math.abs(Math.sin((t - tChat) * 9)) : 0) +
    10 * (wob(t, tSnap, 4, 5) + wob(t, tSnap2, 4, 5) + wob(t, tSurs, 4, 5));
  const SC = [900, 1800];
  group(
    {
      pivot: [SC[0], SC[1] + 200],
      anim: (t) => ({
        y: stomY(t),
        // il gargouille tout le temps, tout doucement
        sx:
          1 +
          0.05 * wob(t, tGonfle + 0.75, 3, 3.5) +
          0.02 * wob(t, tMange + 0.5, 5, 6) +
          0.014 * Math.sin((t - D0) * 3.1),
        sy: 1 - 0.05 * wob(t, tGonfle + 0.75, 3, 3.5) - 0.014 * Math.sin((t - D0) * 3.1),
      }),
    },
    () => {
      for (let k = 0; k < 5; k++) {
        const rx = 250 + k * 24,
          ry = 168 + k * 19,
          cy = SC[1] - k * 14;
        const sh = (t) => lvl(t) === k;
        P({
          pts: blob(SC[0], cy, rx, ry, 26, 6, 0.035),
          smooth: true,
          fill: "#f6a64a",
          stock: "sugar",
          lift: 10,
          show: sh,
        });
        P({
          pts: blob(SC[0], cy, rx - 34, ry - 32, 24, 6, 0.035),
          smooth: true,
          fill: "#d9822e",
          stock: "sugar",
          lift: 0,
          show: sh,
          art: `<rect x="${SC[0] - 400}" y="${cy + 10 - k * 8}" width="800" height="400" fill="#eef0a0" opacity=".85"/><path d="M${SC[0] - 400} ${cy + 10 - k * 8}q50 -16 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#fbfbd8" stroke-width="10" fill="none"/>`,
        });
        P({
          pts: strip(
            curve(
              [
                [SC[0] - rx * 0.62, cy - ry * 0.5],
                [SC[0] - rx * 0.2, cy - ry * 0.8],
                [SC[0] + rx * 0.3, cy - ry * 0.74],
              ],
              6,
            ),
            12,
          ),
          fill: "#fbd08a",
          lift: 0,
          show: sh,
        });
      }
      // les bouts de sandwich avalés trop vite : ils dégringolent, puis flottent
      const chunks = [
        [
          "#ebc47a",
          [
            [-40, -30],
            [44, -20],
            [0, 34],
          ],
          0,
        ],
        ["#74c05a", blob(0, 0, 34, 22, 8, 4, 0.3), 0.2],
        ["#e4472a", oval(0, 0, 30, 30, 12), 0.42],
        [
          "#e6b86a",
          [
            [-36, -28],
            [36, -28],
            [30, 26],
            [-30, 26],
          ],
          0.62,
        ],
      ];
      chunks.forEach(([fill, pts, d], i) => {
        const land = [SC[0] - 120 + i * 82, SC[1] + 70 + (i % 2) * 26];
        P({
          pts,
          smooth: i === 2,
          fill,
          stock: i % 2 ? "sugar" : "kraft",
          lift: 3,
          pivot: [0, 0],
          flow: true,
          anim: (t) => {
            const a = tMange - 0.05 + d,
              u = lin(t, a, a + 0.5);
            if (u <= 0) return { o: 0 };
            if (u < 1) {
              const [x, y] = along(EP, 0.1 + 0.9 * u * u);
              return {
                x: lerp(x, land[0], u * u * u),
                y: lerp(y, land[1], u * u * u),
                r: 500 * u,
                s: 1.6,
              };
            }
            const b = a + 0.5;
            return {
              x: land[0],
              y: land[1] - 16 * lvl(t) + 14 * wob(t, b, 3, 5) + 5 * Math.sin(t * 2 + i),
              r: 500 + 20 * Math.sin(t * 1.3 + i),
              s: 1.6,
            };
          },
        });
        sfx(tMange + 0.45 + d, "pop", 0.2);
      });
      // les bulles de la limonade
      bubbles(SC[0] - 190, SC[1] - 120, 380, 250, 16, {
        r: 11,
        speed: 80,
        fill: "#fbfbe6",
        seed: 60,
        show: (t) => t > tLimo - 0.1,
      });
    },
  );
  // le diaphragme : au repos, chatouillé (une bosse), à mi-course, contracté (à plat)
  const DOMES = [
    [200, 0],
    [200, 34],
    [200, 60],
    [120, 0],
    [40, 0],
  ];
  const dome = (t) => {
    for (const a of spasms) {
      const k = Math.floor((t - a) * 30 + 1e-4);
      if (k >= 0 && k < 14) return k < 1 ? 3 : k < 9 ? 4 : 3;
    }
    if (t > tChat - 0.2 && t < tAgace) return Math.abs(Math.sin((t - tChat) * 9)) > 0.5 ? 2 : 1;
    if (t > tGonfle + 0.6) return 1;
    return 0;
  };
  DOMES.forEach(([h, bump], k) => {
    const cl = [];
    for (let i = 0; i <= 30; i++) {
      const u = i / 30,
        x = 120 + 1680 * u;
      cl.push([
        x,
        1500 - h * Math.sin(Math.PI * u) ** 0.9 - bump * Math.exp(-(((x - 900) / 190) ** 2)),
      ]);
    }
    P({
      pts: strip(cl, 84, 84),
      fill: "#c4543a",
      stock: "kraft",
      lift: 12,
      jmp: 0.5,
      extra: dots("p-muscle", 1),
      show: (t) => dome(t) === k,
    });
  });
  // l'ordre qui redescend : une étiquette accrochée au nerf
  const tagPos = (t) => {
    const w = [DN1, DN2].find((x) => t > x[0] - 0.35 && t < x[1] + 0.9);
    if (!w) return null;
    const u = ease(lin(t, w[0], w[1]));
    const [x, y, a] = along(ND, u);
    return { x, y, a, u, w };
  };
  P({
    pts: rect(-190, -48, 380, 96, 4, 3),
    fill: "#fdf6d8",
    lift: 14,
    pivot: [0, 0],
    flow: true,
    jmp: 0,
    res: 2,
    anim: (t) => {
      const q = tagPos(t);
      if (!q) return { o: 0 };
      const pop = lin(t, q.w[0] - 0.35, q.w[0] - 0.2),
        fall = lin(t, q.w[1] + 0.25, q.w[1] + 0.9);
      return {
        x: q.x + 60 * (1 - q.u) + 80 * fall,
        y: q.y - 30 * (1 - q.u) + 260 * fall * fall,
        r: -6 + 10 * Math.sin(q.u * 9) + 70 * fall,
        s: (0.3 + 0.7 * ease(pop)) * (1 + 0.1 * wob(t, q.w[0] - 0.2, 4, 6)),
        o: pop <= 0 || fall >= 1 ? 0 : 1,
      };
    },
    over: (w, h) =>
      `<circle cx="26" cy="${h / 2}" r="9" fill="#5a2338"/><text x="${w / 2 + 14}" y="${h / 2 + 16}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#c4332a">Contracte-toi !</text>`,
  });
  sfx(DN1[0] - 0.35, "pop", 0.4);
  // les petits traits du chatouillis, là où l'estomac touche
  [-1, 0, 1].forEach((i) =>
    P({
      pts: strip(
        [
          [880 + i * 90, 1560],
          [896 + i * 90, 1536],
          [872 + i * 90, 1518],
          [892 + i * 90, 1494],
        ],
        9,
      ),
      fill: "#fff6e0",
      lift: 14,
      rot: i * 22,
      show: (t, st) => t > tChat - 0.1 && t < tAgace - 0.1 && (st + i + 3) % 3 !== 0,
    }),
  );
  // devant, flou : deux côtes
  P({
    layer: "front",
    pts: strip(
      curve(
        [
          [-200, 1900],
          [80, 1760],
          [300, 1900],
          [420, 2240],
        ],
        6,
      ),
      90,
    ),
    fill: "#f3ead2",
    lift: 14,
    jmp: 0.3,
  });
  P({
    layer: "front",
    pts: strip(
      curve(
        [
          [1500, 2260],
          [1700, 1960],
          [1960, 1880],
          [2200, 1980],
        ],
        6,
      ),
      90,
    ),
    fill: "#f3ead2",
    lift: 14,
    jmp: 0.3,
  });
  // --- étiquettes et onomatopées ---
  label(1330, 690, "l'estomac", { tin: tEstomac, tout: tMange - 0.25, fs: 60 });
  label(250, 250, "un nerf", { tin: tNerf - 0.05, tout: tPrev + 0.1, fs: 60, fill: "#fff3a0" });
  label(1310, 820, "le cerveau", { tin: tCerv + 0.3, tout: tRenvoie + 0.3, fs: 60, rot: 2 });
  hicWord(tSnap, 1090, 190, 1, 140);
  label(1210, 150, "un réflexe", { tin: tReflexe, tout: tEtern - 0.2, fs: 62, rot: 3 });
  onomato("ATCHOUM !", tEtern, 960 - lettersW("ATCHOUM !", 100) / 2, 150, {
    size: 100,
    k: 3,
    dur: 1.2,
    n: 16,
    halo: 3.4,
  });
}

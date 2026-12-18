/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor N : le jardin, la nuit. Une heure pour tisser ; puis l'araignée roule sa vieille toile en boule, la mange,
//           et en refait une toute neuve avec le même fil.
{
  const S = set(
    "N",
    [
      ["sky", 0.2],
      ["far", 0.55, 3.5],
      ["world", 1],
      ["front", 1.2, 3],
    ],
    { res: 2 },
  );
  const tHeure = cue("d-3", "heure"),
    tTisser = cue("d-3", "tisser"),
    tBeaucoup = cue("d-3", "beaucoup"),
    tNuit = cue("d-3", "nuit"),
    tMange = cue("d-3", "mangé"),
    tAncienne = cue("d-3", "ancienne"),
    E1 = cue("e-1"),
    tSaToile = cue("e-1", "toile"),
    E2 = cue("e-2"),
    tRecycle = cue("e-2", "recycle"),
    tPrecieux = cue("e-2", "précieux"),
    tGaspille = cue("e-2", "gaspillé");
  const H = [960, 560],
    RW = 330,
    roule = (t) => E(t, tMange - 0.5, tAncienne + 0.5), // la vieille toile se met en boule
    avale = (t) => E(t, E1 + 0.1, tSaToile + 0.2),
    neuve = (t) => E(t, tRecycle + 0.2, tGaspille + 0.3);
  S.ones = (t) => (t > tMange - 0.5 && t < tAncienne + 0.7) || (t > E1 && t < tSaToile + 0.6);
  S.jump = jumpAt([[tSaToile + 0.2, 0.4]]);
  sfx(tHeure - 0.2, "compteur", 0.3);
  sfx(tTisser + 0.3, "chime", 0.3);
  sfx(tNuit, "pop", 0.3);
  sfx(tMange - 0.4, "whoosh", 0.3);
  sfx(tAncienne + 0.5, "pop", 0.4);
  sfx(tSaToile + 0.2, "pop-gros", 0.4);
  sfx(tRecycle, "chime", 0.35);
  sfx(tPrecieux, "gratte", 0.2);
  S.cam = camKeys([
    [COUPE.N1, { x: 1060, y: 480, z: 1.08 }],
    [tBeaucoup, { x: 1050, y: 486, z: 1.16 }, "lin"],
    [tNuit + 0.3, { x: 960, y: 540, z: 1.0 }],
    [tMange - 0.5, { x: 960, y: 544, z: 1.05 }, "lin"],
    [tAncienne + 0.6, { x: 960, y: 560, z: 1.7 }],
    [E1, { x: 960, y: 560, z: 1.78 }, "lin"],
    [E1 + 0.5, { x: 960, y: 560, z: 2.5 }],
    [E2 - 0.1, { x: 960, y: 560, z: 2.62 }, "lin"],
    [tRecycle + 0.4, { x: 960, y: 550, z: 1.3 }],
    [COUPE.A2, { x: 960, y: 546, z: 1.12 }, "lin"],
  ]);
  // --- la nuit ---
  P({
    layer: "sky",
    pts: rect(-500, -400, 2920, 1900),
    fill: "#16224f",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    defs: `<linearGradient id="nuitN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a44"/><stop offset=".6" stop-color="#22306a"/><stop offset="1" stop-color="#3a4a86"/></linearGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#nuitN)"/>` +
      Array.from(
        { length: 90 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3) * w)}" cy="${f1(rnd(i * 7 + 1) * h * 0.6)}" r="${2 + (i % 3)}" fill="#fff6c8" opacity="${0.5 + 0.5 * rnd(i)}"/>`,
      ).join(""),
  });
  lueur(1520, 170, 420, 420, "#fff7c2", { layer: "sky", a: 0.6 });
  P({
    layer: "sky",
    pts: oval(1520, 170, 100, 100, 24),
    smooth: true,
    fill: "#fff2a8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.36}" cy="${h * 0.4}" r="14" fill="#e9d98a"/><circle cx="${w * 0.62}" cy="${h * 0.62}" r="20" fill="#e9d98a"/><circle cx="${w * 0.6}" cy="${h * 0.26}" r="9" fill="#e9d98a"/>`,
  });
  for (let i = 0; i < 6; i++)
    P({
      layer: "sky",
      pts: starPts(160 + i * 300 + rnd(i) * 120, 90 + rnd(i + 3) * 330, 15, 6, 4, 0),
      fill: "#fff6c8",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 0.7 + 0.4 * Math.sin(t * 2.4 + i * 1.7), r: t * 20 }),
    });
  // le jardin endormi, flou
  {
    const pts = [];
    for (let x = -600; x <= 2520; x += 80)
      pts.push([x, 300 - 60 * Math.sin(x / 260 + 2) - 30 * Math.sin(x / 90)]);
    pts.push([2520, 1400], [-600, 1400]);
    P({ layer: "far", pts, fill: "#1c3a4a", stock: "sugar", lift: 0, rim: false, jmp: 0, res: 1 });
  }
  for (let i = 0; i < 10; i++)
    P({
      layer: "far",
      pts: blob(
        -300 + i * 280 + rnd(i) * 80,
        520 + rnd(i + 5) * 380,
        160 + rnd(i + 2) * 90,
        130 + rnd(i + 3) * 60,
        10,
        i,
        0.14,
      ),
      smooth: true,
      fill: ["#234a58", "#1a3644", "#2c5664"][i % 3],
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
    });
  // les lucioles
  for (let i = 0; i < 9; i++)
    lueur(0, 0, 34, 34, "#f6ff8a", {
      a: 0.95,
      flow: true,
      anim: (t) => ({
        x: 200 + i * 190 + 70 * Math.sin(t * 0.7 + i * 2),
        y: 380 + ((i * 137) % 520) + 50 * Math.cos(t * 0.9 + i),
        a: 0.5 + 0.5 * Math.sin(t * 3 + i * 1.3),
      }),
    });
  // les branches
  P({
    pts: strip(
      [
        [-200, 300],
        [200, 250],
        [480, 190],
        [620, 210],
      ],
      90,
      24,
    ),
    fill: "#3a2d33",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  P({
    pts: strip(
      [
        [2100, 1000],
        [1700, 930],
        [1420, 900],
      ],
      80,
      22,
    ),
    fill: "#3a2d33",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  feuillage(160, 250, 5, { s: 0.9, fill: "#1f4a45", seed: 4, vent: 0.4 });
  feuillage(1760, 930, 5, { s: 0.9, fill: "#1f4a45", seed: 7, vent: 0.4 });
  // les fils d'attache
  for (const [x, y] of [
    [560, 208],
    [1440, 898],
    [520, 930],
    [1420, 230],
  ])
    P({ pts: strip([H, [x, y]], 3), fill: "#cfd6e8", stock: "none", lift: 0, rim: false, jmp: 0 });
  // --- la vieille toile, trouée : elle se met en boule ---
  P({
    pts: oval(H[0], H[1], RW, RW, 30),
    smooth: true,
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
    jmp: 0,
    pivot: H,
    flow: true,
    show: (t) => roule(t) < 0.99,
    anim: (t) => ({ s: 1 - 0.93 * roule(t), r: 500 * roule(t) * roule(t) }),
    over: toileSVG(RW, 16, 7, [3, 7, 11, 102]),
  });
  // la boule de fil, puis le ventre qui s'arrondit
  P({
    pts: oval(H[0], H[1] + 74, 30, 28, 12),
    smooth: true,
    fill: "#fdfcf6",
    stock: "fine",
    lift: 9,
    jmp: 0,
    pivot: [H[0], H[1] + 74],
    flow: true,
    show: (t) => roule(t) > 0.9 && avale(t) < 0.98,
    anim: (t) => ({ s: 1 - 0.8 * avale(t), y: -40 * avale(t), r: t * 90 }),
    over: (w, h) =>
      `<path d="M8 ${h * 0.4}q${w * 0.3} -${h * 0.3} ${w * 0.7} 0M10 ${h * 0.66}q${w * 0.3} ${h * 0.2} ${w * 0.66} -4" stroke="#cfd6d2" stroke-width="3" fill="none"/>`,
  });
  // --- la toile neuve ---
  P({
    pts: oval(H[0], H[1], RW, RW, 30),
    smooth: true,
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
    jmp: 0,
    pivot: H,
    flow: true,
    show: (t) => neuve(t) > 0.01,
    anim: (t) => ({
      s: 0.1 + 0.9 * EASES.out(neuve(t)),
      r: -360 * (1 - EASES.out(neuve(t))),
      a: clamp(neuve(t) * 3),
    }),
    over: toileSVG(RW, 16, 7),
  });
  // --- l'araignée, au centre ---
  araignee(H[0], H[1], {
    s: 0.56,
    res: 3,
    anim: (t) => ({
      r:
        180 +
        360 * EASES.io(neuve(t)) +
        8 * Math.sin(t * 22) * (avale(t) > 0.02 && avale(t) < 0.98 ? 1 : 0),
      s: 1 + 0.12 * E(t, tSaToile, tSaToile + 0.3) * (1 - E(t, tRecycle, tGaspille)),
    }),
    marche: (t) =>
      roule(t) > 0.02 && roule(t) < 0.98 ? 1 : neuve(t) > 0.02 && neuve(t) < 0.98 ? 1 : 0.08,
    yeux: (t) => (t > tSaToile + 0.2 && t < E2 ? 1 : 0),
  });
  // --- l'horloge : une heure, pas plus ---
  group({ pivot: [1560, 560], show: (t) => t < tNuit + 0.4 }, () => {
    P({
      pts: oval(1560, 560, 150, 150, 30),
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: COUPE.N1 + 0.2,
      snd: false,
    });
    P({
      pts: oval(1560, 560, 124, 124, 30),
      smooth: true,
      fill: "#fdfcf6",
      stock: "fine",
      lift: 4,
      jmp: 0,
      tin: COUPE.N1 + 0.2,
      snd: false,
      over: (w, h) =>
        Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * TAU;
          return `<path d="M${f1(w / 2 + Math.cos(a) * 100)} ${f1(h / 2 + Math.sin(a) * 100)}L${f1(w / 2 + Math.cos(a) * 114)} ${f1(h / 2 + Math.sin(a) * 114)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
        }).join(""),
    });
    // la part d'heure qui se remplit
    for (let i = 0; i < 12; i++)
      P({
        pts: [
          [1560, 560],
          [
            1560 + Math.cos((i / 12) * TAU - Math.PI / 2) * 96,
            560 + Math.sin((i / 12) * TAU - Math.PI / 2) * 96,
          ],
          [
            1560 + Math.cos(((i + 1) / 12) * TAU - Math.PI / 2) * 96,
            560 + Math.sin(((i + 1) / 12) * TAU - Math.PI / 2) * 96,
          ],
        ],
        fill: "#ffd84a",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        show: (t) => t > tHeure - 0.3 + (i / 12) * (tTisser + 0.3 - (tHeure - 0.3)),
      });
    P({
      pts: rect(1554, 470, 12, 96),
      fill: INK,
      lift: 3,
      jmp: 0,
      pivot: [1560, 560],
      flow: true,
      anim: (t) => ({ r: 360 * lin(t, tHeure - 0.3, tTisser + 0.3) }),
    });
    P({ pts: oval(1560, 560, 12, 12, 10), smooth: true, fill: INK, lift: 4, jmp: 0 });
  });
  // les flèches du recyclage, autour d'elle
  group(
    {
      pivot: H,
      flow: true,
      show: (t) => t > tRecycle - 0.1 && t < COUPE.A2 + 0.3,
      anim: (t) => ({
        r: (t - tRecycle) * 70,
        s: EASES.back(lin(t, tRecycle - 0.1, tRecycle + 0.3)),
      }),
    },
    () => {
      for (let i = 0; i < 3; i++) {
        const a0 = (i / 3) * TAU,
          cl = [];
        for (let k = 0; k <= 8; k++)
          cl.push([
            H[0] + Math.cos(a0 + (k / 8) * 1.5) * 150,
            H[1] + Math.sin(a0 + (k / 8) * 1.5) * 150,
          ]);
        P({ pts: strip(cl, 20), fill: "#7fe08a", stock: "sugar", lift: 6, jmp: 0 });
        const a1 = a0 + 1.5 + 0.16;
        P({
          pts: [
            [H[0] + Math.cos(a1 - 0.2) * 122, H[1] + Math.sin(a1 - 0.2) * 122],
            [H[0] + Math.cos(a1 + 0.14) * 150, H[1] + Math.sin(a1 + 0.14) * 150],
            [H[0] + Math.cos(a1 - 0.2) * 178, H[1] + Math.sin(a1 - 0.2) * 178],
          ],
          fill: "#7fe08a",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
      }
    },
  );
  P({
    layer: "front",
    pts: blob(1900, 1120, 330, 220, 12, 4, 0.16),
    smooth: true,
    fill: "#10202c",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: blob(-100, 1040, 300, 220, 12, 8, 0.16),
    smooth: true,
    fill: "#10202c",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  onomato("MIAM !", tSaToile + 0.2, 1120, 170, { size: 130, dur: 1.0, k: 2 });
  label(110, 70, "à peine une heure pour tout tisser", {
    tin: tHeure + 0.2,
    tout: tBeaucoup + 0.3,
  });
  label(110, 70, "elle roule sa vieille toile en boule…", { tin: tMange - 0.3, tout: E1 - 0.1 });
  label(110, 70, "elle recycle son fil", { tin: tRecycle + 0.3, tout: COUPE.A2 - 0.25 });
}

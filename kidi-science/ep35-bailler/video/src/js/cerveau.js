/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : la piste sérieuse. Le cerveau chauffe comme un ordinateur qui travaille ; le bâillement fait entrer de l'air
// frais (bleu clair) et circuler le sang plus vite : la température baisse. Preuve : une poche de froid sur le front.
{
  const S = set("D", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const D0 = T("d"),
    tPiste = cue("d-1", "piste"),
    tRaf = cue("d-1", "rafraîchirait"),
    tCerv = cue("d-1", "cerveau"),
    D2 = cue("d-2"),
    tChaud = cue("d-2", "chaud"),
    D3 = cue("d-3"),
    tOrdi = cue("d-3", "ordinateur"),
    tChauffe = cue("d-3", "chauffe"),
    tAir = cue("d-3", "L'air"),
    tSang = cue("d-3", "sang"),
    tBaisser = cue("d-3", "baisser"),
    tVent = cue("d-3", "ventilateur"),
    D4 = cue("d-4"),
    tPoche = cue("d-4", "poche"),
    tFront = cue("d-4", "front"),
    tMoins = cue("d-4", "moins"),
    E0 = T("e");
  const AIR = "#8fd3ff",
    HOT = "#ff8a1f";
  const HX = 760,
    HY = 600;
  const BR = [HX, HY - 250]; // le cerveau
  const MO = [HX, HY + 120];
  const open = (t) => E(t, tAir - 0.4, tAir + 0.5) * (1 - E(t, tVent - 0.5, tVent + 0.1));
  const cool = (t) => E(t, tAir + 0.6, tBaisser + 0.9); // 0 = chaud, 1 = rafraîchi
  const heat = (t) =>
    E(t, D0 + 0.5, tCerv) * (1 - cool(t)) +
    E(t, D4 - 0.3, D4 + 0.3) * (1 - E(t, tFront + 0.1, tFront + 1.0)) * 0.8;
  S.ones = (t) => (t > tFront - 0.3 && t < tFront + 0.5) || (t > tOrdi - 0.3 && t < tOrdi + 0.4);
  S.jump = jumpAt([[tFront + 0.05, 0.4]]);
  sfx(tChauffe, "gresille", 0.3);
  sfx(tAir - 0.2, "souffle", 0.4);
  sfx(tVent, "vent", 0.3);
  sfx(tFront + 0.05, "pop", 0.6);
  S.cam = camKeys([
    [D0, { x: 900, y: 560, z: 1.0 }],
    [tRaf, { x: 890, y: 550, z: 1.05 }, "lin"],
    [tCerv + 0.5, { x: 800, y: 380, z: 1.5 }],
    [D2 + 0.2, { x: 805, y: 380, z: 1.55 }, "lin"],
    [D3 + 0.5, { x: 1040, y: 480, z: 1.12 }],
    [tAir - 0.4, { x: 1050, y: 480, z: 1.15 }, "lin"],
    [tAir + 0.5, { x: 800, y: 600, z: 1.2 }],
    [tSang, { x: 800, y: 590, z: 1.24 }, "lin"],
    [tSang + 0.7, { x: 840, y: 440, z: 1.36 }],
    [tBaisser, { x: 960, y: 450, z: 1.2 }],
    [tVent - 0.2, { x: 950, y: 450, z: 1.24 }, "lin"],
    [tVent + 0.5, { x: 780, y: 330, z: 1.5 }],
    [D4, { x: 790, y: 330, z: 1.55 }, "lin"],
    [D4 + 0.8, { x: 980, y: 540, z: 1.0 }],
    [E0, { x: 990, y: 536, z: 1.06 }, "lin"],
  ]);
  // --- le fond : papier bleu nuit quadrillé, comme un plan ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#24345a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".25"/>`,
  });
  P({
    layer: "board",
    pts: oval(HX + 40, HY - 80, 640, 600, 40),
    smooth: true,
    fill: "#3a4f86",
    alpha: 0.6,
    lift: 0,
    jmp: 0,
    res: 0.6,
  });
  // « une piste » : des traces de pas qui mènent au cerveau
  for (let i = 0; i < 6; i++)
    P({
      layer: "board",
      pts: oval(1500 - i * 110, 880 - i * 96 + (i % 2) * 30, 26, 16, 10),
      smooth: true,
      fill: "#fbf8f0",
      alpha: 0.8,
      lift: 0,
      jmp: 0,
      rot: -40,
      tin: tPiste - 0.2 + i * 0.09,
      tout: D2 + i * 0.03,
      snd: i % 2 ? false : "tic",
    });
  // --- la tête, vue de face, le crâne ouvert sur le cerveau ---
  const SKIN = "#f2c9a0",
    SKIN2 = "#e0a878";
  P({
    pts: rrect(HX - 280, HY + 250, 560, 600, 130),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({ pts: rrect(HX - 56, HY + 170, 112, 120, 40), fill: SKIN2, lift: 2, jmp: 0 });
  for (const d of [-1, 1])
    P({ pts: oval(HX + d * 226, HY, 42, 58, 14), smooth: true, fill: SKIN2, lift: 2, jmp: 0 });
  P({
    pts: oval(HX, HY - 20, 230, 262, 30),
    smooth: true,
    fill: SKIN,
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // le crâne ouvert (un creux sombre) et le cerveau : rose quand il est frais, orangé quand il chauffe
  P({ pts: oval(BR[0], BR[1] + 30, 212, 150, 26), smooth: true, fill: "#5a2d3a", lift: 0, jmp: 0 });
  const brain = (fill, fold, anim) =>
    P({
      pts: blob(BR[0], BR[1], 200, 138, 16, 7, 0.09),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [BR[0], BR[1] + 60],
      anim,
      extra: (w, h) =>
        `<path d="M${w / 2} ${h * 0.08}V${h * 0.92}M${w * 0.16} ${h * 0.4}q${w * 0.1} -${h * 0.2} ${w * 0.2} 0t${w * 0.12} 0M${w * 0.6} ${h * 0.34}q${w * 0.1} -${h * 0.18} ${w * 0.18} 0t${w * 0.1} 0M${w * 0.2} ${h * 0.68}q${w * 0.1} ${h * 0.16} ${w * 0.2} 0M${w * 0.62} ${h * 0.66}q${w * 0.1} ${h * 0.16} ${w * 0.2} 0M${w * 0.1} ${h * 0.56}h${w * 0.2}M${w * 0.7} ${h * 0.52}h${w * 0.2}" stroke="${fold}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    });
  const pulse = (t) => 1 + 0.02 * Math.sin(t * 5) + 0.03 * heat(t) * Math.sin(t * 14);
  brain("#f3a3b3", "#d9627a", (t) => ({ s: pulse(t) }));
  brain("#f2703a", "#c2401f", (t) => {
    const a = heat(t);
    return a < 0.02 ? { o: 0 } : { s: pulse(t), a };
  });
  // la chaleur qui s'en échappe (orange)
  for (let i = 0; i < 5; i++)
    P({
      pts: curveStrip(
        [
          [0, 0],
          [14, -30],
          [-14, -60],
          [0, -90],
        ],
        12,
      ),
      fill: HOT,
      lift: 2,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const h = heat(t);
        if (h < 0.1) return { o: 0 };
        const u = (((t * 0.7 + i * 0.21) % 1) + 1) % 1;
        return {
          x: BR[0] - 170 + i * 85,
          y: BR[1] - 120 - u * 110,
          a: h * Math.sin(u * Math.PI),
          s: 0.8 + 0.4 * u,
        };
      },
    });
  // des gouttes de sueur
  for (let i = 0; i < 3; i++)
    bouleEau(0, 0, 13, {
      anim: (t) => {
        const u = lin(t, tChaud - 0.2 + i * 0.25, tChaud + 1.3 + i * 0.25);
        if (u <= 0 || u >= 1) return { o: 0 };
        return {
          x: HX + (i - 1) * 190 + (i - 1) * 30 * u,
          y: HY - 150 + 190 * u * u,
          s: Math.min(1, u * 6) * (1 - 0.4 * u),
        };
      },
    });
  // le visage
  for (const d of [-1, 1]) {
    P({
      pts: curveStrip(
        [
          [HX + d * 128, HY - 54],
          [HX + d * 88, HY - 68],
          [HX + d * 48, HY - 58],
        ],
        12,
      ),
      fill: "#5a3a26",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ y: -14 * open(t) + 10 * heat(t), r: d * 8 * heat(t) }),
    });
    P({
      pts: oval(HX + d * 88, HY - 10, 26, 32, 14),
      smooth: true,
      fill: INK,
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [HX + d * 88, HY - 6],
      anim: (t) => ({
        sy:
          Math.max(0.1, 1 - 1.1 * Math.max(open(t) - 0.3, 0)) * ((t * 0.29) % 1 < 0.03 ? 0.15 : 1),
        y: -8 * E(t, tChaud - 0.3, tChaud) * (1 - E(t, D3, D3 + 0.3)),
      }),
      extra: (w, h) => `<circle cx="${w * 0.64}" cy="${h * 0.3}" r="7" fill="#fbf8f0"/>`,
    });
    P({
      pts: oval(HX + d * 150, HY + 80, 38, 24, 12),
      smooth: true,
      fill: "#f08a7a",
      alpha: 0.5,
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ a: 0.5 + 0.5 * heat(t) }),
    });
  }
  P({ pts: oval(HX, HY + 54, 28, 20, 12), smooth: true, fill: SKIN2, lift: 0, jmp: 0 });
  P({
    pts: curveStrip(
      [
        [MO[0] - 56, MO[1] + 6],
        [MO[0], MO[1] + 22 - 30 * 0],
        [MO[0] + 56, MO[1] + 6],
      ],
      13,
    ),
    fill: INK,
    lift: 0,
    jmp: 0,
    show: (t) => open(t) < 0.06,
    flow: true,
    anim: (t) => ({ sy: heat(t) > 0.5 ? -1 : 1 }),
  });
  P({
    pts: oval(MO[0], MO[1] + 16, 84, 100, 22),
    smooth: true,
    fill: "#6e2030",
    lift: 0,
    jmp: 0,
    flow: true,
    pivot: [MO[0], MO[1] - 6],
    show: (t) => open(t) >= 0.06,
    anim: (t) => ({ sy: 0.12 + 0.88 * open(t), sx: 0.72 + 0.28 * open(t) }),
    extra: (w, h) =>
      `<rect x="${w * 0.2}" y="${h * 0.02}" width="${w * 0.6}" height="${h * 0.12}" rx="10" fill="#fbf8f0"/><ellipse cx="${w / 2}" cy="${h * 0.84}" rx="${w * 0.34}" ry="${h * 0.2}" fill="#e8748a"/>`,
  });
  // --- l'air frais qui entre et monte vers le cerveau ; le sang (rouge) qui tourne plus vite ---
  for (let i = 0; i < 4; i++) {
    const d = i % 2 ? 1 : -1;
    const path = curve(
      [
        [HX + d * 520, HY + 330 - (i > 1 ? 120 : 0)],
        [HX + d * 300, HY + 220],
        [MO[0] + d * 40, MO[1] + 30],
        [HX + d * 60, HY - 60],
        [BR[0] + d * 90, BR[1] + 40],
      ],
      8,
    );
    P({
      pts: arrowPts(0, 0, 100, 0, 22),
      fill: AIR,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      flow: true,
      pivot: [0, 0],
      anim: (t) => {
        if (open(t) < 0.5) return { o: 0 };
        const u = (((t * 0.8 + i * 0.25) % 1) + 1) % 1,
          p = along(path, u);
        return { x: p[0], y: p[1], r: p[2], a: Math.sin(u * Math.PI), s: 0.9 - 0.3 * u };
      },
    });
  }
  const loop = [];
  for (let k = 0; k <= 24; k++) {
    const a = (k / 24) * TAU;
    loop.push([BR[0] + Math.cos(a) * 250, BR[1] + 40 + Math.sin(a) * 190]);
  }
  for (let i = 0; i < 8; i++)
    P({
      pts: oval(0, 0, 13, 13, 10),
      smooth: true,
      fill: "#d9482f",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tSang - 0.3 || t > D4 + 0.3) return { o: 0 };
        const sp = 0.25 + 0.5 * E(t, tSang, tSang + 1.2),
          u = ((((t - tSang) * sp + 0.2 * (t - tSang) + i / 8) % 1) + 1) % 1,
          p = along(loop, u);
        return { x: p[0], y: p[1] };
      },
    });
  // le petit ventilateur : une hélice sur la tête
  P({
    pts: rect(BR[0] - 6, BR[1] - 200, 12, 70),
    fill: "#8b95a6",
    lift: 2,
    jmp: 0,
    tin: tVent - 0.15,
    tout: D4 + 0.5,
    snd: "pop",
  });
  P({
    pts: starPts(BR[0], BR[1] - 206, 120, 26, 3, 0),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tVent - 0.1,
    tout: D4 + 0.5,
    to: [0, -200, 90],
    snd: false,
    flow: true,
    anim: (t) => ({ r: (t - tVent) * 1100 }),
  });
  // --- le thermomètre du cerveau ---
  const TX = 1240,
    TY = 180;
  P({
    pts: rrect(TX - 60, TY, 120, 500, 54),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 8,
    jmp: 0,
    tin: tCerv - 0.2,
    tout: D4 + 0.4,
    to: [200, 0, 10],
    from: [200, 0, 10],
    snd: "pop",
    rot: 3,
  });
  const tb = clipbox(TX - 18, TY + 40, 36, 360, "world");
  P({
    into: tb,
    pts: rect(TX - 18, TY + 40, 36, 360),
    fill: "#e9eef4",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: (t) => t > tCerv - 0.1 && t < D4 + 0.4,
  });
  P({
    into: tb,
    pts: rect(TX - 18, TY + 40, 36, 380),
    fill: "#d9482f",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tCerv - 0.1 && t < D4 + 0.4,
    anim: (t) => ({
      y: 250 - 190 * E(t, tCerv, D2 + 0.5) + 170 * cool(t) + 4 * Math.sin(t * 6) * (1 - cool(t)),
    }),
  });
  P({
    pts: oval(TX, TY + 430, 40, 40, 16),
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    tin: tCerv - 0.15,
    tout: D4 + 0.4,
    to: [200, 0, 10],
    snd: false,
  });
  // --- l'ordinateur qui chauffe ---
  const OX = 1560,
    OY = 620;
  const og = {
    tin: tOrdi - 0.25,
    tout: tBaisser + 1.2,
    to: [260, 0, 14],
    from: [260, 0, 14],
    jmp: 0,
  };
  P({
    ...og,
    pts: rect(OX - 190, OY - 230, 380, 250, 3, 2),
    fill: "#3a4252",
    stock: "sugar",
    lift: 7,
    snd: "whoosh",
    rot: -2,
  });
  P({
    ...og,
    pts: rect(OX - 166, OY - 208, 332, 196, 4, 1),
    fill: "#8fd3ff",
    lift: 0,
    snd: false,
    rot: -2,
    pivot: [OX, OY - 105],
    flow: true,
    anim: (t) => ({ a: 1 }),
    extra: (w, h) =>
      `<rect width="${w}" height="${h}" fill="${HOT}" opacity=".0"/><path d="M20 ${h * 0.7}L${w * 0.25} ${h * 0.4}L${w * 0.45} ${h * 0.62}L${w * 0.7} ${h * 0.2}L${w - 20} ${h * 0.5}" stroke="#2f5bd3" stroke-width="9" fill="none"/>`,
  });
  P({
    ...og,
    pts: rect(OX - 230, OY + 20, 460, 40, 5, 2),
    fill: "#5d6b80",
    stock: "sugar",
    lift: 6,
    snd: false,
  });
  P({
    ...og,
    pts: starPts(OX + 130, OY + 110, 54, 14, 4, 0),
    smooth: true,
    fill: "#dfe4ec",
    lift: 5,
    snd: false,
    flow: true,
    anim: (t) => ({ r: (t - tOrdi) * 900 }),
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: curveStrip(
        [
          [0, 0],
          [12, -26],
          [-12, -52],
          [0, -78],
        ],
        11,
      ),
      fill: HOT,
      lift: 2,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tChauffe - 0.2 || t > tBaisser + 1.1) return { o: 0 };
        const u = (((t * 0.8 + i * 0.33) % 1) + 1) % 1;
        return { x: OX - 110 + i * 110, y: OY - 250 - u * 100, a: Math.sin(u * Math.PI) };
      },
    });
  // --- la poche de froid sur le front, et les deux barres : sans poche / avec poche ---
  P({
    pts: rrect(HX - 150, HY - 150, 300, 110, 30),
    fill: "#4aa8e8",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    tin: tFront,
    from: [0, -300, 16],
    snd: false,
    rot: -3,
    over: (w, h) =>
      `<g stroke="#e9f6ff" stroke-width="7" stroke-linecap="round"><path d="M${w / 2} ${h * 0.2}V${h * 0.8}M${w / 2 - 28} ${h * 0.34}L${w / 2 + 28} ${h * 0.66}M${w / 2 + 28} ${h * 0.34}L${w / 2 - 28} ${h * 0.66}"/></g>`,
  });
  const bar = (x, hgt, fill, tin, face) => {
    P({
      pts: rect(x, 860 - hgt, 130, hgt, x, 2),
      fill,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin,
      from: [0, 120, 0],
      snd: "pop",
      flow: true,
      pivot: [x + 65, 860],
      anim: (t) => ({ sy: EASES.out(lin(t, tin, tin + 0.5)) }),
    });
    P({
      pts: oval(x + 65, 920, 46, 46, 16),
      smooth: true,
      fill: "#fbf8f0",
      stock: "fine",
      lift: 5,
      jmp: 0,
      tin: tin + 0.05,
      snd: false,
      over: (w, h) => `<g transform="translate(${w / 2} ${h / 2})">${face}</g>`,
    });
  };
  P({
    pts: rect(1300, 858, 500, 14, 2, 1),
    fill: "#fbf8f0",
    lift: 2,
    jmp: 0,
    tin: tPoche - 0.3,
    snd: false,
  });
  bar(1360, 520, HOT, tPoche - 0.2, `<ellipse rx="13" ry="18" fill="#6e2030"/>`);
  bar(
    1600,
    150,
    "#4aa8e8",
    tMoins - 0.5,
    `<path d="M0 -22V22M-19 -11L19 11M19 -11L-19 11" stroke="#4aa8e8" stroke-width="7" stroke-linecap="round"/>`,
  );
  label(1010, 930, "le cerveau chauffe…", { tin: tChaud - 0.1, tout: D3 + 0.3, fs: 54 });
  label(110, 120, "air frais + sang plus rapide = cerveau rafraîchi", {
    tin: tBaisser + 0.2,
    tout: D4 - 0.1,
    fs: 46,
    rot: -1.5,
  });
  label(1180, 120, "avec du froid : moins de bâillements", {
    tin: tMoins - 0.2,
    tout: E0 - 0.15,
    fs: 44,
  });
}

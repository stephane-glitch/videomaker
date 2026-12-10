/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la cuisine, devant le frigo ouvert. L'accroche (le froid sort du frigo, le bras frissonne, tous les poils
// se dressent en vague et la peau se couvre de petites bosses) et la fin (un bon pull, le frigo qui se referme).
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tBrrr = cue("a-1"),
    tRegarde = cue("a-1", "Regarde"),
    tTous = cue("a-1", "tous"),
    tDressent = cue("a-1", "dressent"),
    tDis = cue("a-1", "Dis"),
    A1 = lineEnd("a-1"),
    G0 = T("g"),
    Z0 = T("z"),
    tMieux = cue("z-1", "mieux"),
    tDis2 = cue("z-1", "Dis"),
    tFroid = cue("z-1", "froid"),
    tFrigo = cue("z-1", "frigo"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const SKIN = "#f2c9a0",
    SKIN2 = "#e0a878",
    COLD = "#bfe6ff";
  const tOpen = 0.25,
    tWave = tTous - 0.2; // la vague de poils commence
  const tPull = Z0 + 0.25, // à la fin : la manche du pull arrive
    tClose = tFrigo + 0.5; // et la porte du frigo se referme
  // 0 = poil couché, 1 = poil dressé ; i = rang le long du bras
  const up = (i, t) => {
    const a = EASES.back(lin(t, tWave + i * 0.045, tWave + i * 0.045 + 0.22));
    const b = E(t, tPull - 0.2 + i * 0.01, tPull + 0.3 + i * 0.01);
    return t > Z0 - 1 ? 1 - b : a;
  };
  const shiver = (t) => E(t, tBrrr - 0.05, tBrrr + 0.1) * (1 - E(t, tBrrr + 0.55, tBrrr + 0.8));
  const open = (t) =>
    EASES.out(lin(t, tOpen, tOpen + 0.4)) * (1 - EASES.io(lin(t, tClose, tClose + 0.5)));
  S.ones = (t) =>
    t < 1.2 ||
    (t > tBrrr - 0.1 && t < tBrrr + 0.9) ||
    (t > tWave - 0.1 && t < tWave + 1.8) ||
    (t > tClose - 0.1 && t < tClose + 0.7);
  S.jump = jumpAt([[tClose + 0.5, 0.4]]);
  sfx(tOpen, "porte", 0.5);
  sfx(tOpen + 0.3, "souffle", 0.35);
  sfx(tBrrr, "vent", 0.35);
  sfx(tPull, "whoosh", 0.4);
  sfx(tClose + 0.45, "porte", 0.6);
  for (let k = 0; k < 6; k++) sfx(tWave + k * 0.22, "tic", 0.5);
  S.cam = camKeys([
    [0, { x: 1100, y: 520, z: 1.12 }],
    [tBrrr, { x: 1000, y: 540, z: 1.06 }, "lin"],
    [tRegarde + 0.4, { x: 520, y: 600, z: 1.7 }],
    [tTous, { x: 480, y: 580, z: 1.9 }, "lin"],
    [tDressent + 0.6, { x: 640, y: 570, z: 2.1 }, "lin"],
    [tDis + 0.7, { x: 960, y: 540, z: 1.0 }],
    [G0, { x: 940, y: 545, z: 1.08 }, "lin"],
    // la fin
    [Z0, { x: 700, y: 600, z: 1.3 }, "hold"],
    [tMieux + 0.3, { x: 720, y: 590, z: 1.36 }, "lin"],
    [tDis2 + 0.6, { x: 1000, y: 540, z: 1.05 }],
    [tFrigo, { x: 1080, y: 530, z: 1.12 }, "lin"],
    [Z2 + 0.4, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 950, y: 545, z: 1.05 }, "lin"],
  ]);
  // --- la cuisine : mur jaune pâle, carrelage, étagère ---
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
  P({
    layer: "board",
    pts: rect(-500, 420, 1700, 260, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
    extra: (w, h) => {
      let d = "";
      for (let i = 0; i < 14; i++) d += `M${i * 130 + 30} 0V${h}`;
      return `<path d="${d}M0 ${h / 2}H${w}" stroke="#d8e4ea" stroke-width="6" fill="none"/>`;
    },
  });
  P({
    layer: "board",
    pts: rect(-500, 680, 1700, 800, 5, 2),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      [0, 1, 2, 3]
        .map(
          (i) =>
            `<rect x="${60 + i * 420}" y="50" width="360" height="${h - 100}" rx="14" fill="none" stroke="#2c7a55" stroke-width="10"/><circle cx="${240 + i * 420}" cy="110" r="14" fill="#f2b134"/>`,
        )
        .join(""),
  });
  P({
    layer: "board",
    pts: rect(-500, 660, 1700, 34, 2, 2),
    fill: "#d9a866",
    stock: "kraft",
    lift: 7,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(80, 150, 560, 22, 2, 2),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  [
    ["#e4572e", 120, 110],
    ["#2f6f8f", 250, 150],
    ["#f2b134", 400, 90],
    ["#d9486e", 510, 130],
  ].forEach(([c, x, h], i) =>
    P({
      layer: "board",
      pts: rrect(x, 150 - h, 86, h, 14),
      fill: c,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: (w, hh) =>
        `<rect x="10" y="${hh * 0.3}" width="${w - 20}" height="${hh * 0.3}" fill="#fbf8f0"/>`,
    }),
  );
  horloge(880, 200, 80, { layer: "board", jmp: 0 });
  // --- le frigo : la cuve éclairée, les clayettes, les provisions ---
  const FX = 1230,
    FY = 40,
    FW = 520,
    FH = 1000;
  P({
    pts: rrect(FX - 26, FY - 20, FW + 52, FH + 60, 36),
    fill: "#eef2f6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  P({ pts: rrect(FX, FY + 10, FW, FH - 20, 20), fill: "#dff3ff", stock: "fine", lift: 0, jmp: 0 });
  P({
    pts: oval(FX + FW / 2, FY + 60, 90, 22, 14),
    smooth: true,
    fill: "#fffdf0",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ a: 0.7 + 0.3 * Math.sin(t * 9) * 0.3 }),
  });
  for (const k of [0.27, 0.5, 0.74])
    P({ pts: rect(FX, FY + FH * k, FW, 14), fill: "#aacfe3", lift: 2, jmp: 0 });
  const food = (x, k, w, h, fill, extra, r = 14) =>
    P({
      pts: rrect(FX + x, FY + FH * k - h, w, h, r),
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra,
    });
  food(
    40,
    0.27,
    90,
    170,
    "#fbfcfe",
    (w, h) =>
      `<rect x="0" y="${h * 0.4}" width="${w}" height="${h * 0.3}" fill="#4aa3e6"/><rect x="${w * 0.3}" y="0" width="${w * 0.4}" height="18" fill="#2f6f8f"/>`,
  );
  food(
    170,
    0.27,
    130,
    90,
    "#ffd84a",
    (w, h) =>
      `<circle cx="${w * 0.3}" cy="${h * 0.4}" r="12" fill="#f2b134"/><circle cx="${w * 0.66}" cy="${h * 0.62}" r="9" fill="#f2b134"/>`,
    10,
  );
  food(
    340,
    0.27,
    120,
    120,
    "#d9486e",
    (w, h) => `<rect x="0" y="0" width="${w}" height="26" fill="#fbf8f0"/>`,
  );
  food(
    50,
    0.5,
    200,
    80,
    "#f2812e",
    (w, h) => `<path d="M${w - 20} ${h / 2}l40 -30v60z" fill="#3a9d6e"/>`,
    40,
  );
  food(300, 0.5, 150, 130, "#8cc56a", undefined, 60);
  food(
    60,
    0.74,
    150,
    110,
    "#e8a24a",
    (w, h) =>
      `<rect x="0" y="0" width="${w}" height="30" fill="#fbf3dc"/><circle cx="${w / 2}" cy="12" r="10" fill="#d9482f"/>`,
    16,
  );
  food(
    260,
    0.74,
    90,
    160,
    "#3a9d6e",
    (w, h) => `<rect x="${w * 0.3}" y="0" width="${w * 0.4}" height="40" fill="#2c7a55"/>`,
  );
  food(
    370,
    0.74,
    110,
    100,
    "#fbf8f0",
    (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h * 0.5}" rx="${w * 0.3}" ry="${h * 0.26}" fill="#ffd84a"/>`,
    50,
  );
  // le froid qui sort : des nappes bleu clair qui glissent vers le bras
  for (let i = 0; i < 6; i++)
    cloud(0, 0, 90 + (i % 3) * 30, {
      seed: i + 11,
      alpha: 0.5,
      fill: "#e9f6ff",
      torn: 1,
      lift: 2,
      jmp: 0,
      anim: (t) => {
        const o = open(t);
        if (o < 0.3) return { o: 0 };
        const u = (((t * 0.28 + i / 6) % 1) + 1) % 1;
        return {
          x: FX + 200 - 900 * u,
          y: FY + 430 + i * 44 + 120 * u * u + 20 * Math.sin(u * 6 + i),
          a: Math.sin(u * Math.PI) * 0.7,
          s: 0.6 + 0.6 * u,
        };
      },
    });
  // la porte : fermée (un grand panneau), elle pivote sur sa charnière de droite et se présente de profil
  P({
    pts: rrect(FX - 10, FY - 6, FW + 20, FH + 30, 30),
    fill: "#f4f6fa",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    res: 1,
    flow: true,
    pivot: [FX + FW + 10, FY + FH / 2],
    anim: (t) => ({ sx: 1 - 0.9 * open(t), o: 1 }),
    extra: (w, h) =>
      `<rect x="34" y="${h * 0.3}" width="22" height="${h * 0.3}" rx="11" fill="#8b95a6"/>`,
  });
  P({
    pts: rrect(FX + FW + 6, FY - 6, 70, FH + 30, 20),
    fill: "#dfe4ec",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    show: (t) => open(t) > 0.85,
  });
  // --- le bras : il arrive par la gauche vers le pot de confiture ---
  const PV = [300, 700];
  const AT = 580, // le dessus du bras
    AB = 800;
  const reach = (t) => (t > Z0 - 1 ? 1 : EASES.out(lin(t, 0.15, 1.0)));
  group(
    {
      pivot: PV,
      flow: true,
      anim: (t) => ({
        r: -8 + 1.2 * Math.sin(t * 1.1),
        x: -900 * (1 - reach(t)) - 70 * E(t, tBrrr, tBrrr + 0.3) + 3 * Math.sin(t * 55) * shiver(t),
        y: 4 * Math.sin(t * 1.4) + 2 * Math.cos(t * 49) * shiver(t),
      }),
    },
    () => {
      // la main : paume, quatre doigts, le pouce
      for (let k = 0; k < 4; k++)
        P({
          pts: rrect(1010, AT + 14 + k * 50, 150 - (k % 3 === 0 ? 30 : 0), 42, 20),
          fill: SKIN,
          stock: "sugar",
          lift: 3,
          jmp: 0,
          res: 2.2,
          flow: true,
          pivot: [1010, AT + 35 + k * 50],
          anim: (t) => ({
            r:
              (k - 1.5) * 5 +
              6 * Math.sin(t * 2 + k) * (1 - shiver(t)) +
              (k - 1.5) * 10 * shiver(t),
          }),
        });
      P({
        pts: rrect(900, AT - 50, 56, 130, 26),
        fill: SKIN,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        res: 2.2,
        rot: 30,
        pivot: [928, AT + 60],
      });
      P({
        pts: rrect(-900, AT, 1900, AB - AT, 106),
        fill: SKIN,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 2,
      });
      // les petites bosses de la chair de poule
      for (let i = 0; i < 46; i++) {
        const bx = 20 + rnd(i * 3 + 1) * 860,
          by = AT + 44 + rnd(i * 7 + 2) * (AB - AT - 80),
          k = bx / 34;
        P({
          pts: oval(bx, by, 9, 7, 8),
          smooth: true,
          fill: SKIN2,
          lift: 0,
          jmp: 0,
          res: 2.4,
          flow: true,
          pivot: [bx, by],
          anim: (t) => {
            const u = up(k, t);
            return u < 0.05 ? { o: 0 } : { s: u };
          },
          extra: (w, h) =>
            `<ellipse cx="${w * 0.4}" cy="${h * 0.36}" rx="3" ry="2" fill="#fbe3c4"/>`,
        });
      }
      // les poils, le long du dessus du bras : couchés, puis dressés en vague
      for (let i = 0; i < 27; i++) {
        const hx = 16 + i * 33 + rnd(i) * 10,
          len = 50 + rnd(i * 5) * 16;
        P({
          pts: oval(hx, AT + 2, 12, 8, 8),
          smooth: true,
          fill: SKIN2,
          lift: 0,
          jmp: 0,
          res: 2.4,
          flow: true,
          pivot: [hx, AT + 4],
          anim: (t) => {
            const u = up(i, t);
            return u < 0.05 ? { o: 0 } : { s: u, y: -4 * u };
          },
        });
        P({
          pts: [
            [hx - 3, AT + 4],
            [hx - 1, AT - len],
            [hx + 1, AT - len],
            [hx + 3, AT + 4],
          ],
          fill: "#8a5a3c",
          lift: 2,
          jmp: 0,
          res: 2.4,
          flow: true,
          pivot: [hx, AT + 2],
          anim: (t) => ({ r: lerp(74, -4 + rnd(i * 9) * 12, up(i, t)) + 3 * Math.sin(t * 3 + i) }),
        });
      }
      // quelques gouttes d'eau froide sur la peau
      for (let i = 0; i < 3; i++)
        bouleEau(200 + i * 260, AT + 80 + (i % 2) * 60, 10, { res: 2.2, show: (t) => t < Z0 - 1 });
      // à la fin : la manche du pull, tricotée, qui recouvre le bras
      P({
        pts: rrect(-900, AT - 26, 1640, AB - AT + 52, 60),
        fill: "#d9482f",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        res: 1.5,
        flow: true,
        show: (t) => t > tPull - 0.05,
        anim: (t) => ({ x: -1500 * (1 - EASES.out(lin(t, tPull, tPull + 0.7))) }),
        extra: (w, h) => {
          let d = "";
          for (let i = 0; i < 40; i++)
            d += `M${i * 42 + 10} ${h * 0.3}l14 20l14 -20M${i * 42 + 10} ${h * 0.6}l14 20l14 -20`;
          return `<path d="${d}" stroke="#fbf8f0" stroke-width="6" fill="none"/><rect x="${w - 70}" y="0" width="70" height="${h}" fill="#b3381f"/>`;
        },
      });
    },
  );
  onomato("BRRR !", tBrrr + 0.02, 420, 200, { size: 150, dur: 1.0, k: 2, fill: "#8fd3ff" });
  label(1010, 930, "la chair de poule", { tin: tDressent + 0.4, tout: tDis + 0.5, fs: 60 });
  label(240, 60, "La prochaine fois : comment marche un frigo ?", {
    tin: tProch + 0.2,
    fs: 52,
    rot: -1.5,
    from: [0, -90, -4],
  });
}

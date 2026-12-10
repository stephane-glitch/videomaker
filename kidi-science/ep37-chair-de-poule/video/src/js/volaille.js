/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : la basse-cour. D'où vient le nom : la peau d'une poule sans ses plumes, toute en petites bosses.
// En anglais on dit « la peau d'oie » : partout, une histoire de volaille.
// Décor F : le vrai chauffage du corps, le frisson (les muscles tremblent et fabriquent de la chaleur)… et un bon pull.
// une poule vue de côté : poule(x, y, { s, fill, nue: (t) => vrai si elle a perdu ses plumes, anim, flip })
function poule(x, y, o = {}) {
  const s = o.s ?? 1,
    k = o.flip ? -1 : 1,
    nue = o.nue || (() => false);
  const q = (dx, dy) => [x + k * dx * s, y + dy * s];
  const O = (dx, dy, rx, ry, n = 14) => oval(x + k * dx * s, y + dy * s, rx * s, ry * s, n);
  const body = (fill, bare) => {
    const sh = (t) => (bare ? nue(t) : !nue(t));
    if (!bare)
      P({
        pts: [q(90, -150), q(190, -230), q(170, -150), q(210, -120), q(120, -90)],
        smooth: true,
        fill: o.queue || "#c9722a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        show: sh,
        flow: true,
        pivot: q(100, -120),
        anim: (t) => ({ r: k * 6 * Math.sin(t * 3) }),
      });
    P({
      pts: O(0, -110, 130, 100, 20),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      show: sh,
      extra: bare
        ? (w, h) => {
            let c = "";
            for (let i = 0; i < 44; i++)
              c += `<circle cx="${w * (0.12 + 0.76 * rnd(i * 3 + 1))}" cy="${h * (0.14 + 0.72 * rnd(i * 7 + 2))}" r="${5 * s}" fill="#e0907e"/>`;
            return c;
          }
        : undefined,
    });
    P({
      pts: O(20, -110, 70, 50, 14),
      smooth: true,
      fill: bare ? "#f2b0a0" : o.aile || "#e3d6b4",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      show: sh,
      flow: true,
      pivot: q(-30, -120),
      anim: (t) => ({ r: k * (bare ? -30 + 8 * Math.sin(t * 26) : 4 * Math.sin(t * 2)) }),
    });
    P({
      pts: O(-110, -230, 52, 50, 14),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      show: sh,
    });
  };
  return group({ pivot: [x, y], flow: true, anim: o.anim }, () => {
    for (const dx of [-20, 30])
      P({
        pts: rect(x + k * dx * s - 4 * s, y - 30 * s, 8 * s, 34 * s),
        fill: "#f2812e",
        lift: 2,
        jmp: 0,
      });
    P({
      pts: [q(-130, -280), q(-110, -310), q(-90, -284), q(-74, -306), q(-64, -270)],
      smooth: true,
      fill: "#d9482f",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    body(o.fill || "#fbf8f0", false);
    body("#f2b0a0", true);
    P({ pts: [q(-156, -236), q(-200, -222), q(-156, -210)], fill: "#f2b134", lift: 5, jmp: 0 });
    P({ pts: O(-146, -196, 12, 18, 10), smooth: true, fill: "#d9482f", lift: 3, jmp: 0 });
    P({
      pts: O(-124, -242, 7, 8, 8),
      smooth: true,
      fill: INK,
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: nue(t) ? 1.6 : 1 }),
    });
    P({
      pts: O(-92, -214, 16, 10, 10),
      smooth: true,
      fill: "#f08a7a",
      alpha: 0.8,
      lift: 0,
      jmp: 0,
      show: nue,
    });
  });
}
{
  const S = set("E", [
    ["sky", 0.4],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const E0 = T("e"),
    tNom = cue("e-1", "nom"),
    tPeau = cue("e-1", "peau"),
    tPoule = cue("e-1", "poule"),
    tSans = cue("e-1", "sans"),
    tPlumes = cue("e-1", "plumes"),
    E2 = cue("e-2"),
    tAnglais = cue("e-2", "anglais"),
    tOie = cue("e-2", "d'oie"),
    tPartout = cue("e-2", "Partout"),
    tVolaille = cue("e-2", "volaille"),
    F0 = T("f");
  const GY = 860;
  const tPouf = tSans + 0.1;
  S.ones = (t) => t > tPouf - 0.3 && t < tPouf + 0.9;
  S.jump = jumpAt([[tPouf, 0.6]]);
  sfx(E0 + 0.3, "cot", 0.5);
  sfx(tPouf, "pop-gros", 0.6);
  sfx(tPouf + 0.5, "cot", 0.5);
  sfx(tAnglais, "oie", 0.5);
  sfx(tVolaille, "cot", 0.4);
  S.cam = camKeys([
    [E0, { x: 900, y: 540, z: 1.0 }],
    [tPeau, { x: 890, y: 545, z: 1.05 }, "lin"],
    [tPoule + 0.2, { x: 860, y: 640, z: 1.5 }],
    [tPouf, { x: 860, y: 640, z: 1.56 }, "lin"],
    [tPlumes + 0.5, { x: 760, y: 600, z: 1.3 }],
    [E2, { x: 770, y: 596, z: 1.34 }, "lin"],
    [tAnglais + 0.6, { x: 1300, y: 600, z: 1.3 }],
    [tPartout - 0.1, { x: 1310, y: 596, z: 1.34 }, "lin"],
    [tPartout + 0.7, { x: 960, y: 520, z: 1.0 }],
    [F0, { x: 965, y: 516, z: 1.05 }, "lin"],
  ]);
  // --- la basse-cour : ciel, soleil, grange, barrière, herbe ---
  P({
    layer: "sky",
    pts: rect(-900, -900, 3720, 2600),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    layer: "sky",
    pts: oval(1640, 170, 90, 90, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  for (let i = 0; i < 3; i++)
    cloud(0, 110 + i * 90, 200 + (i % 2) * 70, {
      layer: "sky",
      seed: i + 3,
      alpha: 0.9,
      torn: 1,
      anim: (t) => ({ x: ((t * (14 + i * 5) + i * 800) % 2700) - 300 }),
    });
  P({
    pts: rect(60, 330, 520, 480, 4, 3),
    fill: "#b3381f",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="${w * 0.3}" y="${h * 0.42}" width="${w * 0.4}" height="${h * 0.58}" fill="#7a2a1a"/><path d="M${w * 0.3} ${h * 0.42}L${w * 0.7} ${h}M${w * 0.7} ${h * 0.42}L${w * 0.3} ${h}" stroke="#fbf8f0" stroke-width="10"/>`,
  });
  P({
    pts: [
      [20, 350],
      [320, 170],
      [620, 350],
    ],
    fill: "#5d6b80",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  P({
    pts: band(-700, 2620, GY - 40, 1700, 7, 14, 120),
    fill: "#8cc56a",
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 6,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 12; i++)
    P({
      pts: rect(700 + i * 110, GY - 210, 26, 190, i, 2),
      fill: "#fbf3dc",
      stock: "fine",
      lift: 3,
      jmp: 0,
    });
  for (const yy of [GY - 170, GY - 100])
    P({ pts: rect(680, yy, 1340, 22, 3, 2), fill: "#fbf3dc", stock: "fine", lift: 4, jmp: 0 });
  // la poule blanche, qui picore
  poule(420, GY + 10, {
    s: 0.9,
    flip: true,
    anim: (t) => ({
      r: 10 * Math.max(0, Math.sin(t * 5)) * (Math.sin(t * 0.9) > 0 ? 1 : 0),
      x: 20 * Math.sin(t * 0.5),
    }),
  });
  // la poule rousse : pouf, plus de plumes !
  const nue = (t) => t > tPouf;
  poule(860, GY + 20, {
    s: 1.15,
    fill: "#c9722a",
    aile: "#a8552a",
    queue: "#7a3a1a",
    nue,
    anim: (t) => ({
      x: nue(t) ? 3 * Math.sin(t * 50) * (1 - E(t, E2, E2 + 1)) : 0,
      y: -40 * Math.max(0, wob(t, tPouf, 2.5, 4)),
      r: 2 * Math.sin(t * 1.3),
    }),
  });
  for (let i = 0; i < 16; i++)
    P({
      pts: [
        [0, -26],
        [10, 0],
        [0, 26],
        [-10, 0],
      ],
      smooth: true,
      fill: i % 3 ? "#c9722a" : "#a8552a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = lin(t, tPouf, tPouf + 1.8);
        if (u <= 0 || u >= 1) return { o: 0 };
        const a = (i / 16) * TAU,
          e = EASES.out(u);
        return {
          x: 860 + Math.cos(a) * 360 * e + 30 * Math.sin(u * 9 + i),
          y: GY - 120 + Math.sin(a) * 240 * e + 260 * u * u,
          r: u * 500 + i * 40,
          a: 1 - u * u,
        };
      },
    });
  // la carte du bras : la même peau à petites bosses
  const KX = 1130,
    KY = 360;
  const kg = {
    tin: tPlumes + 0.3,
    tout: tAnglais - 0.25,
    to: [300, 0, 10],
    from: [300, 0, 10],
    jmp: 0,
  };
  P({
    ...kg,
    pts: rect(KX - 20, KY - 20, 480, 320, 5, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 10,
    rot: 3,
    snd: "whoosh",
  });
  P({
    ...kg,
    snd: false,
    pts: rrect(KX, KY + 60, 440, 180, 80),
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 12,
    rot: 3,
    pivot: [KX + 220, KY + 140],
    extra: (w, h) => {
      let c = "";
      for (let i = 0; i < 40; i++)
        c += `<circle cx="${w * (0.08 + 0.84 * rnd(i * 3 + 5))}" cy="${h * (0.16 + 0.68 * rnd(i * 7 + 6))}" r="5" fill="#e0a878"/>`;
      return c;
    },
  });
  P({
    ...kg,
    snd: "chime",
    tin: tPlumes + 0.6,
    pts: rect(1010, 560, 100, 76, 3, 2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 13,
    over: (w, h) =>
      `<path d="M20 ${h * 0.36}H${w - 20}M20 ${h * 0.66}H${w - 20}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,
  });
  // --- l'oie anglaise, avec son chapeau melon ---
  const OX = 1420,
    OY = GY + 20;
  group(
    {
      pivot: [OX, OY],
      flow: true,
      show: (t) => t > tAnglais - 0.3,
      anim: (t) => ({
        x: 800 * (1 - EASES.out(lin(t, tAnglais - 0.3, tAnglais + 0.5))),
        r: 4 * Math.sin(t * 6) * (t < tAnglais + 0.4 ? 1 : 0.3),
        y: -8 * Math.abs(Math.sin(t * 6)) * (t < tAnglais + 0.4 ? 1 : 0.2),
      }),
    },
    () => {
      for (const dx of [-10, 40])
        P({ pts: rect(OX + dx - 5, OY - 40, 10, 44), fill: "#f2812e", lift: 2, jmp: 0 });
      P({
        pts: [
          [OX + 110, OY - 170],
          [OX + 190, OY - 220],
          [OX + 150, OY - 120],
        ],
        smooth: true,
        fill: "#e9eef4",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: oval(OX + 20, OY - 130, 130, 96, 20),
        smooth: true,
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(OX + 40, OY - 130, 74, 50, 14),
        smooth: true,
        fill: "#dfe4ec",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: curveStrip(
          [
            [OX - 70, OY - 170],
            [OX - 110, OY - 280],
            [OX - 90, OY - 380],
          ],
          44,
        ),
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(OX - 96, OY - 392, 44, 40, 14),
        smooth: true,
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: [
          [OX - 132, OY - 400],
          [OX - 196, OY - 384],
          [OX - 132, OY - 370],
        ],
        fill: "#f2812e",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [OX - 132, OY - 386],
        anim: (t) => ({
          sy: 1 + 0.6 * Math.abs(Math.sin(t * 9)) * (t > tAnglais - 0.2 && t < tOie + 0.5 ? 1 : 0),
        }),
      });
      P({ pts: oval(OX - 106, OY - 400, 6, 7, 8), smooth: true, fill: INK, lift: 0, jmp: 0 });
      P({ pts: rrect(OX - 140, OY - 440, 90, 14, 7), fill: "#2a2320", lift: 8, jmp: 0 });
      P({
        pts: [
          [OX - 124, OY - 436],
          [OX - 120, OY - 484],
          [OX - 70, OY - 484],
          [OX - 66, OY - 436],
        ],
        smooth: true,
        fill: "#2a2320",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
    },
  );
  // --- partout dans le monde : la Terre et trois oiseaux ---
  const GX = 960,
    GYY = 250;
  const tg = { tin: tPartout, tout: F0 - 0.2, to: [0, -300, 0], from: [0, -300, 0] };
  group(
    {
      pivot: [GX, GYY],
      flow: true,
      show: (t) => t > tPartout - 0.05,
      anim: (t) => ({
        y: -500 * (1 - EASES.back(lin(t, tPartout, tPartout + 0.5))) + 8 * Math.sin(t * 1.4),
      }),
    },
    () => {
      terre(GX, GYY, 130, { anim: (t) => ({ r: t * 30 }), seed: 2 });
    },
  );
  for (let i = 0; i < 3; i++)
    P({
      pts: oval(GX + (i - 1) * 290, GYY + (i === 1 ? -190 : 30), 62, 62, 20),
      smooth: true,
      fill: ["#d9486e", "#f2b134", "#2f6f8f"][i],
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: tPartout + 0.4 + i * 0.25,
      tout: F0 - 0.2,
      to: [0, -200, 20],
      from: [0, 60, -20],
      snd: "pop",
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 2 + i), y: 6 * Math.sin(t * 1.6 + i * 2) }),
      over: (w, h) =>
        `<g transform="translate(${w / 2} ${h / 2})"><ellipse cx="4" cy="8" rx="30" ry="22" fill="#fbf8f0"/><circle cx="-22" cy="-16" r="15" fill="#fbf8f0"/><path d="M-36 -18l-16 6l16 6z" fill="#f2812e"/><circle cx="-26" cy="-20" r="3" fill="#2a2320"/>${i === 0 ? '<path d="M-30 -30q6 -12 12 0q6 -10 10 2z" fill="#d9482f"/>' : i === 1 ? '<rect x="-14" y="-24" width="10" height="20" fill="#fbf8f0"/>' : '<path d="M22 0l22 -12v24z" fill="#fbf8f0"/>'}</g>`,
    });
  label(110, 930, "la peau d'une poule sans ses plumes", {
    tin: tPlumes - 0.3,
    tout: E2 + 0.1,
    fs: 54,
  });
  label(120, 930, "en anglais : la peau d'oie", { tin: tOie - 0.3, tout: tPartout - 0.1, fs: 54 });
  label(560, 930, "une histoire de volaille !", {
    tin: tVolaille - 0.1,
    tout: F0 - 0.15,
    fs: 58,
    rot: -1.5,
  });
}
{
  const S = set("F", [
    ["sky", 0.4],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const F0 = T("f"),
    tCorps = cue("f-1", "corps"),
    F2 = cue("f-2"),
    tFriss = cue("f-2", "frissonnant"),
    tMuscles = cue("f-2", "muscles"),
    tTremblent = cue("f-2", "tremblent"),
    tTravail = cue("f-2", "travail"),
    tChaleur = cue("f-2", "chaleur"),
    F3 = cue("f-3"),
    tEfficace = cue("f-3", "efficace"),
    tPull = cue("f-3", "pull"),
    Z0 = T("z");
  const KX = 640,
    KY = 600;
  const tDrop = tEfficace + 0.7;
  const warm = (t) => E(t, tDrop + 0.2, tDrop + 0.8);
  const sh = (t) => (0.35 + 0.65 * E(t, tFriss - 0.2, tFriss + 0.2)) * (1 - warm(t));
  const heat = (t) => E(t, tTravail, tChaleur + 0.6);
  S.ones = (t) => t > tDrop - 0.4 && t < tDrop + 0.7;
  S.jump = jumpAt([[tDrop + 0.2, 0.5]]);
  sfx(F0 + 0.2, "vent", 0.3);
  sfx(tChaleur, "gresille", 0.25);
  sfx(tDrop, "whoosh", 0.5);
  sfx(tDrop + 0.2, "pop", 0.6);
  S.cam = camKeys([
    [F0, { x: 900, y: 540, z: 1.0 }],
    [F2, { x: 880, y: 540, z: 1.05 }, "lin"],
    [tFriss + 0.4, { x: 680, y: 500, z: 1.4 }],
    [tMuscles, { x: 690, y: 500, z: 1.44 }, "lin"],
    [tMuscles + 0.6, { x: 1240, y: 520, z: 1.3 }],
    [tChaleur + 0.8, { x: 1250, y: 500, z: 1.38 }, "lin"],
    [F3 + 0.5, { x: 960, y: 540, z: 1.0 }],
    [tDrop, { x: 950, y: 540, z: 1.03 }, "lin"],
    [tDrop + 0.6, { x: 700, y: 520, z: 1.34 }],
    [Z0, { x: 710, y: 516, z: 1.4 }, "lin"],
  ]);
  // --- dehors, en hiver ---
  P({
    layer: "sky",
    pts: rect(-900, -900, 3720, 2600),
    fill: "#cfe0f2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  for (let i = 0; i < 4; i++)
    P({
      layer: "sky",
      pts: [
        [-300 + i * 700, 900],
        [60 + i * 700, 380 - (i % 2) * 90],
        [420 + i * 700, 900],
      ],
      smooth: true,
      fill: i % 2 ? "#9fb6d8" : "#b3c7e3",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M${w * 0.38} ${h * 0.22}L${w * 0.5} 0L${w * 0.62} ${h * 0.22}L${w * 0.54} ${h * 0.18}L${w * 0.5} ${h * 0.26}L${w * 0.45} ${h * 0.17}Z" fill="#fbfcfe"/>`,
    });
  arbre(1760, 860, { s: 0.9, jmp: 0 });
  P({
    pts: band(-700, 2620, 840, 1700, 8, 14, 130),
    fill: "#f4f8fc",
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 6,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 22; i++)
    P({
      layer: i % 3 ? "world" : "front",
      pts: oval(0, 0, 7 + (i % 3) * 3, 7 + (i % 3) * 3, 8),
      smooth: true,
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * (0.12 + (i % 5) * 0.025) + rnd(i + 40)) % 1) + 1) % 1;
        return { x: rnd(i * 3 + 41) * 2100 - 80 + 50 * Math.sin(u * 6 + i), y: -60 + 1200 * u };
      },
    });
  // --- l'enfant en tee-shirt : il grelotte ---
  const jit = (t) => 4 * Math.sin(t * 52) * sh(t);
  personnage(KX, KY, {
    s: 1.25,
    res: 2.4,
    coiffe: "boucles",
    suit: "#8fd3ff",
    hair: "#2a2320",
    skin: "#c98f62",
    skin2: "#a8703f",
    anim: (t) => ({
      x: jit(t),
      y: 3 * Math.sin(t * 1.2) + 14 * Math.max(0, wob(t, tDrop + 0.2, 2.5, 5)),
    }),
    pose: (t) => {
      const w = warm(t);
      return {
        aL: lerp(8 + 6 * Math.sin(t * 40) * sh(t), 26, w),
        aR: lerp(8 + 6 * Math.cos(t * 43) * sh(t), 26, w),
        lL: -3,
        lR: 3,
        mouth: w > 0.5 ? 0 : (t * 3) % 1 < 0.5 ? 1 : 0,
        eyes: w > 0.6 && (t * 0.5) % 1 < 0.6 ? 1 : 0,
        head: 2 * Math.sin(t * 46) * sh(t),
      };
    },
  });
  // le pull tricoté et le bonnet, qui lui tombent dessus
  const drop = (t) => -900 * (1 - EASES.in(lin(t, tDrop - 0.35, tDrop + 0.2)));
  group(
    {
      pivot: [KX, KY],
      flow: true,
      show: (t) => t > tDrop - 0.35,
      anim: (t) => ({
        y: drop(t) + 3 * Math.sin(t * 1.2) + 14 * Math.max(0, wob(t, tDrop + 0.2, 2.5, 5)),
      }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          pts: rrect(KX + d * 75 - 30, KY - 96, 60, 190, 28),
          fill: "#d9482f",
          stock: "sugar",
          lift: 7,
          jmp: 0,
          rot: d * -22,
          pivot: [KX + d * 75, KY - 80],
          extra: (w, h) => `<rect x="0" y="${h - 30}" width="${w}" height="30" fill="#b3381f"/>`,
        });
      P({
        pts: rrect(KX - 92, KY - 122, 184, 250, 50),
        fill: "#d9482f",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        extra: (w, h) => {
          let d = "";
          for (let i = 0; i < 6; i++)
            d += `M${i * 34 + 6} ${h * 0.4}l12 18l12 -18M${i * 34 + 6} ${h * 0.6}l12 18l12 -18`;
          return `<path d="${d}" stroke="#fbf8f0" stroke-width="6" fill="none"/><rect x="0" y="${h - 34}" width="${w}" height="34" fill="#b3381f"/>`;
        },
      });
      P({
        pts: [
          [KX - 84, KY - 250],
          [KX - 70, KY - 320],
          [KX, KY - 350],
          [KX + 70, KY - 320],
          [KX + 84, KY - 250],
        ],
        smooth: true,
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        extra: (w, h) => `<rect x="0" y="${h - 30}" width="${w}" height="30" fill="#2c7a55"/>`,
      });
      P({
        pts: oval(KX, KY - 362, 30, 30, 12),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 10,
        jmp: 0,
      });
    },
  );
  // --- la loupe sur le muscle du bras : il tremble très vite et chauffe ---
  const LX = 1280,
    LY = 520,
    LR = 250;
  const lo = { tin: tMuscles - 0.2, tout: F3 + 0.4, jmp: 0 };
  P({
    ...lo,
    pts: curveStrip(
      [
        [LX - LR + 10, LY + 40],
        [940, 620],
        [760, 560],
      ],
      7,
    ),
    fill: "#fbf8f0",
    lift: 2,
    snd: false,
  });
  P({
    ...lo,
    pts: oval(LX, LY, LR + 22, LR + 22, 30),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 10,
    snd: "pop",
  });
  const lb = clipbox(LX - LR, LY - LR, 2 * LR, 2 * LR, "world", true);
  P({
    ...lo,
    into: lb,
    snd: false,
    pts: rect(LX - LR, LY - LR, 2 * LR, 2 * LR),
    fill: "#f6c6b0",
    stock: "sugar",
    lift: 0,
    pad: 0,
  });
  // le muscle (rouge) : un fuseau strié, qui vibre
  P({
    ...lo,
    into: lb,
    snd: false,
    pts: [
      [LX - 230, LY],
      [LX - 110, LY - 80],
      [LX + 110, LY - 80],
      [LX + 230, LY],
      [LX + 110, LY + 80],
      [LX - 110, LY + 80],
    ],
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 4,
    flow: true,
    extra: (w, h) =>
      [0.3, 0.5, 0.7]
        .map(
          (k) =>
            `<path d="M${w * 0.06} ${h * k}Q${w / 2} ${h * (k + (k - 0.5) * 0.5)} ${w * 0.94} ${h * k}" stroke="#f08a7a" stroke-width="7" fill="none"/>`,
        )
        .join(""),
    anim: (t) => {
      const v = E(t, tTremblent - 0.2, tTremblent + 0.2);
      return {
        sx: 1 + 0.06 * Math.sin(t * 44) * v,
        sy: 1 - 0.1 * Math.sin(t * 44) * v,
        x: 5 * Math.sin(t * 61) * v,
      };
    },
  });
  // la chaleur (orange) qui s'en dégage
  for (let i = 0; i < 6; i++)
    P({
      ...lo,
      into: lb,
      snd: false,
      pts: curveStrip(
        [
          [0, 0],
          [14, -28],
          [-14, -56],
          [0, -84],
        ],
        12,
      ),
      fill: "#ff8a1f",
      lift: 5,
      flow: true,
      anim: (t) => {
        const h = heat(t);
        if (h < 0.05) return { o: 0 };
        const u = (((t * 0.7 + i * 0.17) % 1) + 1) % 1;
        return { x: LX - 190 + i * 76, y: LY - 60 - u * 150, a: h * Math.sin(u * Math.PI) };
      },
    });
  // le thermomètre du corps : il remonte
  const TX = 1700,
    TY = 250;
  P({
    pts: rrect(TX - 50, TY, 100, 440, 46),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 8,
    jmp: 0,
    tin: tTravail - 0.2,
    tout: Z0 - 0.2,
    to: [200, 0, 10],
    from: [200, 0, 10],
    snd: "pop",
    rot: 3,
  });
  const tb = clipbox(TX - 15, TY + 36, 30, 310, "world");
  const inT = (t) => t > tTravail - 0.1 && t < Z0 - 0.2;
  P({
    into: tb,
    pts: rect(TX - 15, TY + 36, 30, 310),
    fill: "#e9eef4",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: inT,
  });
  P({
    into: tb,
    pts: rect(TX - 15, TY + 36, 30, 330),
    fill: "#d9482f",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    show: inT,
    anim: (t) => ({ y: 220 - 110 * heat(t) - 60 * warm(t) + 3 * Math.sin(t * 5) }),
  });
  P({
    pts: oval(TX, TY + 376, 34, 34, 16),
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    tin: tTravail - 0.15,
    tout: Z0 - 0.2,
    to: [200, 0, 10],
    snd: false,
  });
  onomato("GLA GLA", tFriss - 0.1, 880, 180, { size: 120, dur: 1.2, k: 2, fill: "#8fd3ff" });
  label(110, 930, "les muscles tremblent : ils fabriquent de la chaleur", {
    tin: tTravail + 0.2,
    tout: F3 + 0.2,
    fs: 48,
  });
  label(560, 930, "…et un bon pull !", { tin: tDrop + 0.5, tout: Z0 - 0.15, fs: 60 });
}

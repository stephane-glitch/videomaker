/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : le chat en hiver. Ses poils se dressent, sa fourrure gonfle et emprisonne de l'air (comme une doudoune).
// Puis la carte de nos lointains ancêtres, couverts de poils : le réflexe est resté, mais il ne nous réchauffe plus.
// Décor D : la nuit, le chat qui a peur se hérisse pour paraître plus gros devant le chien.
// un chat assis, vu de côté : chat(x, y, { fluff: (t) => 0…1, peur: (t) => 0…1, fill, flip })
function chat(x, y, o = {}) {
  const fl = o.fluff || (() => 0),
    pe = o.peur || (() => 0),
    F = o.fill || "#5d6b80",
    D = o.dark || "#3a4252";
  const k = o.flip ? -1 : 1;
  const q = (dx, dy) => [x + k * dx, y + dy];
  return group(
    {
      pivot: [x, y],
      flow: true,
      anim: (t) => ({
        sy: 1 + 0.015 * Math.sin(t * 2.3) + 0.12 * pe(t),
        y: -30 * pe(t),
        ...(o.anim ? o.anim(t) : {}),
      }),
    },
    () => {
      // la queue (en panache quand il a peur)
      P({
        layer: o.layer,
        pts: curveStrip([q(110, -40), q(190, -90), q(200, -190)], 30),
        fill: D,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: q(110, -40),
        anim: (t) => ({
          r: k * (10 * Math.sin(t * 2) - 30 * pe(t)),
          sx: 1 + 0.7 * Math.max(fl(t), pe(t)),
          sy: 1 + 0.15 * pe(t),
        }),
      });
      // la fourrure hérissée : une étoile derrière le corps, qui grandit
      P({
        layer: o.layer,
        pts: starPts(x + k * 20, y - 120, 150, 112, 22, 0.1),
        fill: D,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        flow: true,
        pivot: [x + k * 20, y - 110],
        anim: (t) => {
          const u = Math.max(fl(t), pe(t));
          return { s: 0.8 + 0.42 * u + 0.02 * Math.sin(t * 20) * u, r: 3 * Math.sin(t * 1.4) };
        },
      });
      P({
        layer: o.layer,
        pts: starPts(x - k * 80, y - 250, 84, 62, 16, 0.3),
        fill: D,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        flow: true,
        pivot: [x - k * 80, y - 250],
        anim: (t) => {
          const u = Math.max(fl(t), pe(t));
          return { s: 0.78 + 0.4 * u };
        },
      });
      // le corps (le dos se voûte quand il a peur), les pattes, la tête
      P({
        layer: o.layer,
        pts: [q(-110, 0), q(-90, -190), q(20, -230), q(130, -150), q(140, 0)],
        smooth: true,
        fill: F,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [x, y],
        anim: (t) => ({ sy: 1 + 0.16 * pe(t) }),
      });
      for (const dx of [-80, -30])
        P({
          layer: o.layer,
          pts: rrect(x + k * dx - 20, y - 110, 40, 114, 18),
          fill: dx < -50 ? F : D,
          stock: "sugar",
          lift: dx < -50 ? 6 : 3,
          jmp: 0,
        });
      group(
        {
          pivot: q(-80, -230),
          flow: true,
          anim: (t) => ({ r: k * (4 * Math.sin(t * 1.3) + 8 * pe(t)), y: -28 * pe(t) }),
        },
        () => {
          for (const d of [-1, 1])
            P({
              layer: o.layer,
              pts: [q(-80 + d * 50 - 24, -290), q(-80 + d * 56, -372), q(-80 + d * 50 + 26, -292)],
              fill: F,
              stock: "sugar",
              lift: 4,
              jmp: 0,
              flow: true,
              pivot: q(-80 + d * 50, -290),
              anim: (t) => ({ r: d * (-30 * pe(t) + 5 * Math.sin(t * 3 + d)) }),
            });
          P({
            layer: o.layer,
            pts: oval(x - k * 80, y - 250, 74, 64, 18),
            smooth: true,
            fill: F,
            stock: "sugar",
            lift: 7,
            jmp: 0,
          });
          for (const d of [-1, 1])
            P({
              layer: o.layer,
              pts: oval(x - k * 80 + d * 28, y - 258, 11, 14, 10),
              smooth: true,
              fill: "#ffd84a",
              lift: 0,
              jmp: 0,
              flow: true,
              pivot: [x - k * 80 + d * 28, y - 256],
              anim: (t) => ({
                sy: pe(t) > 0.3 ? 1.5 : (t * 0.31) % 1 < 0.03 ? 0.15 : fl(t) > 0.6 ? 0.4 : 1,
                sx: pe(t) > 0.3 ? 1.4 : 1,
              }),
              extra: (w, h) =>
                `<ellipse cx="${w / 2}" cy="${h / 2}" rx="3.4" ry="${h * 0.36}" fill="#2a2320"/>`,
            });
          P({
            layer: o.layer,
            pts: [q(-88, -238), q(-72, -238), q(-80, -228)],
            fill: "#f08a9a",
            lift: 0,
            jmp: 0,
          });
          for (const d of [-1, 1])
            P({
              layer: o.layer,
              pts: rect(x - k * 80 + d * 54 - 26, y - 232, 52, 3),
              fill: "#fbf8f0",
              lift: 0,
              jmp: 0,
              rot: d * 8,
            });
        },
      );
    },
  );
}
{
  const S = set("C", [
    ["sky", 0.4],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const C0 = T("c"),
    tSert = cue("c-1", "sert"),
    C2 = cue("c-2"),
    tChat = cue("c-2", "chat"),
    tHiver = cue("c-2", "hiver"),
    tDressent = cue("c-2", "dressent"),
    tGonfle = cue("c-2", "gonfle"),
    tAir = cue("c-2", "l'air"),
    tDoud = cue("c-2", "doudoune"),
    C3 = cue("c-3"),
    tFourrure = cue("c-3", "fourrure"),
    C4 = cue("c-4"),
    tAncetres = cue("c-4", "ancêtres"),
    tPoils = cue("c-4", "poils"),
    tReflexe = cue("c-4", "réflexe"),
    tMais = cue("c-4", "mais"),
    tPlus = cue("c-4", "presque"),
    D0 = T("d");
  const fl = (t) => E(t, tDressent - 0.1, tGonfle + 0.5);
  S.ones = (t) => (t > tDressent - 0.2 && t < tGonfle + 0.7) || (t > C4 - 0.1 && t < C4 + 0.8);
  S.jump = jumpAt([[tGonfle + 0.3, 0.3]]);
  sfx(C0 + 0.2, "vent", 0.3);
  sfx(tChat - 0.2, "miaou", 0.5);
  sfx(tGonfle, "gonfle", 0.5);
  sfx(tDoud, "pop", 0.5);
  sfx(C4 + 0.2, "whoosh", 0.4);
  sfx(tAncetres + 0.3, "feu", 0.3);
  S.cam = camKeys([
    [C0, { x: 900, y: 520, z: 1.0 }],
    [tChat, { x: 880, y: 525, z: 1.05 }, "lin"],
    [tHiver + 0.2, { x: 640, y: 480, z: 1.45 }],
    [tDressent, { x: 635, y: 475, z: 1.5 }, "lin"],
    [tGonfle + 0.6, { x: 650, y: 470, z: 1.58 }, "lin"],
    [tAir + 0.3, { x: 1040, y: 500, z: 1.14 }],
    [C3, { x: 1050, y: 500, z: 1.18 }, "lin"],
    [C4 + 0.5, { x: 960, y: 540, z: 1.0 }],
    [tReflexe, { x: 965, y: 540, z: 1.04 }, "lin"],
    [tMais + 0.6, { x: 1240, y: 560, z: 1.3 }],
    [D0, { x: 1250, y: 556, z: 1.36 }, "lin"],
  ]);
  // --- le jardin sous la neige, au crépuscule ---
  P({
    layer: "sky",
    pts: rect(-900, -900, 3720, 2600),
    fill: "#b9c4e8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<defs><linearGradient id="hv" x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stop-color="#8a96cc"/><stop offset="0.7" stop-color="#e6d9ee"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#hv)"/>`,
  });
  maison(1500, 800, { s: 1.0, night: true, jmp: 0 });
  arbre(260, 820, { s: 1.0, night: true, jmp: 0 });
  P({
    pts: band(-700, 2620, 790, 1700, 8, 14, 130),
    fill: "#f4f8fc",
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 6,
    jmp: 0,
    res: 1,
  });
  // la barrière, coiffée de neige
  for (let i = 0; i < 9; i++) {
    P({
      pts: rect(330 + i * 86, 610, 50, 230, i, 2),
      fill: "#8a6a4a",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
    P({
      pts: rrect(322 + i * 86, 594, 66, 30, 14),
      fill: "#fbfcfe",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  }
  P({ pts: rect(300, 690, 800, 30, 3, 2), fill: "#7a5a3c", stock: "kraft", lift: 3, jmp: 0 });
  // la neige qui tombe
  for (let i = 0; i < 26; i++)
    P({
      layer: i % 3 ? "world" : "front",
      pts: oval(0, 0, 7 + (i % 3) * 3, 7 + (i % 3) * 3, 8),
      smooth: true,
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * (0.12 + (i % 5) * 0.025) + rnd(i)) % 1) + 1) % 1;
        return { x: rnd(i * 3 + 1) * 2100 - 80 + 50 * Math.sin(u * 6 + i), y: -60 + 1200 * u };
      },
    });
  // le chat, sur la barrière
  chat(640, 606, { fluff: fl });
  // --- la loupe : les poils dressés emprisonnent de l'air (les points bleus) ---
  const LX = 1210,
    LY = 430,
    LR = 220;
  const lo = { tin: tAir - 0.5, tout: C4 - 0.1, jmp: 0 };
  P({
    ...lo,
    pts: curveStrip(
      [
        [LX - LR + 10, LY + 40],
        [900, 470],
        [740, 460],
      ],
      7,
    ),
    fill: "#fbf8f0",
    lift: 2,
    snd: false,
  });
  P({
    ...lo,
    pts: oval(LX, LY, LR + 20, LR + 20, 30),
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
    fill: "#dfe9f7",
    lift: 0,
    pad: 0,
  });
  P({
    ...lo,
    into: lb,
    snd: false,
    pts: rect(LX - LR, LY + 110, 2 * LR, 120),
    fill: "#5d6b80",
    stock: "sugar",
    lift: 0,
    pad: 0,
  });
  for (let i = 0; i < 9; i++)
    P({
      ...lo,
      into: lb,
      snd: false,
      pts: [
        [LX - 190 + i * 46, LY + 116],
        [LX - 186 + i * 46, LY - 150 - (i % 3) * 20],
        [LX - 180 + i * 46, LY + 116],
      ],
      fill: "#3a4252",
      lift: 2,
      flow: true,
      pivot: [LX - 185 + i * 46, LY + 116],
      anim: (t) => ({ r: 3 * Math.sin(t * 2 + i) }),
    });
  for (let i = 0; i < 16; i++)
    P({
      ...lo,
      into: lb,
      snd: false,
      tin: tAir - 0.3 + i * 0.04,
      pts: oval(
        LX - 170 + (i % 8) * 46,
        LY - 60 + Math.floor(i / 8) * 90 + (i % 2) * 30,
        11,
        11,
        8,
      ),
      smooth: true,
      fill: "#8fd3ff",
      lift: 1,
      flow: true,
      anim: (t) => ({ y: 6 * Math.sin(t * 2.4 + i), x: 3 * Math.sin(t * 3.1 + i * 2) }),
    });
  // les flocons restent dehors : ils rebondissent sur le dessus de la fourrure
  for (let i = 0; i < 4; i++)
    P({
      ...lo,
      into: lb,
      snd: false,
      pts: starPts(0, 0, 13, 4, 6, 0),
      fill: "#fff",
      lift: 3,
      flow: true,
      anim: (t) => {
        const u = (((t * 0.5 + i / 4) % 1) + 1) % 1;
        return { x: LX - 150 + i * 100, y: LY - 230 + 70 * Math.sin(u * Math.PI), r: t * 60 };
      },
    });
  // la doudoune
  const DX = 1640,
    DY = 620;
  const dg = { tin: tDoud - 0.1, tout: C4 - 0.15, to: [200, 0, 10], from: [200, 0, 10], jmp: 0 };
  P({
    ...dg,
    pts: rect(DX - 150, DY - 190, 300, 400, 5, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 9,
    rot: 3,
    snd: "pop",
  });
  for (const d of [-1, 1])
    P({
      ...dg,
      snd: false,
      pts: rrect(DX + d * 96 - 30, DY - 120, 60, 220, 28),
      fill: "#e4572e",
      stock: "sugar",
      lift: 10,
      rot: d * -14,
      pivot: [DX + d * 80, DY - 110],
      extra: (w, h) =>
        [1, 2, 3, 4]
          .map((i) => `<rect x="0" y="${i * 44}" width="${w}" height="7" fill="#b3381f"/>`)
          .join(""),
    });
  P({
    ...dg,
    snd: false,
    pts: rrect(DX - 84, DY - 140, 168, 290, 40),
    fill: "#e4572e",
    stock: "sugar",
    lift: 11,
    extra: (w, h) =>
      [1, 2, 3, 4, 5]
        .map((i) => `<rect x="0" y="${i * 48}" width="${w}" height="8" fill="#b3381f"/>`)
        .join("") + `<rect x="${w / 2 - 4}" y="0" width="8" height="${h}" fill="#fbf8f0"/>`,
  });
  // --- la carte des ancêtres : il y a très longtemps → aujourd'hui ---
  const KX = 240,
    KY = 150,
    KW = 1440,
    KH = 780;
  const kg = { tin: C4 + 0.15, from: [0, 900, 4], jmp: 0 };
  const inK = (t) => t > C4 + 0.2;
  P({
    ...kg,
    pts: rect(KX - 20, KY - 20, KW + 40, KH + 40, 5, 4),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 12,
    rot: -1,
    snd: false,
  });
  const kb = clipbox(KX, KY, KW, KH, "world");
  P({
    into: kb,
    pts: rect(KX, KY, KW, KH),
    fill: "#e8c98a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: inK,
  });
  P({
    into: kb,
    pts: [
      [KX, KY + KH],
      [KX, KY + 200],
      [KX + 200, KY + 60],
      [KX + 520, KY + 40],
      [KX + 700, KY + 240],
      [KX + 700, KY + KH],
    ],
    smooth: true,
    fill: "#7a5a4a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    show: inK,
  });
  P({
    into: kb,
    pts: band(KX - 20, KX + KW + 20, KY + KH - 150, KY + KH + 40, 4, 8, 120),
    fill: "#b3894f",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    show: inK,
  });
  flammes(KX + 560, KY + KH - 150, 150, 150, { n: 3, jmp: 0, into: kb, show: inK });
  // l'ancêtre, tout poilu : quand il a froid, sa fourrure gonfle
  const afl = (t) => E(t, tPoils - 0.2, tPoils + 0.5);
  const AX = KX + 300,
    AY = KY + 440;
  P({
    into: kb,
    pts: starPts(AX, AY, 150, 118, 20, 0.2),
    fill: "#5a3a26",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    show: inK,
    pivot: [AX, AY],
    anim: (t) => ({ s: 0.86 + 0.3 * afl(t) + 0.02 * Math.sin(t * 18) * afl(t) }),
  });
  personnage(AX, AY, {
    into: kb,
    s: 1.05,
    res: 2,
    coiffe: "boucles",
    suit: "#7a4a2a",
    pants: "#7a4a2a",
    hair: "#3a2416",
    skin: "#c98f62",
    skin2: "#a8703f",
    show: inK,
    anim: (t) => ({ y: 4 * Math.sin(t * 1.3) }),
    pose: (t) => ({
      aL: 30 + 40 * afl(t),
      aR: 30 + 40 * afl(t),
      mouth: 0,
      eyes: afl(t) > 0.8 && (t * 0.6) % 1 < 0.5 ? 1 : 0,
    }),
  });
  // la flèche du temps, puis l'enfant d'aujourd'hui : trois poils, et il grelotte
  P({
    into: kb,
    pts: arrowPts(KX + 760, KY + 300, 240, 0, 40),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 5,
    jmp: 0,
    tin: tReflexe - 0.2,
    from: [-100, 0, 0],
    snd: "pop",
  });
  const MX = KX + 1180,
    MY = KY + 440;
  const sh = (t) => (t > tMais ? 1 : 0);
  personnage(MX, MY, {
    into: kb,
    s: 1.05,
    res: 2,
    coiffe: "couettes",
    suit: "#8fd3ff",
    hair: "#5a3a26",
    show: (t) => t > tReflexe + 0.2,
    anim: (t) => ({ x: 3 * Math.sin(t * 50) * sh(t), y: 4 * Math.sin(t * 1.3) }),
    pose: (t) => ({
      aL: 24 - 14 * sh(t),
      aR: 24 - 14 * sh(t),
      mouth: sh(t) ? 1 : 0,
      eyes: 0,
      head: 3 * Math.sin(t * 30) * sh(t),
    }),
  });
  for (const d of [-1, 1])
    for (let i = 0; i < 3; i++)
      P({
        into: kb,
        pts: rect(MX + d * 86 + d * i * 3 - 2, MY - 20 + i * 34, 4, 26),
        fill: "#8a5a3c",
        lift: 6,
        jmp: 0,
        rot: d * 70,
        tin: tMais + 0.2 + i * 0.08,
        snd: false,
      });
  verdict(MX + 170, MY - 200, false, { into: kb, r: 54, tin: tPlus + 0.2, jmp: 0 });
  label(120, 930, "la fourrure gonfle et garde l'air chaud", {
    tin: tGonfle + 0.2,
    tout: tDoud - 0.2,
    fs: 52,
  });
  label(120, 930, "comme une doudoune !", { tin: tDoud + 0.1, tout: C3 + 0.6, fs: 56 });
  label(330, 40, "nos très lointains ancêtres", {
    tin: tAncetres,
    tout: tReflexe - 0.2,
    fs: 56,
    rot: -1.5,
  });
  label(120, 940, "le réflexe est resté… sans la fourrure", {
    tin: tReflexe + 0.5,
    tout: D0 - 0.15,
    fs: 50,
  });
}
{
  const S = set("D", [
    ["sky", 0.4],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const D0 = T("d"),
    tPeur = cue("d-1", "peur"),
    tAussi = cue("d-1", "aussi"),
    D2 = cue("d-2"),
    tChat = cue("d-2", "chat"),
    tHerisse = cue("d-2", "hérisse"),
    tGros = cue("d-2", "gros"),
    tImpr = cue("d-2", "impressionner"),
    tEnnemi = cue("d-2", "ennemi"),
    D3 = cue("d-3"),
    tTrois = cue("d-3", "trois"),
    tPersonne = cue("d-3", "personne"),
    E0 = T("e");
  const tBouh = tPeur - 0.15;
  const pe = (t) => E(t, tHerisse - 0.15, tHerisse + 0.3) * (1 - E(t, D3 - 0.2, D3 + 0.5));
  const recul = (t) => E(t, tImpr, tEnnemi + 0.3) * (1 - E(t, D3 + 0.2, D3 + 1.0));
  S.ones = (t) =>
    (t > tBouh - 0.2 && t < tBouh + 0.6) || (t > tHerisse - 0.3 && t < tHerisse + 0.6);
  S.jump = jumpAt([
    [tBouh, 0.7],
    [tHerisse + 0.1, 0.4],
  ]);
  sfx(tBouh, "pop-gros", 0.6);
  sfx(tChat, "miaou", 0.4);
  sfx(tHerisse, "siffle-chat", 0.6);
  sfx(tImpr + 0.3, "baille-chien", 0.4);
  S.cam = camKeys([
    [D0, { x: 760, y: 540, z: 1.2 }],
    [tBouh, { x: 700, y: 520, z: 1.3 }, "lin"],
    [tAussi + 0.3, { x: 720, y: 520, z: 1.24 }, "lin"],
    [tChat, { x: 960, y: 560, z: 1.0 }],
    [tHerisse, { x: 720, y: 600, z: 1.3 }],
    [tGros + 0.3, { x: 730, y: 590, z: 1.36 }, "lin"],
    [tImpr + 0.4, { x: 1000, y: 560, z: 1.04 }],
    [D3, { x: 1010, y: 560, z: 1.08 }, "lin"],
    [D3 + 0.6, { x: 760, y: 500, z: 1.3 }],
    [E0, { x: 900, y: 520, z: 1.12 }],
  ]);
  cielEtoile("sky", { n: 50, fill: "#171d3d", glow: "#2c3672" });
  P({
    layer: "sky",
    pts: oval(1560, 170, 84, 84, 24),
    smooth: true,
    fill: "#fdf1c4",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // la ruelle : un mur de briques, le trottoir, un réverbère, une poubelle
  P({
    pts: rect(-700, 300, 3320, 560, 3, 3),
    fill: "#8a4a3c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
    extra: (w, h) => {
      let d = "";
      for (let j = 0; j < 9; j++) {
        d += `M0 ${j * 64 + 30}H${w}`;
        for (let i = 0; i < 24; i++) d += `M${i * 140 + (j % 2) * 70} ${j * 64 + 30}v64`;
      }
      return `<path d="${d}" stroke="#6e3a2e" stroke-width="5" fill="none"/>`;
    },
  });
  P({
    pts: band(-700, 2620, 850, 1700, 5, 6, 200),
    fill: "#5d6b80",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 1,
  });
  P({ pts: rect(1300, 180, 18, 680), fill: "#2a2f3b", lift: 4, jmp: 0 });
  P({
    pts: [
      [1250, 190],
      [1270, 110],
      [1348, 110],
      [1368, 190],
    ],
    fill: "#ffd84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: [
      [1180, 860],
      [1260, 200],
      [1360, 200],
      [1440, 860],
    ],
    fill: "#ffe9a0",
    alpha: 0.16,
    lift: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rrect(250, 610, 190, 250, 20),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      [1, 2, 3]
        .map((i) => `<rect x="${i * 46}" y="20" width="8" height="${h - 40}" fill="#2c7a55"/>`)
        .join(""),
  });
  P({
    pts: rrect(236, 590, 218, 34, 14),
    fill: "#2c7a55",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    pivot: [240, 606],
    anim: (t) => ({
      r:
        -24 * Math.max(0, wob(t, tBouh, 2, 3)) -
        16 * E(t, tBouh, tBouh + 0.2) * (1 - E(t, D2 - 0.2, D2 + 0.2)),
    }),
  });
  // le fantôme farceur qui sort de la poubelle : « bouh ! »
  group(
    {
      pivot: [345, 600],
      flow: true,
      show: (t) => t > tBouh - 0.05 && t < D2 + 0.3,
      anim: (t) => ({
        y:
          260 * (1 - EASES.back(lin(t, tBouh, tBouh + 0.25))) +
          300 * EASES.in(lin(t, D2 - 0.3, D2 + 0.2)),
        r: 6 * Math.sin(t * 5),
      }),
    },
    () => {
      P({
        pts: [
          [265, 600],
          [270, 420],
          [345, 360],
          [420, 420],
          [425, 600],
          [395, 570],
          [370, 600],
          [345, 570],
          [320, 600],
          [295, 570],
        ],
        smooth: true,
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      for (const d of [-1, 1])
        P({ pts: oval(345 + d * 26, 440, 11, 15, 10), smooth: true, fill: INK, lift: 0, jmp: 0 });
      P({ pts: oval(345, 490, 16, 22, 12), smooth: true, fill: INK, lift: 0, jmp: 0 });
    },
  );
  onomato("BOUH !", tBouh + 0.02, 520, 170, { size: 150, dur: 1.0, k: 1 });
  // le chat et le chien
  chat(700, 850, {
    peur: pe,
    fill: "#f2812e",
    dark: "#c9722a",
    flip: true,
    anim: (t) => ({ x: -900 * (1 - EASES.out(lin(t, D2 - 0.3, tChat + 0.2))) }),
  });
  // le contour « avant » : pour voir combien il a grossi
  P({
    pts: oval(690, 730, 150, 150, 30),
    smooth: true,
    fill: "none",
    lift: 0,
    jmp: 0,
    pad: 20,
    tin: tGros - 0.3,
    tout: tImpr + 0.4,
    snd: false,
    from: [0, 0, 0],
    free: `<ellipse cx="690" cy="730" rx="140" ry="140" fill="none" stroke="#fbf8f0" stroke-width="7" stroke-dasharray="18 14"/>`,
  });
  const GX = 1380,
    GY = 850;
  group(
    {
      pivot: [GX, GY],
      flow: true,
      anim: (t) => ({
        x: 900 * (1 - EASES.out(lin(t, tChat + 0.1, tHerisse - 0.2))) + 190 * recul(t),
        sy: 1 + 0.02 * Math.sin(t * 2.6) - 0.06 * recul(t),
        r: 4 * recul(t),
      }),
    },
    () => {
      P({
        pts: curveStrip(
          [
            [GX + 150, GY - 190],
            [GX + 210, GY - 250],
            [GX + 216, GY - 320],
          ],
          26,
        ),
        fill: "#a8703f",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [GX + 150, GY - 190],
        anim: (t) => ({ r: 14 * Math.sin(t * 8) * (1 - recul(t)) + 60 * recul(t) }),
      });
      for (const dx of [-120, -60, 70, 130])
        P({
          pts: rrect(GX + dx - 24, GY - 130, 48, 134, 20),
          fill: Math.abs(dx) > 100 ? "#bd8450" : "#a8703f",
          stock: "sugar",
          lift: Math.abs(dx) > 100 ? 6 : 3,
          jmp: 0,
        });
      P({
        pts: rrect(GX - 170, GY - 300, 350, 200, 90),
        fill: "#bd8450",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      group(
        {
          pivot: [GX - 150, GY - 280],
          flow: true,
          anim: (t) => ({
            r: -8 * recul(t) + 3 * Math.sin(t * 1.4) + 10 * E(t, D3 + 0.8, D3 + 1.2),
            y: 10 * recul(t),
          }),
        },
        () => {
          P({
            pts: [
              [GX - 130, GY - 420],
              [GX - 70, GY - 400],
              [GX - 90, GY - 300],
            ],
            smooth: true,
            fill: "#7a4a2a",
            stock: "sugar",
            lift: 4,
            jmp: 0,
            flow: true,
            pivot: [GX - 100, GY - 400],
            anim: (t) => ({ r: 30 * recul(t) }),
          });
          P({
            pts: oval(GX - 200, GY - 340, 100, 90, 20),
            smooth: true,
            fill: "#bd8450",
            stock: "sugar",
            lift: 7,
            jmp: 0,
          });
          P({
            pts: rrect(GX - 350, GY - 340, 170, 90, 40),
            fill: "#f0d9b5",
            stock: "sugar",
            lift: 6,
            jmp: 0,
          });
          P({
            pts: oval(GX - 340, GY - 320, 22, 18, 10),
            smooth: true,
            fill: INK,
            lift: 2,
            jmp: 0,
          });
          P({
            pts: oval(GX - 220, GY - 372, 12, 15, 10),
            smooth: true,
            fill: INK,
            lift: 0,
            jmp: 0,
            flow: true,
            pivot: [GX - 220, GY - 370],
            anim: (t) => ({ s: recul(t) > 0.3 ? 1.5 : 1, sy: (t * 0.29) % 1 < 0.03 ? 0.15 : 1 }),
          });
          P({
            pts: curveStrip(
              [
                [GX - 330, GY - 262],
                [GX - 280, GY - 250],
                [GX - 230, GY - 262],
              ],
              7,
            ),
            fill: INK,
            lift: 0,
            jmp: 0,
            flow: true,
            anim: (t) => ({ sy: recul(t) > 0.3 ? -1 : 1 }),
          });
        },
      );
    },
  );
  // « avec mes trois poils » : la carte du bras de Zoé, ses trois poils dressés… le chien n'est pas impressionné
  const BX = 420,
    BY = 300;
  const bg = { tin: D3 + 0.2, tout: E0 - 0.2, to: [-300, 0, -10], from: [-300, 0, -10], jmp: 0 };
  P({
    ...bg,
    pts: rect(BX - 20, BY - 20, 560, 330, 5, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 10,
    rot: -3,
    snd: "whoosh",
  });
  P({
    ...bg,
    snd: false,
    pts: rect(BX, BY, 520, 290),
    fill: "#8fd3ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    rot: -3,
    pivot: [BX + 260, BY + 145],
  });
  P({
    ...bg,
    snd: false,
    pts: rrect(BX + 10, BY + 150, 500, 110, 50),
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 12,
    rot: -3,
    pivot: [BX + 260, BY + 145],
  });
  for (let i = 0; i < 3; i++)
    P({
      ...bg,
      snd: i ? false : "tic",
      tin: tTrois + i * 0.12,
      pts: [
        [BX + 180 + i * 80 - 4, BY + 156],
        [BX + 180 + i * 80, BY + 60],
        [BX + 180 + i * 80 + 4, BY + 156],
      ],
      fill: "#8a5a3c",
      lift: 13,
      flow: true,
      pivot: [BX + 180 + i * 80, BY + 156],
      anim: (t) => ({ r: -3 + 8 * Math.sin(t * 20 + i) * (t < tPersonne ? 1 : 0.2) }),
    });
  label(120, 930, "plus gros = plus impressionnant", { tin: tGros, tout: D3 - 0.1, fs: 54 });
}

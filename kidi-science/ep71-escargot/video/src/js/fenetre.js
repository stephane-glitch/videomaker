/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor F : la chambre et sa fenêtre ; l'escargot grimpe sur la vitre (accroche et fin) =====
{
  const S = set(
    "F",
    [
      ["world", 1],
      ["front", 1.25, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const WX = 560,
    WY = 70,
    WW = 1000,
    WH = 800,
    SOL = 1010, // le plancher
    tEsc = cue("a-1", "escargot"),
    tVitre = cue("a-1", "vitre"),
    tMais = cue("a-1", "Mais"),
    tPattes = cue("a-1", "pattes"),
    tComment = cue("a-1", "Comment"),
    tAvance = cue("a-1", "avance"),
    G0 = T("g"),
    Z0 = T("z"),
    tMaint = cue("z-1", "maintenant"),
    tOu = cue("z-1", "où"),
    tVers = cue("z-2", "Vers"),
    tSalades = cue("z-2", "salades"),
    tQuelques = cue("z-2", "quelques"),
    tSauver = cue("z-2", "sauver"),
    tQ2 = cue("z-3", "Quelques"),
    tVitesse = cue("z-3", "vitesse"),
    tTemps = cue("z-3", "temps"),
    tGouter = cue("z-3", "goûter"),
    END = SCHED.total,
    fin = (t) => t > Z0 - 1;
  // ----- le mur de la chambre : papier peint à pois, plinthe, plancher -----
  P({
    pts: rect(-900, -900, 3700, 2700),
    fill: "#f1d7a8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".5"/>`,
  });
  lueur(1060, 420, 1500, 900, "#fff6dc", { a: 0.55 });
  P({
    pts: rect(-900, SOL - 70, 3700, 80, 2, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-900, SOL, 3700, 900),
    fill: "#b98a52",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  // ----- dehors : le ciel de pluie, les arbres, la haie, la pelouse, le potager -----
  P({ pts: rect(WX, WY, WW, WH), fill: "#c3d6e2", stock: "coton", lift: 0, pad: 0, jmp: 0 });
  const box = clipbox(WX, WY, WW, WH);
  const IN = { into: box, jmp: 0 };
  // les nuages gris
  for (const [x, y, w, c] of [
    [WX + 160, WY + 90, 300, "#aebfcc"],
    [WX + 620, WY + 150, 380, "#b6c7d3"],
    [WX + 900, WY + 60, 260, "#a8bac8"],
  ])
    P({
      ...IN,
      pts: blob(x, y, w / 2, 62, 14, x, 0.2),
      smooth: true,
      fill: c,
      stock: "coton",
      lift: 0,
      flow: true,
      anim: (t) => ({ x: -6 * t }),
    });
  // les arbres du fond et la haie
  for (const [x, r, c] of [
    [WX + 120, 150, "#5d8a4a"],
    [WX + 420, 120, "#6b9a52"],
    [WX + 880, 170, "#557f44"],
  ])
    P({
      ...IN,
      pts: blob(x, WY + 400, r, r * 0.9, 14, x, 0.14),
      smooth: true,
      fill: c,
      stock: "roche",
      lift: 0,
    });
  P({
    ...IN,
    pts: band(WX - 40, WX + WW + 40, WY + 450, WY + 640, 3, 16, 90),
    fill: "#4f7f3f",
    stock: "roche",
    lift: 1,
  });
  // la pelouse, puis la terre du potager
  P({
    ...IN,
    pts: rect(WX - 20, WY + 560, WW + 40, 300),
    fill: "#8fbf62",
    stock: "roche",
    lift: 1,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".25"/>`,
  });
  P({
    ...IN,
    pts: band(WX - 20, WX + WW + 20, WY + 690, WY + 900, 8, 8, 120),
    fill: "#8a6238",
    stock: "roche",
    lift: 1,
  });
  // les salades : elles tremblent quand l'escargot fait demi-tour
  const tremble = (t) => E(t, tSalades - 0.1, tSalades + 0.2) * (1 - E(t, tQ2, tQ2 + 0.6));
  for (let i = 0; i < 5; i++)
    for (const v of [0, 1])
      salade(WX + 110 + i * 195, WY + 790 + (i % 2) * 14, {
        ...IN,
        s: 0.82,
        seed: i * 3,
        visage: v ? "o" : "sourire",
        show: (t) => (tremble(t) > 0.5 ? 1 : 0) === v,
        anim: (t) => ({
          x: 5 * Math.sin(t * 38 + i) * tremble(t),
          s: 1 + 0.1 * wob(t, tSalades + i * 0.05, 5, 7),
        }),
      });
  pluie(WX, WY, WW, WH, 26, { into: box });
  // ----- l'escargot sur la vitre, vu par-dessous : il monte lentement ; à la fin, il fait demi-tour vers les salades -----
  const EX = WX + 745,
    EY0 = WY + 470,
    demi = (t) => E(t, tVers - 0.3, tSalades + 0.5),
    monte = (t) => 5 * Math.min(t, G0 + 3) + (t > Z0 - 1 ? 60 : 0),
    descend = (t) => (t > tSalades ? 9 * (t - tSalades) * E(t, tSalades, tSalades + 1) : 0);
  // sa trace de bave sur la vitre
  P({
    ...IN,
    pts: rrect(EX - 34, WY + 300, 68, 560, 30, 3),
    fill: BAVE,
    alpha: 0.6,
    stock: "none",
    lift: 0,
    pivot: [EX, WY + 860],
    flow: true,
    anim: (t) => ({ sy: (860 - (470 - monte(t) + 170)) / 560 }),
    extra: (w, h) =>
      Array.from(
        { length: 8 },
        (_, k) =>
          `<ellipse cx="${w * 0.36}" cy="${h * (0.08 + k * 0.12)}" rx="7" ry="26" fill="#fff" opacity=".8"/>`,
      ).join(""),
  });
  dessous(EX, EY0, 0.86, {
    into: box,
    anim: (t) => ({
      y: -monte(t) + descend(t),
      r: 3 * Math.sin(t * 1.1) + 180 * demi(t),
    }),
  });
  // les gouttes sur la vitre, et deux reflets en biais
  for (let i = 0; i < 16; i++)
    P({
      ...IN,
      pts: gouttePts(
        WX + 40 + rnd(i * 3 + 1) * (WW - 80),
        WY + 40 + rnd(i * 7 + 2) * (WH - 80),
        7 + (i % 3) * 3,
      ),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.55,
      stock: "none",
      lift: 0,
      flow: true,
      anim: (t) => ({ y: i % 4 === 0 ? 30 * modulo(t * 0.3 + rnd(i), 1) ** 2 * 6 : 0 }),
    });
  for (const [dx, w] of [
    [120, 70],
    [230, 26],
  ])
    P({
      ...IN,
      pts: [
        [WX + dx + 260, WY - 20],
        [WX + dx + 260 + w, WY - 20],
        [WX + dx + w - 160, WY + WH + 20],
        [WX + dx - 160, WY + WH + 20],
      ],
      fill: "#ffffff",
      alpha: 0.13,
      stock: "none",
      lift: 0,
    });
  // ----- le cadre de la fenêtre, le montant du milieu, le rebord -----
  for (const [x, y, w, h] of [
    [WX - 46, WY - 46, WW + 92, 56],
    [WX - 46, WY - 46, 56, WH + 92],
    [WX + WW - 10, WY - 46, 56, WH + 92],
    [WX + WW / 2 - 13, WY, 26, WH],
  ])
    P({ pts: rect(x, y, w, h, 3, 2), fill: "#fbf8f0", stock: "sugar", lift: 6, jmp: 0 });
  P({
    pts: rect(WX - 90, WY + WH - 6, WW + 180, 60, 3, 2),
    fill: "#f4ecd8",
    stock: "sugar",
    lift: 9,
    jmp: 0,
  });
  P({
    pts: rect(WX - 70, WY + WH + 54, WW + 140, 26, 5, 2),
    fill: "#d9c9a6",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  // la tringle et les rideaux, retenus par une embrasse
  P({
    pts: rrect(WX - 330, WY - 104, WW + 660, 22, 11, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 7,
    jmp: 0,
  });
  for (const e of [-1, 1]) {
    const cx = WX + WW / 2 + e * (WW / 2 + 150);
    P({
      pts: [
        [cx - e * 120, WY - 96],
        [cx + e * 130, WY - 96],
        [cx + e * 150, WY + 380],
        [cx + e * 60, WY + 470],
        [cx + e * 150, WY + 560],
        [cx + e * 160, WY + WH + 110],
        [cx - e * 30, WY + WH + 110],
        [cx - e * 10, WY + 560],
        [cx + e * 20, WY + 470],
        [cx - e * 60, WY + 380],
      ],
      smooth: true,
      fill: "#d9503f",
      stock: "coton",
      lift: 8,
      jmp: 0,
      flow: true,
      pivot: [cx, WY - 96],
      anim: (t) => ({ r: 0.5 * Math.sin(t * 0.9 + e) }),
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".55"/>`,
    });
    P({
      pts: rrect(cx - 34 + e * 40, WY + 448, 68, 44, 18, 3),
      fill: "#f2b134",
      stock: "sugar",
      lift: 9,
      jmp: 0,
    });
  }
  // ----- à gauche : une étagère, des livres, le dessin de Zoé -----
  P({
    pts: rect(40, 300, 330, 28, 3, 2),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  [
    ["#3d7fb8", 46, 190],
    ["#e0a23a", 38, 160],
    ["#5f9a4c", 52, 210],
    ["#c7503f", 34, 174],
    ["#7a5aa0", 44, 150],
  ].reduce((x, [c, w, h], i) => {
    P({
      pts: rect(x, 300 - h, w, h, i, 2),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      rot: i === 4 ? 9 : 0,
      pivot: [x, 300],
      extra: (W, H) =>
        `<rect y="${H * 0.16}" width="${W}" height="${H * 0.08}" fill="#fff" opacity=".6"/>`,
    });
    return x + w + 6;
  }, 64);
  P({
    pts: rect(70, 420, 250, 300, 4, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    rot: -3,
    over: (w, h) =>
      // le dessin de Zoé : un escargot au crayon de couleur
      `<circle cx="${w * 0.44}" cy="${h * 0.46}" r="${w * 0.24}" fill="none" stroke="#c8763a" stroke-width="9"/><path d="M${w * 0.44} ${h * 0.46}m-8 0a16 16 0 1 1 22 8a34 34 0 1 1 -48 -14" fill="none" stroke="#c8763a" stroke-width="7" stroke-linecap="round"/><path d="M${w * 0.14} ${h * 0.7}q${w * 0.3} ${h * 0.05} ${w * 0.62} ${-h * 0.02}q${w * 0.1} ${-h * 0.03} ${w * 0.1} ${-h * 0.2}" fill="none" stroke="#d9a23a" stroke-width="12" stroke-linecap="round"/><path d="M${w * 0.84} ${h * 0.48}l${w * 0.02} ${-h * 0.14}M${w * 0.9} ${h * 0.5}l${w * 0.07} ${-h * 0.12}" stroke="#d9a23a" stroke-width="6" stroke-linecap="round"/><path d="M${w * 0.1} ${h * 0.8}H${w * 0.9}" stroke="#5f9a4c" stroke-width="8" stroke-linecap="round"/>`,
  });
  tape(195, 418, 4);
  // ----- à droite : un cactus sur le rebord, un cadre -----
  P({
    pts: [
      [WX + WW - 130, WY + WH - 4],
      [WX + WW - 30, WY + WH - 4],
      [WX + WW - 44, WY + WH - 84],
      [WX + WW - 116, WY + WH - 84],
    ],
    fill: "#c96a3c",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: oval(WX + WW - 80, WY + WH - 150, 34, 72, 16),
    smooth: true,
    fill: "#5f9a4c",
    stock: "roche",
    lift: 5,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".4"/>`,
  });
  P({
    pts: oval(WX + WW - 80, WY + WH - 226, 12, 12, 8),
    smooth: true,
    fill: "#e86a8a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  // ----- le nounours, debout sur son tabouret : de dos quand il regarde la vitre, de face quand il se tourne vers nous -----
  const NX = 420,
    NY = SOL - 150;
  P({
    pts: rrect(NX - 150, NY - 6, 300, 44, 16, 3),
    fill: "#3d7fb8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  for (const e of [-1, 1])
    P({
      pts: rect(NX + e * 100 - 14, NY + 30, 28, 130, 2, 2),
      fill: "#2f6396",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      rot: e * 4,
    });
  const deDos = (t) => (t < tMais + 0.1 ? true : fin(t) ? t < tQ2 - 0.2 && t > Z0 - 1 : false);
  nounours(NX, NY, {
    s: 2,
    dos: true,
    show: (t) => deDos(t),
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [tEsc - 0.25, 14],
            [tEsc + 0.05, 128, "back"],
            [tVitre + 0.4, 124],
            [Z0, 14],
            [tOu - 0.2, 14],
            [tOu, 120, "back"],
          ])
        : 14,
    anim: (t) => ({
      y: -22 * Math.abs(wob(t, tEsc - 0.1, 3.4, 5)) - 16 * Math.abs(wob(t, tSalades, 4, 6)),
      r: 3 * Math.sin(t * 1.3),
    }),
  });
  nounours(NX, NY, {
    s: 2,
    show: (t) => !deDos(t),
    peur: (t) => t > tPattes - 0.15 && t < tComment + 0.9,
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [tPattes, 20],
            [tPattes + 0.2, 150, "back"],
            [tComment, 150],
            [tComment + 0.3, 40],
            [tTemps - 0.3, 20],
          ])
        : t > tTemps - 0.25
          ? -mange(t)
          : kf(t, [
              [tPattes, 20],
              [tPattes + 0.2, 150, "back"],
              [tComment, 150],
              [tComment + 0.3, 14],
            ]),
    anim: (t) => ({
      r: 6 * wob(t, tMais + 0.1, 2.5, 5) + 2 * Math.sin(t * 1.4),
      y:
        -14 * Math.abs(wob(t, tQ2 - 0.2, 3, 5)) +
        5 * Math.sin(t * 9) * E(t, tGouter + 0.4, tGouter + 0.7),
    }),
  });
  // la souris, sur le rebord : elle sursaute, puis elle fait la circulation
  const SX = WX + 300,
    SY = WY + WH - 2;
  souris(SX, SY, {
    s: 0.8,
    bras: (t, d) =>
      d < 0
        ? 14 + 10 * Math.sin(t * 2) + 130 * E(t, tSalades, tSalades + 0.2)
        : 14 +
          126 * E(t, tPattes, tPattes + 0.2) * (1 - E(t, G0 - 0.4, G0)) +
          130 * E(t, tSalades, tSalades + 0.2),
    peur: (t) => (t > tPattes - 0.1 && t < G0) || t > tSalades - 0.1,
    anim: (t) => ({
      y: -26 * Math.abs(Math.sin((t - tSalades) * 7)) * (t > tSalades && t < tQ2 ? 1 : 0),
      x:
        230 * E(t, tQuelques, tQuelques + 0.6) +
        50 *
          Math.sin((t - tQuelques) * 6) *
          E(t, tQuelques, tQuelques + 0.4) *
          (1 - E(t, tSauver - 0.3, tSauver)),
    }),
    more: (q, b) => {
      // son panneau « STOP », brandi vers l'escargot
      group(
        {
          pivot: q(40, -120),
          flow: true,
          show: (t) => t > tSauver,
          anim: (t) => ({
            r:
              14 * Math.sin((t - tSauver) * 9) * Math.exp(-(t - tSauver) * 0.5) +
              6 * Math.sin(t * 6),
            s: E(t, tSauver, tSauver + 0.25),
          }),
        },
        () => {
          P({ ...b, pts: rect(...q(34, -260), 12, 150), fill: "#8a5a2c", stock: "kraft", lift: 3 });
          P({
            ...b,
            pts: starPts(...q(40, -290), 62, 57, 8, Math.PI / 8),
            fill: "#d9482f",
            stock: "sugar",
            lift: 5,
            over: (w, h) =>
              `<text x="${w / 2}" y="${h / 2 + 12}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="36" fill="#fff">STOP</text>`,
          });
        },
      );
    },
  });
  // le goûter du nounours : une tartine qu'il porte à la bouche (trois formes : entière, une bouchée, deux bouchées)
  const mange = (t) =>
    kf(t, [
      [tTemps - 0.2, 0],
      [tTemps + 0.2, 60, "back"],
      [tGouter + 0.4, 60],
      [tGouter + 0.7, 118],
      [tGouter + 1.1, 118],
      [tGouter + 1.4, 64],
      [tGouter + 2.0, 64],
      [tGouter + 2.3, 118],
      [tGouter + 2.7, 118],
      [tGouter + 3.0, 64],
    ]);
  group(
    {
      pivot: [NX - 112, NY - 236],
      flow: true,
      show: (t) => t > tTemps - 0.2,
      anim: (t) => ({ r: -mange(t) }),
    },
    () =>
      [0, 1, 2].forEach((k) =>
        P({
          pts: rrect(NX - 176, NY - 110, 104, 84, 24, 3),
          fill: "#d9a25a",
          stock: "kraft",
          lift: 8,
          jmp: 0,
          show: (t) => (t < tGouter + 0.9 ? 0 : t < tGouter + 2.5 ? 1 : 2) === k,
          extra: (w, h) =>
            `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="#f6e3b4"/><path d="M${w * 0.2} ${h * 0.5}Q${w * 0.3} ${h * 0.2} ${w * 0.52} ${h * 0.3}T${w * 0.8} ${h * 0.5}Q${w * 0.76} ${h * 0.8} ${w * 0.5} ${h * 0.72}T${w * 0.2} ${h * 0.5}Z" fill="#c0392b"/>` +
            (k > 0 ? `<circle cx="${w - 4}" cy="${h * 0.2}" r="30" fill="#f1d7a8"/>` : "") +
            (k > 1 ? `<circle cx="${w - 10}" cy="${h * 0.72}" r="32" fill="#f1d7a8"/>` : ""),
        }),
      ),
  );
  sfx(0.15, "glisse", 0.26);
  sfx(tEsc - 0.1, "pop", 0.3);
  sfx(tSalades, "boing", 0.34);
  sfx(tSauver, "pop", 0.34);
  for (const k of [0.85, 2.45]) sfx(tGouter + k, "craque", 0.3);
  pointInt(EX + 250, WY + 170, { tin: tPattes + 0.1, tout: G0 - 0.15 });
  pointInt(EX + 250, WY + 150, { tin: tMaint - 0.2, tout: tVers - 0.1 });
  S.cam = camKeys([
    [0, { x: EX - 20, y: 470, z: 2.05 }],
    [tVitre, { x: EX - 30, y: 450, z: 2.12 }, "lin"],
    [tMais - 0.1, { x: EX - 60, y: 450, z: 2.0 }, "lin"],
    [tPattes + 0.25, { x: 970, y: 520, z: 1.06 }, "io"],
    [G0 + 0.3, { x: 990, y: 520, z: 1.12 }, "lin"],
    [Z0 - 0.3, { x: 1000, y: 500, z: 1.16 }, "hold"],
    [tMaint, { x: 1010, y: 500, z: 1.2 }, "lin"],
    [tVers - 0.2, { x: EX - 40, y: 440, z: 1.7 }, "io"],
    [tSalades + 0.5, { x: EX - 40, y: 640, z: 1.36 }, "io"],
    [tQuelques + 0.4, { x: EX - 90, y: 660, z: 1.42 }, "lin"],
    [tQ2 + 0.3, { x: 700, y: 560, z: 1.34 }, "io"],
    [tGouter, { x: 680, y: 560, z: 1.4 }, "lin"],
    [tGouter + 0.9, { x: 960, y: 530, z: 1.04 }, "io"],
    [END, { x: 985, y: 525, z: 1.1 }, "lin"],
  ]);
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor Y : compter les neurones, un par seconde, sans jamais dormir. Le nounours coche des bâtons sur un rouleau
//       sans fin ; par la fenêtre, les jours et les nuits défilent ; sa barbe pousse ; le compteur d'années grimpe à 2 700. =====
{
  const S = set(
    "Y",
    [
      ["world", 1],
      ["front", 1.25, 3],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const Y0 = COUPE.COMPTE,
    Y1 = COUPE.RELIE,
    tComptais = cue("f-3", "comptais"),
    tSeconde = cue("f-3", "seconde"),
    tDormir = cue("f-3", "dormir"),
    tFaudrait = cue("f-3", "faudrait"),
    tMille = cue("f-3", "mille"),
    tAns = cue("f-3", "ans", 1), // (le premier « ans » est dans « sans »)
    SOL = 880,
    TABLE = 640,
    NX = 820,
    // le temps s'emballe : les années comptées (0 → 2 700, de plus en plus vite)
    annees = (t) => 2700 * EASES.in(lin(t, tSeconde, tAns - 0.15)),
    vieux = (t) => lin(annees(t), 0, 2700); // 0 → 1 : la barbe, les toiles d'araignée
  // ---------- la pièce ----------
  P({
    pts: rect(-500, -400, 3000, 1400),
    fill: "#e9d9c0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".3"/>`,
  });
  P({
    pts: rect(-500, SOL, 3000, 600),
    fill: "#b98a52",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  P({
    pts: rect(-500, SOL - 56, 3000, 62, 2, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // ---------- la fenêtre : le soleil et la lune tournent de plus en plus vite ----------
  const WX = 1300,
    WY = 90,
    fb = fenetre(WX, WY, 520, 440, { sky: "#8fc7ea" });
  // la roue du temps : un disque moitié jour, moitié nuit, avec le soleil et la lune ; elle tourne derrière la fenêtre
  const tour = (t) => 360 * 14 * EASES.in(lin(t, tSeconde - 0.5, Y1 + 0.5));
  group({ pivot: [WX + 260, WY + 520], flow: true, anim: (t) => ({ r: tour(t) }) }, () => {
    P({
      into: fb,
      pts: oval(WX + 260, WY + 520, 620, 620, 30),
      smooth: true,
      fill: "#16204a",
      stock: "none",
      lift: 0,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h / 2}" fill="#8fc7ea"/>`,
    });
    P({
      into: fb,
      pts: oval(WX + 260, WY + 150, 70, 70, 20),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 0,
      jmp: 0,
    });
    P({
      into: fb,
      pts: oval(WX + 260, WY + 890, 60, 60, 20),
      smooth: true,
      fill: "#fbf3cf",
      stock: "sugar",
      lift: 0,
      jmp: 0,
    });
    for (let k = 0; k < 7; k++)
      P({
        into: fb,
        pts: starPts(WX + 60 + k * 66, WY + 760 + 80 * rnd(k), 10, 4, 4, 0.3),
        fill: "#fff6c8",
        stock: "none",
        lift: 0,
        jmp: 0,
      });
  });
  // ---------- le calendrier au mur : ses pages s'envolent ----------
  P({ pts: rect(420, 150, 250, 300, 3, 3), fill: "#c7503f", stock: "sugar", lift: 5, jmp: 0 });
  P({
    pts: rect(436, 210, 218, 226, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 20 },
        (_, k) =>
          `<rect x="${18 + (k % 5) * 38}" y="${30 + Math.floor(k / 5) * 46}" width="26" height="30" rx="5" fill="#e6dcc8"/>`,
      ).join(""),
  });
  for (let k = 0; k < 10; k++) {
    const t0 = tSeconde + 0.2 + k * 0.52 - k * k * 0.018;
    P({
      pts: rect(436, 210, 218, 226, k, 2),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.9,
      anim: (t) => {
        const u = lin(t, t0, t0 + 0.9);
        return {
          x: 560 * u,
          y: -120 * Math.sin(Math.PI * u) + 500 * u * u,
          r: 300 * u,
          s: 1 - 0.3 * u,
        };
      },
      over: (w, h) =>
        Array.from(
          { length: 20 },
          (_, i) =>
            `<rect x="${18 + (i % 5) * 38}" y="${30 + Math.floor(i / 5) * 46}" width="26" height="30" rx="5" fill="#e6dcc8"/>`,
        ).join(""),
    });
    if (k % 2 === 0) sfx(t0, "glisse", 0.12);
  }
  // ---------- le bureau, le tabouret ----------
  P({
    pts: rrect(NX - 60, SOL - 150, 120, 30, 10, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(NX + d * 40 - 9, SOL - 124, 18, 126, 2, 2),
      fill: "#6f4520",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  // ---------- le nounours : il coche, il coche… les yeux grands ouverts ----------
  const coche = (t) => Math.abs(Math.sin(t * (6 + 16 * vieux(t))));
  nounours(NX, SOL - 146, {
    s: 1.7,
    visage: (t) => (t < tDormir - 0.3 ? 0 : 1),
    bras: (t, d) => (d > 0 ? 70 + 26 * coche(t) : 24),
    anim: (t) => ({ r: 2 * Math.sin(t * 3), y: 2 * Math.sin(t * 6) }),
  });
  // sa barbe blanche : elle pousse jusqu'au sol (quatre longueurs de rechange)
  [0.12, 0.4, 0.7, 1].forEach((L, k) =>
    P({
      pts: [
        [NX - 52, SOL - 400],
        [NX + 52, SOL - 400],
        [NX + 60 + 20 * L, SOL - 400 + 300 * L],
        [NX + 20, SOL - 400 + 400 * L],
        [NX - 10, SOL - 400 + 370 * L],
        [NX - 60 - 20 * L, SOL - 400 + 300 * L],
      ],
      smooth: true,
      fill: "#fbf8f0",
      stock: "coton",
      lift: 8,
      jmp: 0,
      flow: true,
      show: (t) => {
        const v = vieux(t);
        return v > 0.03 && (v < 0.2 ? 0 : v < 0.5 ? 1 : v < 0.8 ? 2 : 3) === k;
      },
      anim: (t) => ({ r: 2 * Math.sin(t * 3) }),
      extra: (w, h) =>
        Array.from(
          { length: 6 },
          (_, i) =>
            `<path d="M${w * (0.2 + i * 0.12)} ${h * 0.1}q${w * 0.04} ${h * 0.4} ${-w * 0.02} ${h * 0.8}" stroke="#d9d4c6" stroke-width="5" fill="none"/>`,
        ).join(""),
    }),
  );
  // ---------- la table et le rouleau de papier couvert de bâtons, qui se déroule jusque par terre ----------
  P({
    pts: rrect(NX + 90, TABLE, 620, 36, 10, 3),
    fill: "#a8683a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  for (const x of [NX + 120, NX + 660])
    P({
      pts: rect(x - 14, TABLE + 30, 28, SOL - TABLE - 28, 2, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  const batons = (w, h, n) =>
    Array.from({ length: n }, (_, k) => {
      const x = 16 + (k % 9) * ((w - 32) / 9),
        y = 14 + Math.floor(k / 9) * 44;
      return k % 5 === 4
        ? `<path d="M${f1(x - 4 * ((w - 32) / 9))} ${y + 26}L${f1(x)} ${y + 6}" stroke="${ROUGE}" stroke-width="4" stroke-linecap="round"/>`
        : `<path d="M${f1(x)} ${y}v30" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    }).join("");
  P({
    pts: rect(NX + 150, TABLE - 14, 330, 18, 3, 1),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  // la partie qui pend et s'allonge
  P({
    pts: rect(NX + 440, TABLE - 10, 250, 900, 3, 1),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    pivot: [NX + 565, TABLE - 10],
    flow: true,
    anim: (t) => ({ sy: 0.12 + 0.45 * lin(t, Y0, Y1 + 0.5) + 0.02 * Math.sin(t * 6) }),
    over: (w, h) => batons(w, h, 170),
  });
  // le tas de papier qui s'empile par terre
  for (let k = 0; k < 5; k++)
    P({
      pts: rrect(NX + 400 + 30 * (k % 2), SOL - 30 - k * 26, 330, 40, 18, 3),
      fill: k % 2 ? "#f4efe2" : "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      tin: tDormir + k * 0.55,
      from: [0, -60, 0],
      snd: false,
    });
  // le crayon dans sa patte
  P({
    pts: rect(NX + 196, TABLE - 120, 16, 110, 3, 1),
    fill: "#f2b134",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    pivot: [NX + 204, TABLE - 10],
    flow: true,
    anim: (t) => ({ r: 14 - 26 * coche(t), y: -6 * coche(t) }),
    over: (w, h) => `<path d="M0 ${h}L${w / 2} ${h + 16}L${w} ${h}Z" fill="${INK}"/>`,
  });
  for (let k = 0; k < 14; k++) sfx(tComptais + 0.1 + k * 0.42 - k * k * 0.008, "tic", 0.16);
  // la bougie sur la table : elle fond
  P({
    pts: rect(NX + 620, TABLE - 150, 40, 150, 3, 2),
    fill: "#fff3d0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [NX + 640, TABLE],
    flow: true,
    anim: (t) => ({ sy: 1 - 0.75 * vieux(t) }),
  });
  P({
    pts: gouttePts(NX + 640, TABLE - 166, 15),
    fill: "#ff9a3a",
    stock: "none",
    lift: 3,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 112 * vieux(t), s: 1 + 0.15 * Math.sin(t * 13) }),
  });
  lueur(NX + 640, TABLE - 150, 300, 260, "#ffcf8a", {
    a: 0.6,
    flow: true,
    anim: (t) => ({ y: 112 * vieux(t), s: 1 + 0.06 * Math.sin(t * 11) }),
  });
  // les toiles d'araignée, dans les coins
  for (const [x, y, d] of [
    [300, 60, 1],
    [1980, 60, -1],
  ])
    P({
      pts: [
        [x, y],
        [x + d * 300, y],
        [x, y + 300],
      ],
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      show: (t) => vieux(t) > 0.45,
      free: `<g stroke="#fbf8f0" stroke-width="4" fill="none" opacity=".85">${[0.25, 0.5, 0.75, 1].map((u) => `<path d="M${x + d * 300 * u} ${y}Q${x + d * 150 * u} ${y + 150 * u} ${x} ${y + 300 * u}"/>`).join("")}<path d="M${x} ${y}L${x + d * 300} ${y}M${x} ${y}L${x + d * 210} ${y + 210}M${x} ${y}L${x} ${y + 300}"/></g>`,
    });
  // ---------- le compteur d'années, fixe à l'écran ----------
  P({
    layer: "hud",
    pts: rrect(160, 110, 620, 190, 34, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: tSeconde - 0.1,
    tout: Y1 - 0.05,
    from: [-90, 0, -6],
    over: (w, h) =>
      `<text x="${w * 0.83}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="#fff6e0">ans</text>`,
  });
  compteur(196, 136, 4, annees, {
    layer: "hud",
    w: 84,
    h: 138,
    fill: "#fff6e0",
    jmp: 0,
    pad: false,
    g: { tin: tSeconde - 0.05, tout: Y1 - 0.05, res: 1 },
  });
  sfx(tSeconde, "compteur", 0.2);
  sfx(tAns - 0.15, "chime", 0.3);
  // premier plan flou
  P({
    layer: "front",
    pts: rrect(-400, 900, 520, 360, 40, 4),
    fill: "#6f4520",
    stock: "kraft",
    lift: 0,
    jmp: 0,
  });
  S.cam = camKeys([
    [Y0 - 0.3, { x: 1040, y: 560, z: 1.3 }],
    [tSeconde, { x: 1060, y: 560, z: 1.36 }, "lin"],
    [tDormir, { x: 740, y: 520, z: 1.7 }, "io"],
    [tFaudrait, { x: 750, y: 520, z: 1.76 }, "lin"],
    [tMille, { x: 1100, y: 540, z: 1.0 }, "io"],
    [Y1 + 0.3, { x: 1110, y: 540, z: 1.06 }, "lin"],
  ]);
  S.jump = jumpAt([[tAns - 0.12, 0.4]]);
  S.ones = (t) => t > tDormir && t < Y1 + 0.5;
}

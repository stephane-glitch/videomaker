/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor B : l'expérience. 1) la cuisine : le saladier d'eau glacée, le sac de beurre  2) le saladier de près : une patte nue, une patte dans le beurre =====
{
  const S = set(
    "B",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    B0 = C.BEURRE,
    FIN = C.NEIGE,
    TY = 780, // le dessus de la table
    NXb = 420,
    X2 = 3200,
    tSaladier = cue("m-3", "saladier"),
    tGlacee = cue("m-3", "glacée"),
    tNue = cue("m-3", "nue"),
    tSac = cue("m-3", "sac"),
    tBeurre = cue("m-3", "beurre"),
    tNue2 = cue("m-4", "nue"),
    tAie = cue("m-4", "aïe"),
    tPique = cue("m-4", "pique"),
    tRien = cue("m-4", "rien"),
    tChaud = cue("m-4", "chaud"),
    tBeurre2 = cue("m-4", "beurre"),
    tArrete = cue("m-5", "arrête"),
    tFroid = cue("m-5", "froid");
  // ---------- 1) la cuisine ----------
  P({
    pts: rect(-900, -900, 3400, 2900),
    fill: "#f6e9c8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/>`,
  });
  // la fenêtre : il neige dehors
  fenetre(1240, 90, 460, 400, {
    inside: (box, x, y, w, h) => {
      P({ into: box, pts: rect(x, y, w, h), fill: "#cfe3f2", stock: "none", lift: 0, jmp: 0 });
      for (let i = 0; i < 9; i++)
        P({
          into: box,
          pts: oval(0, 0, 8, 8, 8),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 0,
          jmp: 0,
          flow: true,
          anim: (t) => {
            const u = modulo(t * 0.25 + i / 9, 1);
            return {
              x: x + rnd(i * 3 + 1) * w + 20 * Math.sin(t * 2 + i),
              y: y - 10 + (h + 20) * u,
            };
          },
        });
    },
  });
  // une étagère et ses bocaux
  P({ pts: rect(140, 250, 560, 26, 2, 2), fill: "#b98a58", stock: "board", lift: 4, jmp: 0 });
  [
    [200, "#e0473a", 110],
    [330, "#7fb56a", 90],
    [450, "#f2b134", 120],
    [580, "#7fb6d6", 84],
  ].forEach(([x, fill, h]) =>
    P({
      pts: rrect(x - 40, 250 - h, 80, h, 14, 3),
      fill,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      over: (w, hh) => `<rect width="${w}" height="16" fill="#fbf8f0"/>`,
    }),
  );
  // le nounours, assis derrière la table
  const aie = (t) => t > tAie - 0.1 && t < C.AUTRE + 0.1;
  nounours(NXb, TY + 40, {
    s: 2,
    bras: (t, d) =>
      d < 0
        ? 20 +
          110 * E(t, tNue - 0.4, tNue - 0.1) * (1 - E(t, tSac - 0.3, tSac)) +
          14 * Math.sin(t * 9) * (t > tNue - 0.2 && t < tSac - 0.3 ? 1 : 0)
        : 20 + 110 * E(t, tSac - 0.1, tSac + 0.2) + (aie(t) ? 40 * Math.sin(t * 30) : 0),
    peur: (t) => aie(t),
    anim: (t) => ({
      y: -20 * wob(t, B0 + 0.3, 4, 6),
      x: aie(t) ? 9 * Math.sin(t * 44) : 0,
      r: 3 * Math.sin(t * 2.2),
    }),
  });
  // la table
  P({
    pts: rect(-900, TY, 3400, 60, 3, 2),
    fill: "#c99a66",
    stock: "board",
    lift: 6,
    jmp: 0,
    res: 0.7,
  });
  P({
    pts: rect(-900, TY + 56, 3400, 900),
    fill: "#a97a48",
    stock: "board",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // le saladier (verre) et son eau
  const bol = (x, y, w, h) => [
    [x - w / 2, y - h],
    [x + w / 2, y - h],
    [x + w * 0.44, y - h * 0.4],
    [x + w * 0.3, y],
    [x - w * 0.3, y],
    [x - w * 0.44, y - h * 0.4],
  ];
  const SX = 1020;
  P({
    pts: bol(SX, TY, 560, 300),
    smooth: true,
    fill: "#d9f0f8",
    stock: "none",
    lift: 3,
    jmp: 0,
    alpha: 0.75,
  });
  P({
    pts: bol(SX, TY - 8, 520, 250),
    smooth: true,
    fill: "#7cc4e6",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.85,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.3}" cy="${h * 0.2}" rx="${w * 0.16}" ry="${h * 0.06}" fill="#fff" opacity=".6"/>`,
  });
  // les glaçons tombent dans l'eau
  for (let i = 0; i < 6; i++) {
    const tc = tGlacee - 0.4 + i * 0.13,
      x = SX - 190 + i * 76,
      dy = [0, 16, -6, 20, 4, 14][i];
    glacon(0, 0, 54 + (i % 3) * 8, {
      lift: 4,
      show: (t) => t > tc - 0.5,
      anim: (t) => {
        const u = E(t, tc - 0.5, tc);
        return {
          x,
          y:
            lerp(-200, TY - 240 + dy, u * u) +
            8 * Math.sin(t * 3 + i) * (u >= 1 ? 1 : 0) -
            30 * wob(t, tc, 5, 7),
          r: 200 * (1 - u) + 10 * Math.sin(t * 2 + i),
        };
      },
    });
    eclabousse(tc, x, TY - 250, 3, { fill: "#7cc4e6", r: 9, v: 360, seed: i });
  }
  sfx(tGlacee - 0.3, "glacons", 0.4);
  sfx(tGlacee - 0.2, "plouf", 0.3);
  // la souris apporte le sac de beurre
  const vient = (t) => E(t, tSac - 0.7, tSac - 0.1);
  souris(1640, TY + 6, {
    s: 0.9,
    bras: (t, d) => 60 + 10 * Math.sin(t * 5),
    anim: (t) => ({
      x: 600 * (1 - vient(t)),
      y: -14 * Math.abs(Math.sin(t * 9)) * (vient(t) < 1 && vient(t) > 0 ? 1 : 0),
    }),
  });
  const sac = (x, y, k, o = {}) =>
    P({
      pts: rrect(x - 110 * k, y - 250 * k, 220 * k, 250 * k, 30 * k, 4),
      fill: "#ffe38a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      ...o,
      over: (w, h) =>
        `<rect x="6" y="${h * 0.1}" width="${w - 12}" height="${7 * k}" fill="#4a8fd0"/><rect x="${6}" y="6" width="${w - 12}" height="${h - 12}" rx="${24 * k}" fill="none" stroke="#fff" stroke-width="${6 * k}" opacity=".8"/><ellipse cx="${w * 0.3}" cy="${h * 0.34}" rx="${w * 0.1}" ry="${h * 0.1}" fill="#fff" opacity=".45"/>` +
        (o.nom
          ? `<text x="${w / 2}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${44 * k}" fill="#b07a10">BEURRE</text>`
          : ""),
    });
  sac(1460, TY, 0.8, {
    nom: true,
    flow: true,
    pivot: [1460, TY],
    anim: (t) => ({
      x: 600 * (1 - vient(t)),
      r: 6 * wob(t, tSac - 0.1, 4, 5),
      s: 1 + 0.2 * wob(t, tBeurre, 4, 6),
    }),
  });
  sfx(tSac - 0.1, "pop", 0.3);
  onomato("AÏE !", tAie, 1040, 170, { size: 130 });
  // ---------- 2) le saladier de près ----------
  P({
    pts: rect(X2 - 600, -900, 3200, 2900),
    fill: "#f6e9c8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/>`,
  });
  const T2 = 990,
    WY = 470, // la surface de l'eau
    LX = X2 + 700,
    RX = X2 + 1240;
  P({
    pts: rect(X2 - 600, T2, 3200, 700, 3, 2),
    fill: "#c99a66",
    stock: "board",
    lift: 6,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: bol(X2 + 960, T2, 1400, 660),
    smooth: true,
    fill: "#d9f0f8",
    stock: "none",
    lift: 3,
    jmp: 0,
    alpha: 0.7,
  });
  // les deux pattes du nounours, qui descendent d'en haut
  const plonge = (t) => E(t, tNue2 - 0.35, tNue2 + 0.05),
    sort = (t) => E(t, C.AUTRE - 0.1, C.AUTRE + 0.3),
    gele = (t) => E(t, tNue2 + 0.2, tAie + 0.3) * (1 - E(t, tRien, tChaud));
  const patte = (x, fill, o = {}) =>
    P({
      pts: rrect(x - 84, -900, 168, 1200, 80, 6),
      fill,
      stock: "kraft",
      lift: 5,
      jmp: 0,
      flow: true,
      ...o,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h - 96}" rx="46" ry="54" fill="#e9c99a" opacity="${o.coussin ?? 1}"/>`,
    });
  const yL = (t) => 60 + 580 * plonge(t) - 540 * sort(t),
    dxL = (t) =>
      (9 * Math.sin(t * 46) * gele(t) +
        12 * Math.sin(t * 30) * sort(t) * (1 - E(t, tRien, tChaud))) |
      0,
    yR = (t) => 60 + 580 * E(t, tNue2 - 0.15, tNue2 + 0.25);
  patte(LX, "#b9814a", { anim: (t) => ({ y: yL(t), x: dxL(t) }) });
  // la patte nue devient toute bleue
  patte(LX, "#7fa3d8", {
    coussin: 0.3,
    lift: 0,
    show: (t) => gele(t) > 0.01,
    anim: (t) => ({ y: yL(t), x: dxL(t), a: 0.75 * gele(t) }),
  });
  // l'autre patte, dans son sac de beurre : le haut du sac reste hors de l'eau
  const grandSac = (alpha, o = {}) =>
    P({
      pts: rrect(RX - 160, -390, 320, 728, 50, 5),
      fill: "#ffe38a",
      stock: alpha < 1 ? "none" : "sugar",
      lift: alpha < 1 ? 0 : 3,
      jmp: 0,
      flow: true,
      alpha,
      anim: (t) => ({ y: yR(t) }),
      ...o,
    });
  grandSac(1, {
    over: (w, h) =>
      `<rect x="8" y="${h * 0.06}" width="${w - 16}" height="12" fill="#4a8fd0"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="42" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/>`,
  });
  patte(RX, "#b9814a", { anim: (t) => ({ y: yR(t) }) });
  grandSac(0.6, {
    pts: rrect(RX - 150, -310, 300, 640, 44, 5),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.42}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#b07a10">BEURRE</text>`,
  });
  // bien au chaud : une lueur dans le beurre
  lueur(RX, 0, 260, 260, "#ff9a4a", {
    a: 0.8,
    flow: true,
    show: (t) => t > tChaud - 0.3,
    anim: (t) => ({
      y: yR(t) + 60,
      a: E(t, tChaud - 0.3, tChaud + 0.3) * (0.8 + 0.2 * Math.sin(t * 5)),
    }),
  });
  // l'eau glacée, par-dessus les pattes
  P({
    pts: bol(X2 + 960, T2 - 16, 1320, 520),
    smooth: true,
    fill: "#7cc4e6",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.6,
  });
  P({
    pts: rect(X2 + 310, WY - 6, 1300, 14),
    fill: "#ffffff",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.7,
  });
  for (let i = 0; i < 7; i++) {
    const x = X2 + 380 + i * 196 + (i > 1 ? 60 : 0) + (i > 4 ? 40 : 0);
    if (Math.abs(x - LX) < 130 || Math.abs(x - RX) < 190) continue;
    glacon(x, WY + 10, 100 + (i % 3) * 14, {
      lift: 4,
      anim: (t) => ({
        y: 10 * Math.sin(t * 2.4 + i) - 26 * wob(t, tNue2, 4, 5),
        r: 8 * Math.sin(t * 1.7 + i * 2),
      }),
    });
  }
  bubbles(X2 + 420, 560, 1080, 380, 10, { fill: "#dff3fb" });
  eclabousse(tNue2 - 0.05, LX, WY, 7, { fill: "#7cc4e6", r: 13, v: 520, seed: 2 });
  eclabousse(tNue2 + 0.12, RX, WY, 7, { fill: "#7cc4e6", r: 13, v: 520, seed: 5 });
  sfx(tNue2 - 0.05, "plouf", 0.45);
  // ça pique : des éclairs de froid autour de la patte nue
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI * 0.1 + (i / 5) * Math.PI * 1.2,
      r0 = 150;
    P({
      pts: starPts(LX + r0 * Math.cos(a), 760 + 0.8 * r0 * Math.sin(a), 30, 12, 4, i * 20),
      fill: "#ffffff",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      pivot: [LX + r0 * Math.cos(a), 760 + 0.8 * r0 * Math.sin(a)],
      show: (t) => t > tNue2 + 0.2 && t < C.AUTRE + 0.2,
      anim: (t) => ({
        s:
          E(t, tNue2 + 0.2 + i * 0.08, tNue2 + 0.4 + i * 0.08) *
          (0.7 + 0.4 * Math.abs(Math.sin(t * 9 + i))),
        r: 40 * Math.sin(t * 5 + i),
      }),
    });
  }
  // la graisse arrête le froid : les flèches bleues butent sur le sac
  [
    [-1, 620],
    [-1, 800],
    [1, 620],
    [1, 800],
  ].forEach(([e, y], i) =>
    P({
      pts: arrowPts(0, 0, 150, e < 0 ? 0 : 180, 30),
      fill: "#2c6fc0",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t > tArrete - 0.5,
      anim: (t) => {
        const u = modulo((t - tArrete) * 1.3 + i * 0.25, 1),
          go = Math.min(1, u * 1.6),
          back = E(u, 0.62, 1);
        return {
          x: RX + e * (500 - 190 * go + 60 * Math.sin(Math.PI * back)),
          y,
          a: E(t, tArrete - 0.5, tArrete - 0.2) * (1 - 0.6 * back),
          sx: 1 - 0.25 * Math.sin(Math.PI * E(u, 0.55, 0.8)),
        };
      },
    }),
  );
  sfx(tArrete, "pop", 0.3);
  label(120, 100, "LA GRAISSE ARRÊTE LE FROID", { tin: tArrete - 0.2, tout: FIN - 0.1 });
  S.cam = camKeys([
    [B0 - 0.1, { x: 960, y: 560, z: 1.0 }],
    [tSaladier - 0.2, { x: 960, y: 556, z: 1.04 }, "lin"],
    [tSaladier + 0.4, { x: 1020, y: 600, z: 1.5 }, "io"],
    [tGlacee + 0.5, { x: 1020, y: 596, z: 1.56 }, "lin"],
    [tNue - 0.2, { x: 520, y: 480, z: 1.45 }, "io"],
    [tSac - 0.5, { x: 520, y: 476, z: 1.5 }, "lin"],
    [tSac + 0.1, { x: 1470, y: 640, z: 1.6 }, "io"],
    [C.PATTES - 0.02, { x: 1470, y: 636, z: 1.68 }, "lin"],
    [C.PATTES, { x: X2 + 960, y: 520, z: 1.0 }, "hold"],
    [tNue2, { x: X2 + 950, y: 520, z: 1.04 }, "lin"],
    [tNue2 + 0.4, { x: LX + 60, y: 640, z: 1.45 }, "io"],
    [C.AIE - 0.02, { x: LX + 60, y: 640, z: 1.5 }, "lin"],
    [C.AIE, { x: NXb + 20, y: 400, z: 1.9 }, "hold"],
    [C.AUTRE - 0.02, { x: NXb + 20, y: 396, z: 2.0 }, "lin"],
    [C.AUTRE, { x: RX - 120, y: 560, z: 1.2 }, "hold"],
    [tRien, { x: RX - 110, y: 560, z: 1.24 }, "lin"],
    [tChaud, { x: RX - 20, y: 660, z: 1.6 }, "io"],
    [tArrete - 0.5, { x: RX - 20, y: 660, z: 1.66 }, "lin"],
    [tArrete, { x: RX - 60, y: 640, z: 1.2 }, "io"],
    [FIN + 0.3, { x: RX - 60, y: 636, z: 1.26 }, "lin"],
  ]);
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : dans la jungle. 1) la légende (le caméléon à carreaux n'existe pas) ; 2) vert ou brun, il est déjà bien caché ;
//           3) il change de couleur pour parler : le duel sur la branche, puis le perdant qui s'assombrit.
// la jungle : fond de feuilles, grosse branche (à la hauteur by), tronc à droite
function jungle(by, o = {}) {
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: o.fond || "#1f5a3a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  [
    [200, 250, 520],
    [1000, 160, 600],
    [1750, 300, 520],
    [500, 950, 560],
    [1500, 1000, 600],
  ].forEach(([x, y, r], i) =>
    P({
      layer: "board",
      pts: blob(x, y, r, r * 0.6, 12, i + 3, 0.2),
      smooth: true,
      fill: o.clair || "#2a7048",
      alpha: 0.8,
      lift: 0,
      jmp: 0,
      res: 1,
    }),
  );
  [-80, 420, 980, 1500, 2000].forEach((x, i) =>
    feuillage(x, 1250, 4, { layer: "board", s: 1.5, seed: i * 5, fills: o.feuilles }),
  );
  [150, 700, 1250, 1820].forEach((x, i) =>
    feuillage(x, -220, 3, {
      layer: "board",
      s: 1.5,
      seed: i * 7 + 2,
      ouvert: -34,
      fills: o.feuilles,
    }),
  );
  // le tronc et la branche
  P({
    pts: rect(1290, -500, 380, 2080, 3, 2),
    fill: o.tronc || "#8a5f35",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 12 },
        (_, k) =>
          `<path d="M${30 + ((k * 97) % (w - 60))} ${k * 170}q14 60 0 130" stroke="#6d4a2a" stroke-width="7" fill="none" opacity=".6"/>`,
      ).join(""),
  });
  P({
    pts: strip(
      [
        [-700, by + 54],
        [300, by + 30],
        [960, by + 26],
        [1500, by + 34],
        [2620, by + 60],
      ],
      76,
      60,
    ),
    fill: o.branche || "#7a5230",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    res: 1,
  });
}
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const B0 = T("b"),
    L0 = cue("b-1", "caméléon") - 0.25,
    tCopie = cue("b-1", "copie"),
    tLegende = cue("b-1", "légende"),
    J0 = cue("b-1", "Vert") - 0.4,
    tVert = cue("b-1", "Vert"),
    tBrun = cue("b-1", "brun"),
    tCache = cue("b-1", "caché"),
    B2 = cue("b-2") - 0.25,
    tParler = cue("b-2", "parler"),
    tCalme = cue("b-2", "Calme"),
    tRival = cue("b-2", "rival"),
    tEnerve = cue("b-2", "s'énerve"),
    tAllume = cue("b-2", "s'allume"),
    tJaune = cue("b-2", "jaune"),
    tOrange = cue("b-2", "orange"),
    tRouge = cue("b-2", "rouge"),
    tArbre = cue("b-2", "arbre"),
    B3 = cue("b-3") - 0.25,
    tPerdant = cue("b-3", "perdant"),
    B4 = cue("b-4") - 0.25,
    tSombre = cue("b-4", "s'assombrit"),
    tTerne = cue("b-4", "terne"),
    tGagne = cue("b-4", "gagné"),
    C0 = T("c");
  const BY = 700,
    RX = 640, // celui qui habite l'arbre
    VX = 1480, // le rival (le brun, devant son tronc)
    X2 = 5000;
  const ouvert = (t) =>
      E(t, tVert - 0.35, tVert) * (1 - E(t, tCache - 0.1, tCache + 0.25)) +
      E(t, B2 + 0.2, B2 + 0.6), // les feuilles s'écartent
    vx = (t) =>
      lerp(VX, 1230, EASES.io(lin(t, tRival - 0.4, tEnerve))) +
      760 * EASES.in(lin(t, tTerne, tGagne + 0.6)),
    colere = (t) => E(t, tEnerve - 0.1, tEnerve + 0.2) * (1 - E(t, tGagne - 0.6, tGagne + 0.2));
  sfx(B0 + 0.2, "vent", 0.12);
  sfx(tCopie, "pop", 0.45);
  sfx(tLegende, "zap", 0.25);
  sfx(tVert - 0.3, "souffle", 0.25);
  sfx(tBrun, "pop", 0.4);
  sfx(tRival - 0.3, "tic", 0.4);
  sfx(tJaune, "chime", 0.3);
  sfx(tOrange, "chime", 0.35);
  sfx(tRouge, "chime", 0.4);
  sfx(tArbre, "pop-gros", 0.4);
  sfx(tSombre, "souffle", 0.3);
  const coup = jumpAt([[tArbre, 0.4]]),
    cam = camKeys([
      [B0, { x: 1450, y: 520, z: 1.15 }, "hold"],
      [L0, { x: 900, y: 540, z: 1.1 }, "lin"],
      // la légende
      [L0 + 0.01, { x: X2, y: 540, z: 1.0 }, "hold"],
      [J0, { x: X2, y: 536, z: 1.08 }, "lin"],
      // la jungle
      [J0 + 0.01, { x: 960, y: 540, z: 1.0 }, "hold"],
      [tVert + 0.1, { x: 720, y: 520, z: 1.5 }],
      [tBrun - 0.25, { x: 740, y: 520, z: 1.55 }, "lin"],
      [tBrun + 0.25, { x: 1400, y: 520, z: 1.5 }],
      [tCache - 0.2, { x: 1390, y: 520, z: 1.55 }, "lin"],
      [tCache + 0.4, { x: 960, y: 540, z: 1.0 }],
      [B2, { x: 960, y: 540, z: 1.04 }, "lin"],
      [tCalme, { x: 720, y: 510, z: 1.7 }],
      [tRival - 0.6, { x: 730, y: 510, z: 1.76 }, "lin"],
      [tRival + 0.3, { x: 960, y: 520, z: 1.15 }],
      [tAllume - 0.2, { x: 950, y: 520, z: 1.2 }, "lin"],
      [tAllume + 0.4, { x: 780, y: 510, z: 1.6 }],
      [tRouge + 0.6, { x: 790, y: 510, z: 1.7 }, "lin"],
      [tArbre - 0.1, { x: 960, y: 520, z: 1.1 }],
      [B3, { x: 960, y: 520, z: 1.14 }, "lin"],
      [tPerdant, { x: 1240, y: 510, z: 1.6 }],
      [tTerne, { x: 1260, y: 510, z: 1.66 }, "lin"],
      [tGagne - 0.6, { x: 1050, y: 520, z: 1.15 }],
      [C0, { x: 900, y: 520, z: 1.25 }, "lin"],
    ]);
  S.cam = (t) => {
    const c = cam(t);
    return { x: c.x, y: c.y - 24 * coup(t), z: c.z };
  };
  // ===== la jungle =====
  jungle(BY);
  // le rival : brun devant son tronc ; quand il perd, il s'assombrit
  cameleon(VX, BY - 4, {
    s: 0.92,
    teintes: [
      BRUN,
      {
        ...JAUNE,
        a: (t) =>
          0.85 * E(t, tAllume + 0.3, tJaune + 0.3) * (1 - E(t, tSombre - 0.3, tSombre + 0.2)),
      },
      { ...SOMBRE, a: (t) => E(t, tSombre - 0.2, tSombre + 0.5) },
    ],
    look: (t) => [8 + 3 * Math.sin(t * 2), 2 * Math.sin(t * 1.3)],
    anim: (t) => ({
      x: vx(t) - VX,
      sx: t > tTerne + 0.15 ? 1 : -1,
      y:
        -8 * Math.abs(Math.sin(t * 9)) * (t > tRival - 0.4 && t < tEnerve ? 1 : 0) -
        40 * Math.max(0, wob(t, tBrun, 3, 5)),
      sy: 1 - 0.14 * E(t, tSombre, tTerne),
      r: 3 * Math.sin(t * 20) * colere(t) * (t < tSombre ? 1 : 0),
    }),
  });
  [0, 1, 2].forEach((k) =>
    P({
      pts: starPts(VX - 60 + k * 90, BY - 300 + (k % 2) * 60, 30, 10, 4, 0),
      fill: "#ffd84a",
      lift: 3,
      jmp: 0,
      tin: tBrun + k * 0.07,
      tout: tBrun + 0.8,
      from: [0, 0, 40],
      snd: false,
    }),
  );
  // l'habitant de l'arbre : vert, puis jaune, orange, rouge quand il s'énerve
  cameleon(RX, BY - 4, {
    s: 1.0,
    teintes: [
      VERT,
      { ...JAUNE, a: (t) => E(t, tJaune - 0.15, tJaune + 0.05) * (1 - E(t, tGagne - 0.3, C0)) },
      {
        ...ORANGE,
        a: (t) => E(t, tOrange - 0.15, tOrange + 0.05) * (1 - E(t, tGagne - 0.5, tGagne + 0.3)),
      },
      { ...ROUGE, a: (t) => E(t, tRouge - 0.15, tRouge + 0.05) * (1 - E(t, tTerne, tGagne)) },
    ],
    look: (t) => [
      10 * E(t, tRival - 0.5, tRival) + 6 * Math.sin(t * 1.4) * (1 - E(t, tRival - 0.5, tRival)),
      4 * Math.cos(t * 1.1),
    ],
    anim: (t) => ({
      s:
        1 +
        0.14 * colere(t) +
        0.05 * Math.max(0, wob(t, tJaune, 4, 6), wob(t, tOrange, 4, 6), wob(t, tRouge, 4, 6)),
      r: 2.5 * Math.sin(t * 24) * colere(t),
      y: -30 * Math.abs(Math.sin(Math.PI * lin(t, tArbre - 0.3, tArbre))),
      x: 14 * E(t, tAllume, tRouge),
    }),
  });
  // les éclairs de colère entre les deux
  [0, 1, 2].forEach((k) =>
    P({
      pts: eclairPts(940 + k * 30, BY - 330 + k * 20, 960 + k * 30, BY - 210 + k * 20, {
        w: 20,
        n: 4,
        zig: 0.4,
      }).pts,
      fill: "#ffd84a",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => colere(t) > 0.5 && t < tSombre && Math.floor(t * 8 + k) % 3 === 0,
    }),
  );
  // les feuilles qui le cachent (devant), et qui s'écartent
  [-1, 1].forEach((d) =>
    group(
      {
        pivot: [RX + d * 330, BY + 330],
        flow: true,
        anim: (t) => ({
          y: 520 * ouvert(t),
          x: d * 120 * ouvert(t),
          r: d * 24 * ouvert(t) + 2 * Math.sin(t * 1.4 + d),
        }),
      },
      () => {
        feuillage(RX + d * 150, BY + 300, 4, {
          layer: "front",
          s: 2.1,
          seed: d + 9,
          ouvert: 22,
          vent: 0.4,
        });
      },
    ),
  );
  feuillage(1900, BY + 330, 4, { layer: "front", s: 1.7, seed: 23 });
  // ===== la légende : le caméléon à carreaux, le caméléon rose =====
  P({
    layer: "board",
    pts: rect(X2 - 1500, -500, 3000, 2080),
    fill: "#f3e3c0",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(X2 - 800, 620, 640, 300, 3, 3),
    fill: "#d9482f",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 8 },
        (_, k) =>
          `<rect x="${k * 84 + 20}" y="0" width="26" height="${h}" fill="#2e7d4f" opacity=".8"/><rect x="${k * 84 + 58}" y="0" width="8" height="${h}" fill="#fbf8f0" opacity=".9"/>`,
      ).join("") +
      Array.from(
        { length: 4 },
        (_, k) =>
          `<rect x="0" y="${k * 84 + 30}" width="${w}" height="26" fill="#2e7d4f" opacity=".7"/><rect x="0" y="${k * 84 + 68}" width="${w}" height="8" fill="#fbf8f0" opacity=".9"/>`,
      ).join(""),
  });
  P({ pts: rrect(X2 + 160, 620, 640, 300, 60), fill: "#f08aa8", stock: "sugar", lift: 3, jmp: 0 });
  cameleon(X2 - 500, 640, {
    s: 0.9,
    teintes: [{ fill: "#d9482f", dark: "#2e7d4f", clair: "#fbf8f0" }],
    look: (t) => [8 * Math.sin(t * 2), 4],
    show: (t) => t > tCopie - 0.25,
    anim: (t) => ({ s: EASES.back(lin(t, tCopie - 0.25, tCopie + 0.1)), r: 3 * Math.sin(t * 2.2) }),
  });
  cameleon(X2 + 460, 640, {
    s: 0.9,
    teintes: [{ fill: "#f08aa8", dark: "#d9486e" }],
    look: (t) => [8 * Math.sin(t * 2 + 1), 4],
    show: (t) => t > tCopie + 0.1,
    anim: (t) => ({
      s: EASES.back(lin(t, tCopie + 0.1, tCopie + 0.45)),
      r: 3 * Math.sin(t * 2.2 + 1),
    }),
  });
  verdict(X2 - 300, 400, false, { r: 90, tin: tLegende - 0.1, lift: 9 });
  verdict(X2 + 660, 400, false, { r: 90, tin: tLegende + 0.1, lift: 9 });
  letters("LÉGENDE !", X2 - 370, 130, { size: 110, tin: tLegende - 0.2, snd: false, jmp: 0 });
  label(110, 930, "il change de couleur… pour parler", { tin: tParler - 0.3, tout: tRival - 0.3 });
  label(110, 930, "couleurs vives : « c'est mon arbre ! »", { tin: tArbre - 1.0, tout: B3 + 1.6 });
  label(110, 930, "couleurs ternes : « tu as gagné »", { tin: tTerne, tout: C0 - 0.15 });
}

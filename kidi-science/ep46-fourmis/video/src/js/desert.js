/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : le désert, vu de dessus. Le parfum s'évapore ; la fourmi du désert regarde le soleil et compte ses pas :
//           à l'aller elle zigzague, au retour elle file tout droit vers sa maison.
// Décor S : l'expérience des échasses. Deux fourmis comptent le même nombre de pas : celle qui a des échasses fait de
//           plus grands pas… et dépasse sa maison.
const ROUSSE = "#8a3320",
  SABLE = "#f0d49a";
// le sable : des rides de dunes, quelques cailloux
function sable(seed = 0) {
  P({
    layer: "board",
    pts: rect(-700, -500, 3400, 2100),
    fill: SABLE,
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 12 },
        (_, k) =>
          `<path d="M0 ${k * 180 + 60 + seed * 9}q${w / 8} -50 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0" stroke="#e0bf80" stroke-width="10" fill="none" opacity=".8"/>`,
      ).join(""),
  });
  for (let i = 0; i < 9; i++)
    P({
      layer: "board",
      pts: blob(
        rnd(i * 7 + seed + 2) * 1920,
        rnd(i * 11 + seed + 3) * 1080,
        16 + rnd(i) * 18,
        12 + rnd(i + 2) * 12,
        7,
        i,
        0.2,
      ),
      smooth: true,
      fill: i % 3 ? "#c9a878" : "#b89868",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
}
{
  const S = set("D", [
    ["board", 1],
    ["world", 1],
  ]);
  const D0 = T("d"),
    tDesert = cue("d-1", "désert"),
    tChaleur = cue("d-1", "chaleur"),
    tEnvoler = cue("d-1", "s'envoler"),
    D2 = cue("d-2") - 0.25,
    tLes = cue("d-2", "Les"),
    tAstuce = cue("d-2", "astuce"),
    tRegardent = cue("d-2", "regardent"),
    tSoleil = cue("d-2", "soleil"),
    tComptent = cue("d-2", "comptent"),
    tPas = cue("d-2", "pas"),
    S0 = cue("d-3") - 0.25;
  const NID = [330, 780],
    GR = [1480, 430],
    SOL = [1700, 170];
  const W = curve(
      [NID, [540, 560], [420, 350], [720, 300], [860, 540], [1100, 660], [1230, 430], GR],
      10,
    ),
    LW = longueur(W),
    DR = [GR, NID], // le retour : tout droit
    LD = longueur(DR);
  const tPart = tLes - 0.4,
    tLa = tRegardent - 0.3, // elle arrive à la graine
    tRet = tComptent - 0.3, // elle repart
    tChez = S0 - 0.15; // elle est rentrée
  const uW = (t) => lin(t, tPart, tLa),
    uD = (t) => EASES.io(lin(t, tRet, tChez));
  const NPAS = 64;
  const compte = (t) => (t < tRet ? Math.round(NPAS * uW(t)) : Math.round(NPAS * (1 - uD(t))));
  S.ones = (t) => t > tPart;
  sfx(D0 + 0.1, "vent", 0.15);
  sfx(tChaleur, "gresille", 0.3);
  sfx(tPart, "pop", 0.4);
  sfx(tPart + 0.3, "compteur", 0.3);
  sfx(tSoleil - 0.2, "chime", 0.4);
  sfx(tRet, "whoosh", 0.3);
  sfx(tRet + 0.1, "compteur", 0.3);
  sfx(tChez - 0.05, "pop-gros", 0.35);
  S.cam = camKeys([
    [D0, { x: 760, y: 620, z: 1.25 }, "hold"],
    [tChaleur, { x: 770, y: 610, z: 1.35 }, "lin"],
    [tEnvoler + 0.3, { x: 780, y: 560, z: 1.2 }, "lin"],
    [D2 + 0.6, { x: 500, y: 700, z: 1.7 }],
    [tPart, { x: 500, y: 696, z: 1.76 }, "lin"],
    [tAstuce - 0.6, { x: 820, y: 500, z: 1.25 }],
    [tLa, { x: 1200, y: 480, z: 1.3 }, "lin"],
    [tSoleil, { x: 1500, y: 340, z: 1.5 }],
    [tRet - 0.1, { x: 1500, y: 344, z: 1.56 }, "lin"],
    [tRet + 0.6, { x: 960, y: 560, z: 1.0 }],
    [tChez, { x: 900, y: 580, z: 1.06 }, "lin"],
  ]);
  sable(2);
  // le soleil (il tape fort !)
  P({
    pts: starPts(SOL[0], SOL[1], 200, 130, 14),
    fill: "#f2b134",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: SOL,
    flow: true,
    anim: (t) => ({
      r: t * 14,
      s: 1 + 0.05 * Math.sin(t * 3) + 0.2 * Math.max(0, wob(t, tSoleil - 0.2, 2.5, 4)),
    }),
  });
  P({
    pts: oval(SOL[0], SOL[1], 120, 120, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // un buisson sec, un petit cactus
  P({
    pts: starPts(1100, 900, 90, 30, 9, 1),
    fill: "#b8a060",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    pivot: [1100, 900],
    flow: true,
    anim: (t) => ({ r: 4 * Math.sin(t * 1.2) }),
  });
  P({ pts: starPts(180, 240, 80, 44, 7, 2), fill: "#58983a", stock: "sugar", lift: 4, jmp: 0 });
  fourmiliere(NID[0], NID[1], { s: 0.85 });
  // la graine qu'elle va trouver
  P({
    pts: blob(GR[0] + 30, GR[1] - 10, 40, 26, 9, 4, 0.12),
    smooth: true,
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    rot: 20,
    over: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.5}h${w * 0.6}" stroke="#6d4a2a" stroke-width="4" stroke-linecap="round"/>`,
  });
  // --- d-1 : une piste de parfum… qui s'évapore à la chaleur ---
  const PISTE = curve([NID, [560, 660], [800, 700], [1040, 560], [1280, 500], GR], 8);
  gouttes(PISTE, 22, {
    r: 10,
    show: (t, u) => t < tEnvoler + 0.6 + u * 0.3,
    force: (t, u, i) => 1 + 1.6 * E(t, tChaleur + u * 0.9, tChaleur + 1.2 + u * 0.9),
  });
  // la buée violette qui monte
  for (let i = 0; i < 12; i++) {
    const p = along(PISTE, (i + 0.5) / 12);
    P({
      pts: oval(0, 0, 16, 16, 10),
      smooth: true,
      fill: PARFUM,
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tChaleur - 0.2 && t < tEnvoler + 1.2,
      anim: (t) => {
        const u = ((((t - tChaleur) * 0.8 + i / 12) % 1) + 1) % 1;
        return {
          x: p[0] + 16 * Math.sin(u * 7 + i),
          y: p[1] - 150 * u,
          s: 0.5 + 1.6 * u,
          a: 0.5 * Math.sin(u * Math.PI) * (1 - E(t, tEnvoler, tEnvoler + 1.2)),
        };
      },
    });
  }
  // --- d-2 : la fourmi du désert. Ses pas à l'aller (en pointillés), puis le retour tout droit ---
  gouttes(W, 60, { r: 4, fill: "#b89868", show: (t, u) => t > tPart && uW(t) > u + 0.01 });
  // la ligne droite du retour : elle « sait » où est sa maison
  P({
    pts: rect(NID[0], NID[1] - 6, LD, 12),
    fill: "none",
    lift: 0,
    jmp: 0,
    pad: 10,
    rot: (Math.atan2(GR[1] - NID[1], GR[0] - NID[0]) * 180) / Math.PI,
    pivot: NID,
    free: `<path d="M${NID[0] + 60} ${NID[1]}H${NID[0] + LD - 30}" stroke="#d9482f" stroke-width="9" stroke-dasharray="26 20" stroke-linecap="round"/>`,
    tin: tSoleil + 0.1,
    tout: tChez + 0.1,
    from: [0, 0, 0],
    snd: false,
  });
  // le rayon qui la relie au soleil
  P({
    pts: rect(GR[0], GR[1] - 6, 300, 12),
    fill: "none",
    lift: 0,
    jmp: 0,
    pad: 10,
    rot: (Math.atan2(SOL[1] - GR[1], SOL[0] - GR[0]) * 180) / Math.PI,
    pivot: GR,
    free: `<path d="M${GR[0] + 40} ${GR[1]}H${GR[0] + 220}" stroke="#f2b134" stroke-width="10" stroke-dasharray="6 20" stroke-linecap="round"/>`,
    tin: tRegardent,
    tout: tRet + 0.2,
    from: [0, 0, 0],
    snd: false,
  });
  fourmi({
    k: 1.6,
    fill: ROUSSE,
    lift: 2,
    show: (t) => t > tPart - 0.1 && t < tChez + 0.1,
    anim: (t) => {
      const s = clamp(Math.min((t - tPart + 0.1) * 5, (tChez + 0.1 - t) * 8), 0, 1);
      if (t < tLa) return { ...pas(W, LW, uW(t) * LW, 1, t, 0), s };
      if (t < tRet) return { x: GR[0] - 10, y: GR[1], r: -52 + 8 * Math.sin(t * 5), s }; // elle regarde le soleil
      return { ...pas(DR, LD, uD(t) * LD, 1, t, 0), s };
    },
  });
  // le compteur de pas (posé sur l'écran)
  const g = { tin: tPart, tout: S0 - 0.05, from: [60, -60, 6] };
  P({
    layer: "fixed",
    res: 1,
    pts: rect(120, 60, 330, 190, 3, 3),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    snd: false,
    ...g,
    over: (w, h) =>
      `<text x="${w - 30}" y="${h * 0.62}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="44" fill="#fbf8f0">pas</text>`,
  });
  compteur(150, 100, 2, compte, { layer: "fixed", h: 110, w: 72, g, jmp: 0 });
  verdict(NID[0] + 150, NID[1] - 130, true, { r: 60, tin: tChez - 0.05, jmp: 0 });
  label(110, 930, "ici, le parfum s'évapore !", { tin: tEnvoler - 0.2, tout: D2 + 0.6, fs: 56 });
  label(110, 930, "le soleil donne la direction, les pas la distance", {
    tin: tSoleil + 0.3,
    tout: S0 - 0.15,
    fs: 50,
  });
}
{
  const S = set("S", [
    ["board", 1],
    ["world", 1],
  ]);
  const S0 = cue("d-3") - 0.25,
    tScient = cue("d-3", "scientifiques"),
    tColle = cue("d-3", "collé"),
    tEchasses = cue("d-3", "échasses"),
    tAvec = cue("d-3", "Avec"),
    tGrands = cue("d-3", "grands"),
    tDepasse = cue("d-3", "dépassé"),
    tMaison = cue("d-3", "maison"),
    D4 = cue("d-4") - 0.25,
    tSur = cue("d-4", "sur"),
    Z0 = T("z");
  const Y1 = 400,
    Y2 = 720,
    XD = 1700, // le départ
    XN = 600, // la maison
    DIST = XD - XN,
    DUR = tMaison - tAvec - 0.25, // la durée de la marche
    GRAND = 1.36, // avec des échasses, chaque pas est plus grand
    NPAS = 48;
  const marche = (t) => lin(t, tAvec, tAvec + DUR),
    x1 = (t) => XD - DIST * marche(t),
    x2 = (t) => XD - DIST * GRAND * marche(t),
    fin = tAvec + DUR;
  S.ones = (t) => t > tAvec && t < fin + 0.3;
  sfx(tColle - 0.2, "whoosh", 0.3);
  sfx(tColle + 0.15, "pop", 0.5);
  sfx(tAvec, "compteur", 0.3);
  sfx(tAvec + 1, "compteur", 0.3);
  sfx(fin, "chime", 0.4);
  sfx(fin + 0.3, "zap", 0.25);
  sfx(tSur, "pop-gros", 0.35);
  S.cam = camKeys([
    [S0, { x: 1380, y: 560, z: 1.3 }, "hold"],
    [tScient + 0.4, { x: 1390, y: 564, z: 1.36 }, "lin"],
    [tColle - 0.2, { x: XD - 20, y: Y2, z: 2.6 }],
    [tEchasses + 0.4, { x: XD - 30, y: Y2, z: 2.75 }, "lin"],
    [tAvec, { x: 1400, y: 560, z: 1.15 }],
    [fin, { x: 640, y: 560, z: 1.15 }, "lin"],
    [D4, { x: 620, y: 564, z: 1.2 }, "lin"],
    [D4 + 0.6, { x: 300, y: Y2 - 10, z: 2.3 }],
    [Z0, { x: 290, y: Y2 - 14, z: 2.45 }, "lin"],
  ]);
  sable(7);
  // les deux couloirs de l'expérience
  [Y1, Y2].forEach((y, k) => {
    P({
      pts: rect(-300, y - 86, 2500, 172, k + 2, 3),
      fill: "#f7e3b4",
      stock: "sugar",
      lift: 1,
      jmp: 0,
      res: 1,
      extra: (w, h) =>
        Array.from(
          { length: 24 },
          (_, i) => `<path d="M${i * 105 + 20} ${h - 26}v14" stroke="#c9a878" stroke-width="5"/>`,
        ).join(""),
    });
    [-90, 90].forEach((dy) =>
      P({
        pts: rect(-300, y + dy - 8, 2500, 16, k, 2),
        fill: "#b89868",
        stock: "kraft",
        lift: 3,
        jmp: 0,
        res: 1,
      }),
    );
    fourmiliere(XN, y, { s: 0.5 });
    // le départ : la graine
    P({
      pts: blob(XD + 80, y, 34, 22, 9, 4, 0.12),
      smooth: true,
      fill: "#8a5a3a",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  });
  // un petit drapeau : « maison »
  [Y1, Y2].forEach((y) => {
    P({ pts: rect(XN - 4, y - 190, 8, 110), fill: "#6d4a2a", lift: 2, jmp: 0 });
    P({
      pts: [
        [XN + 4, y - 190],
        [XN + 84, y - 166],
        [XN + 4, y - 140],
      ],
      fill: "#d9482f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [XN + 4, y - 166],
      flow: true,
      anim: (t) => ({ sx: 1 + 0.08 * Math.sin(t * 6 + y) }),
    });
  });
  // --- la fourmi du haut : normale. Elle s'arrête pile chez elle. ---
  fourmi({
    k: 1.7,
    fill: ROUSSE,
    lift: 2,
    anim: (t) => ({
      x: x1(t),
      y: Y1 + 2.5 * Math.sin(t * 22) * (t > tAvec && t < fin ? 1 : 0),
      r: 180 + (t > tAvec && t < fin ? 7 * Math.sin(t * 24) : 3 * Math.sin(t * 3)),
      s: 1 - 0.9 * E(t, fin + 0.3, fin + 0.8),
    }),
  });
  verdict(XN + 150, Y1 - 150, true, { r: 56, tin: fin + 0.1, tout: D4 + 0.5, jmp: 0 });
  // --- celle du bas : on lui colle des échasses ---
  const pos2 = (t) => {
    if (t < fin)
      return {
        x: x2(t),
        y: Y2 + 3.5 * Math.sin(t * 16) * (t > tAvec ? 1 : 0),
        r: 180 + (t > tAvec ? 9 * Math.sin(t * 17) : 3 * Math.sin(t * 3 + 1)),
      };
    // elle a dépassé sa maison : elle cherche, elle tourne en rond
    const a = (t - fin) * 3.2,
      R = 70 * E(t, fin, fin + 0.6);
    return {
      x: x2(fin) - R + R * Math.cos(a),
      y: Y2 + R * Math.sin(a) * 0.7,
      r: 180 + (a * 180) / Math.PI + 90 * E(t, fin, fin + 0.4),
    };
  };
  fourmi({ k: 1.7, fill: ROUSSE, lift: 2, show: (t) => t < tColle + 0.15, anim: pos2 });
  fourmi({
    k: 1.7,
    fill: ROUSSE,
    echasses: "#1f8fb0",
    lift: 5,
    show: (t) => t >= tColle + 0.15,
    anim: (t) => ({ ...pos2(t), s: 1 + 0.25 * Math.max(0, wob(t, tColle + 0.15, 3, 5)) }),
  });
  // la pince des scientifiques
  group(
    {
      pivot: [XD, Y2 - 60],
      flow: true,
      show: (t) => t > tScient - 0.2 && t < tEchasses + 0.5,
      anim: (t) => ({
        y:
          -700 * (1 - EASES.out(lin(t, tScient - 0.2, tColle - 0.1))) -
          800 * EASES.in(lin(t, tColle + 0.4, tEchasses + 0.5)),
        r: 4 * Math.sin(t * 5),
      }),
    },
    () => {
      [-1, 1].forEach((d) =>
        P({
          pts: [
            [XD + d * 6, Y2 - 40],
            [XD + d * 70, Y2 - 700],
            [XD + d * 100, Y2 - 700],
            [XD + d * 20, Y2 - 40],
          ],
          fill: "#c9ccd2",
          stock: "sugar",
          lift: 10,
          jmp: 0,
          pivot: [XD + d * 85, Y2 - 700],
          flow: true,
          anim: (t) => ({
            r: d * 3 * E(t, tColle - 0.1, tColle + 0.15) - d * 3 * E(t, tColle + 0.3, tColle + 0.5),
          }),
        }),
      );
      P({
        pts: rect(XD - 3, Y2 - 70, 6, 44),
        fill: "#1f8fb0",
        lift: 1,
        jmp: 0,
        show: (t) => t < tColle + 0.15,
      });
    },
  );
  letters("?", 330, 560, {
    size: 130,
    tin: fin + 0.4,
    tout: D4 + 0.5,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // le compteur de pas : le même nombre pour les deux
  const g = { tin: tAvec - 0.3, tout: D4 + 0.3, from: [60, -60, 6] };
  P({
    layer: "fixed",
    res: 1,
    pts: rect(120, 60, 330, 190, 3, 3),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    snd: false,
    ...g,
    over: (w, h) =>
      `<text x="${w - 30}" y="${h * 0.62}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="44" fill="#fbf8f0">pas</text>`,
  });
  compteur(150, 100, 2, (t) => Math.round(NPAS * marche(t)), {
    layer: "fixed",
    h: 110,
    w: 72,
    g,
    jmp: 0,
  });
  label(110, 930, "de minuscules échasses, collées sur ses pattes", {
    tin: tEchasses - 0.3,
    tout: tAvec + 0.1,
    fs: 52,
  });
  label(110, 930, "même nombre de pas… mais des pas plus grands", {
    tin: tGrands + 0.2,
    tout: D4 + 0.3,
    fs: 52,
  });
}

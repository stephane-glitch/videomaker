/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : ton corps laisse passer l'électricité : il est plein d'eau salée.
// Décor X : l'écran vu en coupe. Le doigt attire un peu d'électricité sous la vitre ; le gant en laine, rien du tout ;
//           la saucisse (pleine d'eau salée, elle aussi), oui !
// Décor P : deux doigts sur l'écran : deux endroits repérés à la fois. On les écarte : l'image grandit.
{
  const S = set("C", [
    ["board", 1],
    ["world", 1],
  ]);
  const C0 = T("c"),
    tCorps = cue("c-1", "corps"),
    tLaisse = cue("c-1", "laisse"),
    tElec = cue("c-1", "l'électricité"),
    tPlein = cue("c-1", "plein"),
    tSalee = cue("c-1", "salée"),
    X0 = cue("c-1", "Quand") - 0.3;
  const KX = 860,
    KY = 470,
    KS = 1.5;
  const VOIE = curve(
    [
      [KX - 330, KY + 20],
      [KX - 170, KY - 40],
      [KX - 60, KY - 90],
      [KX, KY - 30],
      [KX + 60, KY - 90],
      [KX + 170, KY - 40],
      [KX + 330, KY + 20],
    ],
    8,
  );
  sfx(C0 + 0.3, "pop", 0.4);
  sfx(tLaisse, "gresille", 0.2);
  sfx(tPlein, "goutte", 0.5);
  sfx(tSalee - 0.3, "tic", 0.4);
  sfx(tSalee, "tic", 0.4);
  S.cam = camKeys([
    [C0, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tLaisse, { x: 940, y: 520, z: 1.2 }, "lin"],
    [tPlein - 0.2, { x: 920, y: 500, z: 1.3 }, "lin"],
    [tPlein + 0.4, { x: 900, y: 440, z: 1.7 }],
    [X0, { x: 906, y: 436, z: 1.78 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#cfe6dc",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  P({
    pts: band(-600, 2700, 930, 1700, 4, 5, 200),
    fill: "#9fc4c0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  personnage(KX, KY, {
    s: KS,
    suit: "#d9486e",
    pants: "#2f4a7a",
    coiffe: "couettes",
    hair: "#5a3a26",
    anim: (t) => ({ y: 5 * Math.sin(t * 2.2) }),
    pose: (t) => ({
      aL: 72 + 6 * Math.sin(t * 3),
      aR: 72 - 6 * Math.sin(t * 3),
      mouth: t > tPlein ? 1 : 0,
      eyes: t > tPlein && t < tSalee + 0.6 ? 2 : 0,
    }),
  });
  // l'électricité qui traverse son corps, d'une main à l'autre
  for (let i = 0; i < 8; i++)
    P({
      pts: oval(0, 0, 13, 13, 10),
      smooth: true,
      fill: ELEC,
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tLaisse - 0.2,
      anim: (t) => {
        const u = ((((t - tLaisse) * 0.5 + i / 8) % 1) + 1) % 1,
          p = along(VOIE, u);
        return {
          x: p[0],
          y: p[1] + 5 * Math.sin(t * 2.2),
          s: clamp(Math.min(u * 8, (1 - u) * 8), 0, 1) * (0.8 + 0.3 * Math.sin(t * 9 + i)),
        };
      },
    });
  // « plein d'eau salée » : des gouttes d'eau, et la salière
  [
    [-60, -60],
    [50, -30],
    [-10, 60],
    [-200, -30],
    [200, -24],
    [0, -330],
    [-44, 230],
    [44, 300],
  ].forEach(([dx, dy], k) =>
    P({
      pts: [
        [KX + dx, KY + dy - 34],
        [KX + dx + 22, KY + dy + 6],
        [KX + dx, KY + dy + 26],
        [KX + dx - 22, KY + dy + 6],
      ],
      smooth: true,
      fill: "#5fb0e0",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [KX + dx, KY + dy],
      flow: true,
      show: (t) => t > tPlein - 0.2 + k * 0.06,
      anim: (t) => ({
        s:
          EASES.back(lin(t, tPlein - 0.2 + k * 0.06, tPlein + 0.1 + k * 0.06)) *
          (1 + 0.1 * Math.sin(t * 5 + k)),
        y: 5 * Math.sin(t * 2.2),
      }),
    }),
  );
  group(
    {
      pivot: [KX + 250, KY - 460],
      flow: true,
      show: (t) => t > tSalee - 0.6,
      anim: (t) => ({
        y: -400 * (1 - EASES.back(lin(t, tSalee - 0.6, tSalee - 0.2))),
        r: -130 + 12 * Math.sin((t - tSalee) * 16),
      }),
    },
    () => {
      P({
        pts: rrect(KX + 210, KY - 520, 80, 120, 16),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: rrect(KX + 204, KY - 560, 92, 50, 20),
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        over: (w, h) =>
          [0.3, 0.5, 0.7]
            .map((a) => `<circle cx="${w * a}" cy="${h * 0.4}" r="4" fill="${INK}"/>`)
            .join(""),
      });
    },
  );
  for (let i = 0; i < 12; i++)
    P({
      pts: oval(0, 0, 5, 5, 8),
      smooth: true,
      fill: "#ffffff",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tSalee - 0.2,
      anim: (t) => {
        const u = ((((t - tSalee) * 1.3 + i / 12) % 1) + 1) % 1;
        return { x: KX + 170 - 150 * u + (rnd(i) - 0.5) * 80, y: KY - 480 + 380 * u * u, a: 1 - u };
      },
    });
  label(110, 930, "ton corps laisse passer l'électricité", {
    tin: tElec,
    tout: tPlein - 0.1,
    fs: 56,
  });
  label(110, 930, "il est plein d'eau salée", { tin: tPlein + 0.3, tout: X0 - 0.1, fs: 56 });
}
{
  const S = set("X", [
    ["board", 1],
    ["world", 1],
  ]);
  const X0 = cue("c-1", "Quand") - 0.3,
    tTouche = cue("c-1", "touche"),
    tAttire = cue("c-1", "attire"),
    tElec = cue("c-1", "électricité", 1),
    tEndroit = cue("c-1", "endroit"),
    X1 = cue("c-2") - 0.25,
    D0 = T("d"),
    tGant = cue("d-1", "gant"),
    tLaine = cue("d-2", "laine"),
    tPasser = cue("d-2", "passer"),
    tSent = cue("d-2", "sent"),
    tSaucisse = cue("d-2", "saucisse"),
    tPleine = cue("d-2", "pleine"),
    tSalee = cue("d-2", "salée"),
    tComme = cue("d-2", "comme"),
    P0 = cue("d-3") - 0.25;
  const TX = 960,
    VY = 560, // le dessus de la vitre
    VH = 86,
    FY = VY + VH + 60; // la rangée de fils
  // quand l'électricité est-elle attirée sous la vitre ? (le doigt, puis la saucisse ; pas le gant)
  const attire = (t) =>
    Math.max(
      E(t, tAttire - 0.3, tElec + 0.2) * (1 - E(t, X1 - 0.2, X1 + 0.3)),
      E(t, tPleine - 0.4, tSalee + 0.2),
    );
  const pose = (t, a, b, c) => EASES.out(lin(t, a, b)) * (1 - EASES.in(lin(t, c, c + 0.5)));
  sfx(tTouche, "tic", 0.5);
  sfx(tAttire, "gresille", 0.25);
  sfx(tEndroit - 0.2, "chime", 0.4);
  sfx(tGant + 0.4, "pop", 0.35);
  sfx(tSent + 0.3, "pop-gros", 0.3);
  sfx(tSaucisse + 0.3, "tic", 0.5);
  sfx(tPleine, "gresille", 0.25);
  sfx(tComme, "chime", 0.45);
  S.cam = camKeys([
    [X0, { x: 960, y: 480, z: 1.05 }, "hold"],
    [tTouche, { x: 960, y: 560, z: 1.35 }],
    [tAttire, { x: 960, y: 580, z: 1.45 }, "lin"],
    [tElec + 0.3, { x: 960, y: 640, z: 2.0 }],
    [X1, { x: 966, y: 644, z: 2.1 }, "lin"],
    // d : le gant, puis la saucisse
    [D0, { x: 960, y: 470, z: 1.05 }, "hold"],
    [tLaine, { x: 960, y: 520, z: 1.2 }, "lin"],
    [tPasser, { x: 960, y: 620, z: 1.7 }],
    [tSent + 0.4, { x: 966, y: 624, z: 1.78 }, "lin"],
    [tSaucisse, { x: 960, y: 480, z: 1.1 }],
    [tPleine, { x: 960, y: 520, z: 1.2 }, "lin"],
    [tSalee, { x: 960, y: 620, z: 1.7 }],
    [P0, { x: 966, y: 624, z: 1.78 }, "lin"],
  ]);
  // au-dessus : l'air de la chambre ; en dessous : l'intérieur de l'écran
  P({
    layer: "board",
    pts: rect(-600, -600, 3200, VY + 600),
    fill: "#fdf0d8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.2),
  });
  P({
    layer: "board",
    pts: rect(-600, VY, 3200, 1500),
    fill: FOND,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // les fils : une ligne (bleue, de profil) et les colonnes (orange, vues par le bout)
  P({ pts: rect(-600, FY + 66, 3200, 12), fill: LIGNE, lift: 0, jmp: 0, res: 1, alpha: 0.9 });
  const NW = 13,
    wx = (k) => TX + (k - 6) * 150;
  for (let k = 0; k < NW; k++)
    P({
      pts: oval(wx(k), FY, 17, 17, 14),
      smooth: true,
      fill: COLONNE,
      stock: "sugar",
      lift: 1,
      jmp: 0,
    });
  // les grains d'électricité : deux par fil. Ceux qui sont près du point touché montent se serrer sous la vitre
  for (let k = 0; k < NW; k++)
    for (let m = 0; m < 2; m++) {
      const d = Math.abs(k - 6),
        proche = d <= 2,
        idx = (k - 4) * 2 + m; // 0..9 pour les proches
      P({
        pts: oval(0, 0, 12, 12, 10),
        smooth: true,
        fill: ELEC,
        lift: 2,
        jmp: 0,
        flow: true,
        anim: (t) => {
          const a = t * 2.4 + k * 1.3 + m * Math.PI,
            x0 = wx(k) + 34 * Math.cos(a),
            y0 = FY + 34 * Math.sin(a),
            u = proche ? attire(t) : 0;
          return {
            x: lerp(x0, TX + (idx - 4.5) * 27, u),
            y: lerp(y0, VY + VH + 16 + 5 * Math.sin(t * 9 + idx), u),
            s: 1 + 0.3 * u,
          };
        },
      });
    }
  // la vitre
  P({
    pts: rect(-600, VY, 3200, VH),
    fill: "#bfe6ff",
    alpha: 0.75,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="10" fill="#fff" opacity=".7"/>`,
  });
  // la lueur sous le point touché
  P({
    pts: oval(TX, VY + VH + 14, 170, 40, 20),
    smooth: true,
    fill: ELEC,
    lift: 0,
    jmp: 0,
    pivot: [TX, VY + VH + 14],
    flow: true,
    anim: (t) => ({ a: 0.4 * attire(t), s: 0.6 + 0.4 * attire(t) + 0.05 * Math.sin(t * 8) }),
  });
  // --- le doigt (c-1), le gant (d-1, d-2), la saucisse (d-2) : ils arrivent par le haut ---
  doigt(TX, VY - 4, {
    ongle: false,
    show: (t) => t < D0 - 1,
    anim: (t) => ({ y: -900 * (1 - pose(t, tTouche - 0.5, tTouche, X1 + 0.6)), r: 180 }),
  });
  gant(TX, VY - 4, {
    show: (t) => t > D0 - 0.5 && t < tSaucisse + 0.3,
    anim: (t) => ({
      y: -1000 * (1 - pose(t, tGant - 0.3, tGant + 0.4, tSent + 0.5)),
      r: 180 + 2 * Math.sin(t * 3),
    }),
  });
  saucisse(TX, VY - 4, {
    show: (t) => t > tSaucisse - 0.8,
    anim: (t) => ({
      y: -900 * (1 - EASES.out(lin(t, tSaucisse - 0.6, tSaucisse + 0.3))),
      r: 180 + 2 * Math.sin(t * 4),
    }),
  });
  // les gouttes d'eau salée dans la saucisse
  [-150, -260, -370].forEach((dy, k) =>
    P({
      pts: [
        [TX, VY + dy - 30],
        [TX + 20, VY + dy + 6],
        [TX, VY + dy + 24],
        [TX - 20, VY + dy + 6],
      ],
      smooth: true,
      fill: "#5fb0e0",
      stock: "sugar",
      lift: 14,
      jmp: 0,
      pivot: [TX, VY + dy],
      tin: tPleine - 0.1 + k * 0.1,
      from: [0, 0, 0],
      snd: false,
      flow: true,
      anim: (t) => ({ s: 1 + 0.12 * Math.sin(t * 5 + k) }),
    }),
  );
  // la flèche « juste à cet endroit »
  force(TX + 330, VY + VH + 150, 170, 205, "#fbf8f0", {
    w: 40,
    tin: tEndroit - 0.5,
    tout: X1,
    anim: (t) => ({ x: -10 * Math.sin(t * 7), y: -6 * Math.sin(t * 7) }),
  });
  verdict(TX + 330, VY - 190, false, { r: 70, tin: tSent, tout: tSaucisse - 0.3, jmp: 0 });
  verdict(TX + 330, VY - 190, true, { r: 70, tin: tComme, tout: P0 - 0.2, jmp: 0 });
  label(110, 930, "le doigt attire un peu d'électricité : l'écran le sent", {
    tin: tElec + 0.4,
    tout: X1 - 0.1,
    fs: 50,
  });
  label(110, 930, "la laine ne laisse pas passer l'électricité", {
    tin: tPasser,
    tout: tSaucisse - 0.4,
    fs: 54,
  });
  label(110, 930, "la saucisse : pleine d'eau salée, comme le doigt", {
    tin: tSalee,
    tout: P0 - 0.2,
    fs: 52,
  });
}
{
  const S = set("P", [
    ["board", 1],
    ["world", 1],
  ]);
  const P0 = cue("d-3") - 0.25,
    tDeux = cue("d-3", "deux"),
    tRepere = cue("d-3", "repère"),
    tEndroits = cue("d-3", "endroits"),
    tSi = cue("d-3", "Si"),
    tEcartes = cue("d-3", "écartes"),
    tGrandit = cue("d-3", "grandit"),
    Z0 = T("z");
  const CX = 960,
    CY = 540;
  const tPose = tDeux + 0.1,
    ecart = (t) => EASES.io(lin(t, tEcartes - 0.3, tGrandit + 0.2)),
    d = (t) => lerp(110, 330, ecart(t)), // la demi-distance entre les deux doigts
    A = (t) => [CX - d(t), CY + d(t) * 0.5],
    B = (t) => [CX + d(t), CY - d(t) * 0.5];
  sfx(tPose, "tic", 0.5);
  sfx(tPose + 0.12, "tic", 0.5);
  sfx(tEndroits, "chime", 0.4);
  sfx(tEcartes - 0.2, "gonfle", 0.35);
  sfx(tGrandit, "pop-gros", 0.35);
  S.cam = camKeys([
    [P0, { x: 960, y: 540, z: 1.0 }, "hold"],
    [tRepere, { x: 960, y: 540, z: 1.06 }, "lin"],
    [tEndroits + 0.3, { x: 960, y: 540, z: 1.25 }],
    [tSi, { x: 960, y: 540, z: 1.3 }, "lin"],
    [tGrandit + 0.3, { x: 960, y: 540, z: 1.05 }],
    [Z0, { x: 960, y: 536, z: 1.1 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#b3572c",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  const cb = tablette(CX, CY, 1500, 860, { fill: "#bfe6ff" });
  // l'image : le chat de l'épisode 45 (il grandit quand on écarte les doigts)
  P({
    into: cb,
    pts: oval(CX, CY + 60, 330, 300, 30),
    smooth: true,
    fill: "#fdf6e3",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    pivot: [CX, CY],
    flow: true,
    anim: (t) => ({ s: 0.62 + 0.75 * ecart(t) }),
  });
  teteFelin(CX, CY + 30, {
    into: cb,
    s: 1.3,
    eyes: (t) => (ecart(t) > 0.5 ? 2 : 0),
    anim: (t) => ({ s: 0.62 + 0.75 * ecart(t), r: 3 * Math.sin(t * 2) }),
  });
  // les deux endroits repérés : une ligne et une colonne passent par chaque doigt
  [A, B].forEach((pt, k) => {
    P({
      into: cb,
      pts: rect(CX - 760, -4, 1520, 8),
      fill: LIGNE,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      show: (t) => t > tRepere - 0.2 + k * 0.2,
      anim: (t) => ({ y: pt(t)[1], a: 0.9 }),
    });
    P({
      into: cb,
      pts: rect(-4, CY - 440, 8, 880),
      fill: COLONNE,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      show: (t) => t > tRepere - 0.1 + k * 0.2,
      anim: (t) => ({ x: pt(t)[0], a: 0.9 }),
    });
    P({
      into: cb,
      pts: oval(0, 0, 34, 34, 16),
      smooth: true,
      fill: ELEC,
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tPose + k * 0.12,
      anim: (t) => ({ x: pt(t)[0], y: pt(t)[1], s: 1 + 0.2 * Math.sin(t * 8 + k) }),
    });
  });
  ronds(CX - 110, CY + 55, tPose, { into: cb, fill: "#2f6fd0" });
  ronds(CX + 110, CY - 55, tPose + 0.12, { into: cb, fill: "#2f6fd0" });
  // les deux doigts
  doigt(0, 0, {
    anim: (t) => ({
      x: A(t)[0] - 400 * (1 - EASES.out(lin(t, P0, tPose))),
      y: A(t)[1] + 600 * (1 - EASES.out(lin(t, P0, tPose))),
      r: 35,
    }),
  });
  doigt(0, 0, {
    anim: (t) => ({
      x: B(t)[0] + 400 * (1 - EASES.out(lin(t, P0 + 0.1, tPose + 0.12))),
      y: B(t)[1] - 600 * (1 - EASES.out(lin(t, P0 + 0.1, tPose + 0.12))),
      r: 215,
    }),
  });
  letters("2", 1560, 170, {
    size: 160,
    tin: tEndroits - 0.2,
    tout: tSi + 0.2,
    shift: 1,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  label(110, 930, "deux doigts : deux endroits repérés à la fois", {
    tin: tRepere,
    tout: tSi + 0.1,
    fs: 54,
  });
  label(110, 930, "on les écarte : l'image grandit !", {
    tin: tEcartes + 0.2,
    tout: Z0 - 0.2,
    fs: 56,
  });
}

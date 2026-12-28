/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor R : le nid de très près. Le poussin ne sait pas filtrer : ses parents lui donnent un lait rouge… et pâlissent =====
{
  const S = set(
    "R",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const R0 = COUPE.LAIT,
    FIN = COUPE.DIETE,
    GY = 900,
    tPoussin = cue("f-1", "poussin"),
    tFiltrer = cue("f-1", "filtrer"),
    tQuoi = cue("f-1", "quoi"),
    tParents = cue("f-2", "parents"),
    tNourr = cue("f-2", "nourrissent"),
    tLait = cue("f-2", "lait"),
    tRouge = cue("f-2", "rouge"),
    tMettent = cue("f-2", "mettent"),
    tColorant = cue("f-2", "colorant"),
    tDuLait = cue("f-3", "lait"),
    tEtLes = cue("f-3", "parents"),
    tPalissent = cue("f-4", "pâlissent"),
    tSaison = cue("f-4", "saison"),
    tBlancs = cue("f-4", "blancs"),
    tEpuises = cue("f-4", "épuisés"),
    NX = 760; // le nid
  fondLac(-900, 3700, GY, { rive: "#d9cbb2" });
  lueur(500, 200, 900, 560, "#fff0c8", { a: 0.6 });
  cloud(1300, 140, 200, { drift: 9, wrap: 2600, fill: "#fff5ee" });
  // la colonie, au loin : des nids et des flamants
  for (const [x, s, d] of [
    [-200, 0.4, 1],
    [140, 0.46, -1],
    [1500, 0.42, 1],
    [1820, 0.48, -1],
    [2200, 0.4, 1],
  ])
    flamant(x, 700, { s, d, plie: x % 3 === 0, cou: (t) => 4 * Math.sin(t * 1.4 + x) });
  // le nid : un petit volcan de boue
  P({
    pts: [
      [NX - 330, GY + 70],
      [NX - 190, GY - 150],
      [NX - 100, GY - 120],
      [NX + 100, GY - 120],
      [NX + 190, GY - 150],
      [NX + 330, GY + 70],
    ],
    fill: "#b59f80",
    stock: "roche",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".25"/>`,
  });
  // la flaque au pied du nid, où le poussin essaie de filtrer
  P({
    pts: blob(NX + 520, GY + 44, 250, 36, 12, 4, 0.12),
    smooth: true,
    fill: "#8fd3d6",
    stock: "none",
    lift: 0,
    jmp: 0,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.4}" rx="${w * 0.2}" ry="${h * 0.14}" fill="#fff" opacity=".7"/>`,
  });
  // ----- le parent : penché sur son poussin, bec contre bec. Rose au début, presque blanc à la fin -----
  const pale = (t) => E(t, tPalissent - 0.2, tBlancs + 0.3),
    donne = (t) => E(t, tParents - 0.2, tNourr + 0.2) * (1 - E(t, tEtLes - 0.2, tEtLes + 0.3)),
    fatigue = (t) => E(t, tEpuises - 0.3, tEpuises + 0.3),
    couP = (t) =>
      6 * Math.sin(t * 1.3) * (1 - donne(t)) +
      38 * donne(t) +
      2 * Math.sin(t * 7) * donne(t) +
      30 * fatigue(t),
    PXp = NX + 690;
  flamant(PXp, GY + 50, {
    s: 1.25,
    d: -1,
    fill: "#fbeef0",
    aile: "#f1dadf",
    patte: "#f1c3c8",
    cou: couP,
    show: (t) => pale(t) > 0.01,
  });
  flamant(PXp, GY + 50, {
    s: 1.25,
    d: -1,
    cou: couP,
    anim: (t) => ({ a: 1 - pale(t) }),
    show: (t) => pale(t) < 0.99,
  });
  // ----- le poussin : il plonge le bec dans la flaque (raté), puis il lève le bec pour boire -----
  const essaie = (t) => E(t, tFiltrer - 0.5, tFiltrer - 0.1) * (1 - E(t, tQuoi - 0.3, tQuoi));
  poussin(NX, GY - 118, {
    s: 1.3,
    tete: (t) =>
      4 * Math.sin(t * 2) * (1 - donne(t)) +
      54 * essaie(t) -
      14 * donne(t) +
      12 * wob(t, tQuoi, 3, 5),
    bec: (t) =>
      donne(t) * (0.6 + 0.4 * Math.sin(t * 10)) +
      0.5 * E(t, tQuoi, tQuoi + 0.2) * (1 - E(t, tParents - 0.3, tParents)),
    ailes: (t) => E(t, tNourr, tNourr + 0.3) * (1 - E(t, tEtLes, tEtLes + 0.3)) + fatigue(t),
    anim: (t) => ({
      x: 250 * E(t, tFiltrer - 0.9, tFiltrer - 0.5) * (1 - E(t, tQuoi + 0.2, tParents - 0.2)),
      y:
        150 * E(t, tFiltrer - 0.9, tFiltrer - 0.5) * (1 - E(t, tQuoi + 0.2, tParents - 0.2)) -
        30 * Math.abs(Math.sin(t * 8)) * fatigue(t),
    }),
  });
  // la boue sur le bec : c'est tout ce qu'il a pêché
  P({
    pts: blob(0, 0, 40, 30, 9, 3, 0.2),
    smooth: true,
    fill: "#8a7558",
    stock: "roche",
    lift: 6,
    jmp: 0,
    flow: true,
    show: (t) => t > tQuoi - 0.3 && t < tParents - 0.2,
    anim: (t) => ({
      x: NX + 440,
      y: GY - 300 + 300 * E(t, tQuoi + 0.5, tParents - 0.2) ** 2,
      r: 40 * (t - tQuoi),
    }),
  });
  sfx(tFiltrer - 0.1, "plouf", 0.3);
  // les gouttes de lait rouge : du bec du parent au bec du poussin
  for (let i = 0; i < 5; i++)
    P({
      pts: gouttePts(0, 0, 17),
      smooth: true,
      fill: "#d9342b",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => donne(t) > 0.9,
      anim: (t) => {
        const u = modulo((t - tNourr) * 1.5 + i / 5, 1);
        return {
          x: NX + 204 - 12 * u,
          y: GY - 508 + 56 * u * u,
          a: u < 0.9 ? 1 : 0,
          s: 0.5 + 0.5 * u,
        };
      },
    });
  for (let k = 0; k < 4; k++) sfx(tLait + k * 0.66, "goutte", 0.3);
  // la saison passe : les pages du calendrier s'envolent
  ["AVRIL", "MAI", "JUIN", "JUILLET"].forEach((m, k) =>
    P({
      layer: "hud",
      pts: rect(1500, 80, 300, 250, 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      rot: 3 - k * 2,
      tin: tPalissent - 0.2 + k * 0.42,
      tout: k < 3 ? tPalissent + 0.3 + k * 0.42 : tEpuises - 0.2,
      from: [0, -200, 14],
      to: [260, -120, 40],
      snd: k ? "tic" : "pop",
      over: (w, h) =>
        `<rect width="${w}" height="64" fill="#d9342b"/><text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="${INK}">${m}</text>`,
    }),
  );
  // des parents épuisés : la goutte de sueur, les « Zzz »
  letters("Zzz", PXp - 330, GY - 800, {
    size: 64,
    tin: tEpuises,
    dt: 0.22,
    snd: false,
    anim: (t, st, i) => ({ y: -10 * Math.sin(t * 2 + i) }),
  });
  label(130, 90, "LE LAIT ROUGE", { tin: tRouge - 0.2, tout: tDuLait - 0.2, ink: "#c0392b" });
  pointInt(1640, 250, { layer: "hud", tin: tQuoi - 0.1, tout: tParents - 0.2 });
  pointInt(1640, 250, { layer: "hud", tin: tEtLes, tout: tPalissent - 0.3 });
  S.cam = camKeys([
    [R0 - 0.2, { x: 900, y: 560, z: 1.1 }],
    [tFiltrer - 0.5, { x: 930, y: 580, z: 1.16 }, "lin"],
    [tFiltrer, { x: 1140, y: 760, z: 1.7 }, "io"],
    [tQuoi + 0.4, { x: 1150, y: 740, z: 1.76 }, "lin"],
    [tParents, { x: 1100, y: 500, z: 1.06 }, "io"],
    [tLait - 0.3, { x: 1110, y: 500, z: 1.1 }, "lin"],
    [tLait + 0.2, { x: 960, y: 420, z: 2.0 }, "io"],
    [tDuLait, { x: 966, y: 420, z: 2.1 }, "lin"],
    [tEtLes + 0.2, { x: 1300, y: 420, z: 1.2 }, "io"],
    [tPalissent, { x: 1310, y: 420, z: 1.24 }, "lin"],
    [tSaison, { x: 1150, y: 500, z: 1.05 }, "io"],
    [tEpuises - 0.2, { x: 1160, y: 500, z: 1.1 }, "lin"],
    [tEpuises + 0.4, { x: 1100, y: 480, z: 1.3 }, "io"],
    [FIN + 0.3, { x: 1090, y: 480, z: 1.36 }, "lin"],
  ]);
}
// ===== Décor M : le soir, sur le lac. La parade des flamants, puis le maquillage ; au bord, la savante prend des notes =====
{
  const S = set(
    "M",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const M0 = COUPE.PARADE,
    FIN = COUPE.CAROTTE1,
    GY = 880,
    tOui = cue("m-2", "Oui"),
    tBien = cue("m-2", "bien"),
    tForme = cue("m-2", "forme"),
    tSeduire = cue("m-2", "séduire"),
    tRajoutent = cue("m-2", "rajoutent"),
    tFrottent = cue("m-2", "frottent"),
    tHuile = cue("m-2", "huile"),
    tFabriquent = cue("m-2", "fabriquent"),
    tMaq = cue("m-3", "maquillent"),
    tParf = cue("m-4", "Parfaitement"),
    tSavants = cue("m-4", "savants"),
    tMaq2 = cue("m-4", "maquillage");
  // le lac au coucher du soleil : le ciel orange et rose
  fondLac(-900, 9000, GY, { ciel: "#fbc9a0", eau: "#f2b8b0", rive: "#e6cfae" });
  lueur(1000, 380, 1200, 500, "#ffe0a0", { a: 0.8 });
  P({
    pts: oval(1000, 430, 150, 150, 26),
    smooth: true,
    fill: "#ff9a50",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  cloud(300, 150, 220, { drift: 8, wrap: 2600, fill: "#ffe3d0" });
  cloud(1500, 220, 180, { drift: 6, wrap: 2600, fill: "#ffd8d0" });
  // ---------- 1) le plus rose est le plus en forme : il bombe le torse ; puis la parade ----------
  // deux pâlichons qui le regardent
  flamant(240, GY - 20, {
    s: 0.8,
    d: 1,
    fill: PALE,
    aile: "#f3cfd6",
    patte: "#f1c3c8",
    cou: (t) => 10 + 4 * Math.sin(t * 1.5),
  });
  flamant(1640, GY - 30, {
    s: 0.74,
    d: -1,
    fill: "#f7c4cf",
    aile: "#eda9b8",
    cou: (t) => 12 + 4 * Math.sin(t * 1.7 + 1),
  });
  // la vedette
  flamant(900, GY + 20, {
    s: 1.1,
    fill: "#f55d8c",
    aile: "#d9366e",
    show: (t) => t < tSeduire - 0.3,
    cou: (t) => -8 + 6 * Math.sin(t * 2.4) - 10 * wob(t, tBien, 3, 5),
    anim: (t) => ({
      y:
        -34 *
        Math.abs(Math.sin((t - tOui) * 5)) *
        E(t, tOui, tOui + 0.2) *
        (1 - E(t, tForme, tForme + 0.4)),
      sy: 1 + 0.04 * Math.sin(t * 5),
    }),
  });
  for (let i = 0; i < 6; i++)
    P({
      pts: starPts(900 + 330 * Math.cos(i * 1.05), GY - 380 + 300 * Math.sin(i * 1.05), 34, 10, 4),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      tin: tBien + i * 0.08,
      tout: tSeduire - 0.3,
      snd: i ? false : "chime",
      flow: true,
      anim: (t) => ({ r: t * 90, s: 0.6 + 0.5 * Math.abs(Math.sin(t * 5 + i)) }),
    });
  // la parade : cinq flamants marchent au pas, le cou tendu, et tournent la tête tous ensemble
  const pas = (t) => 70 * Math.sin((t - tSeduire) * 2.2);
  for (let i = 0; i < 5; i++)
    flamant(2600 + i * 250, GY - 10 + (i % 2) * 34, {
      s: 0.84 - (i % 2) * 0.06,
      d: 1,
      fill: i === 2 ? "#f55d8c" : ROSE,
      aile: i === 2 ? "#d9366e" : ROSEF,
      cou: (t) => -16 + 9 * Math.sign(Math.sin((t - tSeduire) * 6.3)),
      anim: (t) => ({ x: pas(t), y: -12 * Math.abs(Math.sin((t - tSeduire) * 6.3 + i)) }),
    });
  for (let i = 0; i < 6; i++)
    P({
      pts: oval(0, 0, 30, 30, 10),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      free: `<path d="M0 22C-34 -2 -22 -30 0 -12C22 -30 34 -2 0 22Z" fill="#e0473a"/>`,
      anim: (t) => {
        const u = modulo((t - tSeduire) * 0.6 + i / 6, 1);
        return {
          x: 2700 + i * 190 + 30 * Math.sin(u * 7 + i),
          y: GY - 640 - 200 * u,
          s: 0.8 + 0.6 * u,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  sfx(tSeduire, "oies", 0.2);
  // ---------- 2) le maquillage : il prend l'huile rose au bas de son dos, et il s'en frotte les plumes ----------
  const X3 = 5600,
    frotte = (t) => E(t, tFrottent - 0.4, tFrottent + 0.1) * (1 - E(t, tParf - 0.2, tParf + 0.3)),
    vif = (t) => E(t, tHuile - 0.2, tMaq),
    couM = (t) =>
      4 * Math.sin(t * 1.4) * (1 - frotte(t)) -
      frotte(t) * (80 + 9 * Math.sin((t - tFrottent) * 7));
  flamant(X3 + 800, GY + 30, { s: 1.3, cou: couM });
  flamant(X3 + 800, GY + 30, {
    s: 1.3,
    fill: "#f7477f",
    aile: "#d92a66",
    cou: couM,
    anim: (t) => ({ a: vif(t) }),
    show: (t) => vif(t) > 0.01,
  });
  // la petite réserve d'huile, juste au-dessus de la queue
  P({
    pts: gouttePts(X3 + 600, GY - 500, 26),
    smooth: true,
    fill: "#ff2f74",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tHuile - 0.3,
    tout: tParf,
    from: [0, -80, 0],
    snd: "pop",
    flow: true,
    anim: (t) => ({ s: 1 + 0.2 * Math.sin(t * 8) }),
  });
  // les coups de pinceau : des traits roses qui se posent sur le dos
  for (let i = 0; i < 6; i++)
    P({
      pts: rrect(X3 + 700 + i * 34, GY - 400 + (i % 2) * 44, 80, 20, 10, 3),
      fill: "#ff5c90",
      stock: "coton",
      lift: 4,
      jmp: 0,
      rot: -12,
      tin: tHuile + 0.2 + i * 0.3,
      tout: tParf + 0.2,
      from: [-60, -30, 20],
      snd: i % 2 ? false : "tic",
    });
  // le miroir : il s'admire
  group(
    {
      pivot: [X3 + 1500, GY],
      flow: true,
      show: (t) => t > tMaq - 0.5,
      anim: (t) => ({
        y: 600 * (1 - E(t, tMaq - 0.5, tMaq - 0.1)),
        r: 3 * wob(t, tMaq - 0.1, 4, 6),
      }),
    },
    () => {
      P({
        pts: rect(X3 + 1488, GY - 300, 24, 330),
        fill: "#8a5a2c",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(X3 + 1500, GY - 480, 190, 230, 28),
        smooth: true,
        fill: "#f2b134",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(X3 + 1500, GY - 480, 160, 200, 28),
        smooth: true,
        fill: "#dff3fb",
        stock: "sugar",
        lift: 0,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w * 0.2} ${h * 0.5}L${w * 0.5} ${h * 0.14}" stroke="#fff" stroke-width="22" opacity=".8" stroke-linecap="round"/><circle cx="${w * 0.5}" cy="${h * 0.56}" r="${w * 0.22}" fill="#f7477f"/><path d="M${w * 0.6} ${h * 0.5}l${w * 0.2} ${h * 0.04}l${-w * 0.1} ${h * 0.12}Z" fill="${INK}"/><circle cx="${w * 0.52}" cy="${h * 0.5}" r="10" fill="#fff"/><circle cx="${w * 0.53}" cy="${h * 0.5}" r="5" fill="${INK}"/>`,
      });
    },
  );
  sfx(tMaq - 0.1, "chime", 0.3);
  // la savante, dans les roseaux : elle observe aux jumelles et elle note
  for (let i = 0; i < 8; i++) {
    const rx = X3 + 1900 + i * 60;
    P({
      pts: strip(
        [
          [rx, GY + 80],
          [rx + 10, GY - 200],
          [rx + 30, GY - 420 - (i % 3) * 60],
        ],
        28,
        5,
      ),
      smooth: true,
      fill: i % 2 ? "#7fae5a" : "#5f9a4c",
      stock: "roche",
      lift: i > 4 ? 8 : 2,
      jmp: 0,
      flow: true,
      pivot: [rx, GY + 80],
      anim: (t) => ({ r: 3 * Math.sin(t * 1.2 + i) }),
    });
  }
  savant(X3 + 2110, GY + 60, {
    s: 0.9,
    pose: (t) => ({
      aL: 30 + 70 * E(t, tSavants - 0.3, tSavants),
      aR: 20,
      head: 4 * Math.sin(t * 1.6),
      brows: E(t, tMaq - 0.2, tMaq + 0.2),
      eyes: t > tMaq - 0.1 && t < tParf ? 2 : 0,
      mouth: t > tMaq2 ? 0 : 1,
      look: [-1, 0],
    }),
  });
  // son carnet, fixe à l'écran : « maquillage », souligné deux fois
  P({
    layer: "hud",
    pts: rect(110, 80, 620, 330, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -3,
    tin: tSavants - 0.2,
    from: [-80, -60, -10],
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".5"/>`,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.34}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="40" fill="#55607a">Carnet d'observation</text><text x="${w / 2}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="#d92a66">maquillage</text><path d="M${w * 0.16} ${h * 0.76}H${w * 0.84}M${w * 0.2} ${h * 0.84}H${w * 0.8}" stroke="#d92a66" stroke-width="7" stroke-linecap="round"/>`,
  });
  pointInt(1640, 250, { layer: "hud", tin: tMaq - 0.3, tout: tParf - 0.1 });
  S.cam = camKeys([
    [M0 - 0.2, { x: 960, y: 520, z: 1.05 }],
    [tBien, { x: 950, y: 500, z: 1.2 }, "lin"],
    [tSeduire - 0.32, { x: 930, y: 480, z: 1.3 }, "lin"],
    [tSeduire - 0.3, { x: 3000, y: 520, z: 1.0 }, "hold"],
    [tRajoutent + 0.4, { x: 3160, y: 500, z: 1.14 }, "lin"],
    [tFrottent - 0.52, { x: 3200, y: 490, z: 1.2 }, "lin"],
    [tFrottent - 0.5, { x: X3 + 900, y: 520, z: 1.1 }, "hold"],
    [tHuile, { x: X3 + 880, y: 480, z: 1.3 }, "lin"],
    [tHuile + 0.5, { x: X3 + 760, y: 430, z: 1.7 }, "io"],
    [tMaq - 0.6, { x: X3 + 780, y: 430, z: 1.76 }, "lin"],
    [tMaq - 0.1, { x: X3 + 1150, y: 480, z: 1.15 }, "io"],
    [tParf, { x: X3 + 1160, y: 480, z: 1.2 }, "lin"],
    [tSavants - 0.2, { x: X3 + 1900, y: 520, z: 1.3 }, "io"],
    [FIN + 0.3, { x: X3 + 1930, y: 510, z: 1.4 }, "lin"],
  ]);
}
// ===== Décor S : le saumon. 1) dans l'assiette  2) dans la mer, il mange des crevettes =====
{
  const S = set("S", [["world", 1]], { res: 1.5 });
  const S0 = COUPE.SAUMON,
    FIN = COUPE.FIN,
    tAssiette = cue("e-4", "assiette"),
    tRose = cue("e-4", "rose"),
    tLui = cue("e-4", "Lui"),
    tMange = cue("e-4", "mange"),
    tCrev = cue("e-4", "crevettes");
  // ---------- 1) la table : la nappe à carreaux, l'assiette, la tranche de saumon ----------
  P({
    pts: rect(-500, -700, 2900, 2400),
    fill: "#e0473a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".5"/>`,
  });
  lueur(960, 400, 1300, 800, "#fff6dc", { a: 0.4 });
  P({
    pts: oval(960, 560, 520, 420, 40),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  P({ pts: bague(960, 560, 400, 16, 60), fill: "#d6e4ee", stock: "sugar", lift: 0, jmp: 0 });
  // la tranche de saumon : rose orangé, avec ses lignes blanches
  P({
    pts: [
      [640, 520],
      [760, 420],
      [1080, 400],
      [1280, 480],
      [1300, 600],
      [1120, 690],
      [780, 690],
      [650, 620],
    ],
    smooth: true,
    fill: "#f4866a",
    stock: "coton",
    lift: 6,
    jmp: 0,
    pivot: [960, 560],
    flow: true,
    anim: (t) => ({ s: 1 + 0.06 * wob(t, tRose, 4, 5), r: 2 * Math.sin(t * 2) }),
    extra: (w, h) =>
      Array.from(
        { length: 7 },
        (_, k) =>
          `<path d="M${w * (0.12 + k * 0.125)} ${h * 0.1}q${w * 0.06} ${h * 0.4} 0 ${h * 0.8}" stroke="#fde3d6" stroke-width="10" fill="none"/>`,
      ).join(""),
  });
  // la rondelle de citron, le brin de persil, la fourchette
  P({
    pts: oval(1190, 760, 100, 100, 22),
    smooth: true,
    fill: "#ffe14d",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.36}" fill="#fff3a0"/>` +
      Array.from(
        { length: 8 },
        (_, k) =>
          `<path d="M${w / 2} ${h / 2}L${w / 2 + Math.cos(k * 0.785) * w * 0.36} ${h / 2 + Math.sin(k * 0.785) * h * 0.36}" stroke="#ffe14d" stroke-width="5"/>`,
      ).join(""),
  });
  P({
    pts: starPts(720, 760, 70, 34, 6, 0.3),
    smooth: true,
    fill: "#5f9a4c",
    stock: "roche",
    lift: 4,
    jmp: 0,
  });
  group(
    {
      pivot: [1640, 560],
      anim: (t) => ({ r: 8 + 3 * Math.sin(t * 3), x: 300 * (1 - E(t, S0, S0 + 0.4)) }),
      flow: true,
    },
    () => {
      P({
        pts: rrect(1620, 520, 40, 500, 16, 3),
        fill: "#c9d2da",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      for (let k = 0; k < 4; k++)
        P({
          pts: rrect(1586 + k * 30, 300, 16, 230, 7, 2),
          fill: "#c9d2da",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
      P({
        pts: rrect(1580, 500, 120, 60, 16, 3),
        fill: "#c9d2da",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
    },
  );
  // les pattes du nounours, de chaque côté de l'assiette
  for (const e of [-1, 1])
    P({
      pts: oval(960 + e * 760, 1010, 170, 130, 20),
      smooth: true,
      fill: "#a8743f",
      stock: "kraft",
      lift: 9,
      jmp: 0,
      flow: true,
      anim: (t) => ({ y: -20 * Math.abs(Math.sin(t * 5 + e)) }),
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.4}" rx="${w * 0.24}" ry="${h * 0.2}" fill="#d9a86c"/>`,
    });
  // ---------- 2) la mer : le saumon poursuit trois crevettes ----------
  const X2 = 4000;
  P({
    pts: rect(X2 - 900, -900, 3700, 2900),
    fill: "#3f8fb8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(X2 + 960, 0, 1500, 800, "#bfeaff", { a: 0.6 });
  for (let i = 0; i < 6; i++)
    P({
      pts: [
        [X2 - 200 + i * 420, -400],
        [X2 - 60 + i * 420, -400],
        [X2 - 320 + i * 420, 1500],
        [X2 - 500 + i * 420, 1500],
      ],
      fill: "#ffffff",
      alpha: 0.08,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.4 + i) }),
    });
  P({
    pts: band(X2 - 900, X2 + 2800, 930, 1900, 5, 30, 200),
    fill: "#2c6a8a",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (let i = 0; i < 7; i++)
    P({
      pts: strip(
        curve(
          [
            [X2 + 100 + i * 290, 980],
            [X2 + 130 + i * 290, 820],
            [X2 + 90 + i * 290, 680 - (i % 3) * 60],
          ],
          6,
        ),
        40,
        10,
      ),
      smooth: true,
      fill: i % 2 ? "#3f9a6a" : "#2f8a5a",
      stock: "roche",
      lift: 3,
      jmp: 0,
      pivot: [X2 + 100 + i * 290, 980],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 1.3 + i) }),
    });
  bubbles(X2 + 300, 100, 300, 800, 5, { r: 10 });
  // les crevettes s'enfuient ; il en avale une, puis deux, puis trois
  const sx = (t) => X2 + 300 + 330 * (t - tLui + 0.3);
  [0, 1, 2].forEach((i) => {
    const tm = tMange + 0.1 + i * 0.5;
    crevette(0, 0, {
      s: 0.5,
      d: 1,
      plein: () => 1,
      show: (t) => t < tm,
      anim: (t) => ({
        x: Math.max(sx(t) + 330, X2 + 900 + i * 230 + 250 * (t - tLui)),
        y: 500 + (i - 1) * 110 + 20 * Math.sin(t * 9 + i),
        r: 8 * Math.sin(t * 8 + i),
      }),
    });
    sfx(tm, "pop", 0.3);
  });
  // le saumon : argenté dehors, rose dedans (on le voit par la « fenêtre » de son ventre)
  group(
    {
      pivot: [0, 500],
      flow: true,
      anim: (t) => ({ x: sx(t), y: 16 * Math.sin(t * 3), r: 3 * Math.sin(t * 6) }),
    },
    () => {
      P({
        pts: [
          [-430, 500],
          [-600, 380],
          [-560, 500],
          [-600, 620],
        ],
        fill: "#7d94a8",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        pivot: [-430, 500],
        flow: true,
        anim: (t) => ({ r: 16 * Math.sin(t * 9) }),
      });
      P({
        pts: [
          [-60, 380],
          [40, 300],
          [120, 390],
        ],
        fill: "#7d94a8",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: [
          [-440, 500],
          [-280, 400],
          [0, 370],
          [220, 410],
          [330, 500],
          [220, 600],
          [0, 640],
          [-280, 600],
        ],
        smooth: true,
        fill: "#a9bccb",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        extra: (w, h) =>
          `<rect y="${h * 0.56}" width="${w}" height="${h * 0.44}" fill="#e6eef4"/>` +
          Array.from(
            { length: 12 },
            (_, k) =>
              `<circle cx="${w * (0.2 + rnd(k) * 0.5)}" cy="${h * (0.16 + rnd(k * 3) * 0.3)}" r="6" fill="#55708a"/>`,
          ).join(""),
        over: (w, h) =>
          `<circle cx="${w * 0.86}" cy="${h * 0.4}" r="20" fill="#fff"/><circle cx="${w * 0.87}" cy="${h * 0.4}" r="10" fill="${INK}"/><path d="M${w * 0.9} ${h * 0.6}q${w * 0.05} ${h * 0.06} ${w * 0.09} ${-h * 0.02}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      });
      // la fenêtre : sa chair rose
      P({
        pts: oval(-110, 510, 170, 70, 20),
        smooth: true,
        fill: "#f4866a",
        stock: "coton",
        lift: 2,
        jmp: 0,
        pivot: [-110, 510],
        flow: true,
        anim: (t) => ({
          s:
            1 +
            0.12 * wob(t, tMange + 0.1, 5, 6) +
            0.12 * wob(t, tMange + 0.6, 5, 6) +
            0.12 * wob(t, tMange + 1.1, 5, 6),
        }),
        extra: (w, h) =>
          Array.from(
            { length: 5 },
            (_, k) =>
              `<path d="M${w * (0.16 + k * 0.17)} 0q${w * 0.06} ${h * 0.5} 0 ${h}" stroke="#fde3d6" stroke-width="7" fill="none"/>`,
          ).join(""),
      });
    },
  );
  S.cam = camKeys([
    [S0 - 0.2, { x: 960, y: 560, z: 1.0 }],
    [tRose, { x: 960, y: 550, z: 1.2 }, "lin"],
    [tLui - 0.32, { x: 960, y: 550, z: 1.3 }, "lin"],
    [tLui - 0.3, { x: X2 + 800, y: 520, z: 1.0 }, "hold"],
    [tMange, { x: X2 + 1200, y: 520, z: 1.1 }, "lin"],
    [FIN + 0.3, { x: X2 + 1900, y: 520, z: 1.2 }, "lin"],
  ]);
}

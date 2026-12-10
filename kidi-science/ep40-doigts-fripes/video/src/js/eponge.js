/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décors B, X et Y : la paillasse du laboratoire.
// B : l'idée de l'éponge (la peau boirait l'eau et gonflerait), démentie par la mesure (le doigt est plus fin) et par le
//     doigt au nerf abîmé, qui reste lisse.
// X : le test des billes mouillées (doigts lisses contre doigts fripés).
// Y : ce qu'on ne sait pas encore (la chercheuse cherche toujours).
const TABLE = 820;
// le fond commun : mur, étagère, paillasse
function labo(x0, x1) {
  P({
    layer: "board",
    pts: rect(x0 - 700, -400, x1 - x0 + 1400, 1880),
    fill: "#e6efe2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  P({
    pts: band(x0 - 700, x1 + 700, TABLE, 1500, 4, 5, 200),
    fill: "#d9a866",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(x0 - 700, TABLE + 4, x1 - x0 + 1400, 24, 2, 2),
    fill: "#eccb94",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
}
// un bocal en verre (en coupe) rempli d'eau : renvoie la boîte où poser ce qui trempe
function bocal(x0, x1, y0, lvl, o = {}) {
  const cb = clipbox(x0 + 12, y0, x1 - x0 - 24, TABLE - y0 - 12);
  P({
    into: cb,
    pts: rect(x0 + 12, lvl, x1 - x0 - 24, 400),
    fill: "#5fb0e0",
    alpha: 0.9,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: (o.level ? o.level(t) : 0) + 2 * Math.sin(t * 2.2 + x0) }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="12" fill="#bfe6ff"/>`,
  });
  return cb;
}
function bocalVerre(x0, x1, y0) {
  P({
    pts: rect(x0 - 10, y0 - 10, x1 - x0 + 20, TABLE - y0 + 12),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 20,
    free: `<path d="M${x0} ${y0}V${TABLE - 34}Q${x0} ${TABLE - 6} ${x0 + 30} ${TABLE - 6}H${x1 - 30}Q${x1} ${TABLE - 6} ${x1} ${TABLE - 34}V${y0}" fill="#ffffff" fill-opacity=".12" stroke="#e9f6ff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x0 + 34} ${y0 + 40}V${TABLE - 90}" stroke="#ffffff" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>`,
  });
}
// un doigt dressé (pour la mesure) ; k = 0 lisse, 1 fripé (un peu plus fin)
function doigtDresse(x, y, k, o = {}) {
  const w = k ? 96 : 112;
  return P({
    pts: rrect(x - w / 2, y - 340, w, 360, w / 2 - 2),
    fill: PEAU,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    ...o,
    over: k
      ? (W, H) =>
          [0, 1, 2, 3]
            .map(
              (j) =>
                `<path d="M${16 + j * 21} 26q-10 18 0 36t0 36t0 36t0 30" stroke="#c98f6a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
            )
            .join("")
      : (W, H) =>
          `<path d="M22 ${H * 0.42}q${W / 2 - 22} 12 ${W - 44} 0" stroke="#c98f6a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,
  });
}
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const B0 = T("b"),
    tCru = cue("b-1", "cru"),
    tPeau = cue("b-1", "peau"),
    tEponge = cue("b-1", "éponge"),
    tGonflait = cue("b-1", "gonflait"),
    B2 = cue("b-2"),
    tLogique = cue("b-2", "logique"),
    B3 = cue("b-3"),
    tSauf = cue("b-3", "Sauf"),
    tGros = cue("b-3", "gros"),
    tMesure = cue("b-3", "Mesure"),
    tFins = cue("b-3", "fins"),
    B4 = cue("b-4"),
    tNerf = cue("b-4", "nerf"),
    tAbime = cue("b-4", "abîmé"),
    tLisse = cue("b-4", "lisse"),
    B5 = cue("b-5"),
    tCorps = cue("b-5", "corps"),
    tExpres = cue("b-5", "exprès"),
    C0 = T("c");
  const tDrop = tEponge - 0.45; // l'éponge tombe dans l'eau
  const swell = (t) => EASES.io(lin(t, tEponge + 0.1, tGonflait + 0.6));
  S.ones = (t) => (t > tDrop - 0.1 && t < tDrop + 0.7) || (t > tSauf - 0.1 && t < tSauf + 0.5);
  sfx(tDrop + 0.3, "plouf", 0.45);
  sfx(tEponge + 0.3, "bulles", 0.4);
  sfx(tGonflait, "gonfle", 0.4);
  sfx(tLogique + 0.2, "chime", 0.35);
  sfx(tMesure, "tic", 0.6);
  sfx(tFins, "pop", 0.5);
  sfx(B4 + 0.5, "plouf", 0.35);
  sfx(tAbime, "zap", 0.3);
  S.cam = camKeys([
    [B0, { x: 480, y: 600, z: 1.3 }, "hold"],
    [tPeau, { x: 490, y: 600, z: 1.36 }, "lin"],
    [tEponge + 0.3, { x: 470, y: 640, z: 1.6 }],
    [tGonflait, { x: 475, y: 640, z: 1.66 }, "lin"],
    [tGonflait + 0.7, { x: 700, y: 600, z: 1.25 }],
    [B3, { x: 710, y: 600, z: 1.3 }, "lin"],
    [tSauf + 0.5, { x: 900, y: 560, z: 1.6 }],
    [tGros, { x: 905, y: 556, z: 1.66 }, "lin"],
    [tMesure - 0.1, { x: 1500, y: 520, z: 1.2 }],
    [tFins, { x: 1505, y: 500, z: 1.3 }, "lin"],
    [tFins + 0.4, { x: 1680, y: 400, z: 1.9 }],
    [B4, { x: 1685, y: 398, z: 1.96 }, "lin"],
    [B4 + 0.9, { x: 2400, y: 520, z: 1.15 }],
    [tNerf, { x: 2405, y: 515, z: 1.2 }, "lin"],
    [tAbime + 0.4, { x: 2390, y: 360, z: 1.7 }],
    [B5, { x: 2392, y: 356, z: 1.76 }, "lin"],
    [tCorps, { x: 2400, y: 480, z: 1.25 }],
    [C0 - 0.4, { x: 2400, y: 470, z: 1.32 }, "lin"],
    [C0 + 0.1, { x: 2340, y: 250, z: 3.4 }, "in"],
  ]);
  labo(0, 2900);
  fenetre(1050, 80, 300, 320, { layer: "board" });
  // l'étagère aux bocaux
  P({
    layer: "board",
    pts: rect(120, 330, 620, 26, 3, 2),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  [
    [200, 90, 150, "#8fd3ff"],
    [330, 110, 110, "#f2b134"],
    [470, 80, 180, "#d9486e"],
    [620, 100, 130, "#3a9d6e"],
  ].forEach(([x, w, h, fill]) =>
    P({
      layer: "board",
      pts: rrect(x - w / 2, 330 - h, w, h, 16),
      fill,
      alpha: 0.85,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (W, H) => `<rect x="0" y="0" width="${W}" height="20" fill="#fbf8f0"/>`,
    }),
  );
  horloge(1750, 210, 84, { layer: "board", jmp: 0 });
  // --- 1. le bocal et l'éponge ---
  const EX = 450,
    LV = 620;
  const cb = bocal(240, 660, 540, LV, {
    level: (t) => 16 * swell(t) + 8 * wob(t, tDrop + 0.3, 2.2, 3),
  });
  bubbles(280, LV + 40, 340, 140, 5, {
    into: cb,
    r: 6,
    speed: 60,
    fill: "#e8f6ff",
    jmp: 0,
    show: (t) => t > tDrop + 0.3 && swell(t) < 0.98,
  });
  P({
    pts: rrect(EX - 95, -52, 190, 104, 16),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    show: (t) => t > tDrop - 0.05,
    anim: (t) => ({
      y:
        lerp(-200, LV + 16, EASES.in(lin(t, tDrop, tDrop + 0.3))) -
        20 * Math.max(0, wob(t, tDrop + 0.3, 2.5, 4)) +
        4 * Math.sin(t * 1.8),
      s: 1 + 0.32 * swell(t) + 0.04 * Math.sin(t * 5) * (swell(t) > 0 && swell(t) < 1 ? 1 : 0),
      r: 4 * Math.sin(t * 1.3),
    }),
    over: (w, h) =>
      [
        [30, 28, 9],
        [80, 60, 12],
        [130, 30, 8],
        [158, 72, 10],
        [50, 78, 7],
        [108, 22, 6],
      ]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e0a92a"/>`)
        .join("") + `<rect x="0" y="${h - 22}" width="${w}" height="22" fill="#3a9d6e"/>`,
  });
  bocalVerre(240, 660, 540);
  eclabousse(tDrop + 0.3, EX, LV, 8, { seed: 4 });
  // --- l'idée fausse : un doigt qui boirait l'eau et gonflerait (en pointillés) ---
  const IX = 900;
  doigtDresse(IX, TABLE - 10, 0, {
    tin: tPeau - 0.1,
    tout: tMesure + 0.2,
    from: [0, 300, 0],
    to: [0, 300, 0],
    snd: "pop",
    pivot: [IX, TABLE - 10],
  });
  P({
    pts: rrect(IX - 80, TABLE - 380, 160, 400, 76),
    fill: "none",
    lift: 0,
    pad: 10,
    jmp: 0,
    pivot: [IX, TABLE - 10],
    flow: true,
    show: (t) => t > tGonflait - 0.2 && t < tMesure + 0.2,
    anim: (t) => ({
      s:
        0.75 + 0.25 * EASES.back(lin(t, tGonflait - 0.2, tGonflait + 0.4)) + 0.03 * Math.sin(t * 5),
      a: 1 - E(t, tSauf + 0.6, tSauf + 1) * 0.5,
    }),
    free: `<rect x="${IX - 80}" y="${TABLE - 380}" width="160" height="400" rx="76" fill="#5fb0e0" fill-opacity=".25" stroke="#2f7fc4" stroke-width="7" stroke-dasharray="18 14"/>`,
  });
  // les gouttes que la peau « boirait »
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(0, 0, 10, 14, 10),
      smooth: true,
      fill: "#5fb0e0",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > tGonflait - 0.3 && t < B3,
      anim: (t) => {
        const u = (((t * 0.9 + i / 5) % 1) + 1) % 1,
          a = i * 1.26 + 0.4;
        return {
          x: IX + Math.cos(a) * 190 * (1 - u),
          y: TABLE - 200 + Math.sin(a) * 190 * (1 - u),
          a: Math.sin(u * Math.PI),
          s: 1 - 0.5 * u,
        };
      },
    });
  verdict(IX + 120, TABLE - 420, true, { r: 54, tin: tLogique, tout: tSauf, jmp: 0 });
  verdict(IX + 120, TABLE - 420, false, { r: 60, tin: tSauf + 0.15, tout: tMesure + 0.2, jmp: 0 });
  // --- 2. la mesure : avant le bain, le doigt remplit la pince ; après, il flotte dedans ---
  [
    [1340, 0, "avant le bain"],
    [1680, 1, "après le bain"],
  ].forEach(([x, k, txt], n) => {
    const t0 = tMesure - 0.2 + n * 0.25;
    doigtDresse(x, TABLE - 10, k, { tin: t0, from: [0, 300, 0], snd: n ? false : "pop" });
    // la pince à mesurer : toujours le même écart
    const g = { tin: t0 + 0.25, from: [0, -260, 0], snd: false, jmp: 0 };
    P({
      ...g,
      pts: rrect(x - 130, TABLE - 420, 260, 44, 12),
      fill: "#2f6fd0",
      stock: "sugar",
      lift: 8,
    });
    [-1, 1].forEach((d) =>
      P({
        ...g,
        pts: rect(x + d * 69 - 13, TABLE - 390, 26, 190),
        fill: "#2f6fd0",
        stock: "sugar",
        lift: 7,
      }),
    );
    P({
      ...g,
      pts: rrect(x - 120, TABLE - 500, 240, 62, 14),
      fill: "#fbf8f0",
      stock: "fine",
      lift: 6,
      rot: n ? 2 : -2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 13}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">${txt}</text>`,
    });
  });
  // l'écart qui apparaît de chaque côté du doigt fripé
  [-1, 1].forEach((d) =>
    P({
      pts: rect(1680 + d * 52 - 4, TABLE - 380, 8, 170),
      fill: "#ffd84a",
      lift: 9,
      jmp: 0,
      tin: tFins,
      from: [0, 0, 0],
      snd: false,
      flow: true,
      anim: (t) => ({ a: 0.6 + 0.4 * Math.sin(t * 9), sx: 1 + 0.4 * Math.sin(t * 9) }),
    }),
  );
  // --- 3. la main qui sort du bain : un doigt au nerf abîmé reste lisse ---
  const MX = 2400;
  const cb3 = bocal(1980, 2240, 620, 680, {});
  const tUp = B4 + 0.5;
  mainOuverte(MX, 700, {
    sleeve: "#d9482f",
    arm: 900,
    fripe: () => 1,
    lisse: [1],
    wig: (t) => 0.5 * E(t, tCorps, tCorps + 0.3) * (1 - E(t, tExpres + 0.5, tExpres + 1)),
    show: (t) => t > tUp - 0.05,
    anim: (t) => ({
      y: 560 * (1 - EASES.back(lin(t, tUp, tUp + 0.5))) + 4 * Math.sin(t * 2),
      r: 2 * Math.sin(t * 1.3),
    }),
    more: (base, s, tips) => {
      // les nerfs (jaunes) : celui du majeur est interrompu
      tips.forEach(([tx, ty], f) => {
        const g = {
          ...base,
          fill: NERF,
          lift: 8,
          flow: true,
          show: (t) => t > tNerf - 0.2,
          anim: (t) => ({ a: E(t, tNerf - 0.2, tNerf + 0.2) }),
        };
        if (f !== 1)
          P({
            ...g,
            pts: strip(
              curve(
                [
                  [MX - 20 + f * 14, 690],
                  [tx - 6 + f * 4, 470],
                  [tx, ty + 60],
                ],
                6,
              ),
              9,
            ),
          });
        else {
          P({
            ...g,
            pts: strip(
              curve(
                [
                  [MX - 6, 690],
                  [tx - 2, 500],
                  [tx, 440],
                ],
                6,
              ),
              9,
            ),
          });
          P({
            ...g,
            pts: strip(
              [
                [tx, 360],
                [tx, ty + 60],
              ],
              9,
            ),
            fill: "#c9b46a",
          });
        }
      });
      const [bx] = tips[1];
      P({
        ...base,
        pts: starPts(bx, 400, 44, 20, 8, 0.2),
        fill: SANG,
        stock: "sugar",
        lift: 9,
        tin: tAbime - 0.1,
        from: [0, 0, -40],
        snd: false,
        anim: (t) => ({ s: 1 + 0.12 * Math.sin(t * 7) }),
      });
      // l'ordre qui file le long des nerfs intacts
      tips.forEach(([tx, ty], f) => {
        if (f === 1) return;
        const path = curve(
          [
            [MX - 20 + f * 14, 690],
            [tx - 6 + f * 4, 470],
            [tx, ty + 60],
          ],
          6,
        );
        for (let i = 0; i < 2; i++)
          P({
            ...base,
            pts: oval(0, 0, 11, 11, 10),
            smooth: true,
            fill: "#fff6c4",
            lift: 9,
            flow: true,
            show: (t) => t > tCorps - 0.2,
            anim: (t) => {
              const u = (((t * 1.3 + i / 2 + f * 0.17) % 1) + 1) % 1,
                p = along(path, u);
              return { x: p[0], y: p[1], a: Math.sin(u * Math.PI) };
            },
          });
      });
    },
  });
  bocalVerre(1980, 2240, 620);
  for (let i = 0; i < 4; i++)
    P({
      pts: oval(0, 0, 9, 13, 10),
      smooth: true,
      fill: "#8fd0f5",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tUp + 0.5,
      anim: (t) => {
        const u = (((t * 0.8 + i * 0.27) % 1) + 1) % 1;
        return { x: MX - 88 + i * 59, y: 330 + 420 * u * u, a: 1 - u * u };
      },
    });
  // un peu de premier plan, flou
  P({
    layer: "front",
    pts: rrect(-300, 930, 520, 400, 40),
    fill: "#8fd3ff",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "l'idée d'avant : la peau boit l'eau et gonfle", {
    tin: tGonflait,
    tout: tSauf + 0.2,
    fs: 52,
  });
  label(110, 930, "après le bain, le doigt est plus fin !", {
    tin: tFins + 0.1,
    tout: B4 + 0.5,
    fs: 54,
  });
  label(110, 930, "nerf abîmé : le doigt reste lisse", {
    tin: tLisse - 0.2,
    tout: B5 + 0.6,
    fs: 54,
  });
  label(110, 930, "c'est donc le corps qui commande", {
    tin: tExpres - 0.2,
    tout: C0 - 0.3,
    fs: 54,
  });
}
{
  // --- X : le test des billes mouillées ---
  const S = set("X", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const X0 = cue("d-3") - 0.3,
    tTest = cue("d-3", "test"),
    tFripes = cue("d-3", "fripés"),
    tVite = cue("d-3", "vite"),
    X1 = cue("d-4") - 0.2;
  const tGo = tTest - 0.3;
  S.ones = (t) => t > tGo && t < X1;
  S.cam = camKeys([
    [X0, { x: 960, y: 540, z: 1.0 }, "hold"],
    [tTest, { x: 960, y: 548, z: 1.05 }, "lin"],
    [tFripes, { x: 965, y: 560, z: 1.1 }, "lin"],
    [tVite - 0.3, { x: 1100, y: 570, z: 1.2 }],
    [X1, { x: 1300, y: 560, z: 1.38 }],
  ]);
  labo(0, 1920);
  // le chronomètre
  const CX = 960,
    CY = 230;
  P({ layer: "board", pts: rect(CX - 14, CY - 130, 28, 40), fill: "#8b95a6", lift: 5, jmp: 0 });
  P({
    layer: "board",
    pts: oval(CX, CY, 104, 104, 30),
    smooth: true,
    fill: "#3a4252",
    lift: 7,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(CX, CY, 86, 86, 30),
    smooth: true,
    fill: "#fbf8f0",
    lift: 2,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rect(CX - 5, CY - 72, 10, 80),
    fill: SANG,
    lift: 4,
    pivot: [CX, CY],
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 360 * lin(t, tGo, tGo + 6) }),
  });
  brass(CX, CY, "board", 9);
  const lane = (cx, fripe, period, slip, txt) => {
    const xb = cx - 190,
      xx = cx + 190,
      UP = 330,
      DOWN = 470,
      S_ = 0.45;
    // les voyages : [départ, réussi ?]
    const trips = [];
    for (let k = 0; k < 7; k++) trips.push([tGo + k * period, k !== slip]);
    const cur = (t) => {
      for (let k = trips.length - 1; k >= 0; k--) if (t >= trips[k][0]) return k;
      return -1;
    };
    const hand = (t) => {
      const k = cur(t);
      if (k < 0) return [xb, UP];
      const u = Math.min(1, (t - trips[k][0]) / period);
      if (u < 0.2) return [xb, lerp(UP, DOWN, ease(u / 0.2))];
      if (u < 0.7) {
        const v = ease((u - 0.2) / 0.5);
        return [lerp(xb, xx, v), DOWN - 150 * Math.sin(Math.PI * v)];
      }
      if (u < 0.78) return [xx, DOWN];
      const v = ease((u - 0.78) / 0.22);
      return [lerp(xx, xb, v), lerp(DOWN, UP, Math.sin((Math.PI * v) / 2))];
    };
    const tipY = 475 * S_ + 18; // du bas de la paume au bout des doigts (la main pointe vers le bas)
    // la table de cette piste : le bol d'eau, la boîte d'arrivée, l'étiquette
    P({
      pts: rrect(cx - 170, 60, 340, 70, 14),
      fill: "#fbf8f0",
      stock: "fine",
      lift: 6,
      jmp: 0,
      rot: fripe ? 2 : -2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="${INK}">${txt}</text>`,
    });
    const bowl = clipbox(xb - 130, TABLE - 120, 260, 110);
    P({
      into: bowl,
      pts: rect(xb - 130, TABLE - 90, 260, 100),
      fill: "#5fb0e0",
      alpha: 0.9,
      lift: 0,
      pad: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ y: 2 * Math.sin(t * 3 + cx) }),
    });
    // les billes
    const done = (t) => trips.filter(([t0, ok]) => ok && t >= t0 + 0.72 * period).length;
    let nOk = 0;
    const owner = []; // quelle bille part à quel voyage
    trips.forEach(([, ok], k) => {
      owner.push(nOk);
      if (ok) nOk++;
    });
    for (let m = 0; m < 6; m++) {
      const home = [xb - 84 + m * 34, TABLE - 46 - (m % 2) * 18],
        slot = [xx - 68 + (m % 4) * 44, TABLE - 40 - Math.floor(m / 4) * 44];
      const col = ["#d9486e", "#ffd84a", "#3a9d6e", "#f2812e", "#8fd3ff", "#b07ad9"][m];
      P({
        pts: oval(0, 0, 20, 20, 16),
        smooth: true,
        fill: col,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        flow: true,
        anim: (t) => {
          let pos = home;
          trips.forEach(([t0, ok], k) => {
            if (owner[k] !== m) return;
            const u = (t - t0) / period;
            if (u < 0.2) return;
            const [hx, hy] = hand(Math.min(t, t0 + 0.72 * period));
            if (ok) pos = u < 0.72 ? [hx, hy + tipY] : slot;
            else if (u < 0.45) pos = [hx, hy + tipY];
            else {
              // elle glisse des doigts et retombe dans le bol
              const [sx, sy] = hand(t0 + 0.45 * period),
                v = Math.min(1, (u - 0.45) / 0.3);
              pos = [lerp(sx, home[0], v), lerp(sy + tipY, home[1], v * v)];
            }
          });
          return { x: pos[0], y: pos[1] };
        },
        over: (w, h) =>
          `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="5" fill="#fff" opacity=".8"/>`,
      });
    }
    P({
      pts: rect(xb - 150, TABLE - 124, 300, 130),
      fill: "none",
      lift: 5,
      jmp: 0,
      pad: 16,
      free: `<path d="M${xb - 140} ${TABLE - 118}Q${xb - 130} ${TABLE - 4} ${xb - 70} ${TABLE - 4}H${xb + 70}Q${xb + 130} ${TABLE - 4} ${xb + 140} ${TABLE - 118}" fill="#ffffff" fill-opacity=".14" stroke="#e9f6ff" stroke-width="12" stroke-linecap="round"/>`,
    });
    P({
      pts: rect(xx - 110, TABLE - 100, 220, 100),
      fill: "none",
      lift: 5,
      jmp: 0,
      pad: 12,
      free: `<path d="M${xx - 104} ${TABLE - 96}V${TABLE - 6}H${xx + 104}V${TABLE - 96}" fill="none" stroke="#8a5a3a" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>`,
    });
    // la main, doigts vers le bas
    mainOuverte(0, 0, {
      s: S_,
      arm: 900,
      sleeve: fripe ? "#d9482f" : "#2f6fd0",
      fripe: () => (fripe ? 1 : 0),
      anim: (t) => {
        const [x, y] = hand(t);
        return { x, y, r: 180 + 4 * Math.sin(t * 9) * (fripe ? 0 : 1) };
      },
    });
    compteur(cx - 36, 170, 1, done, { w: 72, h: 100 });
    if (slip >= 0)
      eclabousse(trips[slip][0] + 0.75 * period, xb, TABLE - 90, 6, { seed: 9, v: 360 });
    return trips;
  };
  const tr0 = lane(470, 0, 1.25, 2, "doigts lisses");
  lane(1450, 1, 0.93, -1, "doigts fripés");
  sfx(tGo, "chime", 0.4);
  sfx(tr0[2][0] + 0.75 * 1.25, "plouf", 0.4);
  for (let k = 0; k < 5; k++) sfx(tGo + k * 0.93 + 0.72 * 0.93, "tic", 0.5);
  verdict(1450, 330, true, { r: 70, tin: tVite - 0.2, tout: X1 - 0.1, jmp: 0 });
  label(110, 930, "billes mouillées : les doigts fripés vont plus vite", {
    tin: tFripes,
    tout: X1 - 0.3,
    fs: 50,
  });
}
{
  // --- Y : ce qu'on ne sait pas encore ---
  const S = set("Y", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const E0 = T("e"),
    tTout = cue("e-1", "tout"),
    E2 = cue("e-2"),
    tPersonne = cue("e-2", "personne"),
    tPeutEtre = cue("e-2", "Peut-être"),
    tSentirait = cue("e-2", "sentirait"),
    tCherchent = cue("e-2", "cherchent"),
    Z0 = T("z");
  S.cam = camKeys([
    [E0, { x: 700, y: 520, z: 1.25 }, "hold"],
    [E2, { x: 705, y: 516, z: 1.32 }, "lin"],
    [tPersonne + 0.5, { x: 960, y: 520, z: 1.05 }],
    [tPeutEtre, { x: 962, y: 520, z: 1.08 }, "lin"],
    [tSentirait, { x: 1400, y: 600, z: 1.6 }],
    [tCherchent - 0.3, { x: 1405, y: 600, z: 1.66 }, "lin"],
    [tCherchent + 0.4, { x: 960, y: 520, z: 1.05 }],
    [Z0, { x: 955, y: 516, z: 1.1 }, "lin"],
  ]);
  sfx(tPersonne, "pop", 0.5);
  sfx(tSentirait, "zap", 0.25);
  labo(0, 1920);
  fenetre(120, 80, 300, 320, { layer: "board" });
  // « tout le temps » : l'horloge tourne, tourne…
  const QX = 1180,
    QY = 250,
    QR = 96;
  P({
    layer: "board",
    pts: oval(QX, QY, QR, QR, 30),
    smooth: true,
    fill: "#e4572e",
    lift: 7,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(QX, QY, QR * 0.81, QR * 0.81, 30),
    smooth: true,
    fill: "#fbf8f0",
    lift: 2,
    jmp: 0,
  });
  [
    [0.42, 12, INK, 40],
    [0.7, 8, "#d9482f", 480],
  ].forEach(([len, w, fill, speed]) =>
    P({
      layer: "board",
      pts: rect(QX - w / 2, QY - QR * len, w, QR * (len + 0.06)),
      fill,
      lift: 4,
      pivot: [QX, QY],
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: speed * (t - E0) }),
    }),
  );
  brass(QX, QY, "board", 9);
  // la main fripée « tout le temps » : elle salue
  mainOuverte(700, 830, {
    s: 0.9,
    sleeve: "#d9482f",
    fripe: () => 1,
    wig: () => 0.6,
    anim: (t) => ({
      r: 6 * Math.sin(t * 2.4),
      y: 500 * (1 - EASES.back(lin(t, E0 + 0.1, E0 + 0.6))),
    }),
  });
  // la chercheuse
  personnage(1080, 700, {
    s: 1.3,
    suit: "#fbf8f0",
    pants: "#2f4a7a",
    coiffe: "long",
    hair: "#3b2a20",
    show: (t) => t > tPersonne - 0.4,
    anim: (t) => ({
      x: 600 * (1 - EASES.out(lin(t, tPersonne - 0.3, tPersonne + 0.3))),
      y: 5 * Math.sin(t * 2),
    }),
    pose: (t) => ({
      aR: 150 + 8 * Math.sin(t * 6),
      aL: 20,
      head: 8 * Math.sin(t * 1.5),
      mouth: t > tCherchent ? 0 : 1,
      eyes: 0,
      look: [Math.sin(t * 1.2) * 3, -3],
    }),
  });
  // les points d'interrogation
  [
    [1000, 150, 150, 0],
    [1230, 110, 110, 0.15],
    [860, 230, 90, 0.3],
  ].forEach(([x, y, size, d], i) =>
    letters("?", x, y, {
      size,
      tin: tPersonne + d,
      tout: Z0 - 0.3 + d * 0.3,
      shift: i * 2,
      seed: i * 9,
      jmp: 0,
      snd: false,
      anim: (t) => ({ y: 12 * Math.sin(t * 2.2 + i * 2), r: 8 * Math.sin(t * 1.6 + i) }),
    }),
  );
  // « on sentirait moins bien » : un doigt lisse et un doigt fripé touchent des petits grains
  [
    [1300, 0],
    [1520, 1],
  ].forEach(([x, k]) => {
    P({
      pts: rrect(x - (k ? 44 : 52), TABLE - 620, k ? 88 : 104, 600, 44),
      fill: PEAU,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      tin: tPeutEtre + k * 0.15,
      tout: tCherchent + 0.2,
      from: [0, -500, 0],
      to: [0, -500, 0],
      snd: false,
      flow: true,
      anim: (t) => ({ y: -14 * Math.abs(Math.sin(t * 3 + k)) }),
      over: k
        ? (W, H) =>
            [0, 1, 2, 3]
              .map(
                (j) =>
                  `<path d="M${14 + j * 19} ${H - 150}q-9 18 0 36t0 36t0 36" stroke="#c98f6a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
              )
              .join("")
        : undefined,
    });
    for (let i = 0; i < 5; i++)
      P({
        pts: oval(x - 60 + i * 30, TABLE - 12, 9, 9, 10),
        smooth: true,
        fill: "#8a5a3a",
        lift: 2,
        jmp: 0,
        tin: tPeutEtre + 0.1,
        tout: tCherchent + 0.2,
        snd: false,
      });
    // le signal du toucher (jaune) : net pour le doigt lisse, faible pour le doigt fripé
    P({
      pts: starPts(x, TABLE - 110, k ? 26 : 56, k ? 12 : 26, 8, 0.2),
      fill: NERF,
      stock: "sugar",
      lift: 8,
      jmp: 0,
      flow: true,
      show: (t) => t > tSentirait - 0.1 && t < tCherchent + 0.2,
      anim: (t) => ({ s: 1 + 0.25 * Math.sin(t * 8 + k), r: 40 * t, a: k ? 0.55 : 1 }),
    });
  });
  P({
    layer: "front",
    pts: rrect(1700, 930, 520, 400, 40),
    fill: "#f2b134",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "pourquoi pas tout le temps ? on ne sait pas encore", {
    tin: tPersonne + 0.6,
    tout: tSentirait - 0.1,
    fs: 50,
  });
  label(110, 930, "peut-être qu'on sentirait moins bien", {
    tin: tSentirait + 0.2,
    tout: Z0 - 0.3,
    fs: 54,
  });
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le fer vu de tout près. Les grains de fer (gris), l'oxygène de l'air (rouge, par deux), l'eau qui les aide :
//           ils s'accrochent et fabriquent la rouille, qui gonfle, s'écaille, et laisse le fer du dessous rouiller à son tour.
{
  const S = set(
    "B",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.16, 2.6],
    ],
    { res: 2 },
  );
  const tFer = cue("b-1", "fer"),
    tAdore = cue("b-1", "adore"),
    tOxy = cue("b-1", "oxygène"),
    tEau = cue("b-1", "eau"),
    tAccroche = cue("b-1", "accrochent"),
    tFabriquent = cue("b-1", "fabriquent"),
    tMatiere = cue("b-1", "matière"),
    B2 = cue("b-2"),
    tNon = cue("b-3", "Non"),
    tFerB = cue("b-3", "fer"),
    tOxyB = cue("b-3", "oxygène"),
    tColles = cue("b-3", "collés"),
    tSolide = cue("b-3", "solide"),
    tGonfle = cue("b-3", "gonfle"),
    tEcaille = cue("b-3", "écaille"),
    tDessous = cue("b-3", "dessous"),
    tTour = cue("b-3", "tour");
  const X0 = 150,
    DX = 135,
    R = 62,
    YS = [620, 750, 880, 1010],
    xi = (i) => X0 + i * DX,
    tDock = (i) => tAccroche - 0.1 + i * 0.05, // l'oxygène arrive sur le grain de fer i
    tBlob = (i) => tAccroche + 0.75 + i * 0.09, // la rouille apparaît
    gonfle = (t) => E(t, tGonfle - 0.1, tGonfle + 0.5),
    part = (t, i) => clamp((t - (tEcaille - 0.05) - i * 0.03) / 1.15),
    tBlob2 = (i) => tTour - 0.75 + (i - 3) * 0.09;
  S.ones = (t) =>
    (t > tAccroche - 0.2 && t < tFabriquent + 0.6) || (t > tEcaille - 0.2 && t < tEcaille + 1.3);
  S.jump = jumpAt([[tEcaille, 0.5]]);
  sfx(tFer, "pop", 0.35);
  sfx(tAdore, "chime", 0.3);
  sfx(tEau, "goutte", 0.4);
  sfx(tEau + 0.3, "goutte", 0.3);
  sfx(tAccroche, "tic", 0.5);
  sfx(tAccroche + 0.3, "tic", 0.4);
  sfx(tFabriquent, "gonfle", 0.3);
  sfx(tMatiere + 0.2, "chime", 0.3);
  sfx(tFerB, "pop", 0.35);
  sfx(tOxyB, "pop", 0.35);
  sfx(tColles, "pop-gros", 0.35);
  sfx(tGonfle, "gonfle", 0.35);
  sfx(tEcaille, "craque", 0.5);
  sfx(tDessous, "tic", 0.4);
  sfx(tTour - 0.6, "gonfle", 0.3);
  S.cam = camKeys([
    [COUPE.B1, { x: 960, y: 500, z: 1.0 }],
    [tOxy, { x: 960, y: 496, z: 1.06 }, "lin"],
    [tAccroche + 0.2, { x: 960, y: 560, z: 1.22 }],
    [tMatiere - 0.3, { x: 956, y: 562, z: 1.28 }, "lin"],
    [tMatiere + 0.4, { x: 860, y: 600, z: 1.6 }],
    [tNon, { x: 870, y: 600, z: 1.7 }, "lin"],
    [tNon + 0.5, { x: 960, y: 420, z: 1.12 }],
    [tSolide + 0.3, { x: 960, y: 424, z: 1.18 }, "lin"],
    [tGonfle - 0.1, { x: 960, y: 590, z: 1.42 }],
    [tEcaille - 0.1, { x: 960, y: 588, z: 1.48 }, "lin"],
    [tEcaille + 0.6, { x: 960, y: 560, z: 1.2 }, "out"],
    [tDessous - 0.3, { x: 960, y: 566, z: 1.24 }, "lin"],
    [tDessous + 0.5, { x: 960, y: 700, z: 1.5 }],
    [COUPE.C1, { x: 960, y: 704, z: 1.58 }, "lin"],
  ]);
  // --- l'air, au-dessus ; le bloc de fer, en dessous ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3120, 2000),
    fill: "#cfeaf6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="airB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf4"/><stop offset=".55" stop-color="#e3f4fb"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#airB)"/>`,
  });
  // de petites bulles d'air qui dérivent
  for (let i = 0; i < 10; i++)
    P({
      layer: "board",
      pts: oval(0, 0, 14 + (i % 3) * 8, 14 + (i % 3) * 8, 12),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      alpha: 0.5,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: boucle(i * 260 + t * (18 + i * 3), 2400) - 200,
        y: 80 + ((i * 97) % 380) + 20 * Math.sin(t + i),
      }),
    });
  P({
    pts: rect(-600, 556, 3120, 1100),
    fill: "#5f6a78",
    stock: "sugar",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // --- les grains de fer ---
  const grain = (x, y, o = {}) =>
    P({
      pts: oval(x, y, R, R, 22),
      smooth: true,
      fill: "#aebac0",
      stock: "fine",
      lift: 4,
      jmp: 0,
      ...o,
      over: (w, h) =>
        `<ellipse cx="${w * 0.34}" cy="${h * 0.28}" rx="16" ry="11" fill="#fff" opacity=".55"/><circle cx="${w * 0.4}" cy="${h * 0.52}" r="5" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.52}" r="5" fill="${INK}"/><path d="M${w * 0.42} ${h * 0.66}q${w * 0.08} ${h * 0.07} ${w * 0.16} 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    });
  for (let j = 3; j >= 1; j--)
    for (let i = -1; i < 14; i++) grain(xi(i) + (j % 2 ? DX / 2 : 0), YS[j]);
  // la rangée du haut : elle partira avec la rouille
  for (let i = -1; i < 14; i++)
    grain(xi(i), YS[0], {
      pivot: [xi(i), YS[0]],
      flow: true,
      show: (t) => i < 0 || i > 11 || t < tEcaille + 0.05,
      anim: (t) => ({ y: -5 * Math.abs(Math.sin(t * 2 + i)) * (t < tAccroche ? 1 : 0) }),
    });
  // --- l'eau : des gouttes, puis une fine pellicule ---
  for (let i = 0; i < 6; i++)
    P({
      pts: gouttePts(260 + i * 290, 0, 22),
      smooth: true,
      fill: "#5fb0e0",
      stock: "none",
      alpha: 0.9,
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tEau - 0.5 + i * 0.08 && t < tEau + 0.25 + i * 0.08,
      anim: (t) => ({
        y: -60 + 600 * EASES.in(lin(t, tEau - 0.5 + i * 0.08, tEau + 0.25 + i * 0.08)),
      }),
    });
  P({
    pts: rrect(-300, 520, 2520, 70, 30),
    fill: "#5fb0e0",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => t > tEau + 0.2,
    anim: (t) => ({ a: 0.55 * E(t, tEau + 0.2, tEau + 0.8), y: 3 * Math.sin(t * 3) }),
  });
  // --- l'oxygène : des grains rouges, deux par deux ---
  const oxy = (x, y, o) =>
    P({
      pts: oval(x, y, 36, 36, 16),
      smooth: true,
      fill: "#e4435a",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      ...o,
      over: (w, h) =>
        `<ellipse cx="${w * 0.34}" cy="${h * 0.28}" rx="9" ry="6" fill="#fff" opacity=".6"/><circle cx="${w * 0.38}" cy="${h * 0.5}" r="4.4" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h * 0.5}" r="4.4" fill="${INK}"/><path d="M${w * 0.4} ${h * 0.66}q${w * 0.1} ${h * 0.1} ${w * 0.2} 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    });
  for (let k = 0; k < 6; k++)
    for (const d of [0, 1]) {
      const i = 2 * k + d,
        cx = (t) => 240 + k * 290 + 70 * Math.sin(t * 0.7 + k * 1.3),
        cy = (t) =>
          250 +
          90 * Math.sin(t * 0.9 + k * 2.1) -
          60 * E(t, tAdore - 0.2, tAdore + 0.3) * (1 - E(t, tOxy, tOxy + 0.5));
      oxy(0, 0, {
        flow: true,
        show: (t) => t < tBlob(i) + 0.15,
        anim: (t) => {
          const u = EASES.io(lin(t, tDock(i) - 0.45, tDock(i))),
            a = t * 1.6 + k,
            fx = cx(t) + (d ? 1 : -1) * 36 * Math.cos(a),
            fy = cy(t) + (d ? 1 : -1) * 36 * Math.sin(a);
          return { x: lerp(fx, xi(i), u), y: lerp(fy, YS[0] - R - 26, u) };
        },
      });
    }
  // les cœurs : le fer adore l'oxygène
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(300 + i * 330, 450, 30, 28, 12),
      smooth: true,
      fill: "none",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      tin: tAdore + i * 0.08,
      tout: tOxy + 0.9,
      to: [0, -70, 10],
      snd: false,
      flow: true,
      anim: (t) => ({ y: -40 * (t - tAdore), s: 1 + 0.15 * Math.sin(t * 8 + i) }),
      over: (w, h) =>
        `<path d="M${w / 2} ${h * 0.9}C${-w * 0.1} ${h * 0.5} ${w * 0.2} ${-h * 0.1} ${w / 2} ${h * 0.3}C${w * 0.8} ${-h * 0.1} ${w * 1.1} ${h * 0.5} ${w / 2} ${h * 0.9}z" fill="#e4435a"/>`,
    });
  // --- la rouille : sur la rangée du haut, puis sur celle du dessous ---
  const rouille = (x, y, seed, o) =>
    P({
      pts: blob(x, y, 86, 80, 10, seed, 0.16),
      smooth: true,
      fill: "#c9642a",
      stock: "kraft",
      lift: 6,
      jmp: 0,
      ...o,
      over: (w, h) =>
        `<circle cx="${w * 0.3}" cy="${h * 0.36}" r="13" fill="#8a4a1c"/><circle cx="${w * 0.66}" cy="${h * 0.6}" r="10" fill="#e08a3c"/><circle cx="${w * 0.6}" cy="${h * 0.26}" r="7" fill="#8a4a1c"/>`,
    });
  for (let i = 0; i < 12; i++)
    rouille(xi(i), YS[0] - 30, i, {
      pivot: [xi(i), YS[0] + 30],
      tin: tBlob(i),
      snd: false,
      flow: true,
      show: (t) => part(t, i) < 1,
      anim: (t) => {
        const u = part(t, i),
          d = i < 6 ? -1 : 1;
        return {
          s: 1 + 0.26 * gonfle(t),
          y: -16 * gonfle(t) - 260 * Math.sin(Math.PI * u * 0.8) + 620 * u * u,
          x: d * (140 + (i % 3) * 90) * u,
          r: d * 220 * u,
          a: 1 - u * u,
        };
      },
    });
  // l'oxygène revient, pour la rangée du dessous
  for (let i = 3; i < 9; i++)
    oxy(0, 0, {
      flow: true,
      show: (t) => t > tDessous - 0.7 && t < tBlob2(i) + 0.15,
      anim: (t) => {
        const u = EASES.io(
          lin(t, tDessous - 0.6 + (i - 3) * 0.05, tDessous + 0.2 + (i - 3) * 0.05),
        );
        return {
          x: lerp(xi(i) + DX / 2 + (i - 5.5) * 60, xi(i) + DX / 2, u),
          y: lerp(-80, YS[1] - R - 26, u),
        };
      },
    });
  for (let i = 3; i < 9; i++)
    rouille(xi(i) + DX / 2, YS[1] - 30, i + 20, { tin: tBlob2(i), snd: false });
  // --- fer + oxygène = rouille, en images ---
  {
    const o = { tout: tSolide + 0.35, to: [0, -80, 8], snd: false };
    grain(560, 330, { ...o, tin: tFerB, lift: 9 });
    letters("+", 690, 280, { size: 90, tin: tFerB + 0.2, tout: tSolide + 0.35, n0: 3, snd: false });
    oxy(860, 330, { ...o, tin: tOxyB, lift: 9 });
    letters("=", 960, 280, {
      size: 90,
      tin: tColles - 0.15,
      tout: tSolide + 0.35,
      n0: 1,
      snd: false,
    });
    rouille(1200, 330, 40, { ...o, tin: tColles, lift: 9 });
  }
  letters("?", 1500, 300, { size: 150, tin: B2 + 0.4, tout: tNon + 0.3, n0: 2 });
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: oval(-60, 1100, 300, 300, 20),
    smooth: true,
    fill: "#3d4a5c",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(2000, 1120, 280, 280, 20),
    smooth: true,
    fill: "#3d4a5c",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "le fer adore l'oxygène de l'air", { tin: tOxy - 0.1, tout: tEau - 0.35 });
  label(110, 70, "un peu d'eau… et ils s'accrochent", {
    tin: tEau + 0.25,
    tout: tFabriquent - 0.1,
  });
  label(110, 70, "une nouvelle matière : la rouille", { tin: tMatiere - 0.2, tout: tNon - 0.1 });
  label(110, 70, "elle gonfle… elle s'écaille", { tin: tGonfle + 0.1, tout: tDessous - 0.3 });
  label(110, 70, "le fer du dessous rouille à son tour", {
    tin: tDessous + 0.1,
    tout: COUPE.C1 - 0.25,
  });
}

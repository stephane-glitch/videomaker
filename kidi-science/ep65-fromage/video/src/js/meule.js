/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
const pingpongE = (u) => {
  const m = modulo(u, 2);
  return ease(m < 1 ? m : 2 - m);
};
// le fond « dans la pâte du fromage »
const fondJaune = (x, y, w, h) =>
  P({
    pts: rect(x, y, w, h),
    fill: "#f6dc6a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (W, H) =>
      Array.from({ length: 40 }, (_, i) => {
        const cx = f1(rnd(i * 3 + 1) * W),
          cy = f1(rnd(i * 5 + 2) * H),
          r = 70 + rnd(i * 7 + 3) * 170;
        return `<ellipse cx="${cx}" cy="${cy}" rx="${f1(r)}" ry="${f1(r * 0.6)}" fill="${i % 2 ? "#fff" : "#d9a520"}" opacity="${i % 2 ? 0.2 : 0.16}" transform="rotate(${f1(rnd(i) * 180)} ${cx} ${cy})"/>`;
      }).join(""),
  });
// des bulles de gaz qui sortent d'une bactérie et montent
const bullesMontent = (x, y, t0, n, o = {}) => {
  for (let i = 0; i < n; i++) {
    const ti = t0 + i * (o.dt ?? 0.16),
      dx = (rnd(i * 3 + x) - 0.5) * (o.large ?? 160),
      r = (o.r ?? 26) * (0.7 + 0.7 * rnd(i + y));
    bulleGaz(x, y, r, {
      flow: true,
      show: (t) => t > ti && t < ti + (o.vie ?? 2.4),
      anim: (t) => {
        const u = lin(t, ti, ti + (o.vie ?? 2.4));
        return {
          y: -(o.haut ?? 600) * (1 - (1 - u) ** 1.6),
          x: dx * u + 16 * Math.sin(u * 8 + i),
          s: 0.25 + 0.95 * E(u, 0, 0.25),
          a: 1 - E(u, 0.8, 1),
        };
      },
    });
  }
};
// le mur de la cave et une planche
const fondCave = (x0, w, gy) => {
  P({
    pts: rect(x0, -600, w, 1700),
    fill: "#7d6450",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (W, H) => `<rect width="${W}" height="${H}" fill="url(#p-briques)" opacity=".3"/>`,
  });
  P({
    pts: rect(x0, gy, w, 40, 3, 2),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(x0, gy + 36, w, 700),
    fill: "#5f4a3a",
    stock: "roche",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
};
// ===== Décor M : la meule en coupe, puis la pâte de très près =====
{
  const S = set(
    "M",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    P0 = C.PLEINE1,
    tPleine = cue("b-3", "pleine"),
    tSans = cue("b-3", "sans"),
    tOu = cue("b-4", "d'où"),
    tInt = cue("c-1", "l'intérieur"),
    INTER = cue("c-1", "Dans") - 0.2, // on entre dans la pâte
    tBact = cue("c-1", "bactéries"),
    tRegal = cue("c-1", "régalent"),
    tRej = cue("c-1", "rejettent"),
    tCarb = cue("c-2", "carbonique"),
    tComme = cue("c-2", "comme"),
    tLev = cue("c-2", "levures"),
    tGagne = cue("c-3", "Gagné"),
    K0 = C.COINCE1,
    tCoince = cue("c-3", "coincé"),
    tCroute = cue("c-3", "croûte"),
    tRass = cue("c-3", "rassemble"),
    tGr1 = cue("c-3", "grossissent"),
    tGr2 = cue("c-3", "grossissent", 1),
    tGonfle = cue("c-3", "gonfle"),
    tCoussin = cue("c-3", "coussin"),
    tIci = cue("d-1", "ici"),
    tAucune = cue("d-1", "aucune"),
    G1 = C.GRAIN1,
    tDemarre = cue("d-2", "démarre"),
    tPouss = cue("d-2", "poussière"),
    tMin = cue("d-2", "minuscule"),
    GY = 820,
    CX = 960,
    MW = 1500,
    MH = 480;
  fondCave(-700, 3320, GY);
  lueur(600, 200, 1200, 700, "#ffd58a", { a: 0.5 });
  // --- la meule coupée en deux : la croûte, la pâte ; elle gonfle à la fin ---
  const NB = 5,
    bomb = (t) =>
      t < K0 ? 0 : E(t, tGonfle - 0.25, tCoussin + 0.1) + 0.12 * wob(t, tCoussin + 0.1, 3, 4),
    bIdx = (t) => Math.round(clamp(bomb(t)) * (NB - 1));
  for (let i = 0; i < NB; i++) {
    const b = i / (NB - 1);
    P({
      pts: meulePts(CX, GY, MW, MH, b),
      smooth: true,
      fill: CROUTE,
      stock: "roche",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => bIdx(t) === i,
    });
    P({
      pts: meulePts(CX, GY, MW, MH, b, 46),
      smooth: true,
      fill: JAUNE,
      stock: "coton",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => bIdx(t) === i,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.3}" cy="${h * 0.26}" rx="${w * 0.22}" ry="${h * 0.12}" fill="#fff" opacity=".22"/>`,
    });
  }
  // --- au début : la loupe passe partout, pas un trou ---
  group(
    {
      pivot: [CX, GY - 250],
      show: (t) => t < INTER + 0.3,
      anim: (t) => ({
        x: -480 + 960 * pingpongE((t - P0) / 2.6),
        y: 40 * Math.sin((t - P0) * 2.4),
      }),
    },
    () => {
      P({
        pts: rect(CX + 90, GY - 150, 190, 30),
        fill: "#8a5a2b",
        stock: "kraft",
        lift: 5,
        jmp: 0,
        rot: 34,
        pivot: [CX, GY - 250],
      });
      P({
        pts: oval(CX, GY - 250, 130, 130, 22),
        smooth: true,
        fill: "#fffbe0",
        alpha: 0.45,
        stock: "none",
        lift: 0,
        jmp: 0,
      });
      P({ pts: bague(CX, GY - 250, 142, 24), fill: "#3a3a44", stock: "sugar", lift: 7, jmp: 0 });
    },
  );
  pastilleTxt(CX + 520, GY - 620, 110, "0 trou", "#3f7fb0", {
    tin: tSans + 0.2,
    tout: INTER + 0.3,
    from: [0, -80, 14],
    fs: 50,
  });
  for (const [dx, dy, dt] of [
    [-420, -300, 0],
    [60, -200, 0.12],
    [430, -330, 0.24],
  ])
    P({
      pts: oval(CX + dx, GY + dy, 52, 52, 16),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tOu - 0.1 + dt,
      tout: INTER + 0.3,
      from: [0, 50, -20],
      anim: (t) => ({ r: 8 * Math.sin(t * 5 + dx) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="74" fill="${INK}">?</text>`,
    });
  // --- le gaz est coincé : des petites bulles butent contre la croûte, puis se rassemblent ---
  const GROS = [
    [-520, -170, 96],
    [-250, -300, 78],
    [-60, -150, 110],
    [230, -290, 90],
    [470, -160, 100],
    [-340, -110, 54],
    [140, -100, 50],
  ];
  const monte = (v, t) => -70 * bomb(t) * v;
  for (let i = 0; i < 21; i++) {
    const g = i % GROS.length,
      hx = CX + (rnd(i * 3 + 1) - 0.5) * 1180,
      hy = GY - 90 - rnd(i * 5 + 2) * 280,
      dir = i % 4, // vers le haut, le bas, la gauche, la droite
      per = 0.9 + rnd(i) * 0.5,
      ta = tRass - 0.1 + rnd(i * 7 + 3) * 0.9; // elle rejoint une grosse bulle
    bulleGaz(hx, hy, 20 + rnd(i + 9) * 10, {
      flow: true,
      show: (t) => t > K0 - 0.5 && t < ta + 0.4,
      anim: (t) => {
        const u = Math.abs(Math.sin(((t - K0) / per + rnd(i * 2)) * Math.PI)),
          lim =
            dir < 2
              ? dir
                ? GY - 60 - hy
                : -(hy - (GY - MH + 60))
              : dir === 2
                ? -(hx - (CX - MW / 2 + 70))
                : CX + MW / 2 - 70 - hx,
          v = E(t, ta, ta + 0.4);
        return {
          x: (dir >= 2 ? lim * u : 10 * Math.sin(t * 5 + i)) * (1 - v) + (CX + GROS[g][0] - hx) * v,
          y: (dir < 2 ? lim * u : 8 * Math.sin(t * 4 + i)) * (1 - v) + (GY + GROS[g][1] - hy) * v,
          sx: 1 + 0.25 * (u > 0.93 && dir >= 2 ? -1 : u > 0.93 ? 1 : 0),
          sy: 1 + 0.25 * (u > 0.93 && dir < 2 ? -1 : u > 0.93 ? 1 : 0),
          s: 1 - 0.5 * v,
        };
      },
    });
  }
  for (let k = 0; k < 5; k++) sfx(K0 + 0.4 + k * 0.5, "boing", 0.14);
  GROS.forEach(([dx, dy, r], i) => {
    const t0 = tRass + 0.2 + i * 0.1,
      v = -dy / 300;
    bulleGaz(CX + dx, GY + dy, r, {
      yeux: true,
      flow: true,
      show: (t) => t > t0 && t < C.LABO1 + 0.5,
      anim: (t) => ({
        s:
          0.12 +
          0.34 * E(t, t0, t0 + 0.5) +
          0.26 * E(t, tGr1, tGr1 + 0.4) +
          0.28 * E(t, tGr2, tGr2 + 0.5) +
          0.1 * wob(t, tGr2 + 0.5, 3, 5),
        y: monte(v, t) + 5 * Math.sin(t * 3 + i),
      }),
    });
  });
  sfx(tGr1, "gonfle", 0.3);
  sfx(tGr2, "gonfle", 0.34);
  sfx(tGonfle, "craque", 0.24);
  // le cadenas sur la croûte
  group({ pivot: [CX + 380, GY - MH - 10], show: (t) => t > tCroute - 0.15 && t < tRass }, () => {
    P({
      pts: bague(CX + 380, GY - MH - 70, 34, 14, 30),
      fill: "#9aa0aa",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      tin: tCroute - 0.15,
      from: [0, -80, 0],
    });
    P({
      pts: rrect(CX + 326, GY - MH - 66, 108, 90, 14, 3),
      fill: "#f2b134",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tCroute - 0.15,
      snd: "tic",
      from: [0, -80, 0],
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h * 0.44}" r="12" fill="${INK}"/><rect x="${w / 2 - 5}" y="${h * 0.44}" width="10" height="26" fill="${INK}"/>`,
    });
  });
  // « comme un coussin » : la petite carte, fixe à l'écran
  P({
    layer: "hud",
    pts: rect(110, 80, 380, 250, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -4,
    tin: tCoussin - 0.1,
    tout: C.CAVES + 0.3,
    from: [-80, -60, -10],
    over: (w, h) =>
      `<path d="M${w * 0.14} ${h * 0.34}Q${w * 0.5} ${h * 0.1} ${w * 0.86} ${h * 0.34}Q${w * 0.96} ${h * 0.56} ${w * 0.86} ${h * 0.8}Q${w * 0.5} ${h * 0.96} ${w * 0.14} ${h * 0.8}Q${w * 0.04} ${h * 0.56} ${w * 0.14} ${h * 0.34}Z" fill="#d9486e"/><path d="M${w * 0.24} ${h * 0.4}Q${w * 0.5} ${h * 0.3} ${w * 0.76} ${h * 0.4}" stroke="#f4a8bc" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="${w * 0.5}" cy="${h * 0.58}" r="12" fill="#fbf8f0"/><path d="M${w * 0.1} ${h * 0.3}l-16 -16M${w * 0.9} ${h * 0.3}l16 -16M${w * 0.1} ${h * 0.84}l-16 16M${w * 0.9} ${h * 0.84}l16 16" stroke="#f2b134" stroke-width="9" stroke-linecap="round"/>`,
  });
  // « ici » et « aucune juste à côté »
  P({
    pts: arrowPts(CX - 60 - 250, GY - 150 - 330, 210, 52, 34),
    fill: "#e4572e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tIci - 0.1,
    tout: C.LABO1 + 0.5,
    from: [-60, -70, 0],
    anim: (t) => ({ x: 8 * Math.sin(t * 8), y: 10 * Math.sin(t * 8) }),
  });
  P({
    pts: oval(CX + 330, GY - 130, 56, 56, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tAucune,
    tout: C.LABO1 + 0.5,
    from: [0, 50, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 28}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="80" fill="${INK}">?</text>`,
  });
  // ===== de très près : les bactéries =====
  const ZX = 6000;
  fondJaune(ZX - 900, -700, 3800, 2500);
  const CAST = [
    [1000, 560, 1.5, -6],
    [430, 330, 1.0, 14],
    [1540, 300, 1.05, -18],
    [380, 800, 0.95, -12],
    [1560, 800, 1.1, 10],
    [760, 180, 0.7, 20],
    [1250, 900, 0.8, -8],
    [1150, 170, 0.66, 8],
  ];
  // les miettes dont elles se régalent
  const MIETTES = CAST.map(([x, y, s], i) => [
    ZX + x + (i % 2 ? -1 : 1) * 190 * s,
    y + 30 * s,
    cue("c-1", "bactéries", 1) + 0.25 + i * 0.16,
  ]);
  MIETTES.forEach(([x, y, tm], i) =>
    P({
      pts: blob(x, y, 26, 22, 9, i, 0.2),
      smooth: true,
      fill: "#fbf8f0",
      stock: "coton",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > C.REGAL1 - 0.5 && t < tm,
      anim: (t) => ({ s: 1 - 0.5 * E(t, tm - 0.12, tm), r: 20 * Math.sin(t * 3 + i) }),
    }),
  );
  CAST.forEach(([x, y, s, r0], i) => {
    const t0 = INTER + 0.15 + i * 0.12,
      tm = MIETTES[i][2],
      d = i % 2 ? -1 : 1,
      tr = tRej + 0.05 + (i % 4) * 0.3,
      vedette = i === 0,
      enRot = (t) =>
        (t > tr - 0.03 && t < tr + 0.4) || (vedette && t > tLev + 0.75 && t < tLev + 1.15),
      etat = (t) =>
        t < C.REGAL1 - 0.5
          ? "eveil"
          : t < tm - 0.25
            ? "eveil"
            : t < tm
              ? "miam"
              : t < tRegal + 0.5
                ? Math.floor(t * 9 + i) % 2
                  ? "miam"
                  : "plein"
                : enRot(t)
                  ? "rot"
                  : "plein";
    bacterie(ZX + x, y, {
      s,
      etats: ["eveil", "miam", "plein", "rot"],
      etat,
      show: (t) => t > t0,
      anim: (t) => {
        if (t < C.REGAL1 - 0.5)
          return {
            s: 0.4 + 0.6 * E(t, t0, t0 + 0.16) + 0.25 * wob(t, t0 + 0.16, 4.5, 7),
            r: r0 + 8 * Math.sin(t * 3 + i),
            y: 8 * Math.sin(t * 4 + i * 1.7),
          };
        const u = E(t, tm - 0.4, tm - 0.05) * (1 - E(t, tm + 0.3, tm + 0.7));
        return {
          x: d * 110 * s * u,
          r: r0 * (1 - u) + 5 * Math.sin(t * 2.4 + i),
          sx: 1 + 0.1 * E(t, tRegal, tRegal + 0.4) - (enRot(t) ? 0.08 : 0),
          sy: 1 + 0.12 * E(t, tRegal, tRegal + 0.4) + (enRot(t) ? 0.1 : 0),
          y: 6 * Math.sin(t * 3 + i * 1.7) - 40 * wob(t, tGagne + (vedette ? 0 : 9), 3.6, 5),
        };
      },
    });
    sfx(t0, "pop", 0.18);
    sfx(tm, "craque", 0.16);
    bullesMontent(ZX + x, y - 80 * s, tr, 3, { r: 26 * s, haut: 560 });
    if (i < 4) sfx(tr, "rot", 0.3);
  });
  label(620, 110, "LES BACTÉRIES", { tin: INTER + 0.5, tout: C.CAVE1 - 0.15 });
  label(520, 110, "LE GAZ CARBONIQUE", { tin: tCarb - 0.3, tout: tGagne - 0.2 });
  // la levure du pain vient saluer : le même gaz
  {
    const LX = ZX + 470,
      LY = 590,
      etat = (t) => (t > tLev + 0.75 && t < tLev + 1.15 ? "rot" : "plein");
    levure(LX, LY, {
      s: 1.5,
      etats: ["plein", "rot"],
      etat,
      toque: true,
      show: (t) => t > tComme - 0.2,
      anim: (t) => ({
        x: -900 * (1 - E(t, tComme - 0.2, tLev)),
        y:
          -30 * Math.abs(Math.sin((t - tComme) * 9)) * (1 - E(t, tLev - 0.1, tLev)) -
          44 * wob(t, tGagne, 3.6, 5),
        r: 6 * Math.sin(t * 3),
        sy: etat(t) === "rot" ? 1.1 : 1,
      }),
      more: (q, b) =>
        // son petit pain
        P({
          ...b,
          pts: oval(q(-110, 50)[0], q(-110, 50)[1], 70, 44, 14),
          smooth: true,
          fill: "#c98a3c",
          stock: "roche",
          lift: 6,
          extra: (w, h) =>
            `<path d="M${w * 0.3} ${h * 0.6}l${w * 0.1} ${-h * 0.4}M${w * 0.5} ${h * 0.64}l${w * 0.1} ${-h * 0.4}M${w * 0.7} ${h * 0.6}l${w * 0.1} ${-h * 0.36}" stroke="#f3dca6" stroke-width="9" stroke-linecap="round"/>`,
        }),
    });
    bullesMontent(LX, LY - 150, tLev + 0.75, 3, { r: 36, haut: 520 });
    bullesMontent(ZX + 1000, 430, tLev + 0.75, 3, { r: 36, haut: 520 });
    sfx(tLev + 0.75, "rot", 0.36);
    burst(ZX + 760, 300, 120, { tin: tGagne, tout: K0, fill: "#ffd84a" });
    sfx(tGagne, "chime", 0.34);
  }
  // ===== encore plus près : la poussière de foin, et la bulle qui démarre dessus =====
  const QX = 12000,
    FX = QX + 960,
    FY = 560;
  fondJaune(QX - 900, -700, 3800, 2500);
  // la bulle qui grandit autour de la poussière
  bulleGaz(FX, FY, 280, {
    flow: true,
    lift: 2,
    show: (t) => t > tDemarre,
    anim: (t) => ({ s: 0.08 + 0.92 * E(t, tDemarre, tMin + 0.7) + 0.04 * Math.sin(t * 4) }),
  });
  // les petites bulles de gaz qui viennent s'y coller
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU + rnd(i),
      x0 = FX + Math.cos(a) * 1100,
      y0 = FY + Math.sin(a) * 700,
      t0 = G1 + 0.2 + i * 0.22;
    bulleGaz(x0, y0, 22 + rnd(i * 3) * 12, {
      flow: true,
      show: (t) => t > t0 - 0.6 && t < t0 + 0.9,
      anim: (t) => {
        const u = E(t, t0 - 0.6, t0 + 0.8);
        return {
          x: (FX - x0) * u + 30 * Math.sin(u * 8 + i),
          y: (FY - y0) * u + 30 * Math.cos(u * 7 + i),
          s: 1 - 0.6 * E(u, 0.8, 1),
        };
      },
    });
    if (i % 3 === 0) sfx(t0 + 0.8, "pop", 0.14);
  }
  // la poussière de foin : un petit éclat de paille
  P({
    pts: [
      [FX - 96, FY + 8],
      [FX - 60, FY - 18],
      [FX + 30, FY - 26],
      [FX + 100, FY - 6],
      [FX + 70, FY + 14],
      [FX + 104, FY + 30],
      [FX + 10, FY + 24],
      [FX - 50, FY + 30],
    ],
    fill: "#b9902a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: -18 + 8 * Math.sin(t * 1.6), s: 1 + 0.2 * wob(t, tPouss, 4, 6) }),
    extra: (w, h) =>
      `<path d="M0 ${h * 0.5}L${w} ${h * 0.44}M${w * 0.1} ${h * 0.3}L${w * 0.9} ${h * 0.24}M${w * 0.1} ${h * 0.74}L${w * 0.8} ${h * 0.7}" stroke="#8a6a1c" stroke-width="5" opacity=".7"/>`,
  });
  // deux bactéries au bord, qui fabriquent le gaz
  for (const [x, y, r0, i] of [
    [QX + 260, 250, 14, 0],
    [QX + 1660, 840, -12, 1],
  ])
    bacterie(x, y, {
      s: 1.0,
      etats: ["plein", "rot"],
      etat: (t) => (Math.floor((t - G1) * 1.6 + i * 0.5) % 2 ? "plein" : "rot"),
      anim: (t) => ({ r: r0 + 5 * Math.sin(t * 2.4 + i), y: 6 * Math.sin(t * 3 + i) }),
    });
  label(470, 930, "UNE POUSSIÈRE DE FOIN", { tin: tPouss - 0.1, tout: C.ETABLE1 - 0.15 });
  // ===== la caméra =====
  S.cam = (t) =>
    t < INTER
      ? camKeys([
          [P0 - 0.2, { x: 960, y: 560, z: 1.5 }],
          [tPleine + 0.5, { x: 960, y: 540, z: 1.06 }, "io"],
          [C.MILLE + 0.3, { x: 960, y: 536, z: 1.1 }, "lin"],
          [C.TOUJOURS - 0.1, { x: 960, y: 540, z: 1.4 }, "hold"],
          [tOu - 0.3, { x: 960, y: 540, z: 1.34 }, "lin"],
          [tOu + 0.2, { x: 960, y: 530, z: 1.1 }, "io"],
          [C.CUILLERE + 0.3, { x: 960, y: 530, z: 1.16 }, "lin"],
          [C.VIENNENT - 0.1, { x: 960, y: 530, z: 1.2 }, "hold"],
          [tInt - 0.1, { x: 960, y: 530, z: 1.3 }, "lin"],
          [INTER, { x: 960, y: 600, z: 4.5 }, "in"],
        ])(t)
      : t < K0
        ? camKeys([
            [INTER, { x: ZX + 1000, y: 560, z: 2.4 }],
            [INTER + 0.5, { x: ZX + 980, y: 550, z: 1.14 }, "out"],
            [C.CAVE1 + 0.3, { x: ZX + 980, y: 545, z: 1.2 }, "lin"],
            [C.REGAL1 - 0.1, { x: ZX + 1000, y: 560, z: 1.7 }, "hold"],
            [tRegal, { x: ZX + 1000, y: 560, z: 1.5 }, "lin"],
            [tRej, { x: ZX + 980, y: 520, z: 1.14 }, "io"],
            [tComme - 0.3, { x: ZX + 980, y: 500, z: 1.1 }, "lin"],
            [tLev + 0.2, { x: ZX + 760, y: 520, z: 1.5 }, "io"],
            [tGagne, { x: ZX + 760, y: 500, z: 1.56 }, "lin"],
            [K0 + 0.3, { x: ZX + 760, y: 480, z: 1.44 }, "lin"],
          ])(t)
        : t < G1 - 0.5
          ? camKeys([
              [K0, { x: 960, y: 560, z: 1.24 }],
              [tCoince, { x: 960, y: 550, z: 1.16 }, "lin"],
              [tCroute - 0.2, { x: 1000, y: 520, z: 1.2 }, "lin"],
              [tCroute + 0.2, { x: 1260, y: 420, z: 1.8 }, "io"],
              [tRass - 0.3, { x: 1260, y: 420, z: 1.84 }, "lin"],
              [tRass + 0.2, { x: 960, y: 560, z: 1.2 }, "io"],
              [tGonfle - 0.2, { x: 960, y: 550, z: 1.3 }, "lin"],
              [tCoussin, { x: 960, y: 500, z: 1.0 }, "io"],
              [C.CAVES + 0.3, { x: 960, y: 496, z: 1.04 }, "lin"],
              [C.ICI - 0.1, { x: 960, y: 500, z: 1.1 }, "hold"],
              [tIci - 0.3, { x: 960, y: 496, z: 1.04 }, "lin"],
              [tIci + 0.2, { x: 900, y: 600, z: 1.5 }, "io"],
              [tAucune - 0.2, { x: 910, y: 600, z: 1.54 }, "lin"],
              [tAucune + 0.25, { x: 1200, y: 640, z: 1.6 }, "io"],
              [C.LABO1 + 0.3, { x: 1210, y: 640, z: 1.66 }, "lin"],
            ])(t)
          : camKeys([
              [G1 - 0.1, { x: FX, y: FY, z: 2.6 }],
              [tDemarre, { x: FX, y: FY, z: 2.2 }, "lin"],
              [tMin + 0.7, { x: FX, y: FY - 10, z: 1.2 }, "io"],
              [C.ETABLE1 + 0.3, { x: FX, y: FY - 10, z: 1.24 }, "lin"],
            ])(t);
  S.ones = (t) =>
    (t > tGonfle - 0.3 && t < tCoussin + 0.8) || (t > tGagne - 0.1 && t < tGagne + 0.6);
}
// ===== Décor D : deux meules, l'une a des yeux, l'autre est aveugle =====
{
  const S = set(
    "D",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    D0 = C.DEUX1,
    tGrains = cue("d-4", "grains"),
    tInv = cue("d-4", "invisibles"),
    tSans = cue("d-4", "Sans"),
    tPresque = cue("d-4", "presque"),
    tYeux = cue("d-4", "yeux"),
    tEmm = cue("d-4", "emmental"),
    tAveugle = cue("d-4", "aveugle"),
    tIdee = cue("h-1", "l'idée"),
    GY = 760,
    AX = 500, // la meule avec foin
    BX = 1430, // la meule sans foin
    MW = 780,
    MH = 330;
  fondCave(-700, 3320, GY);
  lueur(960, 240, 1300, 700, "#ffd58a", { a: 0.5 });
  for (const cx of [AX, BX]) {
    P({
      pts: meulePts(cx, GY, MW, MH, 1),
      smooth: true,
      fill: CROUTE,
      stock: "roche",
      lift: 6,
      jmp: 0,
    });
    P({
      pts: meulePts(cx, GY, MW, MH, 1, 34),
      smooth: true,
      fill: JAUNE,
      stock: "coton",
      lift: 0,
      jmp: 0,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.3}" cy="${h * 0.26}" rx="${w * 0.22}" ry="${h * 0.12}" fill="#fff" opacity=".22"/>`,
    });
  }
  // la meule de gauche : des poussières de foin, et un trou sur chacune
  const YEUX = [
    [-250, -170, 58],
    [-90, -280, 50],
    [60, -150, 66],
    [220, -270, 48],
    [270, -130, 40],
    [-140, -110, 34],
    [-300, -290, 30],
  ];
  const regard = (t) =>
    t < tAveugle - 0.1
      ? [10 * Math.sin(t * 2.2), 7 * Math.sin(t * 1.7)]
      : [14, -2 + 3 * Math.sin(t * 5)];
  YEUX.forEach(([dx, dy, r], i) => {
    const x = AX + dx,
      y = GY + dy,
      t0 = tInv - 0.2 + i * 0.1, // le trou s'ouvre
      cligne = (t) =>
        t > tYeux &&
        Math.floor((t - tYeux) * 1.3 + i * 0.37) % 4 === 3 &&
        modulo((t - tYeux) * 1.3 + i * 0.37, 1) < 0.18;
    // la poussière (une étoile dorée qui clignote)
    P({
      pts: starPts(x, y, 20, 8, 4, 0.4),
      fill: "#fff6c8",
      stock: "none",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t < t0 + 0.1,
      anim: (t) => ({ s: 0.8 + 0.5 * Math.abs(Math.sin(t * 6 + i)), r: t * 60 }),
    });
    P({
      pts: oval(x, y, r, r * 0.9, 16),
      smooth: true,
      fill: "#c99a1c",
      stock: "coton",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > t0,
      anim: (t) => ({ s: E(t, t0, t0 + 0.2) + 0.25 * wob(t, t0 + 0.2, 4.5, 7) }),
      extra: (w, h) =>
        `<ellipse cx="${w * 0.52}" cy="${h * 0.58}" rx="${w * 0.42}" ry="${h * 0.38}" fill="#e2b530"/>`,
    });
    sfx(t0, "pop", 0.2);
    // l'œil : le blanc, la pupille qui regarde, la paupière qui cligne
    P({
      pts: oval(x, y, r * 0.8, r * 0.72, 16),
      smooth: true,
      fill: "#fff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tYeux - 0.1 + i * 0.05 && !cligne(t),
      anim: (t) => ({ s: 1 + 0.2 * wob(t, tYeux + i * 0.05, 4.5, 7) }),
    });
    P({
      pts: oval(x, y, r * 0.36, r * 0.36, 12),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tYeux - 0.1 + i * 0.05 && !cligne(t),
      anim: (t) => ({ x: (regard(t)[0] * r) / 50, y: (regard(t)[1] * r) / 50 }),
    });
  });
  sfx(tYeux, "chime", 0.3);
  // la meule de droite : sans poussière, presque pas de trous… et des lunettes noires
  P({
    pts: oval(BX + 120, GY - 150, 16, 14, 10),
    smooth: true,
    fill: "#c99a1c",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  group(
    {
      pivot: [BX, GY - 230],
      show: (t) => t > tAveugle - 0.15,
      anim: (t) => ({
        y:
          -420 * (1 - E(t, tAveugle - 0.15, tAveugle + 0.05)) ** 2 -
          20 * wob(t, tAveugle + 0.05, 5, 8),
        r: 3 * wob(t, tAveugle + 0.05, 4, 6),
      }),
    },
    () => {
      P({ pts: rect(BX - 60, GY - 244, 120, 14), fill: INK, stock: "sugar", lift: 4, jmp: 0 });
      for (const d of [-1, 1])
        P({
          pts: rrect(BX + d * 120 - 96, GY - 280, 192, 110, 40, 5),
          smooth: true,
          fill: "#2b2b2b",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          extra: (w, h) =>
            `<path d="M${w * 0.2} ${h * 0.3}l${w * 0.2} ${-h * 0.14}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`,
        });
    },
  );
  sfx(tAveugle + 0.05, "tic", 0.34);
  // les pancartes : « avec foin », « sans foin »
  const botte = (x, y) =>
    P({
      pts: blob(x, y, 62, 40, 10, x, 0.16),
      smooth: true,
      fill: "#e2bc4a",
      stock: "coton",
      lift: 5,
      jmp: 0,
      extra: (w, h) =>
        Array.from(
          { length: 9 },
          (_, i) =>
            `<path d="M${10 + i * 13} ${h * 0.2}l8 ${h * 0.6}" stroke="#b9902a" stroke-width="4" stroke-linecap="round"/>`,
        ).join("") + `<rect x="0" y="${h * 0.42}" width="${w}" height="10" fill="#d9482f"/>`,
    });
  for (const cx of [AX, BX])
    P({
      pts: rrect(cx - 110, GY + 70, 220, 130, 16, 3),
      fill: "#d9a86c",
      stock: "kraft",
      lift: 6,
      jmp: 0,
    });
  botte(AX, GY + 136);
  botte(BX, GY + 136);
  interdit(BX, GY + 136, 74, { tin: tSans - 0.1 });
  label(250, 120, "DES YEUX", { tin: tYeux - 0.1, tout: tAveugle - 0.45 });
  label(1190, 120, "AVEUGLE", { tin: tAveugle - 0.1, tout: tIdee - 0.3 });
  S.cam = camKeys([
    [D0 - 0.2, { x: AX + 40, y: 540, z: 1.7 }],
    [tInv + 0.6, { x: AX + 40, y: 530, z: 1.8 }, "lin"],
    [tSans + 0.3, { x: BX - 40, y: 560, z: 1.5 }, "io"],
    [tPresque + 0.9, { x: BX - 40, y: 560, z: 1.56 }, "lin"],
    [tPresque + 1.4, { x: 960, y: 520, z: 1.0 }, "io"],
    [tYeux - 0.3, { x: 960, y: 516, z: 1.02 }, "lin"],
    [tYeux + 0.1, { x: AX + 20, y: 520, z: 1.6 }, "io"],
    [tEmm - 0.2, { x: AX + 30, y: 516, z: 1.66 }, "lin"],
    [tEmm + 0.3, { x: 960, y: 520, z: 1.04 }, "io"],
    [tAveugle - 0.3, { x: 980, y: 516, z: 1.06 }, "lin"],
    [tAveugle + 0.1, { x: BX - 60, y: 520, z: 1.5 }, "io"],
    [tIdee - 0.3, { x: BX - 70, y: 516, z: 1.56 }, "lin"],
    [tIdee + 0.3, { x: 960, y: 520, z: 1.08 }, "io"],
    [C.RARES + 0.3, { x: 960, y: 516, z: 1.16 }, "lin"],
  ]);
}

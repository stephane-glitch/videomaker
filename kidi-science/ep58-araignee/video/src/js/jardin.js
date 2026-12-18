/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : le jardin, entre deux branches. L'araignée tisse sa toile sous nos yeux : le pont, les rayons, la spirale.
//           Puis : seule la spirale colle, et les fils qui vibrent quand une mouche se prend dedans.
const boucle = (v, w) => ((v % w) + w) % w;
const cadre = (x, y, w, h, r, th) => {
  const c = rrect(x, y, w, h, r, 5);
  return strip(c.concat([c[0], c[1]]), th);
};
// une toile ronde en un seul dessin (pour un papier `over`) : rayon R, nr rayons, nt tours ; trous = tours manquants
const toileSVG =
  (R, nr, nt, trous = []) =>
  (w, h) => {
    const cx = w / 2,
      cy = h / 2,
      p = (k, r) => [
        cx + Math.cos((k / nr) * TAU + 0.2) * r,
        cy + Math.sin((k / nr) * TAU + 0.2) * r,
      ];
    let d = "";
    for (let k = 0; k < nr; k++) d += `M${f1(cx)} ${f1(cy)}L${p(k, R).map(f1).join(" ")}`;
    let sp = "";
    for (let n = 0; n < nr * nt; n++) {
      if (trous.includes(n % 13) || trous.includes(100 + Math.floor(n / nr))) continue;
      const r0 = R * 0.94 - (n / nr) * ((R * 0.76) / nt),
        r1 = R * 0.94 - ((n + 1) / nr) * ((R * 0.76) / nt);
      sp += `M${p(n % nr, r0)
        .map(f1)
        .join(" ")}L${p((n + 1) % nr, r1)
        .map(f1)
        .join(" ")}`;
    }
    return `<path d="${d}" stroke="#fdfcf6" stroke-width="3.4" fill="none"/><path d="${sp}" stroke="#fdfcf6" stroke-width="2.6" fill="none"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="9" fill="#fdfcf6"/>`;
  };
// les instants où l'on change de décor
const COUPE = {
  B1: T("b"),
  C1: T("c"),
  N1: cue("d-3") - 0.3,
  A2: T("z"),
};
{
  const S = set(
    "C",
    [
      ["sky", 0.2],
      ["far", 0.55, 3.5],
      ["world", 1],
      ["front", 1.2, 3],
    ],
    { res: 2 },
  );
  const tFlotter = cue("c-1", "flotter"),
    tVent = cue("c-1", "vent"),
    tAccroche = cue("c-1", "accroche"),
    tPont = cue("c-1", "pont"),
    C2 = cue("c-2"),
    tRayons = cue("c-2", "rayons"),
    tRoue = cue("c-2", "roue"),
    tTourne = cue("c-2", "tourne"),
    tSpirale = cue("c-2", "spirale"),
    tCollante = cue("c-2", "collante"),
    C3 = cue("c-3"),
    tSeule = cue("c-4", "seule"),
    tColle = cue("c-4", "colle"),
    tRayons4 = cue("c-4", "rayons"),
    tCollent = cue("c-4", "collent"),
    tMarche = cue("c-4", "marche"),
    D0 = T("d"),
    D2 = cue("d-2"),
    tPattes = cue("d-2", "pattes"),
    tMouche = cue("d-2", "mouche"),
    tPrend = cue("d-2", "prend"),
    tVibrent = cue("d-2", "vibrent"),
    tSait = cue("d-2", "sait"),
    tCourir = cue("d-2", "courir");
  // --- la géométrie de la toile ---
  const H = [960, 545], // le centre
    FRAME = [
      [340, 235],
      [1580, 215],
      [1520, 900],
      [400, 915],
    ],
    L = FRAME[0],
    R = FRAME[1],
    M = [960, 225],
    NR = 18,
    NT = 8,
    angK = (k) => (k / NR) * 360 - 90 + 5,
    dirK = (k) => [Math.cos((angK(k) * Math.PI) / 180), Math.sin((angK(k) * Math.PI) / 180)];
  const portee = (d) => {
    let best = 1e9;
    for (let i = 0; i < 4; i++) {
      const A = FRAME[i],
        B = FRAME[(i + 1) % 4],
        ex = B[0] - A[0],
        ey = B[1] - A[1],
        den = d[0] * ey - d[1] * ex;
      if (Math.abs(den) < 1e-6) continue;
      const t = ((A[0] - H[0]) * ey - (A[1] - H[1]) * ex) / den,
        u = ((A[0] - H[0]) * d[1] - (A[1] - H[1]) * d[0]) / den;
      if (t > 0 && u >= -0.01 && u <= 1.01) best = Math.min(best, t);
    }
    return best;
  };
  const sur = (k, r) => [H[0] + dirK(k)[0] * r, H[1] + dirK(k)[1] * r];
  // la spirale : du bord vers le centre, d'un rayon au suivant
  const NS = NR * NT,
    rS = (n) => 292 - (n / NR) * 29,
    pS = (n) => sur(n % NR, rS(n)),
    tS0 = tTourne - 0.25,
    tS1 = tCollante + 0.75,
    dS = (tS1 - tS0) / NS,
    KF = 2, // le rayon où la mouche se prend
    F = sur(KF, 236),
    KM = 6; // le rayon sur lequel elle marche
  // --- un fil qui s'allonge de a vers b ---
  const fil = (a, b, w, t0, dur, o = {}) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]),
      ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    return P({
      pts: rect(a[0], a[1] - w / 2, len, w),
      fill: o.fill || "#fdfcf6",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      pad: 3,
      rot: ang,
      pivot: a,
      flow: true,
      free: o.free,
      show: (t) => t >= t0 && (o.show ? o.show(t) : true),
      anim: (t) => ({
        sx: Math.max(0.002, EASES.out(lin(t, t0, t0 + dur))),
        ...(o.anim ? o.anim(t) : null),
      }),
    });
  };
  // --- où est l'araignée ---
  const versH = (t, t0, d) => E(t, t0, t0 + d);
  const araPos = (t) => {
    if (t < tPont) return { x: L[0] - 6, y: L[1] - 4, r: -90, m: t > tFlotter - 0.3 ? 0.25 : 0.1 };
    if (t < C2 + 0.3) {
      const u = E(t, tPont, C2 + 0.3);
      return { x: lerp(L[0], M[0], u), y: lerp(L[1], M[1], u) - 6, r: 90, m: 1 };
    }
    if (t < tRayons - 0.35) {
      const u = E(t, C2 + 0.3, tRayons - 0.35);
      return { x: M[0], y: lerp(M[1], H[1], u), r: 180, m: 0.8 };
    }
    if (t < tS0) {
      const k = clamp(Math.floor((t - (tRayons - 0.3)) / 0.17), 0, NR - 1);
      return { x: H[0], y: H[1], r: angK(k) + 90, m: 0.6 };
    }
    if (t < tS1) {
      const n = (t - tS0) / dS,
        i = Math.min(NS - 1, Math.floor(n)),
        a = pS(i),
        b = pS(i + 1),
        u = n - i;
      return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), r: angK(n) + 180, m: 1 };
    }
    if (t < tMarche - 0.5) {
      const u = versH(t, tS1, 0.6),
        a = pS(NS);
      return { x: lerp(a[0], H[0], u), y: lerp(a[1], H[1], u), r: 180, m: u < 1 ? 1 : 0.1 };
    }
    if (t < D0 - 0.1) {
      // elle marche sur un rayon, aller et retour
      const u = Math.sin(Math.PI * clamp((t - (tMarche - 0.5)) / (D0 - 0.1 - (tMarche - 0.5)))),
        p = sur(KM, 210 * u);
      return { x: p[0], y: p[1], r: angK(KM) + 90, m: 1 };
    }
    if (t < tSait + 0.3) return { x: H[0], y: H[1], r: 180, m: t > tVibrent ? 0.5 : 0.06 };
    const u = E(t, tSait + 0.3, tCourir + 0.2),
      p = sur(KF, 196 * u);
    return { x: p[0], y: p[1], r: angK(KF) + 90, m: u < 1 ? 1 : 0.3 };
  };
  const soir = (t) => E(t, D0 - 0.2, D0 + 1.5);
  S.ones = (t) =>
    (t > tS0 && t < tS1) ||
    (t > tPrend - 0.2 && t < tPrend + 0.5) ||
    (t > tSait && t < tCourir + 0.5);
  S.jump = jumpAt([
    [tAccroche + 0.05, 0.3],
    [tPrend, 0.35],
  ]);
  sfx(tFlotter - 0.1, "vent", 0.3);
  sfx(tAccroche + 0.05, "tic", 0.5);
  sfx(tPont, "chime", 0.3);
  sfx(tRayons - 0.2, "compteur", 0.25);
  sfx(tRoue, "sonnette", 0.25);
  sfx(tS0, "gratte", 0.2);
  sfx(tS0 + 2.4, "gratte", 0.2);
  sfx(tCollante + 0.8, "chime", 0.3);
  sfx(tColle, "goutte", 0.35);
  sfx(tCollent, "pop", 0.35);
  sfx(tMouche - 1.2, "vibreur", 0.2);
  sfx(tPrend, "tic", 0.55);
  sfx(tVibrent, "vibreur", 0.3);
  sfx(tSait, "pop", 0.4);
  sfx(tSait + 0.3, "whoosh", 0.3);
  S.cam = camKeys([
    [COUPE.C1, { x: 560, y: 330, z: 1.6 }],
    [tFlotter, { x: 580, y: 326, z: 1.66 }, "lin"],
    [tAccroche + 0.1, { x: 1330, y: 320, z: 1.4 }],
    [tPont - 0.2, { x: 1336, y: 322, z: 1.44 }, "lin"],
    [tPont + 0.7, { x: 960, y: 520, z: 1.0 }],
    [tRayons - 0.3, { x: 960, y: 524, z: 1.06 }, "lin"],
    [tRayons + 0.6, { x: 960, y: 545, z: 1.3 }],
    [tS0, { x: 960, y: 545, z: 1.38 }, "lin"],
    [tS0 + 1, { x: 960, y: 545, z: 1.16 }],
    [C3 - 0.3, { x: 960, y: 545, z: 1.04 }, "lin"],
    [C3 + 0.4, { x: 1130, y: 680, z: 2.1 }],
    [tRayons4 - 0.3, { x: 1140, y: 686, z: 2.24 }, "lin"],
    [tRayons4 + 0.4, { x: 1060, y: 640, z: 1.7 }],
    [D0, { x: 1050, y: 630, z: 1.8 }, "lin"],
    [D0 + 0.01, { x: 960, y: 540, z: 1.02 }, "hold"],
    [tPattes - 0.4, { x: 960, y: 542, z: 1.1 }, "lin"],
    [tPattes + 0.3, { x: 960, y: 545, z: 2.3 }],
    [tMouche - 0.4, { x: 962, y: 545, z: 2.4 }, "lin"],
    [tMouche + 0.4, { x: 1080, y: 450, z: 1.4 }],
    [tSait, { x: 1084, y: 446, z: 1.48 }, "lin"],
    [tCourir + 0.2, { x: F[0] - 40, y: F[1] + 30, z: 2.0 }],
    [COUPE.N1, { x: F[0] - 36, y: F[1] + 26, z: 2.1 }, "lin"],
  ]);
  // --- le ciel ---
  P({
    layer: "sky",
    pts: rect(-500, -400, 2920, 1900),
    fill: "#a9dcf4",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    defs: `<linearGradient id="cielC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ee"/><stop offset=".5" stop-color="#cdebf9"/><stop offset="1" stop-color="#eaf6d8"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielC)"/>`,
  });
  lueur(1500, 60, 520, 520, "#fff7c2", { layer: "sky", a: 0.85 });
  P({
    layer: "sky",
    pts: oval(1500, 60, 84, 84, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  cloud(300, 80, 220, { layer: "sky", drift: 12, wrap: 2700, seed: 4 });
  // --- le fond du jardin, flou : la haie, les fleurs ---
  {
    const pts = [];
    for (let x = -600; x <= 2520; x += 80)
      pts.push([x, 150 - 50 * Math.sin(x / 260 + 1) - 30 * Math.sin(x / 90)]);
    pts.push([2520, 1400], [-600, 1400]);
    P({ layer: "far", pts, fill: "#2f6b45", stock: "sugar", lift: 0, rim: false, jmp: 0, res: 1 });
  }
  for (let i = 0; i < 12; i++)
    P({
      layer: "far",
      pts: blob(
        -300 + i * 230 + rnd(i) * 80,
        380 + rnd(i + 5) * 420,
        150 + rnd(i + 2) * 90,
        120 + rnd(i + 3) * 60,
        10,
        i,
        0.14,
      ),
      smooth: true,
      fill: ["#387a50", "#2a5f3e", "#44895a"][i % 3],
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
    });
  for (let i = 0; i < 9; i++) {
    const x = -200 + i * 290 + rnd(i * 3) * 100,
      y = 560 + rnd(i * 5) * 300;
    P({
      layer: "far",
      pts: rect(x - 5, y, 10, 600),
      fill: "#3f8438",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
    });
    P({
      layer: "far",
      pts: starPts(x, y, 62, 30, 8, i),
      fill: ["#f08aa8", "#ffd84a", "#fdfcf6", "#e4572e"][i % 4],
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
      pivot: [x, y + 300],
      flow: true,
      anim: (t) => ({ r: 2.5 * Math.sin(t * 1.2 + i) }),
    });
    P({
      layer: "far",
      pts: oval(x, y, 20, 20, 10),
      smooth: true,
      fill: "#f6b21a",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
    });
  }
  // le soir tombe : le ciel devient orangé, la haie s'assombrit (la toile, elle, reste bien blanche)
  P({
    layer: "sky",
    pts: rect(-500, -400, 2920, 1900),
    fill: "#f6a36a",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.25,
    flow: true,
    show: (t) => soir(t) > 0.01,
    anim: (t) => ({ a: 0.75 * soir(t) }),
  });
  P({
    layer: "far",
    pts: rect(-700, -600, 3320, 2300),
    fill: "#2a1f4a",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.25,
    flow: true,
    show: (t) => soir(t) > 0.01,
    anim: (t) => ({ a: 0.42 * soir(t) }),
  });
  // --- la toile : le pont, le cadre, les rayons, la spirale ---
  fil(L, R, 6, tFlotter, tAccroche - tFlotter, {
    anim: (t) => ({ r: 5 * Math.sin(t * 4.2) * (1 - E(t, tAccroche - 0.25, tAccroche + 0.08)) }),
  });
  fil(M, H, 5, C2 + 0.3, tRayons - 0.35 - (C2 + 0.3));
  fil(R, FRAME[2], 5, C2 + 0.5, 0.5);
  fil(FRAME[2], FRAME[3], 5, C2 + 0.9, 0.5);
  fil(FRAME[3], L, 5, C2 + 1.3, 0.5);
  // les fils d'attache, vers les branches
  fil(FRAME[2], [1700, 980], 5, C2 + 0.9, 0.3);
  fil(FRAME[3], [250, 1000], 5, C2 + 1.3, 0.3);
  for (let k = 0; k < NR; k++)
    fil(H, sur(k, portee(dirK(k))), 4, tRayons - 0.3 + k * 0.17, 0.25, {
      // le rayon où la mouche est prise tremble
      anim:
        k === KF
          ? (t) => ({ r: t > tPrend && t < tCourir + 0.3 ? 0.7 * Math.sin(t * 60) : 0 })
          : undefined,
    });
  for (let n = 0; n < NS; n++) {
    const a = pS(n),
      b = pS(n + 1),
      len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    // la goutte de colle, au milieu du fil (dessinée avant que le fil soit tourné)
    fil(a, b, 3.4, tS0 + n * dS, dS, {
      free: `<circle cx="${f1(a[0] + len / 2)}" cy="${f1(a[1])}" r="4.2" fill="#cfeeff"/>`,
    });
  }
  // le centre de la toile
  P({
    pts: oval(H[0], H[1], 16, 16, 12),
    smooth: true,
    fill: "#fdfcf6",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    tin: tRayons - 0.3,
    snd: false,
  });
  // « comme une roue de vélo »
  P({
    pts: anneau(H[0], H[1], 326, 30),
    fill: "#2b2622",
    stock: "sugar",
    alpha: 0.9,
    lift: 6,
    jmp: 0,
    tin: tRoue - 0.15,
    tout: tTourne - 0.45,
    to: [0, 0, 20],
    snd: false,
    pivot: H,
    flow: true,
    anim: (t) => ({ r: (t - tRoue) * 50 }),
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="300" fill="none" stroke="#c3cdd2" stroke-width="9"/>`,
  });
  // les gouttes de colle qui brillent
  for (let n = 4; n < NS; n += 3) {
    const a = pS(n),
      b = pS(n + 1);
    P({
      pts: oval((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 9, 9, 10),
      smooth: true,
      fill: "#ffe98a",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tSeule - 0.1 && t < tRayons4 + 0.2,
      anim: (t) => ({
        s: 0.7 + 0.5 * Math.sin(t * 7 + n),
        a: E(t, tSeule - 0.1, tSeule + 0.3) * (1 - E(t, tRayons4 - 0.2, tRayons4 + 0.2)),
      }),
    });
  }
  // les rayons, en vert : ils ne collent pas
  for (let k = 3; k < 9; k++)
    fil(H, sur(k, portee(dirK(k))), 12, tRayons4 + (k - 3) * 0.06, 0.3, {
      fill: "#7fe08a",
      show: (t) => t < D0,
      anim: (t) => ({ a: 0.55 + 0.25 * Math.sin(t * 6 + k) }),
    });
  // la vibration : elle court le long du fil, de la mouche vers le centre
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(0, 0, 11, 11, 10),
      smooth: true,
      fill: "#ffd84a",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tPrend + 0.1 && t < tSait + 0.7,
      anim: (t) => {
        const u = boucle((t - tPrend) * 1.7 + i / 5, 1);
        return {
          x: lerp(F[0], H[0], u),
          y: lerp(F[1], H[1], u),
          s: 0.6 + 0.6 * Math.sin(u * Math.PI),
          a: Math.sin(u * Math.PI),
        };
      },
    });
  // --- l'araignée ---
  araignee(0, 0, {
    s: 0.46,
    res: 3,
    anim: (t) => {
      const p = araPos(t);
      return { x: p.x, y: p.y, r: p.r };
    },
    marche: (t) => araPos(t).m,
    yeux: (t) => (t > D0 && t < tVibrent ? 1 : t >= tVibrent && t < tSait + 0.4 ? 2 : 0),
  });
  // --- la mouche ---
  mouche(0, 0, {
    s: 1,
    res: 2,
    show: (t) => t > tMouche - 1.3,
    vol: (t) => (t < tPrend ? 1 : 0.25 + 0.5 * Math.exp(-(t - tPrend) * 0.8)),
    anim: (t) => {
      if (t < tPrend) {
        const u = lin(t, tMouche - 1.3, tPrend);
        return {
          x: F[0] + (1 - u) * 760 + 130 * Math.sin(u * 9) * (1 - u),
          y: F[1] - (1 - u) * 470 + 90 * Math.cos(u * 7) * (1 - u),
          r: -120 + 40 * Math.sin(u * 8),
        };
      }
      return {
        x: F[0] + 4 * Math.sin(t * 50),
        y: F[1] + 3 * Math.cos(t * 43),
        r: -120 + 8 * Math.sin(t * 30),
      };
    },
  });
  // le cocon, quand elle l'a rattrapée
  P({
    pts: oval(F[0], F[1], 44, 34, 14),
    smooth: true,
    fill: "#fdfcf6",
    stock: "fine",
    lift: 6,
    jmp: 0,
    tin: tCourir + 0.45,
    snd: "pop",
    over: (w, h) =>
      `<path d="M8 ${h * 0.3}L${w - 8} ${h * 0.5}M8 ${h * 0.6}L${w - 8} ${h * 0.34}M10 ${h * 0.78}L${w - 10} ${h * 0.7}" stroke="#cfd6d2" stroke-width="3"/>`,
  });
  // --- les branches : à gauche un tronc et sa branche, à droite un rosier ---
  P({
    pts: [
      [-200, -300],
      [150, -300],
      [190, 200],
      [150, 700],
      [210, 1400],
      [-200, 1400],
    ],
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.5} ${h * 0.1}q30 120 0 260M${w * 0.7} ${h * 0.4}q-24 130 8 280M${w * 0.4} ${h * 0.66}q20 60 0 140" stroke="#6e4428" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.56}" cy="${h * 0.56}" rx="30" ry="44" fill="#6e4428"/>`,
  });
  P({
    pts: strip(
      [
        [150, 300],
        [260, 250],
        [L[0] + 30, L[1] + 6],
      ],
      70,
      22,
    ),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 9,
    jmp: 0,
  });
  P({
    pts: strip(
      [
        [150, 1040],
        [200, 1010],
        [262, 996],
      ],
      50,
      18,
    ),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 9,
    jmp: 0,
  });
  feuillage(120, 140, 5, { s: 0.9, fill: "#3a9d6e", seed: 6, vent: 0.5 });
  // le rosier, à droite
  P({
    pts: strip(
      [
        [1820, 1400],
        [1790, 900],
        [1720, 500],
        [R[0] - 10, R[1] + 4],
      ],
      44,
      16,
    ),
    fill: "#4f8a3a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  P({
    pts: strip(
      [
        [1790, 940],
        [1740, 970],
        [1696, 984],
      ],
      26,
      12,
    ),
    fill: "#4f8a3a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  for (const [x, y, r, c] of [
    [1760, 420, 90, "#e4435a"],
    [1880, 640, 76, "#f08aa8"],
    [1700, 150, 64, "#e4435a"],
  ])
    group(
      { pivot: [x, y + 120], flow: true, anim: (t) => ({ r: 2 * Math.sin(t * 1.3 + x) }) },
      () => {
        P({
          pts: blob(x, y, r, r * 0.92, 10, x, 0.1),
          smooth: true,
          fill: c,
          stock: "sugar",
          lift: 10,
          jmp: 0,
        });
        P({
          pts: oval(x, y, r * 0.52, r * 0.5, 12),
          smooth: true,
          fill: "#c22f48",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          over: (w, h) =>
            `<path d="M${w * 0.3} ${h * 0.5}a${w * 0.2} ${h * 0.2} 0 1 1 ${w * 0.2} ${h * 0.2}" stroke="#8f1f34" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        });
      },
    );
  feuillage(1800, 820, 4, { s: 0.8, fill: "#3a9d6e", seed: 9, vent: 0.5 });
  // la coccinelle, sur la branche
  group(
    {
      pivot: [230, 236],
      flow: true,
      anim: (t) => ({ x: 22 * Math.sin(t * 0.6), r: 4 * Math.sin(t * 5) }),
    },
    () => {
      P({
        pts: oval(230, 228, 22, 17, 12),
        smooth: true,
        fill: "#d9342b",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w / 2} 0V${h}" stroke="${INK}" stroke-width="3"/><circle cx="${w * 0.3}" cy="${h * 0.4}" r="4" fill="${INK}"/><circle cx="${w * 0.7}" cy="${h * 0.6}" r="4" fill="${INK}"/>`,
      });
      P({ pts: oval(252, 228, 9, 10, 10), smooth: true, fill: INK, lift: 3, jmp: 0 });
    },
  );
  // le vent, quand le fil flotte
  for (let i = 0; i < 5; i++)
    P({
      pts: rrect(0, 140 + i * 70, 170 + (i % 3) * 60, 7, 3, 2),
      fill: "#ffffff",
      stock: "none",
      alpha: 0.7,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tFlotter - 0.5 && t < tAccroche + 0.2,
      anim: (t) => ({ x: boucle(i * 500 + t * 900, 2600) - 400 }),
    });
  P({
    layer: "front",
    pts: blob(1900, 1120, 330, 220, 12, 4, 0.16),
    smooth: true,
    fill: "#2a5f3e",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: blob(-160, -80, 260, 170, 12, 9, 0.16),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  letters("!", H[0] + 60, H[1] - 250, {
    size: 130,
    tin: tVibrent + 0.15,
    tout: tSait + 0.4,
    n0: 2,
  });
  label(110, 70, "le premier fil : un pont", { tin: tPont - 0.15, tout: C2 + 0.35 });
  label(110, 70, "les rayons, comme une roue de vélo", { tin: tRayons + 0.3, tout: tTourne - 0.4 });
  label(110, 70, "la spirale collante", { tin: tSpirale - 0.3, tout: C3 - 0.15 });
  label(110, 70, "seule la spirale colle", { tin: tColle - 0.35, tout: tRayons4 - 0.2 });
  label(110, 70, "les rayons ne collent pas : elle marche dessus", {
    tin: tCollent - 0.2,
    tout: D0 - 0.25,
    fs: 52,
  });
  label(110, 70, "les fils vibrent : elle sent la mouche", {
    tin: tVibrent + 0.5,
    tout: COUPE.N1 - 0.25,
  });
}

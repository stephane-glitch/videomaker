/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : dans le verre, tout petit. Les molécules d'eau se bousculent (liquide), puis, à zéro degré, elles se figent :
// chacune s'accroche à ses voisines et elles dessinent des anneaux à six côtés, avec un trou au milieu. Les mêmes
// molécules prennent alors plus de place. (Le dessin grossit l'écart pour qu'il se voie ; le vrai chiffre est sur le bidon.)
{
  const S = set("C", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.14, 3],
  ]);
  const C0 = T("c"),
    tGrains = cue("c-1", "grains"),
    tMol = cue("c-1", "molécules"),
    tLiquide = cue("c-1", "liquide"),
    tBousc = cue("c-1", "bousculent"),
    tZero = cue("c-2", "zéro"),
    tFigent = cue("c-2", "figent"),
    tChacune = cue("c-2", "Chacune"),
    tAccroche = cue("c-2", "accroche"),
    tBras = cue("c-2", "bras"),
    tAnneaux = cue("c-2", "anneaux"),
    tTrou = cue("c-2", "trou"),
    C3 = cue("c-3"),
    tTrous = cue("c-3", "trous"),
    tVide = cue("c-3", "vide"),
    C4 = cue("c-4"),
    tMemes = cue("c-4", "mêmes"),
    tEcart = cue("c-4", "écartées"),
    tDix = cue("c-4", "Dix"),
    tOnze = cue("c-4", "onze"),
    D0 = T("d");
  const A = 110, // la distance entre deux molécules voisines, dans la glace
    CX = 960,
    CY = 550,
    K = 0.82; // l'eau liquide tient dans un rectangle plus petit (écart grossi pour se voir)
  // --- le réseau de la glace : des hexagones ---
  const key = (x, y) => Math.round(x) + "," + Math.round(y);
  const seen = new Map(),
    hexAll = [];
  for (let j = -4; j <= 4; j++)
    for (let i = -7; i <= 7; i++) {
      const x = CX + Math.sqrt(3) * A * (i + (j & 1 ? 0.5 : 0)),
        y = CY + 1.5 * A * j;
      hexAll.push([x, y]);
      for (let k = 0; k < 6; k++) {
        const a = ((30 + 60 * k) * Math.PI) / 180,
          vx = x + A * Math.cos(a),
          vy = y + A * Math.sin(a);
        if (Math.abs(vx - CX) <= 680 && Math.abs(vy - CY) <= 350) seen.set(key(vx, vy), [vx, vy]);
      }
    }
  const sites = [...seen.values()].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const N = sites.length;
  const holes = hexAll.filter(([x, y]) =>
    [0, 1, 2, 3, 4, 5].every((k) => {
      const a = ((30 + 60 * k) * Math.PI) / 180;
      return seen.has(key(x + A * Math.cos(a), y + A * Math.sin(a)));
    }),
  );
  const bonds = [];
  for (let i = 0; i < N; i++)
    for (let j = i + 1; j < N; j++)
      if (Math.hypot(sites[i][0] - sites[j][0], sites[i][1] - sites[j][1]) < A + 3)
        bonds.push([i, j]);
  // --- l'eau liquide : les mêmes molécules, en vrac et plus serrées ---
  const BW = 680 * K,
    BH = 350 * K;
  const pool = sites.map((p, i) => [
    CX + (rnd(i * 2 + 11) - 0.5) * 2 * BW,
    CY + (rnd(i * 2 + 12) - 0.5) * 2 * BH,
  ]);
  for (let it = 0; it < 160; it++) {
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        const dx = pool[j][0] - pool[i][0],
          dy = pool[j][1] - pool[i][1],
          d = Math.hypot(dx, dy) || 1;
        if (d < 92) {
          const p = (92 - d) / 2 / d;
          pool[i][0] -= dx * p;
          pool[i][1] -= dy * p;
          pool[j][0] += dx * p;
          pool[j][1] += dy * p;
        }
      }
    for (const p of pool) {
      p[0] = clamp(p[0], CX - BW, CX + BW);
      p[1] = clamp(p[1], CY - BH, CY + BH);
    }
  }
  const used = new Set();
  const home = sites.map(([x, y]) => {
    const tx = CX + (x - CX) * K,
      ty = CY + (y - CY) * K;
    let best = -1,
      bd = 1e9;
    pool.forEach((p, i) => {
      const d = Math.hypot(p[0] - tx, p[1] - ty);
      if (!used.has(i) && d < bd) {
        bd = d;
        best = i;
      }
    });
    used.add(best);
    return pool[best];
  });
  // l'orientation de chaque molécule dans la glace : ses deux hydrogènes pointent vers deux voisines
  const rotT = sites.map((p, i) => {
    const nb = bonds
      .filter((b) => b[0] === i || b[1] === i)
      .map((b) => sites[b[0] === i ? b[1] : b[0]])
      .map((q) => Math.atan2(q[1] - p[1], q[0] - p[0]));
    if (!nb.length) return 0;
    const skip = nb.length === 3 ? Math.floor(rnd(i * 13 + 5) * 3) : -1,
      two = nb.filter((_, k) => k !== skip);
    const bx = two.reduce((s, a) => s + Math.cos(a), 0),
      by = two.reduce((s, a) => s + Math.sin(a), 0);
    return (Math.atan2(by, bx) * 180) / Math.PI + 90;
  });
  // --- le temps : geler (de gauche à droite), refondre un instant (« les mêmes molécules »), regeler ---
  const xs = sites.map((p) => p[0]),
    xMin = Math.min(...xs),
    xMax = Math.max(...xs);
  const melt = (t) => E(t, tMemes - 0.1, tMemes + 0.4) * (1 - E(t, tEcart - 0.3, tEcart + 0.2));
  const tF = (i) => tFigent - 0.3 + (0.95 * (sites[i][0] - xMin)) / (xMax - xMin);
  const frozen = (t, i) => E(t, tF(i), tF(i) + 0.3) * (1 - melt(t));
  const posOf = (t, i) => {
    const f = frozen(t, i),
      a = 1 - f,
      p1 = i * 1.7,
      p2 = i * 2.9;
    const lx = home[i][0] + a * (11 * Math.sin(t * 2.6 + p1) + 7 * Math.sin(t * 4.3 + p2)),
      ly = home[i][1] + a * (11 * Math.cos(t * 2.2 + p2) + 7 * Math.sin(t * 3.7 + p1));
    return [
      lerp(lx, sites[i][0] + 1.2 * Math.sin(t * 9 + p1), f),
      lerp(ly, sites[i][1] + 1.2 * Math.cos(t * 8 + p2), f),
    ];
  };
  S.ones = (t) =>
    (t > tFigent - 0.35 && t < tFigent + 1.1) || (t > tMemes - 0.15 && t < tEcart + 0.4);
  sfx(C0 + 0.1, "bulles", 0.4);
  sfx(tZero, "chime", 0.4);
  sfx(tFigent - 0.2, "glacons", 0.55);
  sfx(tFigent + 0.3, "craque", 0.3);
  sfx(tMemes, "bulles", 0.35);
  sfx(tEcart - 0.25, "glacons", 0.45);
  sfx(tOnze - 0.6, "gonfle", 0.35);
  S.cam = camKeys([
    [C0, { x: 960, y: 550, z: 2.7 }, "hold"],
    [tGrains, { x: 965, y: 548, z: 2.8 }, "lin"],
    [tMol + 0.6, { x: 960, y: 550, z: 2.3 }],
    [tLiquide, { x: 958, y: 550, z: 2.2 }, "lin"],
    [tLiquide + 1.0, { x: 960, y: 550, z: 1.3 }],
    [tZero, { x: 955, y: 550, z: 1.34 }, "lin"],
    [tFigent - 0.3, { x: 955, y: 550, z: 1.36 }, "lin"],
    [tFigent + 0.8, { x: 960, y: 550, z: 1.05 }],
    [tChacune + 0.4, { x: 960, y: 550, z: 1.08 }, "lin"],
    [tAccroche + 0.6, { x: 960, y: 550, z: 1.5 }],
    [tAnneaux - 0.2, { x: 960, y: 550, z: 1.58 }, "lin"],
    [tAnneaux + 0.5, { x: 960, y: 550, z: 2.5 }],
    [C3 + 0.25, { x: 960, y: 550, z: 2.62 }, "lin"],
    [tTrous + 1.0, { x: 960, y: 550, z: 1.0 }],
    [C4, { x: 955, y: 550, z: 1.04 }, "lin"],
    [tDix - 0.35, { x: 950, y: 550, z: 1.0 }, "lin"],
    [tDix + 0.45, { x: 1190, y: 550, z: 0.93 }],
    [D0, { x: 1196, y: 550, z: 0.96 }, "lin"],
  ]);
  // --- l'eau du verre, vue de tout près ---
  P({
    layer: "board",
    pts: rect(-900, -700, 3900, 2600),
    fill: "#2377bd",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 7; i++)
    P({
      layer: "board",
      pts: blob(
        200 + i * 290,
        140 + ((i * 367) % 800),
        230 + (i % 3) * 70,
        130 + (i % 2) * 60,
        10,
        i + 3,
        0.2,
      ),
      smooth: true,
      fill: i % 2 ? "#2e8bd0" : "#1c68aa",
      alpha: 0.5,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.5 + i), y: 26 * Math.cos(t * 0.4 + i * 2) }),
    });
  // le givre qui scintille quand tout est figé
  for (let i = 0; i < 14; i++)
    P({
      layer: "board",
      pts: starPts(120 + rnd(i * 3 + 40) * 1700, 90 + rnd(i * 5 + 41) * 900, 16, 5, 4, 0.4),
      fill: "#eaf6ff",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tFigent + 0.6,
      anim: (t) => ({
        a:
          (0.35 + 0.35 * Math.sin(t * 3 + i * 1.9)) *
          E(t, tFigent + 0.6, tFigent + 1.2) *
          (1 - melt(t)),
        r: 20 * Math.sin(t + i),
      }),
    });
  // --- les trous (au centre de chaque anneau) ---
  const mid = holes.findIndex(([x, y]) => Math.abs(x - CX) < 2 && Math.abs(y - CY) < 2);
  holes.forEach(([x, y], i) => {
    const t0 = i === mid ? tTrou - 0.15 : tTrous + 0.25 + i * 0.05;
    const k = (t) =>
      EASES.back(lin(t, t0, t0 + 0.3)) * (1 - E(t, tMemes - 0.1, tMemes + 0.1)) +
      (t > tEcart ? E(t, tEcart + 0.15, tEcart + 0.5) : 0);
    P({
      pts: oval(x, y, 50, 50, 24),
      smooth: true,
      fill: "#0f4680",
      alpha: 0.6,
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && k(t) > 0.03,
      anim: (t) => ({
        s:
          k(t) *
          (1 + 0.16 * Math.max(0, wob(t, tVide + i * 0.02, 2.4, 3)) + 0.03 * Math.sin(t * 4 + i)),
      }),
    });
  });
  // --- les bras : chaque molécule s'accroche à ses voisines ---
  bonds.forEach(([i, j]) => {
    const [x1, y1] = sites[i],
      [x2, y2] = sites[j],
      d = Math.hypot(x2 - x1, y2 - y1),
      ux = (x2 - x1) / d,
      uy = (y2 - y1) / d;
    const t0 = tAccroche - 0.1 + (1.9 * ((x1 + x2) / 2 - xMin)) / (xMax - xMin);
    const k = (t) =>
      E(t, t0, t0 + 0.3) * (1 - E(t, tMemes - 0.1, tMemes + 0.08)) +
      (t > tEcart ? E(t, tEcart + 0.15, tEcart + 0.5) : 0);
    P({
      pts: strip(
        [
          [x1 + ux * 30, y1 + uy * 30],
          [x2 - ux * 30, y2 - uy * 30],
        ],
        10,
      ),
      fill: "#d8eefc",
      lift: 1,
      jmp: 0,
      pad: 8,
      flow: true,
      show: (t) => t > t0 && k(t) > 0.03,
      anim: (t) => ({ s: k(t) }),
    });
  });
  // --- un anneau à six côtés, souligné en jaune ---
  for (let k = 0; k < 6; k++) {
    const a1 = ((30 + 60 * k) * Math.PI) / 180,
      a2 = ((90 + 60 * k) * Math.PI) / 180;
    P({
      pts: strip(
        [
          [CX + A * Math.cos(a1), CY + A * Math.sin(a1)],
          [CX + A * Math.cos(a2), CY + A * Math.sin(a2)],
        ],
        16,
      ),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pad: 10,
      tin: tAnneaux + 0.1 + k * 0.2,
      tout: C3 + 0.9,
      from: [0, 0, 0],
      to: [0, 0, 0],
      snd: "tic",
    });
  }
  // --- les molécules ---
  let star = 0; // celle qu'on présente : la plus proche du centre, dans l'eau liquide
  home.forEach((h, i) => {
    if (Math.hypot(h[0] - CX, h[1] - CY) < Math.hypot(home[star][0] - CX, home[star][1] - CY))
      star = i;
  });
  sites.forEach((p, i) => {
    const ph = rnd(i * 7 + 3) * 360,
      sp = (rnd(i * 5 + 9) - 0.5) * 60;
    const inRing = Math.abs(Math.hypot(p[0] - CX, p[1] - CY) - A) < 3;
    moleculeEau({
      res: 2.5,
      anim: (t) => {
        const [x, y] = posOf(t, i),
          f = frozen(t, i);
        const rl = ph + sp * t + 35 * Math.sin(t * 2.1 + i);
        let s = 1 + 0.25 * Math.max(0, wob(t, tF(i) + 0.3, 3, 7));
        if (i === star) s += 0.4 * Math.max(0, wob(t, tMol, 2, 3));
        if (inRing) s += 0.12 * Math.max(0, wob(t, tAnneaux + 0.3, 2.5, 4));
        return { x, y, r: lerp(rl, rotT[i], ease(f)), s };
      },
    });
  });
  // la place que prenait l'eau liquide (pointillés)
  P({
    pts: rect(CX - BW - 48, CY - BH - 48, 2 * BW + 96, 2 * BH + 96),
    fill: "none",
    lift: 0,
    pad: 10,
    jmp: 0,
    res: 1,
    tin: tMemes + 0.3,
    from: [0, 0, 0],
    snd: false,
    free: `<rect x="${CX - BW - 48}" y="${CY - BH - 48}" width="${2 * BW + 96}" height="${2 * BH + 96}" rx="40" fill="none" stroke="#fbf8f0" stroke-width="7" stroke-dasharray="22 16"/>`,
  });
  [
    [CX - 700, CY, 180],
    [CX + 700, CY, 0],
    [CX, CY - 360, -90],
    [CX, CY + 360, 90],
  ].forEach(([x, y, deg]) =>
    force(x, y, 100, deg, "#ffd84a", {
      tin: tEcart,
      tout: tDix + 0.2,
      w: 34,
      snd: false,
      from: [0, 0, 0],
    }),
  );
  // un peu de premier plan : des bulles floues, tant que c'est liquide
  bubbles(-100, 100, 2100, 1000, 7, {
    layer: "front",
    r: 22,
    speed: 60,
    fill: "#bfe6ff",
    alpha: 0.5,
    jmp: 0,
    show: (t) => t < tFigent || (melt(t) > 0.5 && t < tEcart),
  });
  // --- le thermomètre : zéro degré ---
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(90, 60, 250, 120, 20),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    rot: -3,
    tin: tZero - 0.15,
    tout: C3 + 0.2,
    from: [-160, 0, -8],
    to: [-200, 0, -8],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="74" fill="#8fd3ff">0 °C</text>`,
  });
  // --- le bidon gradué : 10 litres d'eau, presque 11 litres de glace ---
  const QX = 1420,
    QY = 170,
    JX0 = 1520,
    JX1 = 1730,
    JB = 830,
    LIT = 46;
  const g = (t) => E(t, tOnze - 0.7, tOnze + 0.2);
  const card = {
    layer: "fixed",
    res: 1,
    jmp: 0,
    tin: tDix - 0.3,
    tout: D0 - 0.3,
    from: [420, 0, 4],
    to: [460, 0, 4],
  };
  P({
    ...card,
    pts: rrect(QX, QY, 400, 730, 26),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 9,
    snd: "pop",
    over: (w, h) =>
      Array.from({ length: 12 }, (_, n) => {
        const y = JB - QY - n * LIT,
          big = n === 10 || n === 11 || n === 5 || n === 0;
        return (
          `<rect x="${JX0 - QX - (big ? 30 : 16)}" y="${y - 3}" width="${big ? 30 : 16}" height="6" fill="${INK}"/>` +
          (n === 10 || n === 11 || n === 5
            ? `<text x="${JX0 - QX - 40}" y="${y + 13}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="${n === 5 ? 34 : 46}" fill="${INK}">${n}</text>`
            : "")
        );
      }).join("") +
      `<text x="${w / 2}" y="62" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="${INK}">litres</text>`,
  });
  [
    [EAU, (t) => 1 - g(t)],
    [GLACE, (t) => g(t)],
  ].forEach(([fill, al]) =>
    P({
      ...card,
      snd: false,
      pts: rect(JX0 + 8, JB - 10 * LIT, JX1 - JX0 - 16, 10 * LIT),
      fill,
      stock: "sugar",
      lift: 0,
      pad: 0,
      pivot: [(JX0 + JX1) / 2, JB],
      flow: true,
      anim: (t) => ({ sy: 1 + 0.09 * g(t), a: al(t) }),
    }),
  );
  P({
    ...card,
    snd: false,
    pts: rect(JX0 - 10, JB - 12 * LIT - 20, JX1 - JX0 + 20, 12 * LIT + 30),
    fill: "none",
    lift: 0,
    pad: 16,
    free: `<path d="M${JX0} ${JB - 12 * LIT}V${JB - 20}Q${JX0} ${JB} ${JX0 + 20} ${JB}H${JX1 - 20}Q${JX1} ${JB} ${JX1} ${JB - 20}V${JB - 12 * LIT}" fill="none" stroke="#3a4252" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`,
  });
  label(110, 930, "une molécule d'eau", { tin: tMol, tout: tLiquide + 0.4, fs: 56 });
  label(110, 930, "à zéro degré, elles se figent", {
    tin: tFigent + 0.2,
    tout: tAccroche + 0.6,
    fs: 54,
  });
  label(110, 930, "un anneau à six côtés… et un trou", {
    tin: tAnneaux + 0.6,
    tout: C3 + 0.6,
    fs: 54,
  });
  label(110, 930, "les mêmes molécules, plus écartées", {
    tin: tEcart + 0.2,
    tout: tDix + 0.6,
    fs: 52,
  });
}

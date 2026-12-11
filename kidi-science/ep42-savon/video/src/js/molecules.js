/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : tout petit, à la surface de la peau, sous l'eau. Une tache de gras (jaune) pleine de saleté ; les molécules
// de savon (têtards : tête rose qui aime l'eau, queue claire qui aime le gras) plantent leurs queues dedans, l'entourent,
// la soulèvent et l'emballent dans une petite boule, que l'eau du rinçage emporte. Plus loin à droite : un microbe et son
// enveloppe de gras, que le savon déchire.
const PEAU = "#f2c9a0",
  GRAS = "#f2b134",
  EAU = "#3f8fcf";
{
  const S = set("C", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const C0 = T("c"),
    tVoici = cue("c-1", "voici"),
    tTetard = cue("c-1", "têtard"),
    tTete = cue("c-1", "tête"),
    tQueue = cue("c-1", "queue"),
    C2 = cue("c-2"),
    tPlantent = cue("c-2", "plantent"),
    tTetes = cue("c-2", "têtes"),
    tEntourent = cue("c-2", "entourent"),
    tSoulevent = cue("c-2", "soulèvent"),
    tHop = cue("c-2", "hop"),
    tBoule = cue("c-2", "boule"),
    C3 = cue("c-3"),
    tPrisonnier = cue("c-3", "prisonnier"),
    C4 = cue("c-4"),
    tRinces = cue("c-4", "rinces"),
    tEmporte = cue("c-4", "emporte"),
    D0 = T("d"),
    tMicrobes = cue("d-1", "microbes"),
    D2 = cue("d-2"),
    tEnveloppes = cue("d-2", "enveloppés"),
    tSavon = cue("d-2", "savon"),
    tDechire = cue("d-2", "déchire"),
    tFichus = cue("d-2", "fichus"),
    tMais = cue("d-2", "Mais") - 0.2;
  const SKIN = 820,
    GX = 960;
  // la tache de gras : d'abord un dôme collé à la peau, puis une boule qui se soulève
  const lift = (t) =>
    0.35 * E(t, tEntourent, tEntourent + 1.0) + 0.65 * E(t, tSoulevent - 0.1, tHop + 0.5);
  const drift = (t) => 1500 * EASES.in(lin(t, tEmporte - 0.2, tEmporte + 1.7)); // le rinçage l'emporte
  const tache = (t) => {
    const k = lift(t);
    return {
      cx: GX + drift(t),
      cy: lerp(790, 540, k) + (k > 0.9 ? 8 * Math.sin(t * 2.4) : 0),
      rx: lerp(215, 122, k),
      ry: lerp(118, 122, k),
    };
  };
  const N = 20;
  S.ones = (t) => (t > tHop - 0.2 && t < tHop + 0.7) || (t > tDechire - 0.1 && t < tDechire + 0.9);
  sfx(C0 + 0.2, "bulles", 0.4);
  sfx(tTetard - 0.3, "pop", 0.5);
  for (let i = 0; i < 5; i++) sfx(tPlantent + i * 0.35, "tic", 0.45);
  sfx(tSoulevent, "gonfle", 0.35);
  sfx(tHop, "pop-gros", 0.5);
  sfx(tRinces, "pluie", 0.3);
  sfx(tEmporte, "whoosh", 0.35);
  sfx(tMicrobes, "pop", 0.5);
  sfx(tDechire, "craque", 0.5);
  sfx(tFichus, "pop", 0.5);
  const MX = 3560,
    MY = 520; // le microbe
  S.cam = camKeys([
    [C0, { x: 960, y: 600, z: 1.0 }, "hold"],
    [tVoici, { x: 955, y: 596, z: 1.05 }, "lin"],
    [tTetard, { x: 700, y: 400, z: 1.5 }],
    [tQueue + 0.8, { x: 706, y: 396, z: 1.58 }, "lin"],
    [C2 + 0.4, { x: 960, y: 640, z: 1.35 }],
    [tTetes, { x: 960, y: 636, z: 1.42 }, "lin"],
    [tEntourent, { x: 960, y: 620, z: 1.5 }],
    [tHop + 0.5, { x: 960, y: 540, z: 1.7 }],
    [C3, { x: 960, y: 538, z: 1.76 }, "lin"],
    [C4, { x: 962, y: 536, z: 1.85 }, "lin"],
    [tRinces + 0.2, { x: 1000, y: 580, z: 1.1 }],
    [tEmporte + 1.4, { x: 1100, y: 600, z: 1.05 }, "lin"],
    [D0, { x: 1110, y: 640, z: 1.2 }, "lin"],
    // d : le microbe
    [D0 + 0.01, { x: MX, y: MY, z: 1.05 }, "hold"],
    [D2, { x: MX, y: MY, z: 1.15 }, "lin"],
    [tEnveloppes + 0.3, { x: MX, y: MY, z: 1.45 }],
    [tSavon, { x: MX, y: MY - 4, z: 1.5 }, "lin"],
    [tDechire + 0.5, { x: MX, y: MY, z: 1.15 }, "out"],
    [tMais, { x: MX, y: MY, z: 1.2 }, "lin"],
  ]);
  // --- l'eau ---
  P({
    layer: "board",
    pts: rect(-900, -800, 6200, 2800),
    fill: EAU,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 12; i++)
    P({
      layer: "board",
      pts: blob(
        -200 + i * 430,
        80 + ((i * 431) % 560),
        300 + (i % 3) * 60,
        150 + (i % 2) * 50,
        10,
        i + 5,
        0.2,
      ),
      smooth: true,
      fill: i % 2 ? "#5aa5de" : "#2f7fc4",
      alpha: 0.5,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.5 + i), y: 24 * Math.cos(t * 0.4 + i * 2) }),
    });
  bubbles(-200, -100, 2400, 900, 8, {
    layer: "board",
    r: 12,
    speed: 50,
    fill: "#cfeaff",
    alpha: 0.7,
    jmp: 0,
  });
  // le courant du rinçage
  for (let i = 0; i < 12; i++)
    P({
      pts: rect(0, 0, 260, 10),
      fill: "#dff3ff",
      lift: 0,
      pad: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > tRinces - 0.1 && t < D0 + 0.2,
      anim: (t) => {
        const u = (((t * 0.9 + rnd(i * 3 + 1)) % 1) + 1) % 1;
        return {
          x: -500 + 2900 * u,
          y: 120 + rnd(i * 7 + 2) * 620,
          a: Math.sin(u * Math.PI) * 0.8 * E(t, tRinces - 0.1, tRinces + 0.4),
        };
      },
    });
  // --- la tache de gras (derrière la peau, qui cache sa base) et la saleté collée dedans ---
  P({
    pts: oval(0, 0, 100, 100, 30),
    smooth: true,
    fill: GRAS,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => {
      const b = tache(t);
      return { x: b.cx, y: b.cy, sx: b.rx / 100, sy: b.ry / 100, r: 0 };
    },
    over: (w, h) =>
      `<path d="M${w * 0.24} ${h * 0.3}q${w * 0.14} ${-h * 0.14} ${w * 0.3} ${-h * 0.12}" stroke="#ffe08a" stroke-width="10" fill="none" stroke-linecap="round"/>`,
  });
  [
    [-0.42, -0.1, 0],
    [0.1, -0.36, 1],
    [0.46, 0.0, 2],
    [-0.08, 0.2, 0],
    [0.28, 0.38, 1],
  ].forEach(([dx, dy, k], i) =>
    P({
      pts: blob(0, 0, 24, 19, 8, i + 3, 0.25),
      fill: "#6b6258",
      stock: "sugar",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const b = tache(t);
        return {
          x: b.cx + dx * b.rx * 1.3,
          y: b.cy + (dy - 0.25 * (1 - lift(t))) * b.ry * 1.2,
          r: 12 * Math.sin(t * 3 + i),
        };
      },
      over: (w, h) =>
        `<circle cx="${w * 0.36}" cy="${h * 0.44}" r="4" fill="#fff"/><circle cx="${w * 0.64}" cy="${h * 0.44}" r="4" fill="#fff"/><circle cx="${w * 0.38}" cy="${h * 0.46}" r="1.9" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h * 0.46}" r="1.9" fill="${INK}"/>`,
    }),
  );
  // --- la peau ---
  P({
    pts: band(-900, 5300, SKIN, 1900, 5, 4, 180),
    fill: PEAU,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="18" fill="#e3b489"/>`,
  });
  // la peau toute propre, après le rinçage
  for (let i = 0; i < 5; i++)
    P({
      pts: starPts(GX - 180 + i * 90, SKIN - 40 - (i % 2) * 40, 26, 10, 4, 0.4),
      fill: "#fffbe6",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t > tEmporte + 1.0 && t < D0 + 0.2,
      anim: (t) => ({
        s:
          EASES.back(lin(t, tEmporte + 1.0 + i * 0.1, tEmporte + 1.3 + i * 0.1)) *
          (0.8 + 0.3 * Math.sin(t * 6 + i)),
        r: 30 * Math.sin(t * 2 + i),
      }),
    });
  // --- les molécules de savon ---
  for (let i = 0; i < N; i++) {
    const aA = ((200 + (140 * (i + 0.5)) / N) * Math.PI) / 180, // sur le dôme : seulement par-dessus
      aB = (((360 * i) / N - 90) * Math.PI) / 180, // autour de la boule : partout
      t0 = tPlantent - 0.5 + ((i * 7) % N) * 0.11,
      sx0 = GX + (rnd(i * 3 + 1) - 0.5) * 1900,
      sy0 = -140 - rnd(i * 5 + 2) * 200;
    savonMol({
      R: 15,
      show: (t) => t > C0 + 0.3 + (i % 5) * 0.2,
      anim: (t) => {
        const b = tache(t),
          k = lift(t),
          a = lerp(aA, aB, k),
          tx = b.cx + (b.rx + 16) * Math.cos(a),
          ty = b.cy + (b.ry + 16) * Math.sin(a),
          u = EASES.io(lin(t, t0, t0 + 1.0));
        // avant : elle nage tranquillement (têtard), puis elle file se planter dans le gras
        const wx = GX + (rnd(i * 3 + 1) - 0.5) * 1700 + 60 * Math.sin(t * 0.7 + i),
          wy = 140 + rnd(i * 5 + 2) * 360 + 30 * Math.sin(t * 1.1 + i * 2),
          sw = EASES.out(lin(t, C0 + 0.3 + (i % 5) * 0.2, C0 + 1.6 + (i % 5) * 0.2));
        const x0 = lerp(sx0, wx, sw),
          y0 = lerp(sy0, wy, sw);
        const rT = (Math.atan2(b.cy - ty, b.cx - tx) * 180) / Math.PI,
          rW = 180 + 30 * Math.sin(t * 1.3 + i) + 14 * Math.sin(t * 9 + i);
        return {
          x: lerp(x0, tx, u),
          y: lerp(y0, ty, u),
          r: lerp(rW, rT, u),
          s: 1 + 0.2 * Math.max(0, wob(t, tHop + (i % 4) * 0.05, 3, 6)),
        };
      },
    });
  }
  // --- la présentation du têtard : une grande molécule de savon ---
  const BX = 700,
    BY = 400;
  const big = (t) =>
    EASES.back(lin(t, tTetard - 0.6, tTetard - 0.1)) * (1 - EASES.in(lin(t, C2 - 0.1, C2 + 0.4)));
  savonMol({
    R: 46,
    L: 210,
    res: 2,
    lift: 6,
    show: (t) => t > tTetard - 0.6 && t < C2 + 0.4,
    anim: (t) => ({
      x: BX - 90 + 12 * Math.sin(t * 2),
      y: BY + 8 * Math.sin(t * 3),
      r: 6 * Math.sin(t * 5),
      s: Math.max(0.001, big(t)),
    }),
  });
  // la tête adore l'eau (une goutte), la queue adore le gras (une noisette de beurre) : deux petits cœurs
  const heart = (x, y, t0, t1) =>
    P({
      pts: rect(x - 26, y - 26, 52, 52),
      fill: "none",
      lift: 7,
      jmp: 0,
      pad: 8,
      tin: t0,
      tout: t1,
      from: [0, 30, -20],
      to: [0, -40, 0],
      snd: "pop",
      flow: true,
      anim: (t) => ({ s: 1 + 0.18 * Math.sin(t * 8) }),
      free: `<path d="M${x} ${y + 22}C${x - 44} ${y - 6} ${x - 16} ${y - 36} ${x} ${y - 12}C${x + 16} ${y - 36} ${x + 44} ${y - 6} ${x} ${y + 22}Z" fill="#fbf8f0" stroke="#d9486e" stroke-width="7"/>`,
    });
  P({
    pts: [
      [BX - 150, BY - 190],
      [BX - 118, BY - 130],
      [BX - 126, BY - 96],
      [BX - 150, BY - 84],
      [BX - 174, BY - 96],
      [BX - 182, BY - 130],
    ],
    smooth: true,
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    tin: tTete - 0.1,
    tout: C2 - 0.1,
    from: [0, -80, 0],
    snd: false,
  });
  heart(BX - 80, BY - 150, tTete + 0.5, C2 - 0.1);
  P({
    pts: rrect(BX + 110, BY - 170, 96, 60, 14),
    fill: GRAS,
    stock: "sugar",
    lift: 7,
    jmp: 0,
    rot: -8,
    tin: tQueue - 0.1,
    tout: C2 - 0.1,
    from: [0, -80, 0],
    snd: false,
  });
  heart(BX + 60, BY - 150, tQueue + 0.6, C2 - 0.1);
  // --- deux autres petites boules de gras emballées, emportées par le rinçage ---
  [
    [-700, 300, 0.2, 60],
    [-1100, 520, 0.6, 46],
  ].forEach(([x0, y0, d, r], m) =>
    group(
      {
        pivot: [0, 0],
        flow: true,
        show: (t) => t > tRinces - 0.3,
        anim: (t) => ({
          x: x0 + 3200 * lin(t, tRinces + d, tRinces + d + 3.4),
          y: y0 + 30 * Math.sin(t * 2 + m),
          r: 40 * (t - tRinces),
        }),
      },
      () => {
        P({ pts: oval(0, 0, r, r, 20), smooth: true, fill: GRAS, stock: "sugar", lift: 2, jmp: 0 });
        P({ pts: blob(8, 4, r * 0.3, r * 0.24, 7, m + 4, 0.25), fill: "#6b6258", lift: 0, jmp: 0 });
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * TAU;
          savonMol({
            R: 10,
            flow: false,
            anim: () => ({
              x: (r + 10) * Math.cos(a),
              y: (r + 10) * Math.sin(a),
              r: (a * 180) / Math.PI + 180,
            }),
          });
        }
      },
    ),
  );
  // --- le microbe et son enveloppe de gras ---
  const NM = 14;
  const rip = (t) => EASES.out(lin(t, tDechire, tDechire + 0.7)); // l'enveloppe se déchire
  P({
    pts: oval(MX, MY, 170, 160, 30),
    smooth: true,
    fill: GRAS,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    show: (t) => t < tDechire,
    anim: (t) => ({
      s: 1 + 0.03 * Math.sin(t * 4) + 0.06 * E(t, tDechire - 0.5, tDechire) * Math.sin(t * 40),
    }),
  });
  // les morceaux de l'enveloppe, quand elle se déchire
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    P({
      pts: blob(MX + 150 * Math.cos(a), MY + 142 * Math.sin(a), 56, 30, 7, i + 2, 0.2),
      fill: GRAS,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      rot: (a * 180) / Math.PI + 90,
      flow: true,
      show: (t) => t >= tDechire && t < tMais + 0.5,
      anim: (t) => ({
        x: 360 * rip(t) * Math.cos(a),
        y: 360 * rip(t) * Math.sin(a),
        r: 90 * rip(t) * (i % 2 ? 1 : -1),
        a: 1 - E(t, tFichus + 0.3, tMais + 0.3),
      }),
    });
  }
  // le microbe : fier, puis tout dégonflé
  [0, 1].forEach((dead) =>
    P({
      pts: starPts(MX, MY, 128, 104, 11, 0.3),
      smooth: true,
      fill: dead ? "#8fb86a" : "#4f9a3a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => (t >= tDechire + 0.2 ? dead === 1 : dead === 0),
      anim: (t) => ({
        r: 6 * Math.sin(t * 2),
        s: (1 + 0.03 * Math.sin(t * 5)) * (1 - 0.45 * E(t, tDechire + 0.2, tFichus + 0.5)),
        y: 120 * E(t, tFichus, tFichus + 0.8),
      }),
      over: (w, h) =>
        dead
          ? `<path d="M${w * 0.3} ${h * 0.36}l${w * 0.12} ${h * 0.12}m0 ${-h * 0.12}l${-w * 0.12} ${h * 0.12}M${w * 0.58} ${h * 0.36}l${w * 0.12} ${h * 0.12}m0 ${-h * 0.12}l${-w * 0.12} ${h * 0.12}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${w * 0.36} ${h * 0.7}q${w * 0.14} ${-h * 0.1} ${w * 0.28} 0" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`
          : `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="18" fill="#fff"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="18" fill="#fff"/><circle cx="${w * 0.38}" cy="${h * 0.44}" r="8" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h * 0.44}" r="8" fill="${INK}"/><path d="M${w * 0.26} ${h * 0.28}l${w * 0.16} ${h * 0.07}M${w * 0.74} ${h * 0.28}l${-w * 0.16} ${h * 0.07}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${w * 0.36} ${h * 0.64}q${w * 0.14} ${h * 0.14} ${w * 0.28} 0" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    }),
  );
  // les molécules de savon : elles plantent leur queue dans l'enveloppe, puis tirent
  for (let i = 0; i < NM; i++) {
    const a = (i / NM) * TAU,
      t0 = tEnveloppes + 0.3 + ((i * 5) % NM) * 0.07;
    savonMol({
      R: 15,
      show: (t) => t > D0 - 0.2,
      anim: (t) => {
        const u = EASES.io(lin(t, t0, t0 + 0.8)),
          wx = MX + (rnd(i * 3 + 7) - 0.5) * 1500 + 40 * Math.sin(t * 0.8 + i),
          wy = MY + (rnd(i * 5 + 8) - 0.5) * 800 + 30 * Math.sin(t * 1.2 + i),
          rr = 186 + 360 * rip(t),
          tx = MX + rr * Math.cos(a),
          ty = MY + rr * 0.94 * Math.sin(a);
        const far = Math.hypot(wx - MX, wy - MY) < 260 ? 1.6 : 1;
        return {
          x: lerp(MX + (wx - MX) * far, tx, u),
          y: lerp(MY + (wy - MY) * far, ty, u),
          r:
            lerp(180 + 30 * Math.sin(t * 1.3 + i), (a * 180) / Math.PI + 180, u) +
            200 * rip(t) * (i % 2 ? 1 : -1) * 0.2,
          s: 1 + 0.2 * Math.max(0, wob(t, tDechire, 3, 6)),
        };
      },
    });
  }
  label(110, 930, "la tête adore l'eau", { tin: tTete + 0.2, tout: tQueue - 0.15, fs: 56 });
  label(110, 930, "la queue adore le gras", { tin: tQueue + 0.2, tout: C2 + 0.2, fs: 56 });
  label(110, 60, "les queues se plantent dans le gras", {
    tin: tPlantent + 0.4,
    tout: tEntourent - 0.1,
    fs: 54,
    rot: -1.5,
  });
  label(110, 930, "le gras est emballé dans une petite boule", {
    tin: tBoule - 0.2,
    tout: C4 + 0.3,
    fs: 52,
  });
  label(110, 930, "l'eau emporte les boules… et la saleté", {
    tin: tEmporte + 0.3,
    tout: D0 - 0.2,
    fs: 52,
  });
  label(110, 930, "une enveloppe de gras autour du microbe", {
    tin: tEnveloppes + 0.2,
    tout: tSavon + 0.3,
    fs: 52,
  });
  label(110, 930, "le savon déchire l'enveloppe", {
    tin: tDechire + 0.3,
    tout: tMais - 0.2,
    fs: 54,
  });
}

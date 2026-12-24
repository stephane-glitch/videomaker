/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : Mars vue de l'espace. D'abord le petit bonhomme vert, debout sur la planète… et le panneau « interdit ».
//           Plus tard : Mars autrefois, avec son air (un halo bleu) et ses mers ; le vent du Soleil emporte l'air,
//           les mers gèlent ou s'envolent : la planète devient toute rouge.
{
  const S = set("E", [["world", 1]], { res: 1.5 });
  const PX = 1160,
    PY = 590,
    R = 310;
  const B0 = T("b"),
    tBons = cue("b-1", "bonshommes"),
    tNon = cue("b-1", "non"),
    tSur = cue("b-1", "sûr"),
    P0 = COUPE.ESP2,
    tPerdu = cue("p-2", "perdu"),
    tVent = cue("p-2", "vent"),
    tEmporte = cue("p-2", "emporté"),
    tPetit = cue("p-2", "petit"),
    tSans = cue("p-2", "sans"),
    tTient = cue("p-2", "tient"),
    tPartie = cue("p-2", "partie"),
    tGele = cue("p-2", "gelé"),
    tReste = cue("p-2", "reste"),
    tEnvole = cue("p-2", "envolé"),
    P1 = T("m");
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  const air = (t) => (t < P0 - 1 ? 0 : 1 - 0.9 * E(t, tVent + 0.2, tPetit + 1.0)),
    eau = (t) =>
      t < P0 - 1
        ? 0
        : kf(t, [
            [tSans, 1],
            [tPartie, 0.62, "io"],
            [tReste - 0.2, 0.5, "io"],
            [tEnvole + 0.5, 0, "io"],
          ]),
    glace = (t) => (t < P0 - 1 ? 1 : lerp(0.66, 1, E(t, tPartie, tGele + 0.6)));
  // --- le fond : la nuit, les étoiles ---
  P({
    pts: rect(-900, -700, 4000, 2600),
    fill: "#0d1230",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
    defs: `<radialGradient id="gEsp" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#232c66"/><stop offset="1" stop-color="#0a0e28"/></radialGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#gEsp)"/>` +
      Array.from(
        { length: 330 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h)}" r="${f1(1.6 + 3.4 * rnd(i))}" fill="${i % 6 ? "#fff6dc" : "#bfe3ff"}" opacity="${f1(0.35 + 0.6 * rnd(i + 3))}"/>`,
      ).join(""),
  });
  lueur(1700, 200, 900, 260, "#8f9be0", { a: 0.22, mid: 0.6, rot: -18, res: 0.5 });
  for (let i = 0; i < 30; i++) {
    const r = 6 + rnd(i * 2 + 1) * 10;
    P({
      pts: starPts(rnd(i * 3 + 4) * 3000 - 500, rnd(i * 5 + 2) * 1700 - 300, r, r * 0.36, 4, i),
      fill: i % 5 ? "#ffffff" : "#ffe9a0",
      stock: "none",
      lift: 0,
      rim: false,
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 0.75 + 0.45 * Math.sin(t * (1.3 + (i % 5) * 0.5) + i) }),
    });
  }
  // la Terre, toute petite et bleue, au loin
  lueur(330, 210, 70, 70, "#8fd3ff", { a: 0.5, mid: 0.5 });
  P({
    pts: oval(330, 210, 22, 22, 16),
    smooth: true,
    fill: "#3f8fc4",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.4}" cy="${h * 0.4}" rx="8" ry="6" fill="#6fb167"/><ellipse cx="${w * 0.68}" cy="${h * 0.66}" rx="5" ry="5" fill="#6fb167"/>`,
  });
  // --- le Soleil, tout à gauche : un disque, des rayons qui tournent ---
  const SX = -360,
    SY = 430;
  lueur(SX, SY, 900, 900, "#ffd98a", { a: 0.6, mid: 0.4, res: 0.5, show: (t) => t > P0 - 1 });
  P({
    pts: starPts(SX, SY, 430, 350, 18),
    fill: "#ffb23f",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    show: (t) => t > P0 - 1,
    anim: (t) => ({ r: t * 9, s: 1 + 0.03 * Math.sin(t * 3) }),
  });
  P({
    pts: oval(SX, SY, 330, 330, 40),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    show: (t) => t > P0 - 1,
  });
  // --- le vent du Soleil : des traits jaunes qui filent vers la droite et contournent la planète ---
  for (let i = 0; i < 34; i++) {
    const y0 = -260 + ((i * 197) % 1560),
      v = 760 + (i % 5) * 90,
      L = 3000;
    P({
      pts: [
        [0, -4],
        [70 + (i % 3) * 30, -2.5],
        [78 + (i % 3) * 30, 0],
        [70 + (i % 3) * 30, 2.5],
        [0, 4],
      ],
      fill: i % 3 ? "#ffe14d" : "#fff3b0",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tVent - 0.5 && t < tSans + 1.25,
      anim: (t) => {
        const x = -100 + modulo(v * (t - tVent) + i * 331, L),
          dy = y0 - PY,
          k = Math.max(0, R * 1.35 - Math.abs(dy)) * Math.exp(-(((x - PX) / (R * 1.1)) ** 2)),
          k2 = Math.max(0, R * 1.35 - Math.abs(dy)) * Math.exp(-(((x + 30 - PX) / (R * 1.1)) ** 2)),
          sg = dy >= 0 ? 1 : -1;
        return {
          x,
          y: y0 + sg * k,
          r: (Math.atan2(sg * (k2 - k), 30) * 180) / Math.PI,
          a:
            Math.min(1, (t - tVent + 0.5) * 2) *
            Math.min(1, x / 300, (L - 100 - x) / 300) *
            (1 - E(t, tSans - 0.2, tSans + 1.2)),
        };
      },
    });
  }
  // --- les lambeaux d'air arrachés, emportés derrière la planète ---
  for (let i = 0; i < 14; i++) {
    const a = ((-70 + ((i * 47) % 140)) * Math.PI) / 180,
      ts = tVent + 0.3 + i * 0.21;
    P({
      pts: blob(
        PX + R * 1.12 * Math.cos(a),
        PY + R * 1.12 * Math.sin(a),
        70 + (i % 3) * 26,
        26 + (i % 2) * 10,
        9,
        i,
        0.22,
      ),
      smooth: true,
      fill: i % 2 ? "#bfe3ff" : "#eef8ff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > ts && t < ts + 1.7,
      anim: (t) => {
        const u = lin(t, ts, ts + 1.7);
        return {
          x: 900 * u * u + 60 * u,
          y: 60 * Math.sin(a) * u + 14 * Math.sin(u * 9 + i),
          sx: 1 + 1.2 * u,
          s: 1 - 0.5 * u,
          a: 0.92 * Math.sin(Math.min(1, u * 5) * 1.57) * (1 - u),
        };
      },
    });
  }
  // --- le petit bonhomme vert, debout sur la planète (au début) ---
  const AX = PX + 30,
    AY = PY - R + 30,
    tPouf = tSur - 0.25;
  alienVert(AX, AY, {
    s: 0.66,
    show: (t) => t < tPouf + 0.6,
    anim: (t) => ({
      y: -22 * Math.abs(Math.sin((t - B0) * 6)) * (t < tNon - 0.1 ? 1 : 0) + 8 * wob(t, tNon, 4, 6),
      r: 4 * Math.sin(t * 5) * (t < tNon ? 1 : 0) + 520 * lin(t, tPouf, tPouf + 0.6),
      x: 560 * lin(t, tPouf, tPouf + 0.6),
      s: 1 - 0.9 * lin(t, tPouf, tPouf + 0.6),
    }),
    bras: (t, d) => (t < tNon ? 140 + 22 * Math.sin(t * 20 + d) : 40),
    yeux: (t) => (t > tNon - 0.05 ? 1 : 0),
  });
  // ses deux petites lunes
  for (const [i, r, sp] of [
    [0, R * 1.5, 0.7],
    [1, R * 1.9, 0.42],
  ])
    P({
      pts: blob(PX, PY, 17 - i * 4, 13 - i * 3, 8, i, 0.2),
      smooth: true,
      fill: "#b8a898",
      stock: "roche",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: r * Math.cos(t * sp + i * 2), y: r * 0.24 * Math.sin(t * sp + i * 2) }),
    });
  // --- la planète ---
  lueur(PX, PY, R * 1.45, R * 1.45, "#ff8a5c", {
    a: 0.4,
    mid: 0.68,
    flow: true,
    anim: (t) => ({ a: 1 - Math.min(1, air(t) * 1.4) }),
  });
  planeteMars(PX, PY, R, { spin: 24, t0: 0, halo: air, eau, glace });
  // l'éclat de la glace, quand les mers gèlent
  for (let i = 0; i < 5; i++)
    P({
      pts: starPts(PX + [-110, -30, 60, 130, 10][i], PY - R + [34, 14, 22, 44, 50][i], 30, 7, 4),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tPartie + 0.2 && t < P1 + 0.3,
      anim: (t) => ({
        s: Math.max(0, Math.sin(t * 7 + i * 1.6)) * E(t, tPartie + 0.2, tGele),
        r: t * 60,
      }),
    });
  // la vapeur qui s'envole dans l'espace
  for (let i = 0; i < 12; i++) {
    const a = ((-150 + i * 26) * Math.PI) / 180,
      ts = tReste - 0.25 + (i % 6) * 0.16;
    P({
      pts: blob(PX + R * 0.7 * Math.cos(a), PY + R * 0.7 * Math.sin(a), 46, 30, 9, i + 30, 0.25),
      smooth: true,
      fill: "#f2fafd",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > ts && t < ts + 1.5,
      anim: (t) => {
        const u = lin(t, ts, ts + 1.5);
        return {
          x: R * 1.1 * Math.cos(a) * EASES.out(u) + 120 * u * u,
          y: R * 1.1 * Math.sin(a) * EASES.out(u) - 40 * u,
          s: 0.5 + 1.3 * u,
          a: 0.8 * Math.sin(Math.min(1, u * 4) * 1.57) * (1 - u),
        };
      },
    });
  }
  interdit(AX, AY - 96, 150, { tin: tNon - 0.08, tout: tPouf + 0.45, to: [0, -160, 20] });
  label(110, 70, "il y a 3 milliards d'années", { tin: P0 + 0.25, tout: tVent - 0.35 });
  label(110, 70, "le vent du Soleil", { tin: tVent - 0.1, tout: tSans - 0.3 });
  sfx(tPouf, "whoosh", 0.35);
  sfx(tVent - 0.3, "vent", 0.5);
  sfx(tEmporte, "souffle", 0.4);
  sfx(tGele - 0.2, "glacons", 0.45);
  sfx(tReste, "souffle", 0.35);
  S.cam = (t) =>
    t < 30
      ? camKeys([
          [B0, { x: 1080, y: 500, z: 1.0 }],
          [tBons, { x: AX, y: AY - 70, z: 1.5 }, "io"],
          [tPouf, { x: AX + 10, y: AY - 60, z: 1.58 }, "lin"],
          [COUPE.SOL1 + 0.1, { x: PX, y: PY + 40, z: 3.4 }, "in"],
        ])(t)
      : camKeys([
          [P0, { x: PX - 70, y: PY - 20, z: 1.04 }],
          [tVent - 0.5, { x: PX - 50, y: PY - 16, z: 1.1 }, "lin"],
          [tVent + 0.5, { x: 720, y: 540, z: 0.9 }, "io"],
          [tPetit + 0.9, { x: 780, y: 540, z: 0.95 }, "lin"],
          [tSans + 0.5, { x: PX, y: PY, z: 1.42 }, "io"],
          [tPartie - 0.2, { x: PX, y: PY - 6, z: 1.48 }, "lin"],
          [tGele + 0.1, { x: PX, y: PY - 150, z: 1.8 }, "io"],
          [tReste - 0.1, { x: PX, y: PY - 150, z: 1.84 }, "lin"],
          [tEnvole, { x: PX + 30, y: PY - 20, z: 1.3 }, "io"],
          [P1 + 0.2, { x: PX + 40, y: PY - 20, z: 1.24 }, "lin"],
        ])(t);
  S.ones = (t) => (t > tNon - 0.2 && t < COUPE.SOL1 + 0.2) || (t > tVent - 0.5 && t < tSans);
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : la nuit dans la station. Sans haut ni bas, on dort attaché dans une cabine grande comme une armoire ;
// celui qui ne s'attache pas dérive jusqu'au bout du module. Et les bras flottent tout seuls.
{
  const S = set("C", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const E0 = T("e"),
    tHaut = cue("e-1", "haut"),
    tAttache = cue("e-2", "attache"),
    tSac = cue("e-2", "sac"),
    tCabine = cue("e-2", "cabine"),
    tSinon = cue("e-2", "Sinon"),
    tBout = cue("e-2", "bout"),
    tOh = cue("e-3"),
    tBras = cue("e-3", "bras"),
    tZombie = cue("e-3", "zombie"),
    F0 = T("f");
  const X0 = 1030,
    Y0 = 140,
    W = 440,
    H = 780;
  const AX = X0 + 220,
    AY = Y0 + 350,
    K = 0.95;
  const tZip = tAttache + 0.75,
    tBonk = tBout + 0.75;
  const inBag = (t) => E(t, tAttache - 0.2, tAttache + 0.7);
  S.ones = (t) => (t > tZip - 0.2 && t < tZip + 0.4) || (t > tBonk - 0.3 && t < tBonk + 0.5);
  S.jump = jumpAt([[tBonk, 0.5]]);
  sfx(tZip, "whoosh", 0.35);
  sfx(tBonk, "pop-gros", 0.5);
  S.cam = camKeys([
    [E0, { x: 590, y: 540, z: 1.28 }],
    [tAttache - 0.15, { x: 610, y: 540, z: 1.34 }, "lin"],
    [tAttache + 0.8, { x: 1220, y: 520, z: 1.36 }],
    [tSinon - 0.1, { x: 1240, y: 500, z: 1.46 }, "lin"],
    [tSinon + 0.5, { x: 960, y: 540, z: 1.0 }],
    [tOh, { x: 990, y: 540, z: 1.04 }, "lin"],
    [tOh + 0.6, { x: 1250, y: 420, z: 1.7 }],
    [F0, { x: 1255, y: 410, z: 1.82 }, "lin"],
  ]);
  moduleISS({
    accent: "#3a9d6e",
    seed: 5,
    rails: [
      [130, 940],
      [640, 940],
    ],
    keep: (cx, cy, cw) => !(cx + cw > X0 - 60 && cx < X0 + W + 60),
  });
  // l'horloge de bord : il est tard
  P({
    layer: "board",
    pts: rrect(560, 300, 250, 104, 16),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: -2,
    over: (w, h) =>
      `<text x="${w * 0.58}" y="${h / 2 + 20}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#8cf0a0">23:00</text><path d="M${w * 0.16} ${h * 0.3}a22 22 0 1 0 20 30a17 17 0 0 1 -20 -30z" fill="#ffd84a"/>`,
  });
  // --- la cabine : une boîte à peine plus grande qu'une armoire ---
  P({
    pts: rrect(X0 - 26, Y0 - 26, W + 52, H + 52, 34),
    fill: "#5d6b80",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rect(X0, Y0, W, H),
    fill: "#f3e6c8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.25}H${w}M0 ${h * 0.5}H${w}M0 ${h * 0.75}H${w}" stroke="#e2d2ac" stroke-width="5"/>`,
  });
  // la veilleuse, l'ordinateur sur son bras, les photos
  P({
    pts: oval(X0 + 70, Y0 + 70, 70, 70, 16),
    smooth: true,
    fill: "#ffe9a0",
    alpha: 0.5,
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.06 * Math.sin(t * 2.2) }),
  });
  P({ pts: oval(X0 + 70, Y0 + 70, 28, 28, 14), smooth: true, fill: "#fffbe0", lift: 3, jmp: 0 });
  P({ pts: rect(X0 + 320, Y0 + 60, 96, 16), fill: "#8b95a6", lift: 2, jmp: 0 });
  P({
    pts: rrect(X0 + 290, Y0 + 70, 130, 96, 10),
    fill: "#3a4252",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 4,
    extra: (w, h) => `<rect x="10" y="10" width="${w - 20}" height="${h - 30}" fill="#8fd3ff"/>`,
  });
  for (const [px, py, c, r] of [
    [X0 + 26, Y0 + 190, "#d9486e", -6],
    [X0 + 350, Y0 + 230, "#2f6f8f", 5],
  ])
    P({
      pts: rect(px, py, 70, 84, px, 2),
      fill: "#fbf8f0",
      lift: 2,
      jmp: 0,
      rot: r,
      extra: (w, h) => `<rect x="7" y="7" width="${w - 14}" height="${h - 26}" fill="${c}"/>`,
    });
  // le sac de couchage : le fond (toujours là), sanglé au mur
  const BX = X0 + 100,
    BY = Y0 + 240,
    BW = 240,
    BH = 480;
  for (const [sx, sy] of [
    [BX - 40, BY + 30],
    [BX + BW - 20, BY + 30],
    [BX - 40, BY + BH - 70],
    [BX + BW - 20, BY + BH - 70],
  ])
    P({ pts: rect(sx, sy, 60, 20), fill: "#e4572e", lift: 2, jmp: 0 });
  P({ pts: rrect(BX, BY - 40, BW, BH + 40, 80), fill: "#2c7a55", stock: "sugar", lift: 3, jmp: 0 });
  // --- l'astronaute : elle tourne sur elle-même (ni haut ni bas), puis se glisse dans le sac ---
  astronaute(AX, AY, {
    s: K,
    res: 2.6,
    coiffe: "queue",
    anim: (t) => {
      const u = inBag(t);
      return {
        x: lerp(-650, 0, u) + 18 * Math.sin(t * 0.7) * (1 - u),
        y: lerp(190, 0, u) + 10 * Math.sin(t * 0.9) * (1 - u) + 3 * Math.sin(t * 1.3) * u,
        r: lerp(150 + (t - E0) * 34, 360, u),
      };
    },
    pose: (t) => {
      const u = inBag(t),
        z = t > tZip + 0.5;
      return {
        aL: lerp(70 + 20 * Math.sin(t * 1.4), 4, u),
        aR: lerp(80 + 20 * Math.sin(t * 1.1 + 1), 4, u),
        lL: lerp(-18 + 8 * Math.sin(t * 1.2), -3, u),
        lR: lerp(16 + 8 * Math.sin(t * 1.5), 3, u),
        eyes: z ? 1 : u < 0.1 ? 2 : 0,
        mouth: u < 0.1 && t > tHaut ? 1 : 0,
        head: z ? 6 + 2 * Math.sin(t * 1.3) : 0,
        hairR: -10 * u,
      };
    },
  });
  // le devant du sac, qui se referme sur elle
  P({
    pts: rrect(BX, BY + 6, BW, BH - 6, 80),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tZip,
    from: [0, 140, 0],
    snd: false,
    flow: true,
    pivot: [BX + BW / 2, BY + BH],
    anim: (t) => ({ sy: 1 + 0.012 * Math.sin(t * 1.3), sx: 1 + 0.01 * Math.sin(t * 1.3) }),
    extra: (w, h) =>
      `<path d="M${w / 2} 0V${h}" stroke="#fbf8f0" stroke-width="7" stroke-dasharray="4 12"/><path d="M0 ${h * 0.3}H${w}M0 ${h * 0.55}H${w}M0 ${h * 0.8}H${w}" stroke="#2c7a55" stroke-width="6"/><rect x="${w / 2 - 12}" y="10" width="24" height="34" rx="6" fill="#f2b134"/>`,
  });
  // ses bras sortent du sac et flottent devant elle
  for (const d of [-1, 1]) {
    const sh = [AX + d * 57 * K, AY - 40 * K];
    group(
      {
        pivot: sh,
        flow: true,
        show: (t) => t > tBras - 0.5,
        anim: (t) => ({
          r:
            -d *
            (kf(t, [
              [tBras - 0.5, 4],
              [tBras + 0.5, 62, "out"],
              [tZombie, 66],
              [tZombie + 0.4, 84, "back"],
            ]) +
              5 * Math.sin(t * 1.6 + d)),
        }),
      },
      () => {
        P({
          pts: rrect(sh[0] - 16, sh[1] + 4, 32, 124, 16),
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          res: 2.6,
        });
        P({
          pts: oval(sh[0], sh[1] + 134, 22, 22, 12),
          smooth: true,
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          res: 2.6,
          pivot: [sh[0], sh[1] + 120],
          anim: (t) => ({ r: d * 26 * E(t, tZombie, tZombie + 0.4) }),
        });
        P({
          pts: rrect(sh[0] - 22, sh[1] - 14, 44, 66, 20),
          fill: "#e4572e",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          res: 2.6,
        });
      },
    );
  }
  // « zzz »
  for (let i = 0; i < 3; i++)
    P({
      pts: rect(AX + 70, AY - 240, 46, 50, i, 2),
      fill: ["#fbf8f0", "#ffd84a", "#8fd3ff"][i],
      lift: 5,
      jmp: 0,
      flow: true,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${INK}">z</text>`,
      anim: (t) => {
        if (t < tZip + 0.7) return { o: 0 };
        const u = ((t - tZip) * 0.45 + i / 3) % 1;
        return {
          x: u * 110 + 14 * Math.sin(u * 9),
          y: -u * 170,
          s: 0.5 + u * 0.8,
          r: 14 * Math.sin(u * 7 + i),
          a: Math.sin(u * Math.PI),
        };
      },
    });
  // --- celui qui ne s'est pas attaché : il dérive en dormant jusqu'au bout du module ---
  const BY2 = 640;
  const bx = (t) =>
    kf(t, [
      [tSinon - 0.2, -420],
      [tBonk, 1700, "lin"],
      [tBonk + 0.5, 1610, "out"],
      [F0 + 1, 1500, "lin"],
    ]);
  // son oreiller, qu'il lâche au choc
  P({
    pts: rrect(-75, BY2 - 80, 150, 96, 30),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    show: (t) => t > tSinon - 0.2,
    anim: (t) => {
      const f = lin(t, tBonk, tBonk + 2.5);
      return {
        x: bx(Math.min(t, tBonk)) + 176 - 300 * EASES.out(f),
        y: 30 * Math.sin(t * 0.9) - 60 * lin(t, tSinon, tBonk) - 200 * f,
        r: -14 + 300 * f,
      };
    },
  });
  astronaute(0, BY2, {
    s: 0.9,
    coiffe: "court",
    suit: "#2f6f8f",
    pants: "#3a4252",
    hair: "#2a2320",
    skin: "#c98f62",
    skin2: "#a8703f",
    show: (t) => t > tSinon - 0.2,
    anim: (t) => ({
      x: bx(t),
      y: 30 * Math.sin(t * 0.9) - 60 * lin(t, tSinon, tBonk),
      r:
        78 +
        12 * Math.sin(t * 0.8) -
        40 * Math.max(0, wob(t, tBonk, 1.2, 2.5)) -
        70 * E(t, tBonk + 0.3, tBonk + 1.4),
    }),
    pose: (t) => {
      const awake = t > tBonk;
      return {
        aL: awake ? 80 + 20 * Math.sin(t * 6) * (1 - lin(t, tBonk, tBonk + 1)) : 30,
        aR: awake ? 90 : 34,
        lL: -8 + 6 * Math.sin(t),
        lR: 8 + 6 * Math.sin(t + 1),
        eyes: awake ? 2 : 1,
        mouth: awake ? 1 : (t * 0.6) % 1 < 0.5 ? 1 : 0,
      };
    },
  });
  P({
    layer: "fixed",
    res: 1,
    pts: starPts(1800, 560, 110, 50, 9, 0.2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tBonk,
    tout: tBonk + 0.4,
    to: [0, 0, 30],
    snd: false,
  });
  // la boussole perdue : où est le haut ?
  group(
    {
      pivot: [300, 420],
      flow: true,
      anim: (t) => ({ r: -(t - E0) * 120 + 40 * Math.sin(t * 3) }),
      show: (t) => t < tAttache + 0.3,
    },
    () => {
      for (const d of [-90, 90])
        P({
          pts: arrowPts(300, 420 + (d > 0 ? 30 : -30), 110, d, 26),
          fill: d > 0 ? "#fbf8f0" : "#d9486e",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          tin: tHaut - 0.05,
          tout: tAttache,
          to: [0, -60, 30],
          snd: d > 0 ? "pop" : false,
        });
      P({
        pts: oval(300, 420, 34, 34, 14),
        smooth: true,
        fill: "#2a2f3b",
        lift: 8,
        jmp: 0,
        tin: tHaut - 0.1,
        tout: tAttache,
        snd: false,
      });
    },
  );
  label(120, 900, "une cabine grande comme une armoire", {
    tin: tCabine,
    tout: tSinon - 0.1,
    fs: 52,
  });
}

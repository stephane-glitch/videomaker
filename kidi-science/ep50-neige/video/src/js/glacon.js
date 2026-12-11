/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : pourquoi la neige est blanche ? Trois endroits :
//   1) la table : un glaçon transparent (on voit la cerise derrière)… qu'on écrase : les morceaux sont blancs ;
//   2) en gros plan : la lumière rebondit de morceau en morceau, dans tous les sens ;
//   3) dans un tas de neige : des cristaux, et surtout de l'air.
// Décor R : et si le flocon fond en route ? Sous la ligne du zéro, il devient une goutte : la pluie d'hiver.
{
  const S = set("E", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const E0 = T("e"),
    tTransp1 = cue("e-1", "transparent"),
    tBlanche = cue("e-1", "blanche"),
    E2 = cue("e-2") - 0.25,
    tGlacon = cue("e-2", "glaçon"),
    tTransp2 = cue("e-2", "transparent"),
    tEcrase = cue("e-2", "Écrase"),
    tMille = cue("e-2", "mille"),
    tBlanc = cue("e-2", "blanc"),
    tLumiere = cue("e-2", "lumière"),
    L0 = tLumiere - 0.45,
    tRebondit = cue("e-2", "rebondit"),
    tSens = cue("e-2", "sens"),
    E3 = cue("e-3") - 0.25,
    tTas = cue("e-3", "tas"),
    tMilliards = cue("e-3", "milliards"),
    tSurtout = cue("e-3", "surtout"),
    Q0 = cue("e-3", "pour") - 0.5;
  const GX = 640, // le glaçon
    TY = 720, // le dessus de la table
    NX = 1340, // le tas de neige
    tHit = tEcrase + 0.3,
    X2 = 4000,
    X3 = 7000;
  S.ones = (t) => t > tHit - 0.1 && t < tHit + 0.7;
  sfx(tTransp1, "glacons", 0.3);
  sfx(tBlanche, "pop", 0.4);
  sfx(tGlacon, "glacons", 0.3);
  sfx(tHit - 0.3, "whoosh", 0.3);
  sfx(tHit, "craque", 0.6);
  sfx(tHit + 0.05, "glacons", 0.5);
  sfx(tBlanc, "chime", 0.4);
  sfx(tTas, "pop", 0.35);
  sfx(tSurtout + 0.2, "souffle", 0.3);
  const choc = jumpAt([[tHit, 0.5]]),
    cam = camKeys([
      // 1) la table
      [E0, { x: 960, y: 560, z: 1.0 }, "hold"],
      [tTransp1 - 0.2, { x: 900, y: 570, z: 1.1 }, "lin"],
      [tTransp1 + 0.3, { x: 720, y: 590, z: 1.45 }],
      [tBlanche - 0.5, { x: 730, y: 590, z: 1.5 }, "lin"],
      [tBlanche, { x: 1240, y: 590, z: 1.4 }],
      [E2, { x: 1250, y: 590, z: 1.45 }, "lin"],
      [tGlacon, { x: GX, y: 590, z: 1.9 }],
      [tEcrase - 0.2, { x: GX + 10, y: 592, z: 2.0 }, "lin"],
      [tHit - 0.15, { x: GX + 60, y: 540, z: 1.5 }],
      [tMille, { x: GX + 50, y: 560, z: 1.55 }, "lin"],
      [tBlanc, { x: GX, y: 620, z: 2.0 }],
      [L0, { x: GX, y: 620, z: 2.1 }, "lin"],
      // 2) la lumière
      [L0 + 0.01, { x: X2, y: 540, z: 1.0 }, "hold"],
      [E3, { x: X2 + 30, y: 540, z: 1.1 }, "lin"],
      // 3) le tas de neige
      [E3 + 0.01, { x: X3, y: 560, z: 1.0 }, "hold"],
      [tMilliards - 0.7, { x: X3, y: 566, z: 1.05 }, "lin"],
      [tMilliards, { x: X3, y: 560, z: 1.85 }],
      [Q0, { x: X3, y: 560, z: 2.0 }, "lin"],
    ]);
  S.cam = (t) => {
    const c = cam(t);
    return { x: c.x, y: c.y - 26 * choc(t), z: c.z };
  };
  // ===== 1) la table =====
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#9fd0c8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("gl", 0.25),
  });
  P({ pts: rect(-700, TY, 3320, 900), fill: "#c89a5e", stock: "kraft", lift: 3, jmp: 0, res: 1 });
  P({ pts: rect(-700, TY, 3320, 26), fill: "#a87a4e", stock: "kraft", lift: 1, jmp: 0, res: 1 });
  // la fenêtre (il neige dehors) et la nappe à carreaux
  {
    const box = clipbox(1500, 90, 320, 320, "board");
    P({ into: box, pts: rect(1480, 70, 360, 360), fill: SOIR, lift: 0, pad: 0, jmp: 0 });
    neigeTombe(10, { into: box, r: 9, v: 0.16, x0: 1500, x1: 1820, y0: 70, y1: 430, seed: 81 });
    [
      [1486, 76, 348, 22],
      [1486, 402, 348, 22],
      [1486, 76, 22, 348],
      [1812, 76, 22, 348],
      [1649, 76, 16, 348],
    ].forEach(([x, y, w, h]) =>
      P({
        layer: "board",
        pts: rect(x, y, w, h),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      }),
    );
  }
  P({
    pts: rect(240, TY - 6, 1440, 60, 2, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 24 },
        (_, k) =>
          `<rect x="${k * 60}" y="${k % 2 ? 0 : 30}" width="60" height="30" fill="#d9482f" opacity=".85"/><rect x="${k * 60}" y="${k % 2 ? 30 : 0}" width="60" height="30" fill="#f2b8ad" opacity=".5"/>`,
      ).join(""),
  });
  // le tas de neige et son point d'interrogation
  P({
    pts: [
      [NX - 260, TY + 4],
      [NX - 200, TY - 90],
      [NX - 90, TY - 170],
      [NX + 30, TY - 200],
      [NX + 150, TY - 150],
      [NX + 240, TY - 70],
      [NX + 280, TY + 4],
    ],
    smooth: true,
    fill: GLACE,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [NX, TY],
    flow: true,
    anim: (t) => ({
      sy: 1 + 0.08 * Math.max(0, wob(t, tBlanche - 0.1, 3, 5)),
      sx: 1 - 0.04 * Math.max(0, wob(t, tBlanche - 0.1, 3, 5)),
    }),
  });
  [0, 1, 2, 3].forEach((k) => {
    const x = NX - 150 + k * 100,
      y = TY - 60 - (k % 2) * 70;
    P({
      pts: starPts(x, y, 18, 6, 4, 0),
      fill: "#ffffff",
      lift: 1,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 0.6 + 0.6 * Math.abs(Math.sin(t * 3 + k * 1.3)) }),
    });
  });
  letters("?", NX - 30, TY - 400, {
    size: 130,
    tin: tBlanche - 0.15,
    tout: E2 + 0.2,
    snd: false,
    jmp: 0,
    shift: 2,
  });
  // la cerise, derrière le glaçon : on la voit à travers
  group(
    {
      pivot: [GX, TY],
      flow: true,
      anim: (t) => ({
        r: 7 * Math.max(wob(t, tTransp1, 3, 3), wob(t, tTransp2, 3, 3)),
        y:
          -14 *
          Math.abs(Math.sin(t * 6)) *
          (E(t, tTransp1 - 0.1, tTransp1 + 0.1) -
            E(t, tTransp1 + 0.9, tTransp1 + 1.1) +
            E(t, tTransp2 - 0.1, tTransp2 + 0.1) -
            E(t, tTransp2 + 0.7, tTransp2 + 0.9)),
      }),
    },
    () => {
      P({
        pts: curveStrip(
          [
            [GX + 10, TY - 150],
            [GX + 30, TY - 230],
            [GX + 80, TY - 270],
          ],
          10,
        ),
        fill: "#3a7d3e",
        lift: 1,
        jmp: 0,
      });
      P({
        pts: oval(GX, TY - 92, 84, 84, 22),
        smooth: true,
        fill: "#d9264a",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        over: (w, h) => frimousse(w, h, 1.5),
      });
    },
  );
  // le glaçon : transparent
  P({
    pts: rrect(GX - 140, TY - 262, 280, 262, 44),
    fill: "#bfe0ff",
    alpha: 0.5,
    lift: 6,
    jmp: 0,
    pivot: [GX, TY],
    flow: true,
    show: (t) => t < tHit,
    anim: (t) => ({
      sy: 1 + 0.06 * Math.max(0, wob(t, tGlacon - 0.1, 3, 5)) - 0.12 * E(t, tHit - 0.06, tHit),
      sx: 1 - 0.03 * Math.max(0, wob(t, tGlacon - 0.1, 3, 5)),
    }),
    over: (w, h) =>
      `<path d="M34 ${h * 0.3}q4 -40 44 -46" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".9"/><rect x="14" y="14" width="${w - 28}" height="${h - 28}" rx="34" fill="none" stroke="#fff" stroke-width="10" opacity=".95"/>`,
  });
  // les mille morceaux : blancs, ils cachent la cerise
  for (let i = 0; i < 30; i++) {
    const dx = i < 9 ? ((i % 3) - 1) * 62 + (rnd(i) - 0.5) * 30 : (rnd(i * 3 + 1) - 0.5) * 520,
      fx = GX + dx,
      fy =
        i < 9
          ? TY - 40 - Math.floor(i / 3) * 56 + (rnd(i * 7) - 0.5) * 20
          : TY - 14 - rnd(i * 5 + 2) * 90 * (1 - Math.abs(dx) / 280),
      r = i < 9 ? 52 : 26 + rnd(i * 11) * 26,
      n = 4 + (i % 3);
    P({
      pts: blob(fx, fy, r, r * 0.8, n, i, 0.35),
      fill: i % 4 === 0 ? "#eef5fc" : "#ffffff",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      rot: rnd(i * 13) * 90,
      pivot: [fx, fy],
      flow: true,
      show: (t) => t > tHit,
      anim: (t) => {
        const u = EASES.out(lin(t, tHit, tHit + 0.45 + rnd(i) * 0.25));
        return {
          x: -dx * (1 - u) * 0.8,
          y: (TY - 130 - fy) * (1 - u) - (120 + rnd(i * 3) * 160) * Math.sin(Math.PI * u),
          r: 300 * (1 - u) * (i % 2 ? 1 : -1),
          s: 1 + 0.1 * Math.max(0, wob(t, tBlanc - 0.1 + i * 0.01, 4, 6)),
        };
      },
    });
  }
  // le maillet
  group(
    {
      pivot: [GX + 420, TY - 330],
      flow: true,
      show: (t) => t > tEcrase - 0.5 && t < tHit + 1.2,
      anim: (t) => ({
        x:
          900 * (1 - EASES.out(lin(t, tEcrase - 0.5, tEcrase - 0.1))) +
          1100 * EASES.in(lin(t, tHit + 0.5, tHit + 1.2)),
        r: kf(t, [
          [tEcrase - 0.5, 20],
          [tHit - 0.25, 62, "out"],
          [tHit, -3, "in"],
          [tHit + 0.12, 10, "out"],
          [tHit + 0.5, 30],
        ]),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [GX + 40, TY - 330],
            [GX + 440, TY - 330],
          ],
          34,
        ),
        fill: "#b8823a",
        stock: "kraft",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: rrect(GX - 110, TY - 420, 220, 160, 26),
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 9,
        jmp: 0,
        extra: (w, h) =>
          `<rect x="0" y="${h * 0.18}" width="${w}" height="14" fill="#6d4a2a"/><rect x="0" y="${h * 0.72}" width="${w}" height="14" fill="#6d4a2a"/>`,
      });
    },
  );
  onomato("CRAC !", tHit, 980, 150, { size: 150, dur: 0.9 });
  // ===== 2) la lumière rebondit sur tous les petits bouts =====
  P({
    layer: "board",
    pts: rect(X2 - 1500, -500, 3000, 2080),
    fill: NUIT,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  const SRC = [X2 - 700, 150],
    BOUTS = [
      [X2 - 300, 470],
      [X2 + 250, 330],
      [X2 + 380, 720],
      [X2 - 120, 800],
      [X2 + 650, 520],
      [X2 - 560, 780],
    ],
    RAYONS = [
      [SRC, BOUTS[0], BOUTS[5], [X2 - 1000, 1040]],
      [SRC, BOUTS[1], BOUTS[4], [X2 + 1000, 150]],
      [SRC, BOUTS[3], BOUTS[2], [X2 + 860, 1060]],
      [SRC, BOUTS[1], [X2 + 420, -60]],
      [SRC, BOUTS[0], BOUTS[2], BOUTS[4], [X2 + 1040, 760]],
    ],
    touche = BOUTS.map(() => []); // quand chaque morceau est touché
  // la lampe
  P({
    pts: starPts(SRC[0], SRC[1], 150, 100, 14, 0),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: SRC,
    flow: true,
    anim: (t) => ({ r: t * 30, s: 1 + 0.08 * Math.sin(t * 8) }),
  });
  P({
    pts: oval(SRC[0], SRC[1], 86, 86, 22),
    smooth: true,
    fill: "#fff3b0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  RAYONS.forEach((cl, j) => {
    let len = 0;
    const cum = [0];
    for (let i = 1; i < cl.length; i++)
      cum.push((len += Math.hypot(cl[i][0] - cl[i - 1][0], cl[i][1] - cl[i - 1][1])));
    const t0 = tLumiere - 0.15 + j * 0.42,
      dur = len / 1700,
      head = (t) => lin(t, t0, t0 + dur),
      n = Math.floor(len / 46);
    cl.forEach((p, i) => {
      const b = BOUTS.indexOf(p);
      if (b >= 0) touche[b].push(t0 + (cum[i] / len) * dur);
    });
    for (let i = 2; i < n; i++) {
      const [x, y] = along(cl, i / n);
      P({
        pts: oval(x, y, 11, 11, 8),
        smooth: true,
        fill: "#ffd84a",
        lift: 1,
        jmp: 0,
        show: (t) => head(t) > i / n,
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ s: 0.75 + 0.35 * Math.sin(t * 9 - i * 0.6) }),
      });
    }
    P({
      pts: starPts(0, 0, 34, 14, 8, 0),
      fill: "#fffbe0",
      lift: 4,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => head(t) > 0 && head(t) < 1,
      anim: (t) => ({ x: along(cl, head(t))[0], y: along(cl, head(t))[1], r: t * 400 }),
    });
    if (j < 4) sfx(t0, "tic", 0.4);
  });
  BOUTS.forEach(([x, y], b) => {
    const hits = touche[b],
      w = (t) => hits.reduce((m, t0) => Math.max(m, wob(t, t0, 4, 6)), 0);
    P({
      pts: blob(x, y, 120, 96, 5 + (b % 3), b * 3 + 1, 0.3),
      fill: "#eaf4ff",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      rot: b * 37,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.3 + b) + 10 * w(t), s: 1 + 0.12 * Math.max(0, w(t)) }),
      extra: (ww, hh) =>
        `<path d="M${ww * 0.2} ${hh * 0.3}L${ww * 0.5} ${hh * 0.2}L${ww * 0.42} ${hh * 0.5}Z" fill="${GLACE2}" opacity=".8"/>`,
    });
    hits.forEach((t0, k) =>
      P({
        pts: starPts(x, y, 80, 30, 6, k),
        fill: "#ffffff",
        lift: 6,
        jmp: 0,
        tin: t0,
        tout: t0 + 0.2,
        from: [0, 0, 50],
        snd: false,
      }),
    );
  });
  // ===== 3) dans le tas de neige : des cristaux… et surtout de l'air =====
  P({
    layer: "board",
    pts: rect(X3 - 1500, -500, 3000, 2080),
    fill: SOIR,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  neigeTombe(10, {
    layer: "board",
    r: 8,
    v: 0.07,
    alpha: 0.7,
    x0: X3 - 1000,
    x1: X3 + 1000,
    seed: 71,
  });
  P({
    pts: [
      [X3 - 1500, 1100],
      [X3 - 1100, 760],
      [X3 - 700, 560],
      [X3 - 300, 330],
      [X3 + 80, 240],
      [X3 + 460, 360],
      [X3 + 800, 600],
      [X3 + 1100, 800],
      [X3 + 1500, 1100],
      [X3 + 1500, 1600],
      [X3 - 1500, 1600],
    ],
    smooth: true,
    fill: GLACE,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    pivot: [X3, 1000],
    flow: true,
    anim: (t) => ({ sy: 1 + 0.03 * Math.max(0, wob(t, tTas, 3, 5)) }),
  });
  // « c'est pareil » : la lumière arrive sur le tas… et repart dans tous les sens
  [
    [X3 - 520, 450, -1.9],
    [X3 - 250, 310, -2.5],
    [X3, 246, -1.2],
    [X3 + 250, 300, -0.6],
    [X3 + 520, 410, -0.2],
  ].forEach(([hx, hy, a], j) =>
    [0, 1, 2].forEach((q) => {
      const ph = (t) => ((((t - E3) / 1.3 + j * 0.2 - q * 0.035) % 1) + 1) % 1;
      P({
        pts: starPts(0, 0, 30 - q * 8, 12 - q * 3, 8, 0),
        fill: q ? "#ffd84a" : "#fffbe0",
        lift: 5,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => t < tMilliards - 0.6,
        anim: (t) => {
          const u = ph(t),
            v = Math.max(0, u - 0.5) * 2;
          return u < 0.5
            ? { x: lerp(X3 - 1100 + j * 120, hx, u * 2), y: lerp(-80, hy, u * 2), r: t * 300 }
            : {
                x: hx + 900 * v * Math.cos(a),
                y: hy + 900 * v * Math.sin(a),
                r: t * 300,
                a: 1 - v * 0.6,
              };
        },
      });
    }),
  );
  {
    const R = 250,
      cy = 600,
      box = clipbox(X3 - R, cy - R, 2 * R, 2 * R, "world", true),
      vu = (t) => t > tMilliards - 0.75,
      TROUS = [
        [X3 - 90, cy - 70],
        [X3 + 110, cy + 60],
        [X3 - 60, cy + 130],
        [X3 + 100, cy - 140],
      ];
    P({
      into: box,
      pts: rect(X3 - R - 20, cy - R - 20, 2 * R + 40, 2 * R + 40),
      fill: NUIT,
      lift: 0,
      pad: 0,
      jmp: 0,
      show: vu,
    });
    TROUS.forEach(([x, y], k) =>
      P({
        into: box,
        pts: blob(x, y, 74, 62, 9, k, 0.2),
        smooth: true,
        fill: "#8fd3ea",
        alpha: 0.9,
        lift: 1,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        show: (t) => t > tSurtout,
        anim: (t) => ({
          s:
            EASES.back(lin(t, tSurtout + k * 0.08, tSurtout + 0.3 + k * 0.08)) *
            (1 + 0.1 * Math.sin(t * 5 + k)),
        }),
      }),
    );
    let n = 0;
    for (let j = -3; j <= 3; j++)
      for (let i = -3; i <= 3; i++) {
        const x = X3 + i * 78 + (j % 2 ? 39 : 0) + (rnd(n * 3) - 0.5) * 26,
          y = cy + j * 70 + (rnd(n * 5 + 1) - 0.5) * 26,
          k = n++;
        if (
          Math.hypot(x - X3, y - cy) > R + 20 ||
          TROUS.some(([gx, gy]) => Math.hypot(x - gx, y - gy) < 76)
        )
          continue;
        P({
          into: box,
          pts: starPts(x, y, 40, 11, 6, rnd(k)),
          fill: k % 3 ? "#ffffff" : GLACE2,
          lift: 1,
          jmp: 0,
          pivot: [x, y],
          flow: true,
          show: vu,
          anim: (t) => ({
            s: EASES.back(lin(t, tMilliards - 0.7 + k * 0.012, tMilliards - 0.45 + k * 0.012)),
            r: 6 * Math.sin(t * 2 + k),
          }),
        });
      }
    P({
      pts: anneau(X3, cy, R + 4, 22),
      fill: "#2b2b2b",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      pivot: [X3, cy],
      flow: true,
      show: vu,
      anim: (t) => ({ s: EASES.back(lin(t, tMilliards - 0.75, tMilliards - 0.45)) }),
    });
    letters("AIR", X3 - 96, cy - 46, {
      size: 84,
      tin: tSurtout + 0.25,
      snd: false,
      jmp: 0,
      shift: 2,
    });
  }
  label(110, 930, "en mille morceaux : c'est blanc !", { tin: tBlanc - 0.15, tout: L0 - 0.15 });
  label(110, 930, "la lumière rebondit dans tous les sens", {
    tin: tRebondit + 0.5,
    tout: E3 - 0.15,
    fs: 50,
  });
}
{
  const S = set("R", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const Q1 = cue("e-4") - 0.25,
    tFond = cue("e-4", "fond"),
    E5 = cue("e-5") - 0.25,
    tGoutte = cue("e-5", "goutte"),
    tPluie = cue("e-5", "pluie"),
    tFondu = cue("e-5", "fondu"),
    Z0 = T("z");
  const ZERO = 700, // la ligne du zéro degré
    SOLR = 1500,
    PX = 960, // le parapluie
    PY = 1180,
    tSplash = tGoutte + 0.45,
    fy = (t) =>
      kf(t, [
        [Q1, 250],
        [tFond, ZERO - 40, "lin"],
        [tFond + 0.5, ZERO + 90, "lin"],
        [tSplash, PY - 60, "in"],
      ]),
    fx = (t) => PX + 60 * Math.sin(t * 1.6) * (1 - E(t, tFond, tFond + 0.5)),
    fonte = (t) => E(t, tFond + 0.05, tFond + 0.5);
  sfx(Q1 + 0.2, "vent", 0.12);
  sfx(tFond + 0.2, "goutte", 0.4);
  sfx(tSplash, "plouf", 0.3);
  sfx(tPluie - 0.2, "pluie", 0.3);
  S.cam = camKeys([
    [Q1, { x: PX, y: 380, z: 1.5 }, "hold"],
    [tFond, { x: PX, y: ZERO - 40, z: 1.7 }, "lin"],
    [tFond + 0.6, { x: PX, y: ZERO + 60, z: 1.75 }, "lin"],
    [tSplash, { x: PX, y: PY - 120, z: 1.3 }, "in"],
    [tPluie - 0.2, { x: PX, y: PY - 110, z: 1.34 }, "lin"],
    [tPluie + 0.7, { x: PX, y: 862, z: 0.82 }],
    [Z0, { x: PX, y: 856, z: 0.86 }, "lin"],
  ]);
  // en haut il gèle, en bas il fait plus doux
  P({
    layer: "board",
    pts: rect(-1200, -700, 4320, 1500),
    fill: "#1b3a78",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(-1200, 760, 4320, 1500),
    fill: "#6a5fa8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(-1100, 3020, ZERO, 2300, 9, 14, 150),
    fill: "#7a62a8",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  cloud(PX, 20, 2600, { fill: BRUME, flat: 0.12, seed: 24 });
  // la ligne du zéro
  for (let i = 0; i < 26; i++)
    P({
      pts: rect(-760 + i * 134, ZERO - 7, 80, 14),
      fill: "#ffd84a",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 20 * Math.sin(t * 1.5) }),
    });
  P({
    pts: rect(PX + 330, ZERO - 50, 170, 80, 3, 3),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    rot: 3,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">0°</text>`,
  });
  thermometre(PX - 560, 420, { h: 300, niveau: (t) => 0.2 + 0.02 * Math.sin(t * 7) });
  thermometre(PX - 560, 1040, {
    h: 300,
    fill: "#e4572e",
    niveau: (t) => 0.8 + 0.02 * Math.sin(t * 7),
  });
  // le sol mouillé, le chat sous son parapluie
  P({
    pts: band(-1100, 3020, SOLR, 2400, 5, 16, 170),
    fill: "#55607a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  chat(PX + 30, SOLR + 6, {
    s: 0.9,
    fill: "#e8a04a",
    dark: "#b8702a",
    pose: "assis",
    eyes: (t) => (t > tSplash && t < tSplash + 0.6 ? 2 : 0),
    tail: (t) => 14 * Math.sin(t * 2.4),
    look: [0, -3],
  });
  group(
    {
      pivot: [PX, PY + 330],
      flow: true,
      anim: (t) => ({
        r: 3 * Math.sin(t * 1.3) + 5 * wob(t, tSplash, 4, 5),
        y: 12 * Math.max(0, wob(t, tSplash, 4, 6)),
      }),
    },
    () => {
      P({ pts: rect(PX - 7, PY - 30, 14, 330), fill: "#3a3a3a", lift: 2, jmp: 0 });
      P({
        pts: [
          [PX - 300, PY + 50],
          [PX - 240, PY - 60],
          [PX - 120, PY - 130],
          [PX, PY - 150],
          [PX + 120, PY - 130],
          [PX + 240, PY - 60],
          [PX + 300, PY + 50],
          [PX + 200, PY + 20],
          [PX + 100, PY + 50],
          [PX, PY + 20],
          [PX - 100, PY + 50],
          [PX - 200, PY + 20],
        ],
        smooth: true,
        fill: "#d9482f",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w / 2} 6L${w * 0.2} ${h * 0.86}M${w / 2} 6L${w * 0.8} ${h * 0.86}M${w / 2} 6V${h * 0.82}" stroke="#b8301c" stroke-width="6" opacity=".7" fill="none"/>`,
      });
    },
  );
  // la pluie d'hiver : au-dessus de la ligne, des flocons ; en dessous, des gouttes
  for (let i = 0; i < 22; i++) {
    const x = -260 + ((i * 331) % 2440) + (rnd(i) - 0.5) * 60,
      per = 3.2 + rnd(i * 3) * 1.2,
      y = (t) => {
        const u = (((t / per + rnd(i * 7 + 2)) % 1) + 1) % 1;
        return u < 0.6 ? lerp(60, ZERO, u / 0.6) : lerp(ZERO, SOLR + 20, ((u - 0.6) / 0.4) ** 1.6);
      },
      vu = (t) => t > tGoutte + 0.2 && Math.abs(x - PX) > 330 && Math.abs(x - (PX - 560)) > 90;
    P({
      pts: starPts(0, 0, 46, 10, 6, i),
      fill: GLACE,
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => vu(t) && y(t) < ZERO,
      anim: (t) => ({ x: x + 30 * Math.sin(t * 1.3 + i), y: y(t), r: t * 60 }),
    });
    P({
      pts: gouttePts(0, 0, 26),
      smooth: true,
      fill: "#8fd3ea",
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => vu(t) && y(t) >= ZERO,
      anim: (t) => ({ x: x + 30 * Math.sin(t * 1.3 + i), y: y(t) }),
    });
  }
  // notre flocon : il passe la ligne… et fond
  flocon(PX, 250, {
    s: 0.9,
    style: 2,
    show: (t) => fonte(t) < 1,
    anim: (t) => ({
      x: fx(t) - PX,
      y: fy(t) - 250,
      r: 20 * Math.sin(t * 1.2),
      s: 1 - 0.85 * fonte(t),
    }),
  });
  P({
    pts: gouttePts(PX, 250, 44),
    smooth: true,
    fill: "#8fd3ea",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    pivot: [PX, 250],
    flow: true,
    show: (t) => fonte(t) > 0 && t < tSplash,
    anim: (t) => ({
      x: fx(t) - PX,
      y: fy(t) - 250,
      s: EASES.back(fonte(t)),
      sy: 1 + 0.25 * E(t, tFond + 0.5, tSplash),
    }),
    over: (w, h) =>
      `<path d="M${w * 0.32} ${h * 0.62}q2 ${h * 0.16} ${w * 0.16} ${h * 0.2}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  });
  [0, 1, 2].forEach((k) =>
    P({
      pts: gouttePts(0, 0, 10),
      smooth: true,
      fill: "#8fd3ea",
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tFond + 0.1 + k * 0.1 && t < tFond + 0.7 + k * 0.1,
      anim: (t) => ({ x: fx(t) + (k - 1) * 70, y: fy(t) + 60 + 300 * (t - tFond - 0.1 - k * 0.1) }),
    }),
  );
  eclabousse(tSplash, PX, PY - 150, 9, { fill: "#8fd3ea", r: 12, v: 480 });
  letters("?", PX + 240, 120, {
    size: 120,
    tin: tFond - 0.5,
    tout: E5 + 0.3,
    layer: "fixed",
    snd: false,
    jmp: 0,
    shift: 2,
  });
  label(110, 930, "pluie d'hiver = neige fondue", { tin: tPluie + 0.2, tout: Z0 - 0.15 });
}

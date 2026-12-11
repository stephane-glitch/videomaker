/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : dans le bocal, tout près du poisson. L'eau entre par la bouche et ressort par les ouïes.
// Décor L : sous l'opercule, en très gros : les lames rouges des branchies. L'eau passe entre les lames, l'oxygène saute
//           dans le sang (qui coule dans l'autre sens : c'est comme ça que les branchies en attrapent le plus possible).
// Décor D : les mêmes lames quand on enlève l'eau : elles tombent les unes sur les autres, comme les pages d'un livre mouillé.

// les lames des branchies, en gros plan : l'arc (à gauche) et cinq lames qui flottent
// o : blood(t) → le sang se voit, fall(t) → 0 : elles flottent, 1 : écrasées en tas, layer
const LAMES = { x0: 300, x1: 1520, y0: 190, dy: 165, th: 86, n: 5, tas: 890 };
function lames(o = {}) {
  const { x0, x1, y0, dy, th, n, tas } = LAMES;
  const fall = (t) => (o.fall ? o.fall(t) : 0);
  for (let i = 0; i < n; i++) {
    const y = y0 + i * dy,
      yt = tas - (n - 1 - i) * (th * 0.78); // sa place dans le tas
    group(
      {
        pivot: [x0, y],
        flow: true,
        anim: (t) => {
          const f = fall(t),
            fi = ease(clamp(f * 1.6 - (n - 1 - i) * 0.12, 0, 1)); // celles du bas tombent d'abord
          return {
            y: (yt - y) * fi + (1 - fi) * 5 * Math.sin(t * 1.7 + i * 1.3),
            r: (1 - fi) * 1.6 * Math.sin(t * 1.3 + i) + 5 * Math.sin(fi * Math.PI),
            sy: 1 - 0.2 * fi,
          };
        },
      },
      () => {
        P({
          layer: o.layer,
          pts: rrect(x0 - 30, y - th / 2, x1 - x0 + 30, th, th / 2),
          fill: SANG,
          stock: "sugar",
          lift: 5,
          jmp: 0,
          res: 1,
          extra: (w, h) =>
            `<rect x="20" y="${h * 0.22}" width="${w - 60}" height="${h * 0.16}" rx="6" fill="#f0705a" opacity=".7"/>`,
        });
        // le sang : des globules qui vont vers l'arc (de droite à gauche)
        for (let k = 0; k < 7; k++)
          P({
            layer: o.layer,
            pts: oval(0, 0, 17, 14, 10),
            smooth: true,
            fill: "#8f1f18",
            lift: 0,
            jmp: 0,
            flow: true,
            show: (t) => !!(o.blood && o.blood(t)),
            anim: (t) => {
              const u = (((k / 7 + i * 0.13 - t * 0.16 * (1 - 0.9 * fall(t))) % 1) + 1) % 1;
              return {
                x: lerp(x0 + 30, x1 - 40, u),
                y: y + 12 + 5 * Math.sin(u * 30 + k),
                s: Math.min(1, u * 8, (1 - u) * 8),
              };
            },
          });
      },
    );
  }
  // l'arc qui porte les lames
  P({
    layer: o.layer,
    pts: curveStrip(
      [
        [x0 - 50, y0 - 420],
        [x0 - 20, y0 + 2 * dy],
        [x0 - 50, y0 + 4 * dy + 420],
      ],
      110,
    ),
    fill: "#a52a1e",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
  });
}
{
  const S = set("C", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const C0 = T("c"),
    tEntre = cue("c-1", "entre"),
    tBouche = cue("c-1", "bouche"),
    tRessort = cue("c-1", "ressort"),
    tCotes = cue("c-1", "côtés"),
    tOuies = cue("c-1", "ouïes"),
    C2 = cue("c-2"),
    tBranchies = cue("c-2", "branchies"),
    tLames = cue("c-2", "lames");
  const FX = 1040,
    FY = 540,
    FS = 1.5;
  const mouth = (t) => Math.sin((t - C0) * 4.4) > 0;
  const tCut = tBranchies - 0.25; // on soulève l'opercule
  sfx(C0 + 0.2, "bulles", 0.4);
  sfx(tBouche, "goutte", 0.5);
  sfx(tOuies, "pop", 0.5);
  sfx(tCut, "porte", 0.3);
  S.cam = camKeys([
    [C0, { x: 1000, y: 540, z: 1.0 }, "hold"],
    [tEntre - 0.2, { x: 990, y: 540, z: 1.06 }, "lin"],
    [tEntre + 0.4, { x: 640, y: 570, z: 1.7 }],
    [tRessort - 0.3, { x: 650, y: 570, z: 1.8 }, "lin"],
    [tRessort + 0.4, { x: 1040, y: 550, z: 1.5 }],
    [tOuies, { x: 1050, y: 546, z: 1.58 }, "lin"],
    [C2, { x: 1040, y: 540, z: 1.2 }],
    [tCut, { x: 1030, y: 540, z: 1.26 }, "lin"],
    [tCut + 0.5, { x: 930, y: 540, z: 2.1 }],
    [tLames, { x: 924, y: 540, z: 2.3 }, "lin"],
  ]);
  // --- sous l'eau ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: EAUC,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 7; i++)
    P({
      layer: "board",
      pts: blob(100 + i * 300, 80 + ((i * 431) % 800), 260 + (i % 3) * 50, 130, 10, i + 5, 0.2),
      smooth: true,
      fill: i % 2 ? "#5aa5de" : "#2f7fc4",
      alpha: 0.5,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 30 * Math.sin(t * 0.5 + i), y: 20 * Math.cos(t * 0.4 + i * 2) }),
    });
  P({
    pts: band(-600, 2700, 960, 1700, 6, 12, 70),
    fill: "#e8c880",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  for (let k = 0; k < 4; k++)
    P({
      pts: curveStrip(
        [
          [1640 + k * 50, 980],
          [1610 + k * 50, 800],
          [1670 + k * 50, 640],
          [1640 + k * 50, 470 - (k % 2) * 80],
        ],
        30,
      ),
      fill: k % 2 ? "#3a9d6e" : "#2f7a55",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [1640 + k * 50, 980],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.2 + k) }),
    });
  // --- le poisson ---
  grosPoisson(FX, FY, {
    s: FS,
    mouth,
    cut: (t) => t > tCut,
    anim: (t) => ({ y: 8 * Math.sin(t * 1.3), r: 1.2 * Math.sin(t * 1.1) }),
  });
  // --- le trajet de l'eau : par la bouche, à travers les branchies, dehors par les ouïes ---
  const mx = FX - 246 * FS,
    my = FY + 24 * FS,
    gx = FX - 30 * FS;
  // dans la tête, on montre le chemin en clair (comme si la joue était transparente)
  P({
    pts: rrect(mx + 24, my - 44, gx - mx - 40, 70, 35),
    fill: "#6fb6e6",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    tin: tEntre + 0.1,
    tout: tCut,
    from: [-40, 0, 0],
    to: [0, 0, 0],
    snd: false,
  });
  const chemin = (k) =>
    curve(
      [
        [mx - 520, my + (k - 1) * 70],
        [mx - 220, my + (k - 1) * 30],
        [mx + 10, my],
        [FX - 180 * FS, my - 6],
        [gx - 30, my - 20],
        [gx + 60, my - 40 + (k - 1) * 70],
        [gx + 330, my - 70 + (k - 1) * 150],
        [gx + 700, my - 100 + (k - 1) * 240],
      ],
      8,
    );
  const CH = [0, 1, 2].map(chemin);
  for (let i = 0; i < 15; i++) {
    const cl = CH[i % 3];
    P({
      pts: [
        [-20, -9],
        [8, -9],
        [22, 0],
        [8, 9],
        [-20, 9],
      ],
      smooth: true,
      fill: i % 4 === 0 ? O2 : "#cfeeff",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tEntre - 0.6,
      anim: (t) => {
        const u = ((((t - C0) * 0.42 + i / 15) % 1) + 1) % 1,
          p = along(cl, u),
          p2 = along(cl, Math.min(1, u + 0.01));
        // tant que Max n'a pas dit « ressort », l'eau s'arrête à la bouche ; après le soulèvement de l'opercule, elle se cache
        const lim = t < tRessort - 0.2 ? 0.42 : 1;
        return {
          x: p[0],
          y: p[1],
          r: (Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180) / Math.PI,
          a: Math.min(1, u * 10, (lim - u) * 12, (1 - u) * 8) * (u > lim ? 0 : 1),
          s: 0.9 + 0.3 * Math.sin(u * 9 + i),
        };
      },
    });
  }
  // deux flèches : « ça entre », « ça ressort »
  force(mx - 330, my + 110, 230, -12, "#fbf8f0", {
    w: 44,
    tin: tEntre,
    tout: tRessort - 0.3,
    anim: (t) => ({ x: 14 * Math.sin(t * 6) }),
  });
  force(gx + 130, my + 150, 230, 14, "#fbf8f0", {
    w: 44,
    tin: tRessort,
    tout: C2,
    anim: (t) => ({ x: 14 * Math.sin(t * 6) }),
  });
  bubbles(300, 60, 300, 420, 4, { r: 12, speed: 60, fill: "#e8f6ff", jmp: 0 });
  P({
    layer: "front",
    pts: oval(1980, 1120, 360, 240, 20),
    smooth: true,
    fill: "#2f7a55",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "l'eau entre par la bouche…", {
    tin: tBouche - 0.3,
    tout: tRessort - 0.1,
    fs: 56,
  });
  label(110, 930, "…et ressort par les ouïes, sur les côtés", {
    tin: tCotes - 0.3,
    tout: C2 + 0.3,
    fs: 54,
  });
  label(110, 60, "sous le volet : les branchies", {
    tin: tBranchies + 0.2,
    tout: tLames - 0.15,
    fs: 56,
    rot: -1.5,
  });
}
{
  const S = set("L", [
    ["board", 0.94],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const tLames = cue("c-2", "lames"),
    tRouges = cue("c-2", "rouges"),
    tSang = cue("c-2", "sang"),
    tPasse = cue("c-2", "passe"),
    tOxy = cue("c-2", "oxygène"),
    tSaute = cue("c-2", "saute"),
    C3 = cue("c-3"),
    tPeignes = cue("c-3", "peignes"),
    D0 = T("d");
  const { x0, x1, y0, dy } = LAMES;
  sfx(tRouges, "pop", 0.4);
  sfx(tPasse, "bulles", 0.4);
  [0, 0.35, 0.7, 1.1].forEach((d, i) => sfx(tSaute + d, i % 2 ? "pop" : "goutte", 0.45));
  sfx(tPeignes - 0.2, "whoosh", 0.3);
  sfx(tPeignes + 0.15, "pop-gros", 0.4);
  S.ones = (t) => t > tSaute - 0.3 && t < C3;
  S.cam = camKeys([
    [tLames - 0.3, { x: 700, y: 520, z: 1.5 }, "hold"],
    [tSang - 0.3, { x: 760, y: 520, z: 1.3 }, "lin"],
    [tSang + 0.3, { x: 600, y: 520, z: 1.8 }],
    [tPasse - 0.2, { x: 610, y: 524, z: 1.9 }, "lin"],
    [tPasse + 0.5, { x: 900, y: 530, z: 1.08 }],
    [tOxy, { x: 910, y: 530, z: 1.12 }, "lin"],
    [tSaute, { x: 960, y: 440, z: 1.7 }],
    [C3, { x: 900, y: 450, z: 1.8 }, "lin"],
    [C3 + 0.5, { x: 960, y: 540, z: 1.0 }],
    [D0, { x: 950, y: 544, z: 1.05 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: EAUC,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // l'eau qui passe entre les lames : des petits traits clairs qui filent vers la droite
  for (let i = 0; i < 16; i++) {
    const gap = i % 6,
      y = y0 - dy / 2 + gap * dy + (rnd(i * 3) - 0.5) * 30;
    P({
      pts: rrect(-36, -5, 72, 10, 5),
      fill: "#cfeeff",
      alpha: 0.8,
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * (0.3 + 0.1 * rnd(i)) + rnd(i * 7 + 1)) % 1) + 1) % 1;
        return {
          x: lerp(-200, 2100, u),
          y: y + 6 * Math.sin(u * 20 + i),
          a: 0.5 + 0.5 * E(t, tPasse - 0.3, tPasse + 0.2),
        };
      },
    });
  }
  lames({ blood: (t) => t > tSang - 0.3 });
  // l'oxygène : il arrive avec l'eau, puis (quand Max le dit) il saute dans la lame voisine et repart avec le sang
  // d'abord huit bulles bien en vue, qui sautent l'une après l'autre quand Max dit « saute »
  for (let i = 0; i < 8; i++) {
    const gap = 1 + (i % 3),
      yg = y0 - dy / 2 + gap * dy,
      up = i % 2 ? -1 : 1,
      yl = yg + (up * dy) / 2 + 12,
      th = tSaute - 0.05 + i * 0.19,
      xh = 560 + ((i * 5) % 8) * 115;
    P({
      pts: o2pts(20),
      smooth: true,
      fill: O2,
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > tPasse - 0.2 && t < th + 4,
      anim: (t) => {
        if (t < th)
          return {
            x: xh - 150 * (th - t),
            y: yg + 10 * Math.sin(t * 3 + i),
            s: Math.min(1, (t - tPasse + 0.2) * 4),
          };
        const v = lin(t, th, th + 0.3),
          w = lin(t, th + 0.3, th + 4);
        return {
          x: lerp(xh + 40 * v, x0 + 20, w),
          y: lerp(yg, yl, v) - 50 * Math.sin(v * Math.PI),
          s: (1 + 0.6 * Math.sin(v * Math.PI)) * (1 - 0.3 * v) * Math.min(1, (1 - w) * 8),
        };
      },
      over: o2over,
    });
  }
  const PER = 4.2;
  for (let i = 0; i < 8; i++) {
    const gap = 1 + (i % 4), // entre la lame gap-1 et la lame gap
      yg = y0 - dy / 2 + gap * dy,
      up = i % 2 ? -1 : 1,
      yl = yg + (up * dy) / 2 + 12, // la lame où il saute
      uh = 0.3 + 0.3 * rnd(i * 5 + 2),
      ph = rnd(i * 9 + 4);
    P({
      pts: o2pts(18),
      smooth: true,
      fill: O2,
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > tPasse - 0.2,
      anim: (t) => {
        const c = (t - tPasse) / PER + ph + 4,
          u = c % 1,
          tc = t - u * PER, // début de ce passage
          th = tc + uh * PER, // l'instant du saut
          xh = lerp(x0 + 60, x1 + 400, uh);
        if (th < tSaute + 0.4 || t < th)
          return {
            x: lerp(x0 + 60, x1 + 400, u),
            y: yg + 10 * Math.sin(u * 14 + i),
            s: Math.min(1, u * 10),
          };
        const v = lin(t, th, th + 0.32),
          w = lin(t, th + 0.32, tc + PER);
        return {
          x: lerp(xh + 60 * v, x0 + 20, w),
          y: lerp(yg, yl, v) - 46 * Math.sin(v * Math.PI),
          s: (1 + 0.5 * Math.sin(v * Math.PI)) * (1 - 0.35 * v) * Math.min(1, (1 - w) * 8),
        };
      },
      over: o2over,
    });
  }
  // « des peignes à oxygène ! » : un vrai peigne vient se poser à côté
  group(
    {
      pivot: [1000, 610],
      flow: true,
      show: (t) => t > tPeignes - 0.35,
      anim: (t) => ({
        y:
          -1300 * (1 - EASES.out(lin(t, tPeignes - 0.35, tPeignes + 0.1))) -
          40 * Math.max(0, wob(t, tPeignes + 0.1, 2.5, 5)),
        r: -8 + 10 * wob(t, tPeignes + 0.1, 2, 4),
      }),
    },
    () => {
      P({
        pts: rrect(1560, 120, 130, 960, 40),
        fill: "#f2b134",
        stock: "sugar",
        lift: 12,
        jmp: 0,
        res: 1,
      });
      for (let k = 0; k < 9; k++)
        P({
          pts: rrect(1020, 166 + k * 100, 580, 44, 22),
          fill: "#f2b134",
          stock: "sugar",
          lift: 11,
          jmp: 0,
          res: 1,
        });
      // des bulles d'oxygène coincées entre ses dents
      for (let k = 0; k < 6; k++)
        P({
          pts: o2pts(20),
          smooth: true,
          fill: O2,
          lift: 6,
          jmp: 0,
          flow: true,
          anim: (t) => ({
            x: 1080 + rnd(k * 3 + 1) * 400,
            y: 238 + ((k * 3) % 8) * 100,
            s: 1 + 0.12 * Math.sin(t * 7 + k),
          }),
          over: o2over,
        });
    },
  );
  label(110, 930, "des lames rouges, pleines de sang", {
    tin: tRouges + 0.2,
    tout: tPasse + 0.2,
    fs: 56,
  });
  label(110, 930, "l'oxygène de l'eau saute dans le sang", {
    tin: tSaute + 0.2,
    tout: tPeignes - 0.3,
    fs: 56,
  });
}
{
  const S = set("D", [
    ["board", 0.94],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const D2 = cue("d-2") - 0.25,
    tHors2 = cue("d-2", "hors"),
    tEcrase = cue("d-2", "s'écrasent"),
    tColle = cue("d-2", "collent"),
    tPages = cue("d-2", "pages"),
    tLivre = cue("d-2", "livre"),
    tMouille = cue("d-2", "mouillé"),
    tAttraper = cue("d-2", "attraper"),
    U0 = cue("d-3", "sous") - 0.3;
  const { x0, x1, y0, dy, tas } = LAMES;
  const tVide = tHors2 - 0.2, // l'eau s'en va
    drain = (t) => E(t, tVide, tEcrase - 0.1),
    fall = (t) => E(t, tEcrase - 0.45, tColle + 0.25);
  const BKX = 2080, // le livre mouillé, à droite
    BKY = tas + 10;
  S.ones = (t) => t > tVide && t < tColle + 0.4;
  sfx(tVide, "goutte", 0.5);
  sfx(tVide + 0.2, "bulles", 0.4);
  sfx(tEcrase, "pop", 0.45);
  sfx(tColle, "pop-gros", 0.4);
  sfx(tLivre - 0.25, "plouf", 0.3);
  [0, 0.3, 0.6].forEach((d) => sfx(tAttraper + d, "tic", 0.5));
  S.cam = camKeys([
    [D2, { x: 900, y: 500, z: 1.0 }, "hold"],
    [tVide, { x: 910, y: 505, z: 1.05 }, "lin"],
    [tEcrase, { x: 930, y: 600, z: 1.15 }],
    [tColle + 0.3, { x: 900, y: 760, z: 1.6 }],
    [tPages - 0.2, { x: 906, y: 764, z: 1.66 }, "lin"],
    [tLivre, { x: 1700, y: 720, z: 1.25 }],
    [tAttraper - 0.4, { x: 1710, y: 716, z: 1.3 }, "lin"],
    [tAttraper + 0.2, { x: 1000, y: 620, z: 1.1 }],
    [U0, { x: 1010, y: 616, z: 1.15 }, "lin"],
  ]);
  // l'air (clair), puis l'eau qui descend
  P({
    layer: "board",
    pts: rect(-600, -500, 3600, 2200),
    fill: "#f6dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  P({
    pts: rect(-600, -300, 3600, 1500),
    fill: EAUC,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({ y: 1420 * drain(t) + 4 * Math.sin(t * 2) }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="16" fill="#bfe6ff"/>`,
  });
  // la table
  P({
    pts: band(-600, 3000, tas + 46, 1800, 4, 5, 200),
    fill: "#b3572c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  // l'oxygène de l'air : il y en a plein, mais il rebondit sur les lames collées
  for (let i = 0; i < 16; i++) {
    const hx = 120 + rnd(i * 3 + 1) * 1500,
      hy = 60 + rnd(i * 5 + 2) * 420,
      hit = i < 4; // celles-ci viennent taper sur le tas
    P({
      pts: o2pts(17),
      smooth: true,
      fill: O2,
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > tEcrase + (i % 5) * 0.06,
      anim: (t) => {
        const s0 = EASES.back(lin(t, tEcrase + (i % 5) * 0.06, tEcrase + 0.3 + (i % 5) * 0.06));
        let x = hx + 22 * Math.sin(t * 1.1 + i),
          y = hy + 16 * Math.cos(t * 0.9 + i * 2);
        if (hit) {
          const ta = tAttraper + i * 0.3 - 0.3,
            u = lin(t, ta, ta + 0.9),
            tx = 600 + i * 220,
            ty = tas - 4 * 68 - 40;
          const k = u < 0.4 ? ease(u / 0.4) : 1 - ease((u - 0.4) / 0.6); // il descend, il tape, il repart
          x = lerp(x, tx, k);
          y = lerp(y, ty, k);
        }
        return { x, y, s: s0 };
      },
      over: o2over,
    });
  }
  lames({ blood: () => true, fall });
  // des gouttes qui tombent du tas
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(0, 0, 9, 13, 10),
      smooth: true,
      fill: "#8fd0f5",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tEcrase,
      anim: (t) => {
        const u = (((t * 0.9 + i * 0.37) % 1) + 1) % 1;
        return {
          x: x1 - 40 + (i - 2) * 6,
          y: tas - 200 + 240 * u * u,
          a: 1 - u * u,
          s: 0.7 + 0.3 * Math.sin(i),
        };
      },
    });
  verdict(1000, tas - 430, false, { r: 70, tin: tAttraper + 0.15, tout: U0 - 0.1, jmp: 0 });
  // --- le livre mouillé : ses pages sont collées en un seul bloc ---
  group(
    {
      pivot: [BKX, BKY],
      flow: true,
      show: (t) => t > tPages - 0.4,
      anim: (t) => ({
        y:
          -1100 * (1 - EASES.in(lin(t, tPages - 0.4, tLivre - 0.25))) -
          30 * Math.max(0, wob(t, tLivre - 0.25, 3, 6)),
        r: 3 * wob(t, tLivre - 0.25, 3, 5),
      }),
    },
    () => {
      P({
        pts: rrect(BKX - 330, BKY - 10, 660, 44, 14),
        fill: "#2f4a7a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      for (let k = 0; k < 6; k++) {
        const y = BKY - 34 - k * 26,
          pts = [];
        for (let x = -310; x <= 310; x += 62) pts.push([BKX + x, y + 5 * Math.sin(x / 50 + k)]);
        P({
          pts: strip(pts, 30),
          fill: k % 2 ? "#f3ead2" : "#e4d8b8",
          stock: "fine",
          lift: 1,
          jmp: 0,
        });
      }
      P({
        pts: rrect(BKX - 330, BKY - 204, 660, 40, 14),
        fill: "#3a5c96",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        rot: -1.5,
      });
      P({
        pts: rrect(BKX - 350, BKY - 200, 44, 230, 14),
        fill: "#2f4a7a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
    },
  );
  for (let i = 0; i < 4; i++)
    P({
      pts: oval(0, 0, 9, 13, 10),
      smooth: true,
      fill: "#8fd0f5",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tLivre,
      anim: (t) => {
        const u = (((t * 1.1 + i * 0.29) % 1) + 1) % 1;
        return { x: BKX + 340 + (i % 2) * 14, y: BKY - 150 + 200 * u * u, a: 1 - u * u };
      },
    });
  eclabousse(tLivre - 0.25, BKX, BKY + 30, 8, { seed: 4, v: 380 });
  label(110, 60, "sans eau, les lames s'écrasent et se collent", {
    tin: tColle - 0.2,
    tout: tPages - 0.3,
    fs: 52,
    rot: -1.5,
  });
  label(110, 60, "comme les pages d'un livre mouillé", {
    tin: tLivre + 0.2,
    tout: U0 - 0.2,
    fs: 54,
    rot: -1.5,
  });
}

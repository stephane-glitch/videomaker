/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le port. L'accroche (le petit caillou fait « plouf » et coule jusqu'au fond, pendant qu'un paquebot géant
// passe en flottant) et la fin (le caillou posé sur un bateau en papier, le vent frais, la mouette qui a la chair de poule).
{
  const S = set("A", [
    ["sky", 0.35],
    ["far", 0.8],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tPlouf = cue("a-1"),
    tCoule = cue("a-1", "coule"),
    tEt = cue("a-1", "et"),
    tPaq = cue("a-1", "paquebot"),
    tAcier = cue("a-1", "acier"),
    tFlotte = cue("a-1", "flotte"),
    tDis = cue("a-1", "Dis"),
    A1 = lineEnd("a-1"),
    G0 = T("g"),
    Z0 = T("z"),
    tCaillou = cue("z-1", "caillou"),
    tJamais = cue("z-1", "jamais"),
    Z2 = cue("z-2"),
    tPose = cue("z-2", "pose"),
    tBateau = cue("z-2", "bateau"),
    Z3 = cue("z-3"),
    tBrrr = cue("z-3", "Brrr"),
    tChair = cue("z-3", "chair"),
    Z4 = cue("z-4"),
    tProch = cue("z-4", "prochaine"),
    END = SCHED.total;
  const SEA = 700, // la surface de l'eau au premier plan
    FOND = 1380; // le fond de la mer
  const tSplash = tPlouf + 0.25;
  const tFondT = tCoule + 0.6; // le caillou touche le fond
  const tPoc = tBateau + 0.15; // à la fin, il atterrit sur le bateau en papier
  S.ones = (t) =>
    (t > tSplash - 0.4 && t < tSplash + 0.7) ||
    (t > tFondT - 0.2 && t < tFondT + 0.4) ||
    (t > tPoc - 0.5 && t < tPoc + 0.5);
  S.jump = jumpAt([
    [tSplash, 0.5],
    [tFondT, 0.3],
    [tPoc, 0.3],
  ]);
  sfx(tSplash, "plouf", 0.8);
  sfx(tSplash + 0.5, "bulles", 0.4);
  sfx(tFondT, "pop", 0.4);
  sfx(tPaq + 0.3, "corne", 0.5);
  sfx(0.1, "mouette", 0.3);
  sfx(Z0 + 0.5, "bulles", 0.3);
  sfx(tPoc, "pop", 0.5);
  sfx(tBrrr, "vent", 0.5);
  sfx(Z3 + 0.2, "mouette", 0.3);
  // le caillou : il part du quai, fait « plouf », coule en se dandinant
  const PX = 760;
  const px = (t) =>
    t < tSplash
      ? lerp(390, PX, lin(t, tSplash - 0.75, tSplash))
      : PX + 26 * Math.sin((t - tSplash) * 3.2) * (1 - lin(t, tFondT - 0.4, tFondT));
  const py = (t) => {
    if (t < tSplash) {
      const u = lin(t, tSplash - 0.75, tSplash);
      return lerp(560, SEA, u) - 330 * u * (1 - u) * 2;
    }
    return lerp(
      SEA,
      FOND - 34,
      EASES.out(lin(t, tSplash, tFondT)) * 0.4 + lin(t, tSplash, tFondT) * 0.6,
    );
  };
  S.cam = camKeys([
    [0, { x: 560, y: 520, z: 1.3 }],
    [tSplash, { x: 740, y: 640, z: 1.4 }],
    [tSplash + 0.5, { x: 760, y: 760, z: 1.32 }, "lin"],
    [tFondT, { x: 780, y: 1130, z: 1.3 }, "lin"],
    [tEt, { x: 790, y: 1140, z: 1.36 }, "lin"],
    [tPaq + 0.5, { x: 1120, y: 400, z: 1.24 }],
    [tAcier, { x: 1100, y: 400, z: 1.3 }, "lin"],
    [tFlotte + 0.3, { x: 960, y: 500, z: 1.0 }],
    [tDis, { x: 960, y: 510, z: 1.03 }, "lin"],
    [G0, { x: 1000, y: 480, z: 1.16 }, "lin"],
    // la fin
    [Z0, { x: 800, y: 1150, z: 1.4 }, "hold"],
    [tJamais, { x: 790, y: 1140, z: 1.5 }, "lin"],
    [Z2 + 0.6, { x: 900, y: 600, z: 1.2 }],
    [tPoc, { x: 960, y: 620, z: 1.4 }],
    [Z3, { x: 1000, y: 610, z: 1.46 }, "lin"],
    [tBrrr + 0.6, { x: 760, y: 500, z: 1.3 }],
    [Z4, { x: 770, y: 500, z: 1.36 }, "lin"],
    [Z4 + 0.8, { x: 960, y: 520, z: 1.0 }],
    [END, { x: 970, y: 516, z: 1.05 }, "lin"],
  ]);
  // --- le ciel, les nuages, le soleil ---
  P({
    layer: "sky",
    pts: rect(-900, -900, 3720, 2200),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<defs><linearGradient id="psk" x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stop-color="#7cc4f2"/><stop offset="0.75" stop-color="#e9f6ff"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#psk)"/>`,
  });
  P({
    layer: "sky",
    pts: oval(1560, 190, 90, 90, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  for (let i = 0; i < 4; i++)
    cloud(0, 120 + i * 100, 190 + (i % 2) * 80, {
      layer: "sky",
      seed: i + 2,
      alpha: 0.9,
      torn: 1,
      anim: (t) => ({ x: ((t * (14 + i * 5) + i * 640) % 2700) - 300 }),
    });
  // --- la mer au loin et le paquebot ---
  mer(560, { layer: "far", fill: "#5aa9dc", amp: 5, speed: 18, houle: 2 });
  const shipX = (t) =>
    t < Z0 - 1
      ? lerp(2600, 1180, EASES.out(lin(t, 0.5, tFlotte + 1))) - 14 * Math.max(0, t - tFlotte - 1)
      : 1500 - 20 * (t - Z0);
  paquebot(0, 610, {
    layer: "far",
    s: 1.15,
    anim: (t) => ({ x: shipX(t), y: 5 * Math.sin(t * 1.1), r: 0.5 * Math.sin(t * 0.8) }),
  });
  mer(624, { layer: "far", fill: "#3f95d2", amp: 8, speed: 30, houle: 3 });
  // --- le fond sous-marin (derrière l'eau du premier plan) ---
  mer(SEA, { fill: "#2f7fc4", amp: 12, speed: 44 });
  P({
    pts: rect(-700, 1000, 3320, 800),
    fill: "#1f5f9c",
    alpha: 0.55,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    pts: band(-700, 2620, FOND, 1800, 6, 16, 130),
    fill: "#e3c48f",
    stock: "kraft",
    torn: 1,
    deckle: false,
    lift: 4,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 5; i++)
    P({
      pts: curveStrip(
        [
          [260 + i * 330, FOND + 10],
          [240 + i * 330, FOND - 90],
          [280 + i * 330, FOND - 180 - (i % 2) * 60],
        ],
        22,
      ),
      fill: i % 2 ? "#3a9d6e" : "#2c7a55",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [260 + i * 330, FOND + 10],
      anim: (t) => ({ r: 7 * Math.sin(t * 1.2 + i) }),
    });
  // une vieille ancre, un crabe
  P({
    pts: curveStrip(
      [
        [1180, FOND - 20],
        [1230, FOND + 10],
        [1300, FOND + 10],
        [1350, FOND - 20],
      ],
      16,
    ),
    fill: "#5d6b80",
    lift: 3,
    jmp: 0,
    rot: -12,
  });
  P({
    pts: rect(1258, FOND - 150, 16, 160),
    fill: "#5d6b80",
    lift: 3,
    jmp: 0,
    rot: -12,
    pivot: [1266, FOND],
  });
  group(
    {
      pivot: [420, FOND - 16],
      flow: true,
      anim: (t) => ({ x: 60 * Math.sin(t * 0.7), y: -6 * Math.abs(Math.sin(t * 6)) }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          pts: oval(420 + d * 44, FOND - 40, 15, 12, 8),
          smooth: true,
          fill: "#e4572e",
          lift: 2,
          jmp: 0,
          flow: true,
          pivot: [420 + d * 30, FOND - 26],
          anim: (t) => ({ r: d * 16 * Math.sin(t * 5) }),
        });
      P({
        pts: oval(420, FOND - 16, 40, 24, 12),
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      for (const d of [-1, 1])
        P({
          pts: oval(420 + d * 12, FOND - 34, 5, 6, 8),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
        });
    },
  );
  bubbles(500, 760, 600, 560, 10, { r: 7 });
  // un poisson qui passe
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({ x: 2300 - ((t * 120) % 2900), y: 1050 + 40 * Math.sin(t * 1.4) }),
    },
    () => {
      P({
        pts: [
          [60, 0],
          [110, -34],
          [100, 0],
          [110, 34],
        ],
        smooth: true,
        fill: "#f2b134",
        lift: 2,
        jmp: 0,
        flow: true,
        pivot: [60, 0],
        anim: (t) => ({ r: 14 * Math.sin(t * 8) }),
      });
      P({
        pts: oval(0, 0, 70, 40, 16),
        smooth: true,
        fill: "#f2b134",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({ pts: oval(-36, -8, 7, 8, 8), smooth: true, fill: INK, lift: 0, jmp: 0 });
    },
  );
  // --- le caillou (avec ses deux yeux), le « plouf » ---
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        if (t > Z0 - 1) {
          // la fin : il remonte (hors champ)… et retombe sur le bateau en papier
          if (t < Z2 + 0.2) return { x: PX, y: FOND - 34, r: 4 * Math.sin(t * 2) };
          const u = lin(t, tPoc - 0.6, tPoc);
          return {
            x: lerp(900, bx(t) + 112, u),
            y:
              lerp(-200, SEA - 88, EASES.in(u)) +
              (u >= 1 ? by(t) + 20 * Math.max(0, wob(t, tPoc, 2.5, 5)) : 0),
            r: 300 * (1 - u) + (u >= 1 ? br(t) : 0),
          };
        }
        const b = Math.max(0, wob(t, tFondT, 3, 6));
        return { x: px(t), y: py(t) - 14 * b, r: t < tFondT ? (t - tSplash) * 160 : 0 };
      },
    },
    () => {
      P({
        pts: blob(0, 0, 44, 34, 9, 5, 0.16),
        smooth: true,
        fill: "#8b95a6",
        stock: "kraft",
        lift: 6,
        jmp: 0,
        res: 2.4,
      });
      for (const d of [-1, 1])
        P({
          pts: oval(d * 13, -4, 5, 7, 8),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
          res: 2.4,
          flow: true,
          anim: (t) => ({
            sy: (t * 0.37) % 1 < 0.04 ? 0.2 : t > tFondT && t < tFondT + 1.2 ? 1.5 : 1,
          }),
        });
      P({
        pts: curveStrip(
          [
            [-10, 14],
            [0, 10],
            [10, 14],
          ],
          4,
        ),
        fill: INK,
        lift: 0,
        jmp: 0,
        res: 2.4,
        show: (t) => t < tPoc,
      });
      P({
        pts: curveStrip(
          [
            [-10, 10],
            [0, 16],
            [10, 10],
          ],
          4,
        ),
        fill: INK,
        lift: 0,
        jmp: 0,
        res: 2.4,
        show: (t) => t >= tPoc,
      });
    },
  );
  // les bulles qui le suivent quand il coule
  for (let i = 0; i < 6; i++)
    P({
      pts: oval(0, 0, 8 - (i % 3) * 2, 8 - (i % 3) * 2, 8),
      smooth: true,
      fill: "#e9f6ff",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const t0 = tSplash + 0.15 + i * 0.3,
          u = lin(t, t0, t0 + 1.2);
        if (u <= 0 || u >= 1) return { o: 0 };
        return { x: px(t0) + 20 * Math.sin(u * 9 + i), y: py(t0) - 240 * u, a: 1 - u };
      },
    });
  // l'éclaboussure
  for (let i = 0; i < 7; i++)
    P({
      pts: oval(0, 0, 12 - (i % 3) * 3, 16 - (i % 3) * 3, 8),
      smooth: true,
      fill: "#e9f6ff",
      lift: 4,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = lin(t, tSplash, tSplash + 0.7);
        if (u <= 0 || u >= 1) return { o: 0 };
        const a = -Math.PI / 2 + (i - 3) * 0.32;
        return {
          x: PX + Math.cos(a) * 230 * u,
          y: SEA + Math.sin(a) * 330 * u + 420 * u * u,
          a: 1 - u * u,
        };
      },
    });
  onomato("PLOUF !", tSplash + 0.02, 980, 380, { size: 150, dur: 1.1, k: 2, fill: "#8fd3ff" });
  letters("?!", 1480, 760, {
    layer: "fixed",
    size: 150,
    tin: tFlotte + 0.3,
    tout: tDis + 0.3,
    to: [0, -80, 12],
    dt: 0.1,
    jmp: 0,
  });
  // --- la fin : le bateau en papier qui passe, le canard qui suit ---
  const bx = (t) => 1500 - 46 * (t - Z2);
  const by = (t) => 10 * Math.sin(t * 1.6);
  const br = (t) => 5 * Math.sin(t * 1.6 + 1) + 12 * shiver(t) * Math.sin(t * 5);
  group(
    {
      pivot: [0, SEA],
      flow: true,
      show: (t) => t > Z2 - 0.2,
      anim: (t) => ({ x: bx(t), y: by(t) + 20 * Math.max(0, wob(t, tPoc, 2.5, 5)), r: br(t) }),
    },
    () => {
      P({
        pts: [
          [0, SEA - 190],
          [70, SEA - 40],
          [-70, SEA - 40],
        ],
        fill: "#fbf8f0",
        stock: "fine",
        lift: 5,
        jmp: 0,
        extra: (w, h) => `<path d="M${w / 2} 0V${h}" stroke="#c5ccd8" stroke-width="4"/>`,
      });
      P({
        pts: [
          [-190, SEA - 56],
          [190, SEA - 56],
          [120, SEA + 30],
          [-120, SEA + 30],
        ],
        fill: "#fbf8f0",
        stock: "fine",
        lift: 7,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w * 0.2} 0L${w * 0.3} ${h}M${w * 0.8} 0L${w * 0.7} ${h}" stroke="#c5ccd8" stroke-width="4"/>`,
      });
    },
  );
  group(
    {
      pivot: [0, SEA],
      flow: true,
      show: (t) => t > Z2 - 0.2,
      anim: (t) => ({
        x: bx(t) + 330,
        y: 8 * Math.sin(t * 1.9 + 1) - 14,
        r: 6 * Math.sin(t * 1.9),
      }),
    },
    () => {
      P({
        pts: oval(0, SEA - 10, 50, 34, 14),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(-34, SEA - 50, 28, 26, 12),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: [
          [-58, SEA - 54],
          [-88, SEA - 44],
          [-58, SEA - 36],
        ],
        fill: "#e4572e",
        lift: 3,
        jmp: 0,
      });
      P({ pts: oval(-42, SEA - 58, 4, 5, 8), smooth: true, fill: INK, lift: 0, jmp: 0 });
    },
  );
  // l'eau du tout premier plan, par-dessus la coque du bateau en papier
  mer(SEA + 26, { fill: "#3a8fd0", amp: 10, speed: 60, alpha: 0.8, bas: SEA + 150, lift: 2 });
  // --- le quai, la bitte d'amarrage, la mouette ---
  P({
    pts: rect(-700, 610, 1060, 1200, 3, 4),
    fill: "#aab3c2",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
    extra: (w, h) => {
      let d = "";
      for (let j = 0; j < 12; j++) d += `M0 ${j * 100 + 60}H${w}`;
      for (let i = 0; i < 9; i++) d += `M${i * 130 + 40} 0V${h}`;
      return `<path d="${d}" stroke="#8b95a6" stroke-width="5" fill="none"/>`;
    },
  });
  P({
    pts: rect(-700, 596, 1080, 34, 2, 2),
    fill: "#c5ccd8",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
  });
  P({ pts: rrect(210, 500, 70, 104, 20), fill: "#3a4252", stock: "sugar", lift: 5, jmp: 0 });
  P({ pts: rrect(194, 486, 102, 36, 16), fill: "#2a2f3b", stock: "sugar", lift: 6, jmp: 0 });
  const shiver = (t) => E(t, tBrrr, tBrrr + 0.3) * (1 - E(t, Z4 + 0.6, Z4 + 1.2));
  group(
    {
      pivot: [245, 486],
      flow: true,
      anim: (t) => ({
        x: 3 * Math.sin(t * 60) * shiver(t),
        sy: 1 + 0.03 * Math.sin(t * 2) - 0.06 * shiver(t),
        sx: 1 + 0.18 * shiver(t),
        r: 3 * Math.sin(t * 0.9),
      }),
    },
    () => {
      for (const d of [-1, 1])
        P({ pts: rect(245 + d * 12 - 3, 456, 6, 34), fill: "#f2812e", lift: 1, jmp: 0 });
      P({
        pts: oval(245, 420, 54, 44, 16),
        smooth: true,
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: [
          [262, 400],
          [330, 414],
          [270, 446],
        ],
        smooth: true,
        fill: "#aab3c2",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(210, 380, 30, 28, 14),
        smooth: true,
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: [
          [186, 376],
          [140, 388],
          [186, 396],
        ],
        fill: "#f2b134",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [186, 386],
        anim: (t) => ({ r: (t * 0.5) % 1 < 0.08 ? -14 : 0 }),
      });
      P({
        pts: oval(204, 374, 5, 6, 8),
        smooth: true,
        fill: INK,
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ sy: shiver(t) > 0.5 ? 0.2 : 1 }),
      });
      // les plumes hérissées (la « chair de poule »)
      for (let i = 0; i < 6; i++)
        P({
          pts: [
            [212 + i * 14, 386],
            [218 + i * 14, 356 - (i % 2) * 8],
            [226 + i * 14, 388],
          ],
          fill: "#dfe4ec",
          lift: 2,
          jmp: 0,
          show: (t) => shiver(t) > 0.3,
        });
    },
  );
  // le vent frais
  for (let i = 0; i < 5; i++)
    P({
      layer: "front",
      pts: rrect(0, 0, 260, 10, 5),
      fill: "#ffffff",
      alpha: 0.7,
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (shiver(t) < 0.2) return { o: 0 };
        const u = (((t * 1.3 + i * 0.23) % 1) + 1) % 1;
        return {
          x: -300 + 2500 * u,
          y: 200 + i * 120 + 20 * Math.sin(u * 8),
          a: Math.sin(u * Math.PI) * 0.8,
        };
      },
    });
  label(110, 930, "La prochaine fois : pourquoi j'ai la chair de poule ?", {
    tin: tProch + 0.2,
    fs: 48,
    rot: -1.5,
    from: [0, 90, -4],
  });
}

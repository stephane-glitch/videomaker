/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : la nuit, l'iceberg. Un trou dans la coque : l'eau entre, chasse l'air, le bateau devient trop lourd et coule.
// Décor F : le sous-marin, le bateau qui coule exprès. Il remplit ses réservoirs d'eau pour plonger, les vide à l'air pour remonter.
{
  const S = set("E", [
    ["sky", 0.4],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const E0 = T("e"),
    tCouler = cue("e-1", "couler"),
    E2 = cue("e-2"),
    tTrou = cue("e-2", "trou"),
    tEntre = cue("e-2", "entre"),
    tChasse = cue("e-2", "chasse"),
    tLourd = cue("e-2", "lourd"),
    tCoule = cue("e-2", "coule"),
    E3 = cue("e-3"),
    tTitanic = cue("e-3", "Titanic"),
    tIceberg = cue("e-3", "iceberg"),
    F0 = T("f");
  const WL = 600;
  const SX = 760; // le milieu du bateau
  const tChoc = tTrou - 0.1;
  const fill = (k, t) => E(t, tEntre - 0.2 + k * 0.9, tEntre + 1.3 + k * 0.9); // les compartiments se remplissent, de l'avant vers l'arrière
  const total = (t) => (fill(0, t) + fill(1, t) + fill(2, t) + fill(3, t)) / 4;
  const down = (t) => EASES.in(lin(t, tLourd, F0 + 0.5));
  S.ones = (t) => t > tChoc - 0.4 && t < tChoc + 0.6;
  S.jump = jumpAt([[tChoc, 0.9]]);
  sfx(tChoc, "craque", 0.7);
  sfx(tChoc, "pop-gros", 0.6);
  sfx(tEntre, "bulles", 0.5);
  sfx(tChasse, "bulles", 0.5);
  sfx(tCoule, "gonfle", 0.3);
  S.cam = camKeys([
    [E0, { x: 900, y: 520, z: 1.0 }],
    [E2, { x: 930, y: 530, z: 1.06 }, "lin"],
    [tChoc + 0.1, { x: 1180, y: 640, z: 1.6 }],
    [tEntre, { x: 1170, y: 650, z: 1.66 }, "lin"],
    [tChasse + 0.2, { x: 900, y: 640, z: 1.3 }],
    [tLourd, { x: 890, y: 640, z: 1.33 }, "lin"],
    [tCoule + 0.4, { x: 900, y: 660, z: 1.0 }],
    [F0, { x: 910, y: 700, z: 1.06 }, "lin"],
  ]);
  cielEtoile("sky", { n: 60, fill: "#141a3a", glow: "#2a3470" });
  P({
    layer: "sky",
    pts: oval(380, 200, 80, 80, 24),
    smooth: true,
    fill: "#fdf1c4",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  mer(WL - 30, { fill: "#24447a", amp: 6, speed: 16, houle: 2 });
  // --- l'iceberg : un petit bout dehors, un énorme morceau sous l'eau ---
  const IX = 1500;
  P({
    pts: [
      [IX - 130, WL + 10],
      [IX - 90, WL - 150],
      [IX - 30, WL - 110],
      [IX + 10, WL - 230],
      [IX + 90, WL - 120],
      [IX + 150, WL + 10],
    ],
    fill: "#f4fbff",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 4 * Math.sin(t * 1.1) }),
    extra: (w, h) =>
      `<path d="M${w * 0.5} ${h * 0.1}L${w * 0.62} ${h}H${w * 0.4}Z" fill="#cfe9f7"/>`,
  });
  P({
    pts: [
      [IX - 190, WL],
      [IX + 210, WL],
      [IX + 300, WL + 220],
      [IX + 160, WL + 470],
      [IX - 40, WL + 520],
      [IX - 250, WL + 380],
      [IX - 330, WL + 170],
    ],
    fill: "#bfe0f2",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 4 * Math.sin(t * 1.1) }),
    extra: (w, h) =>
      `<path d="M${w * 0.3} 0L${w * 0.44} ${h * 0.7}L${w * 0.6} ${h * 0.2}Z" fill="#a6d2ea"/>`,
  });
  // --- le bateau, vu en coupe sous le pont : quatre compartiments pleins d'air ---
  const HL = 760; // longueur de la coque
  const X0 = SX - HL / 2,
    X1 = SX + HL / 2;
  group(
    {
      pivot: [SX + 100, WL],
      flow: true,
      anim: (t) => ({
        x: lerp(-420, 0, EASES.out(lin(t, E0, tChoc))) + 16 * wob(t, tChoc, 3, 4),
        y: 5 * Math.sin(t * 1.3) + 70 * total(t) + 520 * down(t),
        r: 14 * total(t) + 26 * down(t) + 4 * wob(t, tChoc, 3, 4),
      }),
    },
    () => {
      for (const dx of [-150, 0])
        P({
          pts: [
            [SX + dx, WL - 260],
            [SX + dx + 12, WL - 350],
            [SX + dx + 82, WL - 350],
            [SX + dx + 94, WL - 260],
          ],
          fill: "#f2b134",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          extra: (w, h) => `<rect width="${w}" height="${h * 0.3}" fill="#2a2320"/>`,
        });
      P({
        pts: rrect(X0 + 150, WL - 270, 440, 80, 14),
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        extra: (w, h) =>
          [0, 1, 2, 3, 4, 5, 6]
            .map(
              (i) =>
                `<rect x="${26 + i * 58}" y="${h * 0.3}" width="32" height="${h * 0.4}" rx="5" fill="#ffe9a0"/>`,
            )
            .join(""),
      });
      P({
        pts: rrect(X0 + 70, WL - 200, 600, 90, 14),
        fill: "#f4f6fa",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        extra: (w, h) =>
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map(
              (i) =>
                `<rect x="${24 + i * 57}" y="${h * 0.3}" width="32" height="${h * 0.4}" rx="5" fill="#ffe9a0"/>`,
            )
            .join(""),
      });
      P({
        pts: [
          [X0 - 20, WL - 120],
          [X1 + 60, WL - 120],
          [X1 - 10, WL + 170],
          [X0 + 40, WL + 170],
        ],
        fill: "#1b2340",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 1,
        extra: (w, h) =>
          `<rect x="0" y="0" width="${w}" height="${h * 0.3}" fill="#fbfcfe"/><rect x="0" y="${h * 0.3}" width="${w}" height="${h * 0.06}" fill="#d9482f"/>`,
      });
      // les compartiments (de l'arrière vers l'avant) : l'air clair, puis l'eau qui monte
      for (let k = 0; k < 4; k++) {
        const cx = X0 + 70 + (3 - k) * 172,
          cy = WL - 10,
          cw = 156,
          ch = 160;
        P({ pts: rect(cx, cy, cw, ch), fill: "#e9f6ff", stock: "fine", lift: 0, pad: 0, jmp: 0 });
        P({
          pts: rect(cx, cy, cw, ch),
          fill: "#2f7fc4",
          stock: "sugar",
          lift: 0,
          pad: 0,
          jmp: 0,
          flow: true,
          pivot: [cx + cw / 2, cy + ch],
          anim: (t) => ({ sy: Math.max(0.001, fill(k, t)), o: fill(k, t) < 0.01 ? 0 : 1 }),
        });
        P({ pts: rect(cx - 8, cy, 8, ch), fill: "#5d6b80", lift: 0, pad: 0, jmp: 0 });
      }
      // le trou, à l'avant, sous la ligne de flottaison
      P({
        pts: starPts(X1 - 60, WL + 70, 46, 20, 7, 0.3),
        fill: "#0c1026",
        lift: 0,
        jmp: 0,
        tin: tChoc,
        from: [0, 0, 40],
        snd: false,
      });
    },
  );
  // l'air qui s'échappe en grosses bulles
  for (let i = 0; i < 8; i++)
    P({
      pts: oval(0, 0, 13 - (i % 3) * 3, 13 - (i % 3) * 3, 10),
      smooth: true,
      fill: "#e9f6ff",
      lift: 2,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tChasse - 0.4) return { o: 0 };
        const u = (((t * 0.9 + i * 0.13) % 1) + 1) % 1;
        return {
          x: SX - 240 + i * 70 + 16 * Math.sin(u * 9 + i),
          y: WL + 60 + 70 * total(t) + 400 * down(t) - 260 * u,
          a: Math.sin(u * Math.PI),
        };
      },
    });
  // l'eau devant, les deux canots de sauvetage qui s'éloignent
  mer(WL + 6, { fill: "#2c5a9c", amp: 10, speed: 40, alpha: 0.5, lift: 2 });
  for (let i = 0; i < 2; i++)
    group(
      {
        pivot: [0, WL],
        flow: true,
        show: (t) => t > tCoule - 0.6 + i * 0.5,
        anim: (t) => ({
          x: SX - 200 - i * 200 - 90 * (t - tCoule),
          y: 8 * Math.sin(t * 2 + i) - 6,
          r: 5 * Math.sin(t * 1.8 + i),
        }),
      },
      () => {
        P({
          pts: [
            [-70, WL - 30],
            [70, WL - 30],
            [50, WL + 14],
            [-50, WL + 14],
          ],
          fill: "#f2812e",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        for (let k = 0; k < 3; k++)
          P({
            pts: oval(-36 + k * 36, WL - 44, 13, 13, 10),
            smooth: true,
            fill: ["#f2c9a0", "#c98f62", "#f6d7b8"][k],
            lift: 2,
            jmp: 0,
          });
      },
    );
  // les forces : le poids grandit, la poussée ne suit plus
  force(200, WL + 60, 150, 90, POIDS, {
    tin: tLourd - 0.4,
    tout: F0 - 0.2,
    w: 46,
    anim: (t) => ({
      sy: 1 + 0.9 * E(t, tLourd - 0.2, tLourd + 0.8),
      sx: 1 + 0.3 * E(t, tLourd - 0.2, tLourd + 0.8),
    }),
  });
  force(340, WL + 360, 150, -90, POUSSEE, { tin: tLourd - 0.3, tout: F0 - 0.2, w: 46 });
  letters("CRAC !", 1180, 200, {
    layer: "fixed",
    size: 130,
    tin: tChoc + 0.03,
    tout: tChoc + 1.1,
    to: [0, -80, 12],
    dt: 0.04,
    jmp: 0,
    snd: false,
  });
  label(110, 930, "l'eau entre, l'air s'en va", { tin: tEntre + 0.3, tout: tLourd - 0.2, fs: 56 });
  label(130, 60, "trop lourd pour la poussée : il coule", {
    tin: tLourd + 0.4,
    tout: E3 + 0.6,
    fs: 52,
    rot: -1.5,
  });
  label(1120, 60, "le Titanic, en 1912", { tin: tTitanic + 0.1, tout: F0 - 0.15, fs: 54, rot: 2 });
}
{
  const S = set("F", [
    ["sky", 0.4],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const F0 = T("f"),
    tExpres = cue("f-1", "exprès"),
    tSous = cue("f-1", "sous-marin"),
    tPlonger = cue("f-1", "plonger"),
    tRemplit = cue("f-1", "remplit"),
    tReserv = cue("f-1", "réservoirs"),
    tRemonter = cue("f-1", "remonter"),
    tChasse = cue("f-1", "chasse"),
    tAir = cue("f-1", "l'air"),
    F2 = cue("f-2"),
    tChoisit = cue("f-2", "choisit"),
    tFort = cue("f-2", "Trop"),
    Z0 = T("z");
  const WL = 300;
  const MX = 960,
    MY = WL + 10; // le sous-marin, en surface
  // 0 = réservoirs pleins d'air, 1 = pleins d'eau
  const eau = (t) =>
    E(t, tRemplit - 0.2, tReserv + 0.6) * (1 - E(t, tChasse - 0.2, tAir + 0.5)) +
    E(t, tChoisit - 0.2, tChoisit + 0.9) * (1 - E(t, tFort - 0.3, tFort + 0.7));
  // la profondeur suit, avec un peu de retard
  const depth = (t) =>
    520 *
    (E(t, tRemplit + 0.2, tRemonter - 0.2) * (1 - E(t, tChasse + 0.2, F2 + 0.2)) +
      0.8 * E(t, tChoisit + 0.2, tFort) * (1 - E(t, tFort + 0.2, Z0 + 0.2)));
  S.ones = (t) => t > tSous - 0.3 && t < tSous + 0.5;
  sfx(tSous, "sonar", 0.5);
  sfx(tRemplit, "bulles", 0.5);
  sfx(tChasse, "souffle", 0.5);
  sfx(tChasse + 0.3, "bulles", 0.5);
  sfx(tChoisit, "bulles", 0.4);
  sfx(tFort, "sonar", 0.4);
  S.cam = camKeys([
    [F0, { x: 960, y: 420, z: 1.0 }],
    [tSous, { x: 960, y: 400, z: 1.2 }],
    [tPlonger, { x: 960, y: 410, z: 1.26 }, "lin"],
    [tReserv + 0.4, { x: 960, y: 640, z: 1.2 }],
    [tRemonter, { x: 960, y: 800, z: 1.12 }],
    [tAir + 0.6, { x: 960, y: 560, z: 1.16 }],
    [F2, { x: 960, y: 440, z: 1.1 }],
    [tChoisit + 0.9, { x: 960, y: 640, z: 1.06 }],
    [Z0, { x: 965, y: 520, z: 1.12 }],
  ]);
  P({
    layer: "sky",
    pts: rect(-900, -900, 3720, 2600),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  cloud(300, 90, 220, {
    layer: "sky",
    seed: 4,
    alpha: 0.9,
    torn: 1,
    anim: (t) => ({ x: 30 * Math.sin(t * 0.2) }),
  });
  cloud(1500, 140, 180, {
    layer: "sky",
    seed: 7,
    alpha: 0.9,
    torn: 1,
    anim: (t) => ({ x: -30 * Math.sin(t * 0.2) }),
  });
  // la mer, de plus en plus sombre vers le fond
  mer(WL, { fill: "#3f95d2", amp: 10, speed: 34 });
  P({
    pts: rect(-700, WL + 260, 3320, 1500),
    fill: "#1f5f9c",
    alpha: 0.5,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    pts: rect(-700, WL + 620, 3320, 1200),
    fill: "#14406e",
    alpha: 0.5,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    pts: band(-700, 2620, 1240, 1800, 6, 16, 130),
    fill: "#c9b07a",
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
          [180 + i * 400, 1250],
          [160 + i * 400, 1160],
          [200 + i * 400, 1080 - (i % 2) * 50],
        ],
        22,
      ),
      fill: i % 2 ? "#3a9d6e" : "#2c7a55",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [180 + i * 400, 1250],
      anim: (t) => ({ r: 7 * Math.sin(t * 1.2 + i) }),
    });
  bubbles(100, WL + 80, 1700, 800, 12, { r: 7 });
  // des poissons curieux
  for (let i = 0; i < 3; i++)
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({
          x:
            i % 2
              ? ((t * (70 + i * 20) + i * 700) % 2700) - 300
              : 2300 - ((t * (80 + i * 20) + i * 600) % 2700),
          y: 640 + i * 190 + 30 * Math.sin(t * 1.4 + i),
          sx: i % 2 ? -1 : 1,
        }),
      },
      () => {
        P({
          pts: [
            [50, 0],
            [96, -30],
            [88, 0],
            [96, 30],
          ],
          smooth: true,
          fill: ["#f2b134", "#d9486e", "#f2812e"][i],
          lift: 2,
          jmp: 0,
          flow: true,
          pivot: [50, 0],
          anim: (t) => ({ r: 14 * Math.sin(t * 8 + i) }),
        });
        P({
          pts: oval(0, 0, 60, 36, 16),
          smooth: true,
          fill: ["#f2b134", "#d9486e", "#f2812e"][i],
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
        P({ pts: oval(-30, -8, 6, 7, 8), smooth: true, fill: INK, lift: 0, jmp: 0 });
      },
    );
  // --- le sous-marin en coupe : coque jaune, kiosque, périscope, hélice, deux réservoirs ---
  group(
    {
      pivot: [MX, MY],
      flow: true,
      anim: (t) => ({
        y: depth(t) + 8 * Math.sin(t * 1.3),
        r: 4 * (eau(t) - 0.3) * (depth(t) > 20 && depth(t) < 500 ? 1 : 0) + 1.2 * Math.sin(t * 0.9),
        x: 380 * (1 - EASES.out(lin(t, F0, tSous))),
      }),
    },
    () => {
      P({ pts: rect(MX - 14, MY - 250, 16, 130), fill: "#8b95a6", lift: 2, jmp: 0 });
      P({
        pts: rrect(MX - 44, MY - 262, 60, 24, 10),
        fill: "#5d6b80",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [MX - 6, MY - 250],
        anim: (t) => ({ sx: Math.sin(t * 1.4) > 0 ? 1 : -1 }),
      });
      P({
        pts: rrect(MX - 100, MY - 170, 200, 120, 30),
        fill: "#f2b134",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      // l'hélice
      P({
        pts: starPts(MX + 470, MY + 30, 70, 14, 3, 0),
        smooth: true,
        fill: "#8b95a6",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        anim: (t) => ({ sy: Math.cos(t * 16), r: 90 }),
      });
      P({
        pts: rrect(MX - 450, MY - 90, 900, 240, 118),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 1,
      });
      P({
        pts: rrect(MX - 250, MY - 50, 500, 150, 60),
        fill: "#fbf3dc",
        stock: "fine",
        lift: 0,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w * 0.33} 0V${h}M${w * 0.66} 0V${h}" stroke="#d9c48a" stroke-width="7"/><circle cx="${w * 0.16}" cy="${h * 0.5}" r="20" fill="#f2c9a0"/><rect x="${w * 0.1}" y="${h * 0.66}" width="${w * 0.12}" height="${h * 0.3}" rx="8" fill="#2f6f8f"/><rect x="${w * 0.42}" y="${h * 0.3}" width="${w * 0.16}" height="${h * 0.5}" rx="8" fill="#8b95a6"/><circle cx="${w * 0.84}" cy="${h * 0.5}" r="20" fill="#c98f62"/><rect x="${w * 0.78}" y="${h * 0.66}" width="${w * 0.12}" height="${h * 0.3}" rx="8" fill="#d9486e"/>`,
      });
      // les deux réservoirs : clairs quand ils sont pleins d'air, bleus quand l'eau les remplit
      for (const d of [-1, 1]) {
        const rx = MX + d * 340 - 70,
          ry = MY - 40;
        P({ pts: rrect(rx, ry, 140, 140, 30), fill: "#e9f6ff", stock: "fine", lift: 0, jmp: 0 });
        P({
          pts: rrect(rx, ry, 140, 140, 30),
          fill: "#2f7fc4",
          stock: "sugar",
          lift: 0,
          jmp: 0,
          flow: true,
          pivot: [rx + 70, ry + 140],
          anim: (t) => ({ sy: Math.max(0.001, eau(t)), o: eau(t) < 0.01 ? 0 : 1 }),
        });
        P({
          pts: rrect(rx - 6, ry - 6, 152, 152, 34),
          fill: "none",
          lift: 0,
          jmp: 0,
          pad: 20,
          free: `<rect x="${rx}" y="${ry}" width="140" height="140" rx="30" fill="none" stroke="#b3802c" stroke-width="9"/>`,
        });
      }
      for (let i = 0; i < 3; i++)
        P({
          pts: oval(MX - 150 + i * 150, MY - 130 + 20, 18, 18, 12),
          smooth: true,
          fill: "#8fd3ff",
          lift: 1,
          jmp: 0,
          extra: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 3}" fill="none" stroke="#b3802c" stroke-width="5"/>`,
        });
    },
  );
  // l'air chassé des réservoirs : des bulles qui filent vers la surface
  for (let i = 0; i < 10; i++)
    P({
      pts: oval(0, 0, 12 - (i % 3) * 3, 12 - (i % 3) * 3, 10),
      smooth: true,
      fill: "#e9f6ff",
      lift: 2,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const on =
          (t > tRemplit - 0.1 && t < tReserv + 0.8) || (t > tChoisit - 0.1 && t < tChoisit + 1);
        const out = (t > tChasse - 0.1 && t < tAir + 0.7) || (t > tFort - 0.2 && t < tFort + 0.8);
        if (!on && !out) return { o: 0 };
        const u = (((t * 1.1 + i * 0.1) % 1) + 1) % 1,
          d = i % 2 ? 1 : -1;
        return {
          x: MX + d * 340 + 30 * Math.sin(u * 8 + i),
          y: MY + depth(t) + (out ? 110 + 120 * u : -40 - 260 * u),
          a: Math.sin(u * Math.PI),
        };
      },
    });
  // l'eau de surface, devant
  mer(WL + 16, { fill: "#4aa3e6", amp: 10, speed: 50, alpha: 0.45, bas: WL + 150, lift: 2 });
  label(120, 930, "réservoirs pleins d'eau : il plonge", {
    tin: tReserv + 0.2,
    tout: tRemonter - 0.1,
    fs: 54,
  });
  label(110, 930, "réservoirs pleins d'air : il remonte", {
    tin: tAir - 0.1,
    tout: F2 + 0.4,
    fs: 52,
  });
}

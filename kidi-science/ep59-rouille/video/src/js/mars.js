/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : Mars. Au sol : un désert de poussière de rouille, un petit robot qui roule ; puis la planète entière,
//           vue de l'espace : la planète rouge.
{
  const S = set(
    "E",
    [
      ["world", 1],
      ["front", 1.16, 2.4],
    ],
    { res: 2 },
  );
  const tQuoi = cue("e-1", "quoi"),
    tPlanete = cue("e-1", "planète"),
    tCouverte = cue("e-1", "couverte"),
    tPoussiere = cue("e-1", "poussière"),
    tMars = cue("e-1", "Mars"),
    tRouge = cue("e-1", "rouge");
  const GY = 760,
    MX = 3200, // la planète, vue de l'espace
    MY = 540,
    MR = 300,
    tCut = tMars - 0.3,
    rx = (t) => 300 + 60 * (t - COUPE.E1); // le robot avance
  S.ones = (t) => t > tCut - 0.05 && t < tCut + 0.5;
  sfx(tPlanete, "pop", 0.3);
  sfx(tCouverte, "vent", 0.35);
  sfx(tCut, "whoosh", 0.4);
  sfx(tMars + 0.1, "chime", 0.4);
  sfx(tRouge, "pop", 0.35);
  S.cam = camKeys([
    [COUPE.E1, { x: 900, y: 560, z: 1.12 }],
    [tCut - 0.01, { x: 1040, y: 552, z: 1.24 }, "lin"],
    [tCut, { x: MX, y: MY, z: 1.7 }, "hold"],
    [tCut + 0.8, { x: MX, y: MY, z: 1.2 }, "out"],
    [COUPE.A3, { x: MX - 30, y: MY, z: 1.0 }, "lin"],
  ]);
  // --- au sol : le ciel rose, le petit soleil, les collines, les dunes ---
  P({
    pts: rect(-500, -400, 2700, 1900),
    fill: "#e9b48a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a66"/><stop offset=".45" stop-color="#f0c39a"/><stop offset=".62" stop-color="#f6d9b8"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielE)"/>`,
  });
  lueur(1400, 300, 300, 300, "#ffffff", { a: 0.7 });
  P({
    pts: oval(1400, 300, 44, 44, 18),
    smooth: true,
    fill: "#fdf6e0",
    stock: "fine",
    lift: 3,
    jmp: 0,
  });
  {
    const pts = [];
    for (let x = -500; x <= 2200; x += 70)
      pts.push([x, 600 - 70 * Math.abs(Math.sin(x / 330 + 1)) - 30 * Math.sin(x / 110)]);
    pts.push([2200, 900], [-500, 900]);
    P({ pts, fill: "#b9673e", stock: "sugar", torn: 2, deckle: false, lift: 3, jmp: 0, res: 1 });
  }
  // une mesa
  P({
    pts: [
      [1180, 700],
      [1230, 520],
      [1300, 500],
      [1560, 506],
      [1620, 540],
      [1680, 700],
    ],
    fill: "#a2542f",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    extra: dots("p-raies", 0.4),
  });
  {
    const pts = [];
    for (let x = -500; x <= 2200; x += 80)
      pts.push([x, GY - 40 - 30 * Math.sin(x / 260 + 2) - 14 * Math.sin(x / 90)]);
    pts.push([2200, 1500], [-500, 1500]);
    P({ pts, fill: "#c9642a", stock: "kraft", lift: 5, jmp: 0, res: 1 });
  }
  // les traces du robot, les cailloux
  P({
    pts: rect(-400, GY + 46, 640, 30),
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      `<path d="M0 6H${w}M0 24H${w}" stroke="#a2542f" stroke-width="7" stroke-dasharray="14 10"/>`,
  });
  for (let i = 0; i < 12; i++)
    P({
      pts: blob(
        60 + i * 170 + rnd(i) * 80,
        GY + 20 + rnd(i + 4) * 200,
        26 + (i % 3) * 16,
        18 + (i % 2) * 10,
        8,
        i,
        0.2,
      ),
      smooth: true,
      fill: i % 2 ? "#8a4a1c" : "#a2542f",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  // le robot : six roues, un mât, un panneau
  group(
    {
      pivot: [0, GY + 60],
      flow: true,
      anim: (t) => ({ x: rx(t), y: 3 * Math.sin(t * 9), r: 1.5 * Math.sin(t * 5) }),
    },
    () => {
      for (let i = 0; i < 3; i++)
        group(
          {
            pivot: [-110 + i * 110, GY + 34],
            flow: true,
            anim: (t) => ({ r: (rx(t) / 34) * 57.3 }),
          },
          () => {
            P({
              pts: oval(-110 + i * 110, GY + 34, 34, 34, 14),
              smooth: true,
              fill: "#3d3a36",
              stock: "sugar",
              lift: 6,
              jmp: 0,
              over: (w, h) =>
                `<path d="M${w / 2} 6V${h - 6}M6 ${h / 2}H${w - 6}" stroke="#aebac0" stroke-width="6"/>`,
            });
          },
        );
      P({
        pts: rrect(-150, GY - 60, 300, 76, 16),
        fill: "#f1efe6",
        stock: "fine",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<rect x="20" y="16" width="${w * 0.4}" height="30" rx="6" fill="#2f6f8f"/>`,
      });
      P({ pts: rect(70, GY - 190, 14, 134), fill: "#aebac0", stock: "fine", lift: 7, jmp: 0 });
      P({
        pts: rrect(40, GY - 240, 90, 56, 12),
        fill: "#f1efe6",
        stock: "fine",
        lift: 9,
        jmp: 0,
        pivot: [84, GY - 190],
        flow: true,
        anim: (t) => ({ r: 10 * Math.sin(t * 1.6) }),
        over: (w, h) =>
          `<circle cx="${w * 0.34}" cy="${h / 2}" r="13" fill="${INK}"/><circle cx="${w * 0.7}" cy="${h / 2}" r="13" fill="${INK}"/><circle cx="${w * 0.3}" cy="${h * 0.44}" r="4" fill="#fff"/><circle cx="${w * 0.66}" cy="${h * 0.44}" r="4" fill="#fff"/>`,
      });
      P({
        pts: rrect(-170, GY - 110, 150, 16, 6),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        rot: -8,
        extra: dots("p-grid", 0.6),
      });
    },
  );
  // la poussière de rouille qui vole
  for (let i = 0; i < 16; i++)
    P({
      pts: blob(0, 0, 14 + (i % 3) * 8, 10 + (i % 2) * 6, 7, i, 0.25),
      smooth: true,
      fill: i % 2 ? "#e08a3c" : "#d9772a",
      stock: "none",
      alpha: 0.75,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tCouverte - 0.4,
      anim: (t) => ({
        x: boucle(i * 190 + t * (160 + i * 14), 2600) - 400,
        y: 420 + ((i * 131) % 420) + 30 * Math.sin(t * 2 + i),
        r: t * 80,
        a: E(t, tCouverte - 0.4, tCouverte + 0.3),
      }),
    });
  // un tourbillon de poussière, au loin
  group(
    {
      pivot: [1040, GY - 30],
      flow: true,
      anim: (t) => ({ x: 50 * Math.sin(t * 0.7), sx: 1 + 0.15 * Math.sin(t * 6) }),
    },
    () => {
      for (let k = 0; k < 5; k++)
        P({
          pts: oval(1040 + (k % 2 ? 10 : -10), GY - 50 - k * 44, 24 + k * 13, 20, 10),
          smooth: true,
          fill: "#e0a070",
          stock: "none",
          alpha: 0.7,
          lift: 0,
          rim: false,
          jmp: 0,
          flow: true,
          anim: (t) => ({ x: 14 * Math.sin(t * 8 + k * 1.3) }),
        });
    },
  );
  // --- vue de l'espace : la planète rouge ---
  P({
    pts: rect(MX - 1100, -500, 2200, 2100),
    fill: "#141b3d",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      Array.from(
        { length: 110 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3) * w)}" cy="${f1(rnd(i * 7 + 1) * h)}" r="${2 + (i % 4)}" fill="${i % 5 ? "#fff6c8" : "#bfe3ff"}" opacity="${0.5 + 0.5 * rnd(i)}"/>`,
      ).join(""),
  });
  lueur(MX, MY, MR * 1.5, MR * 1.5, "#ff8a5c", { a: 0.45, mid: 0.66 });
  P({
    pts: oval(MX, MY, MR, MR, 40),
    smooth: true,
    fill: "#c9642a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    defs: `<radialGradient id="marsE" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#e08a4c"/><stop offset=".7" stop-color="#c9642a"/><stop offset="1" stop-color="#8a3f1c"/></radialGradient>`,
    over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2}" fill="url(#marsE)"/>`,
  });
  {
    const globe = clipbox(MX - MR, MY - MR, 2 * MR, 2 * MR, "world", true);
    // les taches sombres, qui tournent lentement avec la planète
    for (const j of [0, 1])
      group(
        {
          pivot: [0, 0],
          flow: true,
          anim: (t) => ({ x: boucle((t - COUPE.E1) * 26 + j * 4 * MR, 8 * MR) - 4 * MR }),
        },
        () => {
          for (const [u, v, a, b] of [
            [0.3, -0.3, 0.5, 0.2],
            [1.2, 0.2, 0.7, 0.24],
            [2.1, -0.1, 0.4, 0.3],
            [3.0, 0.4, 0.6, 0.2],
            [3.6, -0.4, 0.3, 0.16],
          ])
            P({
              into: globe,
              pts: blob(MX - MR + u * MR, MY + v * MR, a * MR, b * MR, 10, u * 7, 0.2),
              smooth: true,
              fill: "#8a3f1c",
              stock: "kraft",
              alpha: 0.7,
              lift: 0,
              rim: false,
              jmp: 0,
            });
          // le grand canyon
          P({
            into: globe,
            pts: strip(
              [
                [MX - MR + 0.6 * MR, MY + 0.06 * MR],
                [MX - MR + 1.5 * MR, MY - 0.04 * MR],
                [MX - MR + 2.2 * MR, MY + 0.1 * MR],
              ],
              16,
              6,
            ),
            fill: "#6e2f14",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
        },
      );
    // les calottes de glace
    P({
      into: globe,
      pts: oval(MX, MY - MR, MR * 0.5, MR * 0.16, 14),
      smooth: true,
      fill: "#fdfcf6",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0,
    });
    P({
      into: globe,
      pts: oval(MX, MY + MR, MR * 0.36, MR * 0.1, 14),
      smooth: true,
      fill: "#fdfcf6",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0,
    });
  }
  lueur(MX - 110, MY - 120, 170, 130, "#ffffff", { a: 0.3 });
  // la Terre, toute petite et bleue, au loin
  P({
    pts: oval(MX + 760, MY - 330, 40, 40, 16),
    smooth: true,
    fill: "#3f8fc4",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<ellipse cx="${w * 0.4}" cy="${h * 0.4}" rx="14" ry="10" fill="#6fb167"/><ellipse cx="${w * 0.66}" cy="${h * 0.66}" rx="9" ry="8" fill="#6fb167"/>`,
  });
  // ses deux petites lunes
  for (const [i, r, sp] of [
    [0, 400, 0.8],
    [1, 500, 0.5],
  ])
    P({
      pts: blob(MX, MY, 16 - i * 4, 13 - i * 3, 8, i, 0.2),
      smooth: true,
      fill: "#b8a898",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: r * Math.cos(t * sp + i * 2), y: r * 0.3 * Math.sin(t * sp + i * 2) }),
    });
  label(110, 70, "de la poussière de rouille, partout", {
    tin: tPoussiere - 0.1,
    tout: tCut - 0.2,
  });
  label(110, 70, "Mars, la planète rouge", { tin: tMars + 0.25, tout: COUPE.A3 - 0.25 });
}

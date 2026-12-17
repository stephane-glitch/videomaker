/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le four vu en coupe. Le magnétron caché dans la paroi, les ondes qui sortent et rebondissent,
//           puis (à la fin) les deux interdits : l'œuf entier et le métal.
{
  const S = set(
    "B",
    [
      ["board", 0.92],
      ["world", 1],
    ],
    { res: 1.8 },
  );
  const B0 = T("b"),
    tCache = cue("b-1", "cache"),
    tMachine = cue("b-1", "machine"),
    tMagn = cue("b-1", "magnétron"),
    tElle = cue("b-1", "Elle"),
    tFab = cue("b-1", "fabrique"),
    tOndes = cue("b-1", "ondes"),
    tMicro = cue("b-1", "micro"),
    tCe = cue("b-1", "Ce"),
    B2 = cue("b-2"),
    tRebond = cue("b-2", "rebondissent"),
    tMetal = cue("b-2", "métal"),
    tComme = cue("b-2", "comme"),
    tBalles = cue("b-2", "balles"),
    tBoite = cue("b-2", "boîte"),
    B3 = cue("b-3"),
    tTapent = cue("b-3", "tapent"),
    tPizza = cue("b-3", "pizza"),
    tChauffer = cue("b-3", "chauffer"),
    C0 = T("c"),
    E3 = cue("e-3") - 0.3,
    tOeuf = cue("e-3", "œuf"),
    tEntier = cue("e-3", "entier"),
    E4 = cue("e-4"),
    tJamais2 = cue("e-4", "jamais", 1),
    tMetal2 = cue("e-4", "métal"),
    tEtinc = cue("e-4", "étincelles"),
    Z0 = T("z");
  const tOuvre = tCache - 0.1; // le capot s'envole
  const MX = 1510,
    MY = 470; // le cœur du magnétron
  const CX0 = 250,
    CX1 = 1235,
    CY0 = 262,
    CY1 = 800,
    PZ = [740, 806];
  // les paquets d'onde : ils sortent du guide d'onde et rebondissent sur les parois
  const PK = [22, 38, 55, 68, 14, 46, 61, 30].map((deg, i) => {
    const a = (deg * Math.PI) / 180,
      v = 430 + 40 * rnd(i);
    return {
      t0: tOndes - 0.1 + i * 0.42,
      x0: CX1,
      y0: 286,
      vx: -v * Math.cos(a),
      vy: v * Math.sin(a),
      i,
    };
  });
  const pos = (k, t) => {
    const u = t - k.t0,
      [x, sx] = pingpong(k.x0 + k.vx * u, CX0, CX1),
      [y, sy] = pingpong(k.y0 + k.vy * u, CY0, CY1);
    return { x, y, r: (Math.atan2(k.vy * sy, k.vx * sx) * 180) / Math.PI };
  };
  const enBalles = (t) => t > tBalles - 0.12 && t < tBoite + 0.6;
  const hits = [tTapent, tTapent + 0.38, tPizza + 0.1, tChauffer]; // les ondes qui « tapent » la pizza
  S.ones = (t) =>
    (t > tOuvre - 0.1 && t < tOuvre + 0.7) ||
    (t > tBalles - 0.2 && t < tBoite + 0.7) ||
    (t > tTapent - 0.3 && t < tChauffer + 0.4) ||
    (t > tEntier - 0.2 && t < tEntier + 0.6) ||
    (t > tEtinc - 0.3 && t < Z0);
  S.jump = jumpAt([
    [tOuvre + 0.05, 0.4],
    [tEntier + 0.25, 0.6],
    [tEtinc + 0.45, 0.5],
  ]);
  sfx(tOuvre, "whoosh", 0.35);
  sfx(tMagn - 0.3, "vibreur", 0.25);
  sfx(tFab, "zap", 0.25);
  sfx(tOndes, "souffle", 0.25);
  sfx(tRebond, "tic", 0.5);
  sfx(tRebond + 0.4, "tic", 0.45);
  sfx(tMetal, "tic", 0.5);
  sfx(tBalles - 0.1, "pop", 0.5);
  sfx(tBoite + 0.6, "pop", 0.4);
  hits.forEach((h) => sfx(h, "tic", 0.6));
  sfx(tEntier + 0.25, "pop-gros", 0.4);
  sfx(tEtinc - 0.3, "zap", 0.4);
  sfx(tEtinc + 0.2, "zap", 0.45);
  sfx(tEtinc + 0.45, "pop-gros", 0.35);
  S.cam = camKeys([
    [B0, { x: 960, y: 550, z: 1.0 }],
    [tOuvre, { x: 1080, y: 545, z: 1.1 }, "lin"],
    [tMachine + 0.5, { x: 1500, y: 500, z: 1.95 }],
    [tElle, { x: 1506, y: 480, z: 2.1 }, "lin"],
    [tFab + 0.6, { x: 1400, y: 360, z: 1.9 }],
    [tMicro + 0.2, { x: 1180, y: 400, z: 1.45 }],
    [tCe, { x: 1100, y: 430, z: 1.35 }, "lin"],
    [B2 - 0.3, { x: 800, y: 540, z: 1.12 }, "hold"],
    [tComme, { x: 770, y: 532, z: 1.2 }, "lin"],
    [B3 - 0.2, { x: 745, y: 525, z: 1.26 }, "lin"],
    [B3 + 0.6, { x: 740, y: 690, z: 1.85 }],
    [C0, { x: 740, y: 706, z: 2.05 }, "lin"],
    [E3, { x: 740, y: 560, z: 1.3 }, "hold"],
    [tOeuf, { x: 740, y: 650, z: 1.85 }],
    [E4 - 0.2, { x: 740, y: 656, z: 1.98 }, "lin"],
    [tJamais2, { x: 760, y: 600, z: 1.5 }],
    [tEtinc - 0.2, { x: 740, y: 660, z: 1.9 }],
    [Z0, { x: 740, y: 664, z: 2.02 }, "lin"],
  ]);

  // --- le fond : le mur carrelé de la cuisine, dans la pénombre ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#2c6b6c",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-tiles", 0.35),
  });
  lueur(900, 500, 1500, 900, "#9fe0d8", { layer: "board", a: 0.3 });
  // --- la coque du four, coupée : la tranche est beige hachurée ---
  P({
    pts: rrect(130, 140, 1660, 820, 44),
    fill: "#f6e7c8",
    stock: "fine",
    lift: 14,
    jmp: 0.15,
    extra: dots("p-hach", 1),
    over: (w, h) =>
      `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" rx="36" fill="none" stroke="#f3e8d2" stroke-width="20"/>`,
  });
  for (const dx of [260, 1500])
    P({ pts: rrect(dx, 950, 110, 26, 8, 2), fill: "#3d3a36", lift: 3, jmp: 0.2 });
  // la chambre de cuisson : des parois en métal
  P({
    pts: rrect(210, 220, 1070, 650, 18),
    fill: "#dfe7ea",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0.15,
    over: (w, h) =>
      `<path d="M0 0L90 70H${w - 90}L${w} 0M0 ${h}L90 ${h - 110}H${w - 90}L${w} ${h}M90 70V${h - 110}M${w - 90} 70V${h - 110}" stroke="#93a3ab" stroke-width="5" fill="none"/><rect x="90" y="70" width="${w - 180}" height="${h - 180}" fill="#c4d0d5"/>` +
      Array.from(
        { length: 6 },
        (_, i) =>
          `<circle cx="${130 + i * 28}" cy="${h * 0.3}" r="6" fill="#93a3ab" opacity=".6"/><circle cx="${130 + i * 28}" cy="${h * 0.3 + 28}" r="6" fill="#93a3ab" opacity=".6"/>`,
      ).join(""),
  });
  lueur(740, 420, 560, 330, "#fff3c4", { a: 0.6 });
  P({
    pts: rrect(1150, 252, 90, 76, 10),
    fill: "#e9d9b0",
    stock: "kraft",
    lift: 3,
    jmp: 0.15,
    over: (w, h) =>
      `<circle cx="12" cy="12" r="5" fill="#93a3ab"/><circle cx="${w - 12}" cy="${h - 12}" r="5" fill="#93a3ab"/>`,
  });
  P({ pts: rrect(300, 300, 60, 44, 12), fill: "#fff3c4", stock: "fine", lift: 3, jmp: 0.15 });
  lueur(330, 330, 230, 200, "#fff3a8", {
    a: 0.8,
    flow: true,
    anim: (t) => ({ a: 0.85 + 0.15 * Math.sin(t * 7) }),
  });
  // le plateau tournant et ses galets
  P({ pts: rrect(700, 836, 80, 30, 8, 2), fill: "#8f989f", lift: 2, jmp: 0.15 });
  for (const dx of [-250, 250])
    P({
      pts: oval(PZ[0] + dx, 838, 15, 15, 12),
      smooth: true,
      fill: "#fbf6ea",
      lift: 2,
      jmp: 0.15,
    });
  P({
    pts: oval(PZ[0], 826, 380, 30, 26),
    smooth: true,
    fill: "#bfe3ee",
    alpha: 0.8,
    lift: 3,
    jmp: 0.15,
  });
  // la pizza (elle tourne ; elle tressaille quand une onde la « tape »)
  pizzaFace(PZ[0], PZ[1], {
    s: 1.6,
    tourne: (t) => 1.1 * t,
    show: (t) => t < 100,
    anim: (t) => {
      let k = 0;
      for (const h of hits) k += wob(t, h, 6, 9);
      return { sy: 1 - 0.14 * k, sx: 1 + 0.07 * k, y: 4 * k };
    },
  });

  // --- le compartiment technique, à droite ---
  P({
    pts: rrect(1318, 220, 400, 650, 16),
    fill: "#34464d",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0.15,
    extra: dots("p-pois", 0.25),
  });
  // le transformateur et ses fils (le jaune = l'électricité)
  P({
    pts: rrect(1400, 706, 240, 130, 14),
    fill: "#6c7a80",
    stock: "sugar",
    lift: 5,
    jmp: 0.2,
    over: (w, h) =>
      Array.from(
        { length: 6 },
        (_, i) =>
          `<rect x="${30 + i * 32}" y="18" width="18" height="${h - 36}" rx="8" fill="#c9773a"/>`,
      ).join(""),
  });
  for (const d of [-1, 1]) {
    const cl = curve(
      [
        [MX + d * 34, MY + 96],
        [MX + d * 70, MY + 170],
        [MX + d * 50, 712],
      ],
      8,
    );
    P({ pts: strip(cl, 11), fill: "#ffe14d", stock: "sugar", lift: 3, jmp: 0.2 });
    // l'électricité qui monte
    P({
      pts: oval(0, 0, 13, 13, 10),
      smooth: true,
      fill: "#fff6b0",
      lift: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > tMagn - 0.4,
      anim: (t) => {
        const [x, y] = along(cl, 1 - ((t * 1.6 + (d > 0 ? 0.5 : 0)) % 1));
        return { x, y };
      },
    });
  }
  // le guide d'onde : le conduit qui mène les ondes dans la chambre
  P({
    pts: rrect(1262, 246, 380, 84, 16),
    fill: "#eef3f5",
    stock: "fine",
    lift: 6,
    jmp: 0.2,
    over: (w, h) =>
      `<rect x="12" y="12" width="${w - 24}" height="${h - 24}" rx="8" fill="#9fb0b8"/>`,
  });
  {
    const box = clipbox(1244, 258, 386, 60);
    P({
      into: box,
      pts: ondePts(1100, 288, 900, 17, 62, 10),
      fill: ROSE,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tFab + 0.1,
      anim: (t) => ({ x: -((t * 190) % 62) }),
    });
  }
  // le magnétron : l'antenne, les aimants, les ailettes, le bloc de cuivre
  group(
    {
      pivot: [MX, MY],
      flow: true,
      anim: (t) => {
        const on = t > tMagn - 0.4 ? 1 : 0;
        return {
          s: 1 + 0.03 * wob(t, tOuvre + 0.45, 3, 5) + on * 0.012 * Math.sin(t * 40),
          r: on * 0.5 * Math.sin(t * 33),
        };
      },
    },
    () => {
      P({
        pts: rrect(MX - 20, MY - 190, 40, 90, 14),
        fill: "#e9b8e6",
        stock: "sugar",
        lift: 4,
        jmp: 0.2,
      });
      P({
        pts: oval(MX, MY - 196, 30, 26, 16),
        smooth: true,
        fill: ROSE,
        stock: "sugar",
        lift: 5,
        jmp: 0.2,
      });
      for (let i = 0; i < 7; i++)
        P({
          pts: rrect(MX - 150, MY - 78 + i * 26, 300, 13, 6, 2),
          fill: i % 2 ? "#aebac0" : "#c3cdd2",
          lift: 3,
          jmp: 0.2,
        });
      P({
        pts: rrect(MX - 82, MY - 92, 164, 184, 26),
        fill: "#c9773a",
        stock: "sugar",
        lift: 7,
        jmp: 0.2,
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="46" fill="#8a4a1e"/>` +
          Array.from(
            { length: 8 },
            (_, i) =>
              `<circle cx="${f1(w / 2 + 46 * Math.cos((i / 8) * TAU))}" cy="${f1(h / 2 + 46 * Math.sin((i / 8) * TAU))}" r="13" fill="#5a2d10"/>`,
          ).join("") +
          `<circle cx="${w / 2}" cy="${h / 2}" r="15" fill="#ffd23f"/>`,
      });
      for (const dy of [-112, 92])
        P({
          pts: rrect(MX - 100, MY + dy, 200, 26, 12),
          fill: "#3d3a36",
          stock: "sugar",
          lift: 6,
          jmp: 0.2,
        });
      P({ pts: rrect(MX - 46, MY + 118, 92, 34, 8), fill: "#6c7a80", lift: 4, jmp: 0.2 });
    },
  );
  lueur(MX, MY - 196, 120, 110, "#ff7af5", {
    a: 0.9,
    flow: true,
    show: (t) => t > tFab - 0.2,
    anim: (t) => ({ a: 0.6 + 0.4 * Math.sin(t * 16), s: 1 + 0.1 * Math.sin(t * 16) }),
  });
  // le capot qui cache tout ça (avec le tableau de bord) : il s'envole
  group(
    {
      pivot: [1518, 545],
      flow: true,
      show: (t) => t < tOuvre + 0.8,
      anim: (t) => {
        const u = EASES.in(lin(t, tOuvre, tOuvre + 0.6)),
          pre = E(t, tOuvre - 0.3, tOuvre) * (1 - lin(t, tOuvre, tOuvre + 0.1));
        return {
          x: 760 * u - 14 * pre,
          y: -260 * u,
          r: 26 * u - 2 * pre,
          lift: 50 * E(t, tOuvre - 0.2, tOuvre + 0.2),
        };
      },
    },
    () => {
      P({
        pts: rrect(1318, 220, 400, 650, 16),
        fill: "#f3e8d2",
        stock: "fine",
        lift: 8,
        jmp: 0.2,
        over: (w, h) =>
          Array.from(
            { length: 9 },
            (_, i) =>
              `<rect x="${60 + i * 32}" y="${h - 70}" width="14" height="36" rx="6" fill="#b9ad94"/>`,
          ).join(""),
      });
      P({
        pts: rrect(1440, 270, 160, 76, 12),
        fill: "#16241f",
        lift: 1,
        jmp: 0.2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="#7dffb0">0:30</text>`,
      });
      P({
        pts: oval(1520, 470, 56, 56, 22),
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 5,
        jmp: 0.2,
        over: (w, h) =>
          `<rect x="${w / 2 - 6}" y="10" width="12" height="32" rx="6" fill="#fff6e0"/>`,
      });
      P({ pts: rrect(1446, 580, 148, 48, 14), fill: "#3a9d6e", stock: "sugar", lift: 4, jmp: 0.2 });
      for (let i = 0; i < 3; i++)
        P({
          pts: oval(1468 + i * 52, 680, 16, 16, 12),
          smooth: true,
          fill: ["#f2b134", "#2f6f8f", "#d9486e"][i],
          lift: 3,
          jmp: 0.2,
        });
    },
  );

  // --- les ondes dans la chambre ---
  const BCOL = [
    "#e4572e",
    "#f2b134",
    "#2f6f8f",
    "#3a9d6e",
    "#d9486e",
    "#f7f0dc",
    "#8ecae6",
    "#f28a2e",
  ];
  for (const k of PK) {
    paquet({
      len: 170,
      amp: 26,
      lambda: 56,
      w: 12,
      show: (t) => t > k.t0 && !enBalles(t),
      anim: (t) => pos(k, t),
    });
    P({
      pts: oval(0, 0, 30, 30, 18),
      smooth: true,
      fill: BCOL[k.i],
      stock: "sugar",
      lift: 8,
      jmp: 0,
      flow: true,
      pivot: [0, 0],
      show: enBalles,
      over: (w, h) => `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="8" fill="#fff" opacity=".7"/>`,
      anim: (t) => {
        const p = pos(k, t);
        return { x: p.x, y: p.y, s: 1 + 0.25 * Math.max(0, wob(t, tBalles - 0.12, 4, 7)) };
      },
    });
  }
  // un petit éclat à chaque rebond sur une paroi (pendant « elles rebondissent »)
  for (const k of PK.slice(0, 5)) {
    let prev = pos(k, B2).r;
    for (let f = Math.round(B2 * 30); f < Math.round((tBalles - 0.2) * 30); f++) {
      const t = f / 30,
        p = pos(k, t);
      if (Math.abs(p.r - prev) > 1) {
        P({
          pts: starPts(p.x, p.y, 34, 14, 6, 0.3),
          fill: "#fff2a8",
          lift: 2,
          jmp: 0,
          rim: false,
          flow: true,
          show: (tt) => tt >= t - 0.02 && tt < t + 0.16,
          anim: (tt) => ({ s: 0.6 + 3 * (tt - t), r: 60 * (tt - t) }),
        });
        prev = p.r;
      }
    }
  }
  // « elles tapent sur ma pizza ? » : des ondes plongent sur la pizza
  hits.forEach((h, i) => {
    const x = PZ[0] + [-190, 150, -40, 80][i];
    paquet({
      len: 150,
      amp: 24,
      lambda: 50,
      w: 12,
      show: (t) => t > h - 0.35 && t < h + 0.02,
      anim: (t) => ({
        x: x + (i % 2 ? 60 : -60) * (h - t) * 3,
        y: PZ[1] - 60 - 900 * (h - t),
        r: 90 + (i % 2 ? -12 : 12),
      }),
    });
    P({
      pts: starPts(x, PZ[1] - 40, 70, 30, 8, 0.2),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t >= h && t < h + 0.2,
      anim: (t) => ({ s: 0.5 + 3.5 * (t - h), r: 80 * (t - h) }),
    });
  });
  letters("?", 1090, 520, {
    size: 130,
    tin: tChauffer + 0.1,
    jmp: 0,
    shift: 4,
    anim: (t) => ({ r: 6 * Math.sin(t * 5) }),
  }).forEach((p) => {
    const sh = p.show;
    p.show = (t) => t < 100;
  });

  // --- les interdits (fin) : l'œuf entier, puis le métal ---
  // l'œuf tremble, se fissure… on l'arrête à temps
  group(
    {
      pivot: [PZ[0], 812],
      flow: true,
      show: (t) => t > E3 - 0.5 && t < tJamais2 - 0.15,
      anim: (t) => {
        const k = E(t, E3, tEntier);
        return {
          r: 5 * k * Math.sin(t * 52),
          s: 1 + 0.12 * k + 0.05 * k * Math.sin(t * 31),
          y: -6 * Math.abs(Math.sin(t * 26)) * k,
        };
      },
    },
    () => {
      P({
        pts: blob(PZ[0], 730, 74, 96, 22, 0, 0),
        smooth: true,
        fill: "#fbf1dc",
        stock: "fine",
        lift: 7,
        jmp: 0.4,
        over: (w, h) =>
          `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="14" ry="22" fill="#fff" opacity=".8"/>`,
      });
      P({
        pts: strip(
          [
            [PZ[0] - 40, 716],
            [PZ[0] - 14, 742],
            [PZ[0] + 8, 712],
            [PZ[0] + 34, 744],
          ],
          6,
        ),
        fill: INK,
        lift: 0,
        rim: false,
        jmp: 0.4,
        show: (t) => t > tOeuf + 0.1,
      });
    },
  );
  interdit(PZ[0], 728, 150, { tin: tEntier + 0.25, tout: tJamais2 - 0.15, to: [0, -90, 20] });
  // la fourchette sur une assiette, et ses étincelles
  group(
    {
      pivot: PZ,
      flow: true,
      show: (t) => t > tJamais2,
      anim: (t) => ({
        y: -12 * Math.max(0, wob(t, tJamais2 + 0.13, 3, 6)),
        r: t > tEtinc - 0.3 ? 1.2 * Math.sin(t * 60) : 0,
      }),
    },
    () => {
      P({
        pts: oval(PZ[0], 810, 240, 34, 24),
        smooth: true,
        fill: "#e9eef2",
        stock: "fine",
        lift: 4,
        jmp: 0.3,
        tin: tJamais2,
      });
      const fk = {
        fill: "#8f9ba3",
        stock: "sugar",
        lift: 6,
        jmp: 0.3,
        tin: tJamais2 + 0.13,
        snd: false,
      };
      P({ ...fk, pts: rrect(PZ[0] - 10, 780, 250, 20, 10, 3) });
      P({ ...fk, pts: rrect(PZ[0] - 110, 762, 110, 56, 18, 3) });
      for (let i = 0; i < 4; i++) P({ ...fk, pts: rrect(PZ[0] - 210, 764 + i * 14, 110, 9, 4, 2) });
    },
  );
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < 3; i++) {
      const x0 = PZ[0] - 210,
        y0 = 770 + i * 14,
        a = -2.2 - i * 0.5 + k * 0.35,
        L = 190 + 70 * rnd(k * 3 + i);
      P({
        pts: eclairPts(x0, y0, x0 + Math.cos(a) * L, y0 + Math.sin(a) * L, {
          w: 30,
          seed: k * 5 + i,
        }).pts,
        fill: "#ffe14d",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        show: (t, st) => t > tEtinc - 0.3 && st % 3 === k,
      });
    }
  lueur(PZ[0] - 220, 760, 220, 180, "#fff6b0", {
    a: 0.9,
    flow: true,
    show: (t) => t > tEtinc - 0.3,
    anim: (t) => ({ a: 0.4 + 0.6 * Math.abs(Math.sin(t * 23)) }),
  });
  interdit(PZ[0] - 60, 740, 170, { tin: tEtinc + 0.45 });

  // --- les étiquettes ---
  label(110, 70, "le magnétron", { tin: tMagn - 0.15, tout: tElle + 0.3 });
  label(110, 70, "les micro-ondes", { tin: tMicro - 0.1, tout: tCe - 0.1 });
  label(110, 70, "elles rebondissent sur le métal", {
    tin: tRebond + 0.2,
    tout: tComme - 0.1,
    fs: 50,
  });
  label(110, 70, "jamais d'œuf entier !", { tin: tOeuf, tout: E4 - 0.1 });
  label(110, 70, "jamais de métal !", { tin: tMetal2 - 0.1, tout: Z0 - 0.2 });
}

// Décor F : la famille des ondes. Les micro-ondes sont des cousines de la lumière… mais invisibles.
{
  const S = set("F", [
    ["board", 0.94],
    ["world", 1],
  ]);
  const F0 = cue("b-1", "Ce") - 0.12,
    tCous = cue("b-1", "cousines"),
    tLum = cue("b-1", "lumière"),
    tInv = cue("b-1", "invisibles"),
    F1 = cue("b-2") - 0.3;
  S.cam = camKeys([
    [F0, { x: 900, y: 540, z: 1.04 }],
    [tInv, { x: 960, y: 545, z: 1.1 }, "lin"],
    [tInv + 0.5, { x: 960, y: 560, z: 1.3 }],
    [F1, { x: 962, y: 562, z: 1.36 }, "lin"],
  ]);
  sfx(tCous, "pop", 0.4);
  sfx(tLum, "chime", 0.3);
  sfx(tInv, "souffle", 0.3);
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#1d2b52",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.18),
  });
  lueur(960, 420, 1300, 600, "#5f7fe0", { layer: "board", a: 0.45 });
  // trois zones : la radio (grandes ondes), les micro-ondes, la lumière (toutes petites ondes)
  const Z = [
    { x: 70, w: 560, lam: 270, amp: 96, fill: "#3fc1b0", v: 150, th: 16, tin: tCous - 0.25 },
    { x: 680, w: 560, lam: 104, amp: 74, fill: ROSE, v: 150, th: 15, tin: F0 + 0.25 },
    { x: 1290, w: 560, lam: 30, amp: 30, fill: "#ffd23f", v: 150, th: 9, tin: tLum - 0.2 },
  ];
  const WY = 330;
  Z.forEach((z, zi) => {
    const box = clipbox(z.x, WY - 170, z.w, 340);
    const rows =
      zi === 2 ? ["#e4372e", "#f28a2e", "#f6d23a", "#3a9d6e", "#2f6fd3", "#8a4ad6"] : [z.fill];
    rows.forEach((c, ri) =>
      P({
        into: box,
        pts: ondePts(
          z.x - z.lam * 2,
          WY + (ri - (rows.length - 1) / 2) * 44,
          z.w + z.lam * 4,
          z.amp * (zi === 2 ? 0.55 : 1),
          z.lam,
          z.th,
          ri * 0.8,
        ),
        fill: c,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        flow: true,
        show: (t) => t > z.tin,
        anim: (t) => ({
          x: (t * z.v) % z.lam,
          a: zi === 1 ? 1 - 0.72 * E(t, tInv - 0.1, tInv + 0.5) : 1,
        }),
      }),
    );
    // la carte de chaque cousine
    const cx = z.x + z.w / 2,
      cy = 760,
      g = { tin: z.tin, from: [0, 90, zi % 2 ? 8 : -8], jmp: 0.3, snd: false };
    P({
      ...g,
      snd: "pop",
      pts: rect(cx - 220, cy - 170, 440, 350, zi * 7 + 3, 5),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 9,
      rot: [-3, 2, -2][zi],
      extra: dots("p-grid", 0.4),
    });
    tapeG(cx - 65, cy - 192, [-4, 3, -2][zi], g);
    if (zi === 0) {
      // le poste de radio
      P({
        ...g,
        pts: rrect(cx - 150, cy - 70, 300, 180, 26),
        fill: "#c97b4a",
        stock: "kraft",
        lift: 5,
      });
      P({
        ...g,
        pts: oval(cx - 66, cy + 20, 62, 62, 22),
        smooth: true,
        fill: "#5a3a26",
        lift: 2,
        extra: dots("p-mesh", 1),
      });
      P({
        ...g,
        pts: rrect(cx + 20, cy - 40, 110, 50, 8),
        fill: "#fbf3e2",
        lift: 2,
        over: (w, h) =>
          `<path d="M12 ${h / 2}h${w - 24}" stroke="${INK}" stroke-width="3"/><rect x="${w * 0.6}" y="8" width="6" height="${h - 16}" fill="#d9342b"/>`,
      });
      for (const d of [0, 1])
        P({
          ...g,
          pts: oval(cx + 48 + d * 56, cy + 60, 20, 20, 14),
          smooth: true,
          fill: "#f2b134",
          lift: 4,
        });
      P({
        ...g,
        pts: strip(
          [
            [cx + 110, cy - 68],
            [cx + 170, cy - 150],
          ],
          8,
        ),
        fill: "#8f989f",
        lift: 3,
      });
      P({
        ...g,
        pts: oval(cx + 172, cy - 154, 10, 10, 10),
        smooth: true,
        fill: "#d9342b",
        lift: 4,
      });
    } else if (zi === 1) {
      // le four à micro-ondes
      P({
        ...g,
        pts: rrect(cx - 160, cy - 80, 320, 200, 20),
        fill: "#f3e8d2",
        stock: "fine",
        lift: 5,
      });
      P({
        ...g,
        pts: rrect(cx - 136, cy - 56, 200, 152, 12),
        fill: "#2e3438",
        lift: 2,
        over: (w, h) =>
          `<rect x="12" y="12" width="${w - 24}" height="${h - 24}" rx="6" fill="#5c4a3c"/><ellipse cx="${w / 2}" cy="${h * 0.7}" rx="54" ry="12" fill="#f6d466"/>`,
      });
      P({ ...g, pts: oval(cx + 112, cy + 10, 24, 24, 14), smooth: true, fill: "#e4572e", lift: 4 });
      P({ ...g, pts: rrect(cx + 84, cy - 56, 56, 28, 6), fill: "#16241f", lift: 1 });
    } else {
      // l'ampoule allumée
      lueur(cx, cy - 10, 230, 210, "#fff2a8", {
        tin: z.tin,
        a: 0.9,
        blend: "normal",
        flow: true,
        anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 6) }),
      });
      P({
        ...g,
        pts: rrect(cx - 30, cy + 62, 60, 56, 10),
        fill: "#8f989f",
        stock: "sugar",
        lift: 4,
        over: (w, h) =>
          `<path d="M0 ${h * 0.35}h${w}M0 ${h * 0.65}h${w}" stroke="#5f6b70" stroke-width="5"/>`,
      });
      P({
        ...g,
        pts: blob(cx, cy - 20, 86, 96, 24, 0, 0),
        smooth: true,
        fill: "#ffe14d",
        stock: "sugar",
        lift: 6,
        over: (w, h) =>
          `<ellipse cx="${w * 0.34}" cy="${h * 0.3}" rx="14" ry="22" fill="#fff" opacity=".85"/><path d="M${w * 0.4} ${h * 0.82}l${w * 0.05} -${h * 0.3}l${w * 0.05} ${h * 0.12}l${w * 0.05} -${h * 0.12}l${w * 0.05} ${h * 0.3}" stroke="#c9731a" stroke-width="5" fill="none"/>`,
      });
    }
  });
  // « invisibles » : un œil barré se pose sur la carte des micro-ondes
  {
    const ex = 960,
      ey = 330,
      g = { tin: tInv + 0.05, from: [0, -70, -14], jmp: 0, snd: false };
    P({
      ...g,
      snd: "pop",
      pts: [
        [ex - 120, ey],
        [ex - 50, ey - 56],
        [ex + 50, ey - 56],
        [ex + 120, ey],
        [ex + 50, ey + 56],
        [ex - 50, ey + 56],
      ],
      smooth: true,
      fill: "#fbf8f0",
      stock: "fine",
      lift: 9,
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h / 2}" r="36" fill="#2f6f8f"/><circle cx="${w / 2}" cy="${h / 2}" r="17" fill="${INK}"/><circle cx="${w / 2 - 11}" cy="${h / 2 - 12}" r="7" fill="#fff"/>`,
    });
    P({
      ...g,
      pts: strip(
        [
          [ex - 110, ey + 74],
          [ex + 110, ey - 74],
        ],
        22,
      ),
      fill: "#d9342b",
      stock: "sugar",
      lift: 12,
    });
  }
  label(560, 44, "des cousines de la lumière", { tin: tCous + 0.1, tout: tInv - 0.25 });
  label(640, 44, "… mais invisibles !", { tin: tInv, tout: F1 - 0.15 });
}

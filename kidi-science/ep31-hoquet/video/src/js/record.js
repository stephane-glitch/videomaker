/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor F : la page d'album du record. Le portrait de Charles Osborne, le calendrier qui défile, le compteur de « hic ».
{
  const S = set("F", [
    ["board", 0.9],
    ["page", 0.96],
    ["world", 1],
    ["front", 1.12, 3],
  ]);
  const F0 = T("f"),
    tLong = cue("f-1", "longtemps"),
    tQuelq = cue("f-2", "quelques"),
    tMais = cue("f-2", "Mais"),
    tAmer = cue("f-2", "Américain"),
    tCharles = cue("f-2", "Charles"),
    tHoq = cue("f-2", "hoquet"),
    tPend = cue("f-2", "pendant"),
    tSoix = cue("f-2", "soixante"),
    tZ = cue("f-3", "Soixante"),
    tPauvre = cue("f-3", "pauvre"),
    tDe = cue("f-4", "De"),
    tA = cue("f-4", "à"),
    tQV = cue("f-4", "quatre-vingt-dix"),
    tEnv = cue("f-4", "environ"),
    tMill = cue("f-4", "millions"),
    tCest = cue("f-4", "C'est"),
    tRec = cue("f-4", "record"),
    tMoi = cue("f-5", "Moi"),
    tHicF = cue("f-5", "Hic"),
    tOnze = cue("f-5", "Onze"),
    FEND = scn("f").end;
  const tPhoto = tAmer - 0.25,
    tCal = tDe - 0.3,
    tCount = tEnv - 0.3,
    yearT = [tA - 0.1, tQV + 0.75],
    countT = [tEnv + 0.45, tMill + 0.45];
  // les « hic » de Charles
  const HO = [tHoq + 0.1, tPend + 0.35, tSoix + 1.3, tZ + 0.3, tZ + 1.15, tPauvre + 0.8];
  for (let t = yearT[0]; t < yearT[1]; t += 0.42) HO.push(t);
  HO.push(tEnv + 0.2, tMill - 0.3, tCest - 0.2, tRec + 0.9);
  HO.slice(0, 6).forEach((h, i) => sfx(h - 0.04, "hic-max", i < 2 ? 0.3 : 0.2));
  S.jump = jumpAt([
    [tSoix, 0.6],
    [tRec, 0.5],
    [tHicF, 0.9],
  ]);
  sfx(tHicF - 0.05, "hic-zoe", 0.5);
  sfx(yearT[0], "compteur", 0.3);
  sfx(countT[0], "compteur", 0.4);
  sfx(countT[1], "chime", 0.35);
  const win = (t, a, b) => t > a && t < b;
  S.ones = (t) =>
    win(t, tPhoto - 0.05, tPhoto + 0.6) ||
    win(t, tCal - 0.05, tCal + 0.6) ||
    win(t, tCount - 0.05, tCount + 0.6) ||
    win(t, yearT[0], yearT[1] + 0.2) ||
    win(t, countT[0], countT[1] + 0.2) ||
    win(t, tRec - 0.2, tRec + 0.5) ||
    win(t, tOnze - 0.1, tOnze + 0.4) ||
    HO.some((h) => win(t, h - 0.08, h + 0.35));
  S.cam = camKeys([
    [F0, { x: 1300, y: 380, z: 1.5 }],
    [tQuelq, { x: 1340, y: 350, z: 1.62 }, "lin"],
    [tMais, { x: 1350, y: 345, z: 1.66 }, "lin"],
    [tAmer + 0.25, { x: 520, y: 500, z: 1.3 }],
    [tHoq, { x: 500, y: 490, z: 1.36 }, "lin"],
    [tSoix - 0.3, { x: 470, y: 470, z: 1.5 }, "lin"],
    [tSoix + 0.15, { x: 960, y: 540, z: 1.0 }, "out"],
    [tZ, { x: 960, y: 540, z: 1.04 }, "lin"],
    [tZ + 0.8, { x: 450, y: 440, z: 1.7 }],
    [tDe - 0.6, { x: 445, y: 440, z: 1.78 }, "lin"],
    [tDe + 0.2, { x: 930, y: 450, z: 1.12 }],
    [tEnv - 0.4, { x: 940, y: 455, z: 1.16 }, "lin"],
    [tEnv + 0.4, { x: 1370, y: 720, z: 1.42 }],
    [tCest - 0.2, { x: 1375, y: 715, z: 1.48 }, "lin"],
    [tRec - 0.05, { x: 960, y: 540, z: 1.0 }],
    [tMoi - 0.2, { x: 960, y: 545, z: 1.04 }, "lin"],
    [tMoi + 0.6, { x: 920, y: 800, z: 1.6 }],
    [tHicF - 0.1, { x: 920, y: 800, z: 1.66 }, "lin"],
    [tHicF + 0.3, { x: 930, y: 760, z: 1.4 }, "out"],
    [FEND, { x: 930, y: 760, z: 1.46 }, "lin"],
  ]);
  // tombe d'en haut, rebondit, puis reste
  const drop = (t, t0, d = -1000) => {
    if (t < t0) return { o: 0 };
    const u = lin(t, t0, t0 + 0.3);
    return { y: d * (1 - u) * (1 - u), r: 5 * wob(t, t0 + 0.28, 3.4, 5), lift: 40 * (1 - u) };
  };
  // --- le bureau et la page d'album ---
  board("board", "#6b4a35");
  P({
    layer: "page",
    pts: rect(40, 26, 1840, 1030, 3, 6),
    fill: "#efe3c8",
    stock: "sugar",
    lift: 8,
    res: 1.25,
    jmp: 0.2,
  });
  // des coupures de journal collées en fond
  [
    [760, 60, 300, 150, -3],
    [100, 880, 420, 140, 2],
    [1250, 860, 300, 170, -2],
  ].forEach(([x, y, w, h, rot], i) =>
    P({
      layer: "page",
      pts: rect(x, y, w, h, i, 4),
      fill: "#e4dcc8",
      lift: 2,
      rot,
      jmp: 0.2,
      extra: newsprint,
    }),
  );
  for (const [x, y, r] of [
    [900, 250, 40],
    [1700, 900, 30],
    [640, 960, 26],
  ])
    P({
      layer: "page",
      pts: starPts(x, y, r, r * 0.45, 5, x),
      fill: "#d9482f",
      lift: 2,
      jmp: 0.3,
      rot: 12,
    });
  // --- la fiche du minuteur (« quelques minutes ») ---
  const MX = 1370,
    MY = 330;
  group({ pivot: [MX, 150], anim: (t) => ({ r: 2 }) }, () => {
    P({ pts: rect(1170, 130, 400, 400, 4, 4), fill: "#fdf6d8", lift: 6, jmp: 0.4 });
    P({
      pts: oval(MX, MY, 150, 150, 36),
      smooth: true,
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 5,
      jmp: 0.4,
    });
    P({
      pts: oval(MX, MY, 126, 126, 36),
      smooth: true,
      fill: "#fbf8f0",
      lift: 2,
      jmp: 0.4,
      over: (w, h) =>
        Array.from(
          { length: 12 },
          (_, i) =>
            `<rect x="${w / 2 - 3}" y="8" width="6" height="${i % 3 ? 12 : 24}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
        ).join(""),
    });
    // la part rouge : cinq minutes
    const pts = [[MX, MY]];
    for (let i = 0; i <= 8; i++) {
      const a = ((i * 30) / 8 - 90) * (Math.PI / 180);
      pts.push([MX + Math.cos(a) * 112, MY + Math.sin(a) * 112]);
    }
    P({
      pts,
      fill: "#e4572e",
      lift: 2,
      jmp: 0.4,
      tin: tQuelq - 0.1,
      from: [0, 0, -30],
      snd: "pop",
      pivot: [MX, MY],
    });
    P({
      pts: rect(MX - 5, MY - 112, 10, 120),
      fill: INK,
      lift: 4,
      jmp: 0.4,
      pivot: [MX, MY],
      flow: true,
      anim: (t) => ({ r: 30 * E(t, tQuelq - 0.1, tQuelq + 0.7) + 4 * wob(t, tQuelq + 0.7, 5, 6) }),
    });
    P({ pts: oval(MX, MY, 13, 13, 12), smooth: true, fill: "#d9482f", lift: 5, jmp: 0.4 });
    tape(1305, 112, -3);
  });
  // --- le portrait de Charles Osborne ---
  const HX = 430;
  const hatHop = (t) => {
    let y = 0,
      r = 0;
    for (const h of HO) {
      const k = (t - h) * 30;
      if (k >= -2 && k < 0) y = 6;
      else if (k >= 0 && k < 9) {
        y = -64 * Math.sin((Math.PI * k) / 9);
        r = 9 * Math.sin((Math.PI * k) / 9) * (HO.indexOf(h) % 2 ? 1 : -1);
      } else if (k >= 9 && k < 20) y = 7 * wob(t, h + 0.3, 6, 9);
    }
    return { y, r };
  };
  const bodyHop = (t) => {
    for (const h of HO) {
      const k = (t - h) * 30;
      if (k >= -2 && k < 0) return { y: 4, sy: 0.98 };
      if (k >= 0 && k < 7) return { y: -16 * Math.sin((Math.PI * k) / 7) };
    }
    return null;
  };
  const old = (t) => t > lerp(yearT[0], yearT[1], 0.55);
  const sad = (t) => E(t, tPauvre - 0.1, tPauvre + 0.3) * (1 - E(t, tDe - 0.3, tDe + 0.2));
  const hicNow = (t) => HO.some((h) => t >= h && t < h + 0.22);
  group({ pivot: [HX, 480], anim: (t) => drop(t, tPhoto) }, () => {
    P({ pts: rect(150, 130, 560, 700, 3, 4), fill: "#5a3a26", stock: "kraft", lift: 12, jmp: 0.3 });
    P({
      pts: rect(196, 176, 468, 524, 5, 2),
      fill: "#d8c3a0",
      stock: "sugar",
      lift: 0,
      jmp: 0.3,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.45}" rx="${w * 0.42}" ry="${h * 0.42}" fill="#e9d9b8" opacity=".8"/>`,
    });
    group({ pivot: [HX, 700], anim: (t) => bodyHop(t) }, () => {
      const q = { jmp: 0 };
      // le costume, la chemise, le nœud papillon
      P({
        ...q,
        pts: [
          [226, 700],
          [250, 610],
          [340, 560],
          [520, 560],
          [610, 610],
          [634, 700],
        ],
        fill: "#3b3a45",
        stock: "sugar",
        lift: 3,
      });
      P({
        ...q,
        pts: [
          [380, 560],
          [480, 560],
          [430, 660],
        ],
        fill: "#fbf8f0",
        lift: 1,
      });
      P({
        ...q,
        pts: [
          [380, 558],
          [430, 578],
          [480, 558],
          [480, 606],
          [430, 588],
          [380, 606],
        ],
        fill: "#d9482f",
        lift: 2,
      });
      P({ ...q, pts: rect(400, 510, 60, 70, 2, 1), fill: "#dba87e", lift: 1 });
      // la tête
      P({
        ...q,
        pts: oval(HX, 430, 108, 126, 30),
        smooth: true,
        fill: "#e8b98f",
        stock: "sugar",
        lift: 3,
      });
      for (const ex of [318, 542])
        P({ ...q, pts: oval(ex, 440, 20, 30, 12), smooth: true, fill: "#dba87e", lift: 1 });
      // les favoris : bruns, puis blancs
      for (const ex of [330, 530])
        for (const [fill, when] of [
          ["#5a3a26", (t) => !old(t)],
          ["#f3efe6", old],
        ])
          P({
            ...q,
            pts: blob(ex, 400, 22, 44, 9, ex, 0.15),
            smooth: true,
            fill,
            lift: 1,
            show: when,
          });
      // les yeux, les sourcils, le nez
      for (const [ex, dir] of [
        [390, -1],
        [470, 1],
      ]) {
        P({
          ...q,
          pts: oval(ex, 425, 10, 12, 10),
          smooth: true,
          fill: INK,
          lift: 1,
          anim: (t) => ({ sy: hicNow(t) ? 1.5 : (t + 0.4) % 2.6 < 0.12 ? 0.12 : 1 }),
        });
        P({
          ...q,
          pts: rect(ex - 24, 392, 48, 10, ex, 1),
          fill: "#5a3a26",
          lift: 1,
          anim: (t) => ({ r: dir * (18 * sad(t) - (hicNow(t) ? 12 : 0)), y: hicNow(t) ? -10 : 0 }),
        });
      }
      P({
        ...q,
        pts: [
          [HX - 6, 430],
          [HX + 20, 478],
          [HX - 8, 480],
        ],
        fill: "#dba87e",
        lift: 1,
      });
      // la bouche, qui fait « hic »
      P({
        ...q,
        pts: oval(HX, 528, 16, 18, 10),
        smooth: true,
        fill: "#8a2f2a",
        lift: 1,
        show: hicNow,
      });
      // la moustache : deux moitiés, brunes puis blanches, qui retombent quand il est triste
      for (const dir of [-1, 1])
        for (const [fill, when] of [
          ["#5a3a26", (t) => !old(t)],
          ["#f3efe6", old],
        ])
          P({
            ...q,
            pts: strip(
              curve(
                [
                  [HX, 498],
                  [HX + dir * 44, 486],
                  [HX + dir * 84, 506],
                  [HX + dir * 100, 480],
                ],
                6,
              ),
              30,
              8,
            ),
            smooth: true,
            fill,
            lift: 2,
            pivot: [HX, 498],
            show: when,
            anim: (t) => ({ r: dir * (26 * sad(t) + (hicNow(t) ? -10 : 0)) }),
          });
      // la larme du « pauvre »
      P({
        ...q,
        pts: [
          [0, -16],
          [10, 4],
          [0, 14],
          [-10, 4],
        ],
        smooth: true,
        fill: "#8fd3ff",
        lift: 1,
        pivot: [0, 0],
        flow: true,
        anim: (t) => {
          const u = lin(t, tPauvre + 0.1, tPauvre + 1.2);
          return u <= 0 || u >= 1 ? { o: 0 } : { x: 372, y: 446 + 150 * u * u };
        },
      });
      // le chapeau, qui saute à chaque « hic »
      group({ pivot: [HX, 330], flow: true, anim: (t) => hatHop(t) }, () => {
        P({
          ...q,
          pts: [
            [346, 336],
            [356, 232],
            [400, 214],
            [460, 214],
            [504, 232],
            [514, 336],
          ],
          smooth: true,
          fill: "#7a4e30",
          stock: "kraft",
          lift: 3,
        });
        P({ ...q, pts: rect(350, 300, 160, 30, 2, 1), fill: "#d9482f", lift: 1 });
        P({ ...q, pts: rrect(282, 326, 296, 30, 15), fill: "#7a4e30", stock: "kraft", lift: 4 });
      });
    });
    // les coins de la photo
    for (const [cx, cy, r] of [
      [196, 176, 0],
      [664, 176, 90],
      [664, 700, 180],
      [196, 700, 270],
    ])
      P({
        pts: [
          [cx - 4, cy - 4],
          [cx + 64, cy - 4],
          [cx - 4, cy + 64],
        ],
        fill: "#2b2b2b",
        lift: 3,
        rot: r,
        pivot: [cx, cy],
        jmp: 0.3,
      });
    // la plaque avec son nom
    P({
      pts: rect(236, 728, 388, 76, 2, 2),
      fill: "#d4a640",
      stock: "sugar",
      lift: 4,
      jmp: 0.3,
      res: 2,
      tin: tCharles - 0.05,
      from: [0, 40, -6],
      snd: "pop",
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="42" fill="#3b2a10">Charles Osborne</text>`,
    });
  });
  sfx(tPhoto, "whoosh", 0.3);
  // --- « 68 ANS » ---
  burst(1310, 640, 330, {
    tin: tSoix - 0.02,
    tout: tDe - 0.45,
    fill: "#ffd84a",
    n: 16,
    to: [0, 0, 40],
  });
  letters("68 ANS", 1310 - lettersW("68 ANS", 150) / 2, 560, {
    size: 150,
    tin: tSoix,
    tout: tDe - 0.45,
    to: [200, -260, 30],
    dt: 0.04,
    shift: 2,
    seed: 3,
    snd: "pop",
    from: [0, -200, 30],
  });
  // --- le calendrier : les années défilent, les feuilles s'envolent ---
  const year = (t) => 1922 + 68 * ease(lin(t, yearT[0], yearT[1]));
  group({ pivot: [1370, 130], anim: (t) => drop(t, tCal) }, () => {
    P({ pts: rect(1130, 150, 480, 370, 2, 3), fill: "#fbf8f0", lift: 12, jmp: 0.3 });
    P({ pts: rect(1130, 130, 480, 96, 3, 2), fill: "#d9482f", stock: "sugar", lift: 3, jmp: 0.3 });
    for (let i = 0; i < 5; i++)
      P({ pts: rrect(1180 + i * 90, 100, 20, 64, 9), fill: "#a7afba", lift: 5, jmp: 0.3 });
    compteur(1166, 262, 4, year, { w: 96, h: 190, gap: 8, lift: 3, jmp: 0.3 });
  });
  sfx(tCal, "whoosh", 0.3);
  // les feuilles arrachées
  for (let i = 0; i < 9; i++)
    P({
      pts: rect(1250, 280, 240, 180, i, 4),
      fill: i % 2 ? "#fbf8f0" : "#f3ead2",
      lift: 16,
      flow: true,
      jmp: 0,
      anim: (t) => {
        const a = lerp(yearT[0], yearT[1], i / 9),
          u = lin(t, a, a + 0.7);
        if (u <= 0 || u >= 1) return { o: 0 };
        return {
          x: (i % 2 ? 1 : -1) * 420 * u + 120 * Math.sin(u * 5 + i),
          y: 760 * u * u - 160 * u,
          r: (i % 2 ? 1 : -1) * 240 * u,
          s: 1 - 0.3 * u,
          lift: 30,
        };
      },
    });
  // --- le compteur de « hic » ---
  const hics = (t) => 430e6 * EASES.out(lin(t, countT[0], countT[1]));
  group({ pivot: [1370, 700], anim: (t) => drop(t, tCount) }, () => {
    P({ pts: rrect(1000, 596, 760, 210, 30), fill: "#2b2b2b", stock: "sugar", lift: 12, jmp: 0.3 });
    for (const sx of [1026, 1734]) brass(sx, 622, "world", 10);
    for (const sx of [1026, 1734]) brass(sx, 780, "world", 10);
    compteur(1036, 636, 9, hics, {
      w: 66,
      h: 130,
      gap: 6,
      sep: 22,
      lift: 2,
      jmp: 0.3,
      fill: "#f7f0dc",
    });
  });
  sfx(tCount, "whoosh", 0.3);
  // --- la cocarde du record ---
  group(
    {
      pivot: [880, 500],
      anim: (t) => {
        if (t < tRec - 0.17) return { o: 0 };
        const u = lin(t, tRec - 0.17, tRec);
        return {
          s: 2.6 - 1.6 * EASES.in(u) + 0.12 * wob(t, tRec, 4, 6),
          r: -24 * (1 - u) + 4 * wob(t, tRec, 3, 4),
          lift: 70 * (1 - u),
        };
      },
    },
    () => {
      for (const [dx, rot] of [
        [-50, 12],
        [50, -12],
      ])
        P({
          pts: [
            [880 + dx - 40, 560],
            [880 + dx + 40, 560],
            [880 + dx + 40, 790],
            [880 + dx, 750],
            [880 + dx - 40, 790],
          ],
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 6,
          rot,
          pivot: [880 + dx, 560],
          jmp: 0.4,
        });
      P({
        pts: starPts(880, 500, 150, 124, 18, 0),
        fill: "#d9482f",
        stock: "sugar",
        lift: 9,
        jmp: 0.4,
      });
      P({ pts: oval(880, 500, 104, 104, 30), smooth: true, fill: "#fdf6d8", lift: 3, jmp: 0.4 });
      P({
        pts: starPts(880, 494, 74, 32, 5, -0.31),
        fill: "#f2b134",
        stock: "sugar",
        lift: 3,
        jmp: 0.4,
      });
    },
  );
  sfx(tRec, "pop", 0.5);
  // --- le compteur de Zoé : dix… onze ---
  group(
    {
      pivot: [920, 1000],
      anim: (t) => {
        if (t < tMoi) return { o: 0 };
        const u = lin(t, tMoi, tMoi + 0.25);
        return {
          y: 300 * (1 - u) * (1 - u),
          r: -3 + 6 * wob(t, tMoi + 0.24, 3.4, 5) + 5 * wob(t, tOnze, 4, 5),
          sy: 1 + 0.08 * wob(t, tOnze, 5, 7),
        };
      },
    },
    () => {
      P({ pts: rect(730, 690, 380, 250, 6, 4), fill: "#fdf6d8", lift: 14, jmp: 0.6 });
      P({
        pts: rect(760, 716, 130, 190, 2, 2),
        fill: "#fdf6d8",
        lift: 0,
        jmp: 0.6,
        res: 2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#d9486e">Zoé</text>`,
      });
      compteur(900, 726, 2, (t) => (t < tOnze ? 10 : 11), {
        w: 86,
        h: 170,
        gap: 8,
        lift: 4,
        jmp: 0.6,
        fill: "#2f6f8f",
        ink: "#fff6e0",
      });
      tapeG(860, 672, 3, { jmp: 0.6 });
    },
  );
  sfx(tMoi, "whoosh", 0.25);
  sfx(tOnze, "tic", 0.4);
  // devant, flou : un stylo et un trombone
  P({
    layer: "front",
    pts: rrect(-120, 960, 760, 64, 30),
    fill: "#2f3a54",
    lift: 14,
    rot: -8,
    jmp: 0.4,
    over: (w, h) => `<rect x="${w - 150}" y="0" width="150" height="${h}" fill="#d4a640"/>`,
  });
  P({
    layer: "front",
    pts: rrect(1700, -40, 120, 300, 56),
    fill: "#a7afba",
    lift: 12,
    rot: 18,
    jmp: 0.4,
  });
  // --- étiquettes ---
  label(1020, 840, "quelques minutes", { tin: tQuelq, tout: tMais + 0.2, fs: 56 });
  label(1010, 900, "430 millions de « hic »", { tin: tMill, tout: tCest - 0.1, fs: 54, rot: 2 });
  label(1130, 880, "le record du monde", {
    tin: tRec + 0.08,
    tout: tMoi - 0.1,
    fs: 60,
    fill: "#fff3a0",
  });
  hicWord(tHicF, 1180, 170, 0, 130);
}

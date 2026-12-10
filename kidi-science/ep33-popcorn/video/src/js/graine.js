/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le grain de maïs en coupe, sur un tableau vert. On l'ouvre (la coque, l'amidon, la goutte d'eau),
// puis on le chauffe : la goutte devient vapeur, la pression monte comme dans une cocotte-minute.
{
  const S = set("B", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2.6],
  ]);
  const B0 = T("b"),
    tRegarde = cue("b-1", "Regarde"),
    tCoque = cue("b-1", "coque"),
    tDure = cue("b-1", "dure"),
    tMilieu = cue("b-1", "milieu"),
    tMinus = cue("b-1", "minuscule"),
    tGoutte = cue("b-1", "goutte"),
    tEau = cue("b-2", "l'eau"),
    tSec = cue("b-2", "sec"),
    tCachee = cue("b-3", "cachée"),
    tAmidon = cue("b-3", "l'amidon"),
    C0 = T("c"),
    tChauffe = cue("c-1", "chauffe"),
    tCent = cue("c-1", "cent"),
    tVapeur = cue("c-1", "vapeur"),
    tPlace = cue("c-2", "place"),
    tMille = cue("c-3", "Mille"),
    tCoque3 = cue("c-3", "coque"),
    tDouble = cue("c-3", "double"),
    tP1 = cue("c-3", "pousse"),
    tP2 = cue("c-3", "pousse", 1),
    tP3 = cue("c-3", "pousse", 2),
    tCocotte = cue("c-4", "cocotte"),
    tPois = cue("c-5", "pois"),
    tPression = cue("c-5", "pression"),
    tGrimpe = cue("c-5", "grimpe"),
    tQuatre = cue("c-5", "quatre"),
    CEND = scn("c").end;
  const CX = 880,
    CY = 545,
    SC = 6;
  const tSteam = tVapeur - 0.3;
  const pushes = [tP1, tP2, tP3];
  S.jump = jumpAt(pushes.map((a, i) => [a, 0.25 + i * 0.1]));
  S.ones = (t) =>
    (t > tRegarde - 0.05 && t < tRegarde + 0.8) ||
    (t > tDure - 0.2 && t < tDure + 0.8) ||
    pushes.some((a) => t > a - 0.1 && t < a + 0.4);
  sfx(tRegarde, "whoosh", 0.3);
  sfx(tDure, "tic", 0.5);
  sfx(tDure + 0.38, "tic", 0.5);
  sfx(tChauffe - 0.3, "gresille", 0.3);
  sfx(tSteam, "souffle", 0.35);
  pushes.forEach((a) => sfx(a, "pop", 0.4));
  sfx(tCocotte - 0.2, "sifflet", 0.3);
  sfx(tGrimpe, "sifflet", 0.22);
  S.cam = camKeys([
    [B0, { x: 900, y: 540, z: 1.08 }],
    [tRegarde, { x: 900, y: 540, z: 1.14 }, "lin"],
    [tCoque - 0.5, { x: 890, y: 540, z: 1.1 }],
    [tCoque + 0.2, { x: 700, y: 360, z: 1.7 }],
    [tMilieu - 0.5, { x: 705, y: 365, z: 1.76 }, "lin"],
    [tMilieu + 0.3, { x: CX, y: CY + 10, z: 2.3 }],
    [tSec, { x: CX, y: CY + 10, z: 2.45 }, "lin"],
    [tCachee, { x: CX, y: CY, z: 1.3 }],
    [C0, { x: CX, y: CY, z: 1.36 }, "lin"],
    [tChauffe, { x: 1010, y: 560, z: 1.0 }],
    [tVapeur - 0.6, { x: 1010, y: 555, z: 1.04 }, "lin"],
    [tVapeur, { x: CX, y: CY, z: 1.55 }],
    [tMille - 0.3, { x: CX, y: CY, z: 1.62 }, "lin"],
    [tMille + 0.6, { x: 940, y: 540, z: 1.0 }],
    [tCoque3, { x: 940, y: 540, z: 1.03 }, "lin"],
    [tDouble, { x: 900, y: 500, z: 1.25 }],
    [tP3 + 0.3, { x: 900, y: 510, z: 1.32 }, "lin"],
    [tCocotte, { x: 700, y: 520, z: 1.12 }],
    [tPression - 0.3, { x: 690, y: 520, z: 1.16 }, "lin"],
    [tPression + 0.4, { x: 640, y: 470, z: 1.28 }],
    [tQuatre - 0.2, { x: 636, y: 468, z: 1.34 }, "lin"],
    [tQuatre + 0.7, { x: 940, y: 540, z: 1.0 }],
    [CEND, { x: 930, y: 545, z: 1.06 }, "lin"],
  ]);
  // --- le tableau vert et ses traces de craie ---
  board("board", "#2f5a4a", "sugar");
  [
    [300, 200, 380, 120, 3],
    [1500, 820, 420, 140, 8],
    [1300, 150, 300, 90, 12],
  ].forEach(([x, y, rx, ry, seed]) =>
    P({
      layer: "board",
      pts: blob(x, y, rx, ry, 12, seed, 0.2),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.06,
      lift: 0,
      res: 1,
      jmp: 0,
    }),
  );
  P({
    layer: "board",
    pts: rect(-200, 1010, 2400, 60, 2, 3),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 8,
    res: 1,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rrect(1500, 986, 130, 26, 10),
    fill: "#fbf8f0",
    lift: 3,
    jmp: 0.4,
    rot: -3,
  });
  // --- le feu sous le grain ---
  flammes(CX, CY + 470, 520, 150, { n: 5, show: (t) => t > tChauffe - 0.25, jmp: 0.2 });
  // --- le grain : tout le grain bouge ensemble quand la vapeur pousse ---
  const bump = (t) => {
    let b = 0;
    pushes.forEach((a, i) => (b += (0.04 + i * 0.015) * wob(t, a, 4, 5)));
    return b + (t > tSteam ? 0.008 * Math.sin(t * 9) * lin(t, tSteam, tP3) : 0);
  };
  const soft = (t) => lin(t, tPression, CEND - 1);
  group({ pivot: [CX, CY], anim: (t) => ({ sx: 1 + bump(t), sy: 1 - bump(t) * 0.5 }) }, () => {
    // la coque
    P({
      pts: maisPts(CX, CY, SC),
      smooth: true,
      fill: "#d9912a",
      stock: "kraft",
      lift: 12,
      jmp: 0.3,
    });
    // l'amidon : dur (blanc), puis de plus en plus mou (jaune pâle) quand ça chauffe
    for (const hot of [false, true])
      P({
        pts: maisPts(CX, CY + 4, SC * 0.84),
        smooth: true,
        fill: hot ? "#fbe7a8" : "#fdf6e0",
        stock: "sugar",
        lift: hot ? 0 : 3,
        jmp: 0.3,
        extra: dots("p-alv", hot ? 0.25 : 0.55),
        flow: true,
        pivot: [CX, CY],
        anim: hot
          ? (t) => ({ a: soft(t) })
          : (t) => ({ s: 1 + 0.035 * wob(t, tAmidon, 3, 3.5) + 0.02 * wob(t, tCachee, 3, 4) }),
        show: hot ? (t) => t > tPression : undefined,
      });
    // la goutte d'eau, avec ses deux yeux
    group(
      {
        pivot: [CX, CY + 30],
        anim: (t) => {
          if (t < tGoutte - 0.1 || t > tSteam + 0.1) return { o: 0 };
          const u = lin(t, tGoutte - 0.1, tGoutte + 0.1);
          return {
            s:
              u *
              (1 + 0.3 * wob(t, tGoutte + 0.1, 4, 6)) *
              (1 + 0.5 * lin(t, tSteam - 0.4, tSteam + 0.1)),
            y: -26 * Math.max(0, wob(t, tEau, 3, 4)) - 20 * Math.max(0, wob(t, tSec, 3, 4)),
            r: 8 * wob(t, tEau, 3, 3) + 6 * Math.sin(t * 30) * lin(t, tCent, tSteam),
          };
        },
      },
      () => {
        P({
          pts: [
            [CX, CY - 44],
            [CX + 34, CY + 6],
            [CX + 28, CY + 40],
            [CX, CY + 54],
            [CX - 28, CY + 40],
            [CX - 34, CY + 6],
          ],
          smooth: true,
          fill: "#5fb0e0",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({
          pts: oval(CX - 10, CY - 6, 7, 10, 10),
          smooth: true,
          fill: "#ffffff",
          alpha: 0.7,
          lift: 0,
          jmp: 0,
        });
        for (const dx of [-11, 11])
          P({
            pts: oval(CX + dx, CY + 18, 5, 6, 8),
            smooth: true,
            fill: INK,
            lift: 0,
            jmp: 0,
            anim: (t) => ({ sy: (t + 0.7) % 2.2 < 0.12 ? 0.15 : 1 }),
          });
        P({
          pts: strip(
            curve(
              [
                [CX - 8, CY + 32],
                [CX, CY + 37],
                [CX + 8, CY + 32],
              ],
              4,
            ),
            4,
          ),
          fill: INK,
          lift: 0,
          jmp: 0,
        });
      },
    );
    // la vapeur : des petits nuages qui filent et rebondissent dans le grain, de plus en plus vite
    const phase = (t) => {
      const u = Math.max(0, t - tSteam),
        k = lin(t, tSteam, tP3);
      return 2.4 * u + 2.2 * u * k;
    };
    for (let j = 0; j < 8; j++) {
      const A = 150 + (j % 3) * 30,
        Bv = 190 + (j % 4) * 22,
        w1 = 1 + (j % 3) * 0.37,
        w2 = 1.3 + (j % 4) * 0.29;
      group(
        {
          pivot: [0, 0],
          flow: true,
          anim: (t) => {
            if (t < tSteam) return { o: 0 };
            const p = phase(t),
              grow = EASES.out(lin(t, tSteam, tSteam + 0.5));
            return {
              x: CX + grow * A * Math.sin(p * w1 + j * 1.7),
              y: CY + 10 + grow * Bv * Math.sin(p * w2 + j * 2.9),
              s: 0.5 + 0.5 * grow,
              r: 10 * Math.sin(p * 2 + j),
            };
          },
        },
        () => {
          P({
            pts: blob(0, 0, 40, 30, 9, j * 3 + 2, 0.2),
            smooth: true,
            fill: j % 2 ? "#e8f4ff" : "#ffffff",
            stock: "sugar",
            lift: 4,
            pivot: [0, 0],
            jmp: 0,
          });
          for (const dx of [-10, 10])
            P({
              pts: oval(dx, 2, 4, 5, 8),
              smooth: true,
              fill: INK,
              lift: 0,
              pivot: [0, 0],
              jmp: 0,
            });
        },
      );
    }
    // les chocs contre la coque quand la vapeur pousse
    pushes.forEach((a, i) =>
      [
        [-300, -40],
        [300, 30],
        [-120, -300],
      ].forEach(([dx, dy], k) =>
        P({
          pts: starPts(CX + dx, CY + dy, 60, 26, 7, i + k),
          fill: "#fff3a0",
          lift: 6,
          jmp: 0,
          flow: true,
          show: (t) => t >= a && t < a + 0.2 && (k + i) % 3 !== 2,
          anim: (t) => ({ s: 0.6 + 3 * (t - a) }),
        }),
      ),
    );
    // le devant du grain : il s'écarte pour montrer l'intérieur
    P({
      pts: maisPts(CX, CY, SC * 1.005),
      smooth: true,
      fill: "#f2b134",
      stock: "sugar",
      lift: 16,
      res: 1.25,
      jmp: 0.3,
      flow: true,
      pivot: [CX + 420, CY - 300],
      over: (w, h) =>
        `<ellipse cx="${w * 0.34}" cy="${h * 0.28}" rx="${w * 0.13}" ry="${h * 0.09}" fill="#ffe9a0" opacity=".9" transform="rotate(-24 ${w * 0.34} ${h * 0.28})"/><path d="M${w * 0.34} ${h * 0.86}Q${w / 2} ${h * 1.02} ${w * 0.66} ${h * 0.86}Q${w / 2} ${h * 0.76} ${w * 0.34} ${h * 0.86}Z" fill="#fdf3d0"/>`,
      anim: (t) => {
        const u = EASES.in(lin(t, tRegarde, tRegarde + 0.7));
        return u >= 1
          ? { o: 0 }
          : {
              r: 100 * u,
              x: 700 * u,
              y: -200 * u,
              lift: 60 * Math.sin(Math.PI * Math.min(1, u * 1.4)),
            };
      },
    });
    // le cadenas : la coque est « fermée à double tour »
    group(
      {
        pivot: [CX + 250, CY - 250],
        anim: (t) => ({
          r:
            14 * wob(t, tDouble, 3, 3) +
            10 * (wob(t, tP1, 5, 5) + wob(t, tP2, 5, 5) + wob(t, tP3, 5, 5)),
        }),
      },
      () => {
        const g = {
          tin: tDouble - 0.05,
          tout: tCocotte - 0.3,
          to: [200, -200, 40],
          from: [0, -160, 30],
          jmp: 0.4,
        };
        P({
          ...g,
          snd: false,
          pts: strip(
            curve(
              [
                [CX + 214, CY - 250],
                [CX + 214, CY - 320],
                [CX + 250, CY - 346],
                [CX + 286, CY - 320],
                [CX + 286, CY - 250],
              ],
              6,
            ),
            18,
          ),
          fill: "#a7afba",
          lift: 18,
        });
        P({
          ...g,
          snd: "pop",
          pts: rrect(CX + 190, CY - 262, 120, 100, 16),
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 20,
        });
        P({
          ...g,
          snd: false,
          pts: oval(CX + 250, CY - 218, 13, 13, 12),
          smooth: true,
          fill: "#fdf6d8",
          lift: 1,
        });
      },
    );
  });
  // le volume que voudrait la vapeur : un grand cercle en pointillés qui gonfle, puis que la coque rappelle à l'ordre
  P({
    pts: oval(CX, CY, 400, 400, 40),
    fill: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    pivot: [CX, CY],
    res: 1,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 12}" fill="#e8f4ff" fill-opacity=".14" stroke="#e8f4ff" stroke-width="12" stroke-dasharray="46 30" stroke-linecap="round"/>`,
    anim: (t) => {
      if (t < tMille - 0.1 || t > tCoque3 + 0.5) return { o: 0 };
      const u = EASES.out(lin(t, tMille - 0.1, tMille + 1.6)),
        v = EASES.in(lin(t, tCoque3 - 0.1, tCoque3 + 0.4));
      return { s: (0.7 + 1.6 * u) * (1 - 0.72 * v), r: (t - tMille) * 12 };
    },
  });
  // le marteau qui toque sur la coque : elle est très dure
  group(
    {
      pivot: [330, 150],
      anim: (t) => {
        if (t < tCoque - 0.1 || t > tMilieu - 0.2) return { o: 0 };
        let r = -85;
        for (const h of [tDure, tDure + 0.38]) {
          const k = (t - h) * 30;
          if (k >= -4 && k < 0) r = lerp(-85, -55, (k + 4) / 4);
          else if (k >= 0 && k < 2) r = -55;
          else if (k >= 2 && k < 7) r = lerp(-55, -85, (k - 2) / 5);
        }
        return { r, x: -420 * (1 - EASES.out(lin(t, tCoque - 0.1, tCoque + 0.25))) };
      },
    },
    () => {
      P({ pts: rect(317, 150, 26, 250, 2, 2), fill: "#b98a55", stock: "kraft", lift: 16, jmp: 0 });
      P({ pts: rrect(265, 380, 130, 74, 12), fill: "#6b7380", stock: "sugar", lift: 18, jmp: 0 });
    },
  );
  // la loupe sur la goutte minuscule
  group(
    {
      pivot: [CX, CY + 10],
      anim: (t) => {
        if (t < tMinus - 0.15 || t > tCachee - 0.1) return { o: 0 };
        const u = EASES.out(lin(t, tMinus - 0.15, tMinus + 0.2)),
          v = EASES.in(lin(t, tCachee - 0.5, tCachee - 0.1));
        return { x: 300 * (1 - u) + 400 * v, y: 200 * (1 - u) + 260 * v, r: 10 * (1 - u) };
      },
    },
    () => {
      P({
        pts: rect(CX + 86, CY + 96, 30, 150, 2, 2),
        fill: "#5a3a26",
        stock: "kraft",
        lift: 14,
        jmp: 0,
        rot: -42,
        pivot: [CX + 100, CY + 100],
      });
      P({
        pts: oval(CX, CY + 10, 132, 132, 30),
        fill: "none",
        lift: 14,
        shadow: true,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 12}" fill="#ffffff" fill-opacity=".12" stroke="#2b2b2b" stroke-width="20"/><path d="M${w * 0.28} ${h * 0.34}q${w * 0.1} -${h * 0.14} ${w * 0.26} -${h * 0.16}" stroke="#ffffff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`,
      });
    },
  );
  // --- le thermomètre (à droite) ---
  const temp = (t) =>
    kf(t, [
      [tChauffe - 0.2, 20],
      [tCent + 0.4, 100, "out"],
      [tP3, 140, "lin"],
      [CEND, 176, "lin"],
    ]);
  {
    const X = 1500,
      Yt = 210,
      H = 560;
    const g = { tin: tChauffe - 0.4, from: [520, 0, 8], jmp: 0.3 };
    group(
      { pivot: [X + 90, Yt], anim: (t) => ({ r: 2 + 4 * wob(t, tChauffe - 0.1, 2.4, 3) }) },
      () => {
        P({
          ...g,
          snd: "whoosh",
          pts: rect(X - 40, Yt - 40, 300, H + 190, 3, 4),
          fill: "#fdf6d8",
          lift: 18,
        });
        P({ ...g, snd: false, pts: rrect(X + 30, Yt, 70, H + 20, 34), fill: "#e9e2d0", lift: 2 });
        P({
          ...g,
          snd: false,
          pts: oval(X + 65, Yt + H + 40, 62, 62, 24),
          smooth: true,
          fill: "#d9482f",
          stock: "sugar",
          lift: 3,
        });
        P({
          ...g,
          snd: false,
          pts: rect(X + 44, Yt + 10, 42, H, 1, 1),
          fill: "#d9482f",
          lift: 0,
          pivot: [X + 65, Yt + 10 + H],
          flow: true,
          anim: (t) => ({ sy: temp(t) / 200 }),
        });
        // les repères : 100 et 180 degrés
        P({
          ...g,
          snd: false,
          pts: rect(X + 100, Yt + 10, 150, H, 1, 1),
          fill: "none",
          lift: 0,
          res: 2,
          over: (w, h) =>
            [
              [100, INK],
              [180, "#d9482f"],
            ]
              .map(
                ([d, c]) =>
                  `<rect x="0" y="${h - (d / 200) * h - 4}" width="34" height="8" fill="${c}"/><text x="44" y="${h - (d / 200) * h + 14}" font-family="Fredoka" font-weight="700" font-size="40" fill="${c}">${d}°</text>`,
              )
              .join(""),
        });
        tapeG(X + 50, Yt - 58, -3, g);
      },
    );
  }
  // --- la fiche de la cocotte-minute (à gauche), avec son petit pois ---
  {
    const X = 70,
      Yc = 250;
    const g = {
      tin: tCocotte - 0.3,
      tout: tPression - 0.45,
      from: [0, -620, -10],
      to: [-560, 0, -30],
      jmp: 0.3,
    };
    group({ pivot: [X + 210, Yc], anim: (t) => ({ r: -3 + 5 * wob(t, tCocotte, 2.4, 3) }) }, () => {
      P({ ...g, snd: "whoosh", pts: rect(X, Yc, 420, 440, 3, 4), fill: "#fdf6d8", lift: 18 });
      P({
        ...g,
        snd: false,
        pts: rrect(X + 70, Yc + 190, 280, 170, 26),
        fill: "#a7afba",
        stock: "sugar",
        lift: 4,
      });
      P({
        ...g,
        snd: false,
        pts: rrect(X + 50, Yc + 160, 320, 44, 16),
        fill: "#6b7380",
        stock: "sugar",
        lift: 3,
      });
      for (const hx of [X + 26, X + 350])
        P({ ...g, snd: false, pts: rrect(hx, Yc + 210, 46, 26, 10), fill: "#2b2b2b", lift: 2 });
      P({ ...g, snd: false, pts: rect(X + 196, Yc + 126, 28, 40, 2, 1), fill: "#2b2b2b", lift: 2 });
      // la soupape qui tourne et la vapeur qui siffle
      P({
        ...g,
        snd: false,
        pts: rrect(X + 180, Yc + 104, 60, 26, 8),
        fill: "#d9482f",
        lift: 3,
        pivot: [X + 210, Yc + 117],
        anim: (t, st) => ({ sx: [1, 0.5, 0.2, 0.5][st % 4] }),
      });
      [0, 1, 2].forEach((k) =>
        P({
          ...g,
          snd: false,
          pts: blob(X + 210 + (k - 1) * 26, Yc + 60 - k * 12, 24 + k * 6, 18 + k * 4, 8, k, 0.2),
          smooth: true,
          fill: "#e8f4ff",
          lift: 2,
          show: (t, st) => Math.floor(st / 2) % 3 === k,
        }),
      );
      // le petit pois, pour comparer
      P({
        ...g,
        tin: tPois - 0.5,
        from: [-200, 0, -200],
        snd: "tic",
        pts: oval(X + 110, Yc + 396, 26, 26, 16),
        smooth: true,
        fill: "#74c05a",
        stock: "sugar",
        lift: 4,
        over: (w, h) =>
          `<circle cx="${w * 0.38}" cy="${h * 0.38}" r="6" fill="#fff" opacity=".6"/>`,
      });
      mais(X + 190, Yc + 392, { ...g, tin: tPois - 0.2, from: [0, -60, 20], snd: false, s: 0.4 });
      tapeG(X + 150, Yc - 18, 3, g);
    });
  }
  // --- le manomètre : la pression grimpe jusqu'à quatre pneus de voiture ---
  {
    const X = 70,
      Ym = 150,
      MX = X + 230,
      MY = Ym + 300,
      R = 190;
    const g = { tin: tPression - 0.3, from: [0, -620, 10], jmp: 0.3 };
    const ang = (t) =>
      kf(t, [
        [tPression, -90],
        [tGrimpe + 0.5, -40, "out"],
        [tGrimpe + 1.2, -34, "lin"],
        [tQuatre - 0.4, 20, "io"],
        [tQuatre + 0.4, 62, "out"],
        [CEND, 70, "lin"],
      ]);
    group({ pivot: [MX, Ym], anim: (t) => ({ r: 3 + 5 * wob(t, tPression, 2.4, 3) }) }, () => {
      P({ ...g, snd: "whoosh", pts: rect(X, Ym, 460, 420, 5, 4), fill: "#fdf6d8", lift: 18 });
      // le cadran : du vert au rouge
      const wedge = (a0, a1, r) => {
        const pts = [[MX, MY]];
        for (let i = 0; i <= 8; i++) {
          const a = ((a0 + ((a1 - a0) * i) / 8 - 90) * Math.PI) / 180;
          pts.push([MX + Math.cos(a) * r, MY + Math.sin(a) * r]);
        }
        return pts;
      };
      [
        [-90, -45, "#74c05a"],
        [-45, 0, "#f2b134"],
        [0, 45, "#ff8a1f"],
        [45, 90, "#d9482f"],
      ].forEach(([a0, a1, c]) =>
        P({ ...g, snd: false, pts: wedge(a0, a1, R), fill: c, stock: "sugar", lift: 2 }),
      );
      P({ ...g, snd: false, pts: wedge(-90, 90, R - 60), fill: "#fdf6d8", lift: 0 });
      // quatre petits pneus sur le cadran
      [-67, -22, 22, 67].forEach((a) => {
        const rad = ((a - 90) * Math.PI) / 180,
          px = MX + Math.cos(rad) * (R + 34),
          py = MY + Math.sin(rad) * (R + 34);
        P({
          ...g,
          snd: false,
          pts: oval(px, py, 24, 24, 14),
          smooth: true,
          fill: "#2b2b2b",
          lift: 2,
        });
        P({
          ...g,
          snd: false,
          pts: oval(px, py, 10, 10, 10),
          smooth: true,
          fill: "#c9cfe0",
          lift: 0,
        });
      });
      P({
        ...g,
        snd: false,
        pts: [
          [MX - 9, MY],
          [MX, MY - R + 18],
          [MX + 9, MY],
        ],
        fill: INK,
        lift: 5,
        pivot: [MX, MY],
        flow: true,
        anim: (t) => ({ r: ang(t) + (t > tQuatre ? 2 * Math.sin(t * 30) : 0) }),
      });
      P({
        ...g,
        snd: false,
        pts: oval(MX, MY, 20, 20, 14),
        smooth: true,
        fill: "#d9482f",
        lift: 6,
      });
      tapeG(X + 170, Ym - 18, -3, g);
    });
  }
  // devant, flou : une craie et un chiffon
  P({
    layer: "front",
    pts: blob(1900, 1080, 300, 150, 10, 3, 0.15),
    smooth: true,
    fill: "#e4572e",
    lift: 12,
    jmp: 0.3,
  });
  P({
    layer: "front",
    pts: rrect(-80, 1020, 420, 60, 28),
    fill: "#fbf8f0",
    lift: 12,
    jmp: 0.3,
    rot: -8,
  });
  // --- étiquettes ---
  label(1090, 190, "la coque : très dure !", { tin: tCoque, tout: tMilieu - 0.3, fs: 56, rot: 2 });
  label(1130, 800, "une goutte d'eau", {
    tin: tGoutte + 0.15,
    tout: tCachee - 0.25,
    fs: 58,
    fill: "#d8efff",
  });
  label(1170, 820, "l'amidon", { tin: tAmidon, tout: C0 + 0.2, fs: 64, rot: -3 });
  label(250, 850, "100 degrés : de la vapeur !", {
    tin: tVapeur - 0.2,
    tout: tMille - 0.2,
    fs: 54,
    fill: "#e8f4ff",
  });
  label(240, 860, "1 700 fois plus de place", {
    tin: tMille + 0.2,
    tout: tCoque3 - 0.3,
    fs: 56,
    rot: -2,
  });
  label(700, 900, "4 fois la pression d'un pneu de voiture", {
    tin: tQuatre + 0.1,
    tout: CEND - 0.05,
    fs: 48,
    rot: 2,
    fill: "#ffd9d0",
  });
}

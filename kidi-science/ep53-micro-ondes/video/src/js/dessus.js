/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : le four vu de dessus. Les coins chauds et les coins froids, le plateau qui tourne,
//           puis l'expérience de la tablette de chocolat (elle fond par taches, tous les 6 cm).
{
  const S = set(
    "D",
    [
      ["board", 0.94],
      ["world", 1],
    ],
    { res: 1.6 },
  );
  const D0 = T("d"),
    tPlateau = cue("d-1", "plateau"),
    tTourne = cue("d-1", "tourne"),
    D2 = cue("d-2"),
    tOndes = cue("d-2", "ondes"),
    tCoins = cue("d-2", "coins"),
    tChauds = cue("d-2", "chauds"),
    tEt = cue("d-2", "et"),
    tFroids = cue("d-2", "froids"),
    tEn = cue("d-2", "En"),
    tTournant = cue("d-2", "tournant"),
    tPasse = cue("d-2", "passe"),
    D2b = cue("d-2b"),
    tVoit = cue("d-2b", "voit"),
    D2c = cue("d-2c"),
    tAvec = cue("d-2c", "Avec"),
    tEnleve = cue("d-2c", "enlève"),
    tPose = cue("d-2c", "pose"),
    tChocolat = cue("d-2c", "chocolat"),
    tQuelques = cue("d-2c", "quelques"),
    tFond = cue("d-2c", "fond"),
    tTaches = cue("d-2c", "taches"),
    tEspacees = cue("d-2c", "espacées"),
    tSix = cue("d-2c", "six"),
    tEntre = cue("d-2c", "Entre"),
    tReste = cue("d-2c", "reste"),
    tDur = cue("d-2c", "dur"),
    V0 = cue("d-3") - 0.2;
  const CX = 960,
    CY = 540,
    PAS = 190, // 6 cm dans le four
    tArrive = tPose - 0.4; // la tablette tombe dans le four
  // la rotation du plateau : il tourne, s'arrête (on regarde les coins chauds), repart
  const ANG = [];
  {
    let a = 0;
    for (let k = 0; k <= (tEnleve + 1 - D0) * 60; k++) {
      const t = D0 + k / 60;
      ANG.push(a);
      a +=
        (46 * (1 - E(t, tOndes - 0.6, tOndes + 0.3) + E(t, tTournant - 0.2, tTournant + 0.7))) / 60;
    }
  }
  const ang = (t) => ANG[clamp(Math.round((t - D0) * 60), 0, ANG.length - 1)];
  const part = (t) => EASES.in(lin(t, tEnleve, tEnleve + 0.55)); // le plateau s'en va
  S.ones = (t) =>
    (t > tEnleve - 0.3 && t < tEnleve + 0.7) ||
    (t > tArrive - 0.1 && t < tArrive + 0.8) ||
    (t > tReste && t < V0);
  S.jump = jumpAt([[tArrive + 0.33, 0.6]]);
  sfx(D0 + 0.2, "vibreur", 0.18);
  sfx(tChauds - 0.3, "feu", 0.3);
  sfx(tFroids - 0.3, "glacons", 0.3);
  sfx(tTournant, "whoosh", 0.25);
  sfx(tVoit, "pop", 0.4);
  sfx(tEnleve, "whoosh", 0.35);
  sfx(tArrive + 0.3, "pop-gros", 0.35);
  sfx(tFond, "bulles", 0.3);
  sfx(tSix - 0.2, "tic", 0.5);
  sfx(tReste + 0.15, "tic", 0.7);
  sfx(tDur, "tic", 0.7);
  S.cam = camKeys([
    [D0, { x: CX, y: CY, z: 1.3 }],
    [D2, { x: CX, y: CY, z: 1.12 }, "out"],
    [tCoins, { x: CX, y: CY, z: 1.04 }, "lin"],
    [tEn, { x: CX, y: CY, z: 1.1 }, "lin"],
    [D2b - 0.2, { x: CX, y: CY, z: 1.2 }, "lin"],
    [D2b + 0.7, { x: CX + PAS, y: CY - PAS, z: 2.3 }],
    [D2c - 0.1, { x: CX + PAS, y: CY - PAS, z: 2.45 }, "lin"],
    [tAvec + 0.5, { x: CX, y: CY, z: 1.08 }],
    [tQuelques, { x: CX, y: CY, z: 1.14 }, "lin"],
    [tTaches, { x: CX, y: CY, z: 1.3 }, "lin"],
    [tEspacees + 0.5, { x: CX - PAS / 2, y: CY + 20, z: 2.3 }],
    [tEntre - 0.2, { x: CX - PAS / 2, y: CY + 24, z: 2.42 }, "lin"],
    [tEntre + 0.5, { x: CX - PAS / 2, y: CY - PAS / 2, z: 2.8 }],
    [V0, { x: CX - PAS / 2, y: CY - PAS / 2 - 4, z: 2.95 }, "lin"],
  ]);

  // --- le plan de travail autour, la coque du four, la sole en métal ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#b98752",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-planches", 1),
  });
  P({
    pts: rrect(250, -60, 1420, 1200, 60),
    fill: "#f6e7c8",
    stock: "fine",
    lift: 14,
    jmp: 0.1,
    extra: dots("p-hach", 1),
  });
  P({
    pts: rrect(340, 20, 1240, 1040, 30),
    fill: "#d3dde2",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0.1,
    over: (w, h) =>
      `<rect x="24" y="24" width="${w - 48}" height="${h - 48}" rx="18" fill="none" stroke="#a9b7be" stroke-width="6"/><circle cx="${w / 2}" cy="${h / 2}" r="${h * 0.44}" fill="none" stroke="#b9c6cc" stroke-width="10"/>`,
  });
  lueur(700, 300, 800, 620, "#ffffff", { a: 0.5 });
  // le plateau tournant (verre), son anneau à galets et la pizza : tout part quand on « enlève le plateau »
  group(
    {
      pivot: [CX, CY],
      flow: true,
      show: (t) => t < tEnleve + 0.6,
      anim: (t) => {
        const u = part(t),
          pre = E(t, tEnleve - 0.3, tEnleve) * (1 - lin(t, tEnleve, tEnleve + 0.12));
        return {
          x: 1700 * u - 30 * pre,
          y: -200 * u,
          s: 1 + 0.12 * E(t, tEnleve - 0.25, tEnleve + 0.2),
          lift: 60 * E(t, tEnleve - 0.25, tEnleve + 0.2),
        };
      },
    },
    () => {
      P({ pts: anneau(CX, CY, 300, 16), fill: "#f3f6f4", lift: 2, jmp: 0.1 });
      group({ pivot: [CX, CY], flow: true, anim: (t) => ({ r: ang(t) }) }, () => {
        P({
          pts: oval(CX, CY, 430, 430, 40),
          smooth: true,
          fill: "#bfe3ee",
          alpha: 0.7,
          lift: 4,
          jmp: 0.1,
          res: 1.2,
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="400" fill="none" stroke="#fff" stroke-width="8" opacity=".5"/>`,
        });
        pizzaDessus(CX, CY, 330, { cuite: (t) => 0.85 * E(t, tTournant + 0.6, tPasse + 2.2) });
      });
    },
  );
  // --- les coins chauds (rouges) et les coins froids (bleus) ---
  const dim = (t) =>
    1 - 0.55 * E(t, tEnleve, tEnleve + 0.5) - 0.45 * E(t, tArrive - 0.1, tArrive + 0.2); // ils s'effacent : en vrai, on ne les voit pas
  for (let j = -2; j <= 2; j++)
    for (let i = -2; i <= 2; i++) {
      const k = (j + 2) * 5 + i + 2,
        t0 = tCoins - 0.2 + 0.035 * ((k * 7) % 25);
      lueur(CX + i * PAS, CY + j * PAS, 96, 96, "#ff2a12", {
        a: 1,
        mid: 0.6,
        blend: "normal",
        flow: true,
        show: (t) => t > t0 && dim(t) > 0.02,
        anim: (t) => ({
          s: (0.9 + 0.1 * Math.sin(t * 6 + k)) * EASES.back(lin(t, t0, t0 + 0.25)),
          a: 0.9 * dim(t),
        }),
      });
    }
  for (let j = -2; j < 2; j++)
    for (let i = -2; i < 2; i++) {
      const k = (j + 2) * 4 + i + 2,
        t0 = tEt + 0.1 + 0.04 * ((k * 5) % 16);
      lueur(CX + (i + 0.5) * PAS, CY + (j + 0.5) * PAS, 70, 70, "#2f7dff", {
        a: 1,
        mid: 0.6,
        blend: "normal",
        flow: true,
        show: (t) => t > t0 && dim(t) > 0.02,
        anim: (t) => ({ s: EASES.back(lin(t, t0, t0 + 0.25)), a: 0.75 * dim(t) }),
      });
    }
  letters("?", CX + PAS + 70, CY - PAS - 150, {
    size: 110,
    tin: tVoit,
    tout: D2c + 0.3,
    to: [0, -60, 20],
    jmp: 0,
    shift: 3,
    anim: (t) => ({ r: 6 * Math.sin(t * 5) }),
  });

  // --- l'expérience : une tablette de chocolat, sans le plateau ---
  const BW = 700,
    BH = 510;
  group(
    {
      pivot: [CX, CY],
      flow: true,
      show: (t) => t > tArrive - 0.05,
      anim: (t) => {
        const u = EASES.in(lin(t, tArrive - 0.25, tArrive + 0.33));
        return {
          y: -900 * (1 - u),
          r: -8 * (1 - u),
          s: 1 + 0.25 * (1 - u),
          sy: 1 - 0.05 * wob(t, tArrive + 0.33, 5, 9),
          lift: 80 * (1 - u),
        };
      },
    },
    () => {
      P({
        pts: rrect(CX - BW / 2, CY - BH / 2, BW, BH, 26),
        fill: "#6b3a1f",
        stock: "sugar",
        lift: 9,
        jmp: 0.3,
        over: (w, h) => {
          let s = "";
          for (let j = 0; j < 3; j++)
            for (let i = 0; i < 4; i++) {
              const x = 20 + i * ((w - 40) / 4),
                y = 20 + j * ((h - 40) / 3),
                ww = (w - 40) / 4 - 12,
                hh = (h - 40) / 3 - 12;
              s += `<rect x="${f1(x + 6)}" y="${f1(y + 6)}" width="${f1(ww)}" height="${f1(hh)}" rx="14" fill="#7d4526"/><rect x="${f1(x + 16)}" y="${f1(y + 14)}" width="${f1(ww - 20)}" height="${f1(hh - 20)}" rx="10" fill="#8a4f2c"/><path d="M${f1(x + 26)} ${f1(y + 26)}h${f1(ww * 0.4)}" stroke="#b07a52" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
            }
          return s;
        },
      });
      // les taches fondues, juste au-dessus des coins chauds
      for (let j = -1; j <= 1; j++)
        for (let i = -1; i <= 1; i++) {
          const k = (j + 1) * 3 + i + 1,
            t0 = tFond - 0.25 + 0.09 * ((k * 4) % 9),
            x = CX + i * PAS,
            y = CY + j * PAS;
          P({
            pts: blob(x, y, 62, 56, 12, k * 3 + 1, 0.16),
            smooth: true,
            fill: "#3a1b0b",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            flow: true,
            show: (t) => t > t0,
            over: (w, h) =>
              `<ellipse cx="${w * 0.4}" cy="${h * 0.36}" rx="${w * 0.2}" ry="${h * 0.1}" fill="#fff" opacity=".35" transform="rotate(-20 ${w * 0.4} ${h * 0.36})"/><ellipse cx="${w * 0.62}" cy="${h * 0.62}" rx="${w * 0.07}" ry="${h * 0.05}" fill="#fff" opacity=".28"/>`,
            anim: (t) => ({
              s: EASES.out(lin(t, t0, t0 + 1.1)) * (1 + 0.03 * Math.sin(t * 5 + k)),
            }),
          });
        }
    },
  );
  // la règle : environ 6 cm entre deux taches
  {
    const rx = CX - PAS - 22,
      ry = CY + 74,
      g = {
        tin: tEspacees + 0.25,
        tout: tEntre + 0.25,
        from: [0, 90, 8],
        to: [0, 90, 8],
        jmp: 0,
        snd: false,
      };
    P({
      ...g,
      snd: "tic",
      pts: rect(rx, ry, PAS + 44, 62, 3, 2),
      fill: "#f6d23a",
      stock: "sugar",
      lift: 8,
      over: (w, h) =>
        Array.from(
          { length: 7 },
          (_, i) =>
            `<path d="M${f1(22 + (i * PAS) / 6)} 0v${i % 6 === 0 ? 26 : 16}" stroke="${INK}" stroke-width="4"/>`,
        ).join("") +
        `<text x="${w / 2}" y="${h - 9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK}">6 cm</text>`,
    });
  }
  // « il reste dur » : une cuillère en bois tape dessus… toc, toc
  group(
    {
      pivot: [CX - PAS / 2 + 420, CY - PAS / 2 - 330],
      flow: true,
      show: (t) => t > tEntre + 0.3,
      anim: (t) => {
        const tap = (t0) => Math.max(0, 1 - Math.abs(t - t0) / 0.13);
        return {
          r:
            16 -
            16 * Math.max(tap(tReste + 0.15), tap(tDur)) -
            30 * (1 - E(t, tEntre + 0.3, tEntre + 0.7)),
          x: 300 * (1 - E(t, tEntre + 0.3, tEntre + 0.7)),
        };
      },
    },
    () => {
      P({
        pts: strip(
          [
            [CX - PAS / 2 + 420, CY - PAS / 2 - 330],
            [CX - PAS / 2 + 60, CY - PAS / 2 - 50],
          ],
          30,
          22,
        ),
        fill: "#c79a5e",
        stock: "kraft",
        lift: 26,
        jmp: 0,
      });
      P({
        pts: oval(CX - PAS / 2 + 40, CY - PAS / 2 - 32, 46, 62, 16),
        smooth: true,
        fill: "#d3a86c",
        stock: "kraft",
        lift: 26,
        jmp: 0,
        rot: 52,
      });
    },
  );
  for (const t0 of [tReste + 0.15, tDur])
    P({
      pts: starPts(CX - PAS / 2 - 6, CY - PAS / 2 + 4, 56, 24, 8, 0.2),
      fill: "#fff2a8",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      show: (t) => t >= t0 && t < t0 + 0.18,
      anim: (t) => ({ s: 0.5 + 3 * (t - t0), r: 60 * (t - t0) }),
    });

  label(110, 70, "des coins très chauds…", { tin: tCoins - 0.1, tout: tEt - 0.1 });
  label(110, 70, "… et des coins presque froids", { tin: tEt + 0.2, tout: tEn - 0.1 });
  label(110, 70, "en tournant, tout chauffe", { tin: tTournant, tout: D2b - 0.2 });
  label(110, 70, "avec un adulte !", { tin: tAvec - 0.1, tout: tPose - 0.1 });
  label(110, 70, "le chocolat fond par taches", { tin: tFond - 0.05, tout: tEspacees - 0.1 });
  label(110, 70, "environ 6 cm entre deux taches", { tin: tSix - 0.3, tout: tEntre - 0.1, fs: 52 });
  label(110, 70, "entre les taches : dur !", { tin: tEntre + 0.4, tout: V0 - 0.15 });
}

// Décor V : la porte vue en coupe. La grille arrête les micro-ondes (trop grosses pour les trous) et laisse passer la lumière.
{
  const S = set("V", [
    ["board", 0.94],
    ["world", 1],
  ]);
  const V0 = cue("d-3") - 0.2,
    tSes = cue("d-3", "Ses"),
    tTrop = cue("d-3", "trop"),
    tMicro = cue("d-3", "micro"),
    tQui = cue("d-3", "qui"),
    tEnfermees = cue("d-3", "enfermées"),
    tMais = cue("d-3", "Mais"),
    tLumiere = cue("d-3", "lumière"),
    tFine = cue("d-3", "fine"),
    tPasse = cue("d-3", "passe"),
    tTu = cue("d-3", "tu"),
    tRegarder = cue("d-3", "regarder"),
    E0 = T("e");
  const GX = 960, // la grille
    PER = 60,
    TROU = 20;
  // les grosses ondes : elles arrivent, se cognent à la grille et repartent
  const BIG = [
    { y: 330, t0: tTrop - 1.05, v: 900 },
    { y: 640, t0: tMicro - 0.75, v: 840 },
    { y: 470, t0: tQui - 0.7, v: 880 },
  ];
  const bpos = (b, t) => {
    const d = (t - b.t0) * b.v,
      L = GX - 300 - -500; // de −500 jusqu'à la grille (le nez du paquet est 270 px devant son centre)
    const [x, s] = pingpong(-500 + d, -500, -500 + L);
    return { x, y: b.y, s };
  };
  const chocs = BIG.flatMap((b) =>
    [0, 1].map((k) => b.t0 + ((GX - 300 + 500) * (1 + 2 * k)) / b.v),
  ).filter((t) => t < E0);
  S.ones = (t) => chocs.some((c) => Math.abs(t - c) < 0.25);
  chocs.forEach((c) => sfx(c, "tic", 0.6));
  sfx(V0 + 0.2, "pop", 0.4);
  sfx(tLumiere, "chime", 0.3);
  sfx(tRegarder, "pop", 0.4);
  S.cam = camKeys([
    [V0, { x: GX, y: 540, z: 1.9 }],
    [tSes + 0.5, { x: 800, y: 540, z: 1.1 }],
    [tMais, { x: 830, y: 540, z: 1.16 }, "lin"],
    [tPasse + 0.3, { x: 1130, y: 525, z: 1.16 }],
    [E0, { x: 1200, y: 515, z: 1.28 }, "lin"],
  ]);
  // --- à gauche, l'intérieur du four ; à droite, la cuisine ---
  P({
    layer: "board",
    pts: rect(-700, -500, 1660, 2080),
    fill: "#5a4638",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  lueur(300, 330, 760, 560, "#ffd36a", {
    layer: "board",
    a: 0.75,
    flow: true,
    anim: (t) => ({ a: 0.9 + 0.1 * Math.sin(t * 7) }),
  });
  P({
    layer: "board",
    pts: rect(960, -500, 1660, 2080),
    fill: "#efd6a2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-raies", 1),
  });
  P({
    layer: "board",
    pts: rect(960, 620, 1660, 300),
    fill: "#58b0a8",
    stock: "fine",
    lift: 2,
    pad: 0,
    jmp: 0,
    extra: dots("p-tiles", 1),
  });
  P({
    layer: "board",
    pts: rect(960, 900, 1660, 60),
    fill: "#b98752",
    stock: "kraft",
    lift: 8,
    pad: 0,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rect(960, 956, 1660, 600),
    fill: "#7a9a88",
    stock: "sugar",
    lift: 4,
    pad: 0,
    jmp: 0,
  });
  // la lampe du four et la pizza qui tourne sur son plateau
  P({ pts: rrect(120, 150, 90, 60, 16), fill: "#fff3c4", stock: "fine", lift: 4, jmp: 0.2 });
  P({ pts: rect(-700, 930, 1600, 600), fill: "#463628", stock: "sugar", lift: 3, pad: 0, jmp: 0 });
  P({
    pts: oval(330, 932, 400, 30, 26),
    smooth: true,
    fill: "#bfe3ee",
    alpha: 0.8,
    lift: 3,
    jmp: 0.2,
  });
  pizzaFace(330, 910, { s: 1.7, tourne: (t) => 1.2 * t });
  // --- la porte en coupe : deux vitres, et entre elles la grille en métal percée de petits trous ---
  for (const y of [-500, 990])
    P({
      pts: rect(GX - 110, y, 220, 590, 2, 2),
      fill: "#2e3438",
      stock: "fine",
      lift: 10,
      jmp: 0.1,
    });
  for (const dx of [-84, 60])
    P({
      pts: rect(GX + dx, 84, 24, 912),
      fill: "#bfe3ee",
      alpha: 0.6,
      lift: 3,
      jmp: 0.1,
      over: (w, h) => `<rect x="4" width="5" height="${h}" fill="#fff" opacity=".6"/>`,
    });
  group(
    {
      pivot: [GX, 540],
      flow: true,
      anim: (t) => ({ x: chocs.reduce((a, c) => a + 9 * wob(t, c, 7, 9), 0) }),
    },
    () => {
      for (let y = 90; y < 990; y += PER)
        P({
          pts: rrect(GX - 18, y, 36, PER - TROU, 9, 2),
          fill: "#8f9ba3",
          stock: "sugar",
          lift: 6,
          jmp: 0.1,
        });
    },
  );
  // les micro-ondes : grosses, elles rebondissent
  BIG.forEach((b, i) => {
    paquet({
      len: 540,
      amp: 110,
      lambda: 270,
      w: 26,
      res: 1.2,
      show: (t) => t > b.t0,
      anim: (t) => {
        const p = bpos(b, t),
          hit = chocs.reduce((a, c) => a + wob(t, c, 5, 9), 0);
        return {
          x: p.x,
          y: p.y,
          sx: p.s * (1 - 0.16 * Math.abs(hit)),
          sy: 1 + 0.2 * Math.abs(hit),
        };
      },
    });
  });
  chocs.forEach((c, i) =>
    P({
      pts: starPts(GX - 40, BIG[Math.floor(i / 2) % 3].y, 80, 34, 8, 0.2),
      fill: "#fff2a8",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t >= c && t < c + 0.2,
      anim: (t) => ({ s: 0.5 + 3.5 * (t - c), r: 70 * (t - c) }),
    }),
  );
  // la lumière : toute fine, elle passe par les trous
  for (let k = 0; k < 7; k++) {
    const y = 90 + PER * (2 + k * 2) - TROU / 2,
      t0 = tLumiere - 0.3 + k * 0.13;
    paquet({
      len: 300,
      amp: 9,
      lambda: 24,
      w: 8,
      fill: "#ffe14d",
      lift: 2,
      show: (t) => t > t0,
      anim: (t) => ({ x: 220 + (((((t - t0) * 1000 + k * 330) % 2100) + 2100) % 2100), y }),
    });
  }
  // « tu peux regarder ta pizza tourner » : ce qu'on voit depuis la cuisine
  {
    const vx = 1500,
      vy = 400,
      g = { tin: tRegarder - 0.25, from: [0, -80, 12], jmp: 0, snd: false };
    P({
      ...g,
      pts: oval(vx, vy, 250, 250, 30),
      smooth: true,
      fill: "#4b3b30",
      stock: "sugar",
      lift: 10,
    });
    lueur(vx, vy - 20, 230, 200, "#ffc94d", { ...g, a: 0.9 });
    const box = clipbox(vx - 250, vy - 250, 500, 500, "world", true);
    pizzaFace(vx, vy + 90, {
      s: 1.15,
      tourne: (t) => 1.2 * t,
      into: box,
      show: (t) => t > tRegarder - 0.2,
    });
    P({
      ...g,
      pts: oval(vx, vy, 240, 240, 30),
      smooth: true,
      fill: "#1c2b30",
      alpha: 0.28,
      lift: 0,
      rim: false,
      extra: dots("p-mesh", 0.6),
    });
    P({ ...g, pts: anneau(vx, vy, 250, 30), fill: "#2e3438", stock: "fine", lift: 12 });
  }
  label(110, 70, "la grille de la vitre", { tin: V0 + 0.3, tout: tSes + 0.2 });
  label(110, 70, "trous trop petits : les ondes restent", {
    tin: tTrop,
    tout: tMais - 0.15,
    fs: 50,
  });
  label(110, 70, "la lumière, toute fine, passe", { tin: tLumiere, tout: tTu - 0.1 });
}

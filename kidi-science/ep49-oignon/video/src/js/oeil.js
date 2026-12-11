/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : l'œil en très gros plan. Le gaz arrive, devient un peu d'acide au contact de l'eau de l'œil : ça pique !
//           Puis les larmes coulent et rincent tout (les pompiers de l'œil).
// Décor H : la tête en coupe. Les nerfs préviennent le cerveau, le cerveau ouvre le robinet (la glande à larmes),
//           et le petit tuyau qui emmène le trop-plein de larmes jusque dans le nez.
const PEAU = "#f2c9a0",
  ACIDE = "#e0452a";
{
  const S = set("C", [
    ["board", 1],
    ["world", 1],
    ["front", 1.06, 2],
  ]);
  const C0 = T("c"),
    tEnvole = cue("c-1", "s'envole"),
    tYeux = cue("c-1", "yeux"),
    tMouilles = cue("c-1", "mouillés"),
    tContact = cue("c-1", "contact"),
    tEau = cue("c-1", "eau"),
    tDevient = cue("c-1", "devient"),
    tAcide = cue("c-1", "d'acide"),
    tPique = cue("c-1", "pique"),
    H0 = cue("c-2") - 0.25,
    C3 = cue("c-3") - 0.25,
    tCoulent = cue("c-3", "coulent"),
    tRincent = cue("c-3", "rincent"),
    tTristesse = cue("c-3", "tristesse"),
    tNettoyage = cue("c-3", "nettoyage"),
    C4 = cue("c-4") - 0.25,
    tPompiers = cue("c-4", "pompiers"),
    H1 = cue("c-5") - 0.25;
  const EX = 960,
    EY = 560;
  const pique = (t) => E(t, tPique - 0.2, tPique + 0.1) * (1 - E(t, tRincent, tRincent + 1.2)), // l'œil rougit, se plisse
    rince = (t) => E(t, tCoulent - 0.2, tRincent + 0.9), // la vague de larmes descend
    plisse = (t) =>
      0.4 * pique(t) + (t > tPique && t < H0 ? 0.12 * Math.sin((t - tPique) * 14) : 0);
  // les six endroits où le gaz touche l'œil et devient de l'acide
  const PTS = [
    [-330, 30],
    [-200, -110],
    [-60, 130],
    [190, -120],
    [300, 50],
    [120, 150],
  ];
  sfx(C0 + 0.2, "souffle", 0.3);
  sfx(tMouilles, "goutte", 0.4);
  [0, 0.3, 0.6].forEach((d) => sfx(tDevient + d, "gresille", 0.22));
  sfx(tPique, "zap", 0.35);
  sfx(tCoulent - 0.2, "pluie", 0.3);
  sfx(tRincent, "bulles", 0.4);
  sfx(tNettoyage, "chime", 0.4);
  sfx(tPompiers - 0.3, "pop", 0.4);
  const base = camKeys([
    [C0, { x: 800, y: 640, z: 1.0 }, "hold"],
    [tYeux, { x: 900, y: 580, z: 1.1 }, "lin"],
    [tMouilles, { x: EX, y: EY, z: 1.25 }],
    [tContact, { x: EX, y: EY, z: 1.3 }, "lin"],
    [tDevient, { x: EX - 180, y: EY - 20, z: 2.1 }],
    [tAcide + 0.4, { x: EX - 160, y: EY - 20, z: 2.2 }, "lin"],
    [tPique, { x: EX, y: EY, z: 1.15 }],
    [H0, { x: EX, y: EY, z: 1.22 }, "lin"],
    // c-3 : les larmes
    [C3, { x: EX, y: EY - 60, z: 1.1 }, "hold"],
    [tRincent, { x: EX, y: EY, z: 1.2 }, "lin"],
    [tTristesse, { x: EX, y: EY + 20, z: 1.1 }, "lin"],
    [tNettoyage, { x: EX + 40, y: EY + 60, z: 1.5 }],
    [C4, { x: EX + 50, y: EY + 60, z: 1.56 }, "lin"],
    [tPompiers, { x: EX, y: EY + 120, z: 1.3 }],
    [H1, { x: EX, y: EY + 124, z: 1.36 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = t > tPique - 0.1 && t < H0 ? 1 : 0;
    return k ? { x: c.x + 4 * Math.sin(t * 43), y: c.y + 3 * Math.sin(t * 37 + 1), z: c.z } : c;
  };
  // --- la peau, le sourcil ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: PEAU,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // --- le blanc de l'œil, l'iris ---
  const amande = [
    [EX - 560, EY + 20],
    [EX - 300, EY - 210],
    [EX, EY - 270],
    [EX + 300, EY - 210],
    [EX + 560, EY + 20],
    [EX + 300, EY + 200],
    [EX, EY + 250],
    [EX - 300, EY + 200],
  ];
  const ob = clipbox(EX - 600, EY - 300, 1200, 600, "world", false);
  P({
    into: ob,
    pts: amande,
    smooth: true,
    fill: "#fbfdff",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  // l'œil rougit quand ça pique
  P({
    into: ob,
    pts: amande,
    smooth: true,
    fill: "#f0705a",
    lift: 0,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({ a: 0.35 * pique(t) }),
  });
  [-1, 1].forEach((d) =>
    [0, 1, 2].forEach((k) =>
      P({
        into: ob,
        pts: curveStrip(
          [
            [EX + d * 540, EY + 10 + (k - 1) * 60],
            [EX + d * 420, EY - 20 + (k - 1) * 90],
            [EX + d * 300, EY + (k - 1) * 110],
          ],
          7,
        ),
        fill: ACIDE,
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ a: pique(t) }),
      }),
    ),
  );
  group(
    {
      pivot: [EX, EY],
      flow: true,
      anim: (t) => ({ x: 30 * Math.sin(t * 0.9) * (1 - pique(t)), y: 10 * Math.sin(t * 1.3) }),
    },
    () => {
      P({
        into: ob,
        pts: oval(EX, EY, 210, 210, 30),
        smooth: true,
        fill: "#6a8f4a",
        stock: "sugar",
        lift: 1,
        jmp: 0,
        res: 1,
        over: (w, h) =>
          Array.from(
            { length: 18 },
            (_, k) =>
              `<path d="M${w / 2 + 96 * Math.cos((k * TAU) / 18)} ${h / 2 + 96 * Math.sin((k * TAU) / 18)}L${w / 2 + 196 * Math.cos((k * TAU) / 18)} ${h / 2 + 196 * Math.sin((k * TAU) / 18)}" stroke="#4a6f34" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
          ).join(""),
      });
      P({
        into: ob,
        pts: oval(EX, EY, 96, 96, 24),
        smooth: true,
        fill: INK,
        lift: 0,
        jmp: 0,
        pivot: [EX, EY],
        flow: true,
        anim: (t) => ({ s: 1 - 0.3 * pique(t) + 0.04 * Math.sin(t * 2) }),
      });
      P({
        into: ob,
        pts: oval(EX - 70, EY - 80, 40, 30, 12),
        smooth: true,
        fill: "#ffffff",
        lift: 0,
        jmp: 0,
      });
    },
  );
  // la fine couche d'eau qui recouvre l'œil
  P({
    into: ob,
    pts: amande,
    smooth: true,
    fill: LARME,
    lift: 0,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({
      a:
        0.28 * Math.max(0, wob(t, tMouilles - 0.2, 1.2, 1.5)) +
        0.1 * E(t, tMouilles - 0.2, tMouilles),
    }),
  });
  P({
    into: ob,
    pts: curveStrip(
      [
        [EX - 400, EY - 120],
        [EX - 100, EY - 220],
        [EX + 260, EY - 190],
      ],
      16,
    ),
    fill: "#ffffff",
    alpha: 0.7,
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tMouilles - 0.3,
    anim: (t) => ({ x: 40 * Math.sin(t * 1.4), a: 0.7 * E(t, tMouilles - 0.3, tMouilles) }),
  });
  // --- le gaz arrive… et là où il touche l'eau, il devient de l'acide (de petites étoiles rouges qui piquent) ---
  PTS.forEach(([dx, dy], i) => {
    const tTouch = tDevient - 0.3 + i * 0.22;
    P({
      pts: blob(0, 0, 50, 38, 8, i, 0.25),
      smooth: true,
      fill: GAZ,
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t < tTouch + 0.15,
      anim: (t) => {
        const u = EASES.out(lin(t, C0 - 0.3 + i * 0.25, tTouch)),
          sx = -200 + i * 60,
          sy = 1200 + i * 40;
        return {
          x: lerp(sx, EX + dx, u) + 50 * Math.sin(t * 2 + i) * (1 - u),
          y: lerp(sy, EY + dy, u),
          s: 1.2 - 0.4 * u,
          r: t * 40,
          a: 0.9,
        };
      },
    });
    P({
      into: ob,
      pts: starPts(EX + dx, EY + dy, 44, 18, 7, i),
      fill: ACIDE,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [EX + dx, EY + dy],
      flow: true,
      show: (t) => t > tTouch,
      anim: (t) => {
        // les larmes l'emportent
        const w = E(t, tRincent - 0.3 + i * 0.12, tRincent + 0.8 + i * 0.12);
        return {
          s:
            EASES.back(lin(t, tTouch, tTouch + 0.25)) *
            (1 + 0.15 * Math.sin(t * 12 + i)) *
            (1 - 0.6 * w),
          r: t * 60,
          y: 520 * w * w,
          x: (i % 2 ? 60 : -60) * w,
        };
      },
    });
  });
  // --- les larmes : une vague qui descend du coin de l'œil et rince tout ---
  P({
    into: ob,
    pts: rect(EX - 620, EY - 900, 1240, 620),
    fill: LARME,
    alpha: 0.6,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => t > tCoulent - 0.3,
    anim: (t) => ({ y: 1300 * rince(t), a: 0.6 }),
  });
  for (let i = 0; i < 9; i++)
    P({
      pts: [
        [0, -34],
        [22, 6],
        [0, 28],
        [-22, 6],
      ],
      smooth: true,
      fill: LARME,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tCoulent - 0.1,
      anim: (t) => {
        const u = ((((t - tCoulent) * 0.5 + i / 9) % 1) + 1) % 1,
          x = EX - 420 + i * 105;
        return {
          x,
          y: EY + 200 + Math.abs(Math.sin(i * 2.3)) * 40 + 520 * u * u,
          s: 0.8 + 0.5 * rnd(i),
          a: 1 - u * u * 0.6,
        };
      },
    });
  // --- les paupières (elles se plissent quand ça pique, et clignent) ---
  const cligne = (t) => (((t * 0.31) % 1) + 1) % 1 < 0.035 && pique(t) < 0.1;
  P({
    pts: [
      [EX - 640, EY - 320],
      [EX + 640, EY - 320],
      [EX + 600, EY + 20],
      [EX + 300, EY - 210],
      [EX, EY - 270],
      [EX - 300, EY - 210],
      [EX - 600, EY + 20],
    ],
    fill: PEAU,
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: [
      [EX - 640, EY + 320],
      [EX + 640, EY + 320],
      [EX + 600, EY + 20],
      [EX + 300, EY + 200],
      [EX, EY + 250],
      [EX - 300, EY + 200],
      [EX - 600, EY + 20],
    ],
    fill: PEAU,
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  // la paupière du haut descend, celle du bas remonte un peu
  const arc = (ry, n = 14) =>
    Array.from({ length: n + 1 }, (_, k) => [
      EX + 566 * Math.cos(Math.PI * (1 - k / n)),
      EY + 20 - ry * Math.sin(Math.PI * (k / n)),
    ]);
  P({
    pts: [
      [EX + 1700, EY + 20],
      [EX + 1700, EY - 1300],
      [EX - 1700, EY - 1300],
      [EX - 1700, EY + 20],
      ...arc(280),
    ],
    fill: "#eec098",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({ y: cligne(t) ? 330 : 150 * plisse(t) }),
  });
  P({
    pts: [
      [EX + 1700, EY + 20],
      [EX + 1700, EY + 1300],
      [EX - 1700, EY + 1300],
      [EX - 1700, EY + 20],
      ...arc(-226),
    ],
    fill: "#eec098",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({ y: -90 * plisse(t) }),
  });
  P({
    pts: curveStrip(
      [
        [420, 240],
        [760, 130],
        [1160, 120],
        [1520, 230],
      ],
      70,
    ),
    fill: "#5a3a26",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    pivot: [960, 200],
    flow: true,
    anim: (t) => ({ y: 40 * pique(t) + 4 * Math.sin(t * 1.5), r: -3 * pique(t) }),
  });
  // les cils
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (1.12 + (i / 8) * 0.76),
      x = EX + 560 * Math.cos(a) * 0.98,
      y = EY + 20 + 290 * Math.sin(a);
    P({
      pts: curveStrip(
        [
          [x, y],
          [x + 30 * Math.cos(a), y + 70 * Math.sin(a) - 10],
        ],
        9,
      ),
      fill: "#5a3a26",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ y: cligne(t) ? 330 : 150 * plisse(t) }),
    });
  }
  // --- « mes yeux ont leurs propres pompiers » : trois larmes casquées ---
  [0, 1, 2].forEach((k) =>
    group(
      {
        pivot: [EX - 300 + k * 300, EY + 330],
        flow: true,
        show: (t) => t > tPompiers - 0.5 + k * 0.12,
        anim: (t) => ({
          y:
            -500 *
              (1 - EASES.back(lin(t, tPompiers - 0.5 + k * 0.12, tPompiers - 0.1 + k * 0.12))) -
            26 * Math.abs(Math.sin(t * 6 + k)),
          r: 5 * Math.sin(t * 5 + k),
        }),
      },
      () => {
        const x = EX - 300 + k * 300,
          y = EY + 330;
        P({
          pts: [
            [x, y - 110],
            [x + 70, y + 10],
            [x, y + 80],
            [x - 70, y + 10],
          ],
          smooth: true,
          fill: LARME,
          stock: "sugar",
          lift: 6,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.6}" r="8" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.6}" r="8" fill="${INK}"/><path d="M${w * 0.36} ${h * 0.76}q${w * 0.14} ${h * 0.08} ${w * 0.28} 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
        });
        P({
          pts: [
            [x - 74, y - 34],
            [x - 50, y - 104],
            [x, y - 128],
            [x + 50, y - 104],
            [x + 74, y - 34],
          ],
          smooth: true,
          fill: "#d9482f",
          stock: "sugar",
          lift: 7,
          jmp: 0,
        });
        P({
          pts: rrect(x - 90, y - 46, 180, 22, 10),
          fill: "#b8301c",
          stock: "sugar",
          lift: 8,
          jmp: 0,
        });
        P({ pts: oval(x, y - 86, 16, 16, 10), smooth: true, fill: "#ffd84a", lift: 1, jmp: 0 });
      },
    ),
  );
  onomato("AÏE !", tPique - 0.35, 700, 80, { size: 170, dur: 0.6 });
  label(110, 930, "l'œil est toujours un peu mouillé", {
    tin: tMouilles,
    tout: tContact + 0.2,
    fs: 56,
  });
  label(110, 930, "dans cette eau, le gaz devient un peu d'acide", {
    tin: tDevient + 0.2,
    tout: tPique - 0.3,
    fs: 52,
  });
  label(110, 60, "les larmes rincent tout : des larmes de nettoyage", {
    tin: tRincent + 0.2,
    tout: C4 + 0.1,
    fs: 50,
    rot: -1.5,
  });
}
{
  const S = set("H", [
    ["board", 1],
    ["world", 1],
  ]);
  const H0 = cue("c-2") - 0.25,
    tNerfs = cue("c-2", "nerfs"),
    tCerveau = cue("c-2", "cerveau"),
    tAlerte = cue("c-2", "alerte"),
    tBrule = cue("c-2", "brûle"),
    tOuvre = cue("c-2", "ouvre"),
    tRobinets = cue("c-2", "robinets"),
    tGlandes = cue("c-2", "glandes"),
    tCachees = cue("c-2", "cachées"),
    tOeil = cue("c-2", "œil"),
    C3 = cue("c-3") - 0.25,
    H1 = cue("c-5") - 0.25,
    tNez = cue("c-5", "nez"),
    tNormal = cue("c-5", "normal"),
    tTuyau = cue("c-5", "tuyau"),
    tTrop = cue("c-5", "trop-plein"),
    tCoin = cue("c-5", "coin"),
    tNez2 = cue("c-5", "nez", 1),
    H2 = cue("c-6") - 0.25,
    tMouche = cue("c-6", "mouche"),
    tBeurk = cue("c-6", "Beurk"),
    tGenial = cue("c-6", "génial"),
    D0 = T("d");
  // la tête de profil (elle regarde à gauche)
  const OE = [700, 470], // l'œil
    CV = [1150, 380], // le cerveau
    GL = [760, 360], // la glande à larmes
    NZ = [520, 640]; // le bout du nez
  const NERF = curve([OE, [840, 470], [960, 440], [1060, 420]], 8),
    ORDRE = curve(
      [
        [1040, 350],
        [940, 320],
        [860, 330],
        [GL[0] + 40, GL[1]],
      ],
      8,
    ),
    TUYAU = curve(
      [
        [OE[0] - 80, OE[1] + 30],
        [620, 520],
        [600, 600],
        [560, 660],
      ],
      8,
    );
  const alerte = (t) => (t > tAlerte - 0.1 && t < tOuvre ? 1 : 0),
    coule = (t) => t > tRobinets;
  sfx(H0 + 0.1, "zap", 0.3);
  [0, 0.3, 0.6].forEach((d) => sfx(tNerfs + d, "tic", 0.45));
  sfx(tAlerte, "pop-gros", 0.4);
  sfx(tRobinets - 0.2, "porte", 0.35);
  sfx(tRobinets + 0.2, "goutte", 0.5);
  sfx(tGlandes + 0.3, "pluie", 0.25);
  sfx(tTuyau, "pop", 0.4);
  sfx(tNez2, "goutte", 0.5);
  sfx(tMouche, "souffle", 0.45);
  sfx(tGenial, "chime", 0.4);
  S.cam = camKeys([
    [H0, { x: 760, y: 470, z: 2.0 }, "hold"],
    [tNerfs, { x: 800, y: 460, z: 1.9 }, "lin"],
    [tCerveau, { x: 1060, y: 410, z: 1.7 }],
    [tBrule + 0.3, { x: 1080, y: 400, z: 1.8 }, "lin"],
    [tOuvre + 0.3, { x: 900, y: 380, z: 1.7 }],
    [tRobinets, { x: 790, y: 400, z: 2.3 }],
    [tOeil, { x: 770, y: 420, z: 2.5 }, "lin"],
    [C3, { x: 764, y: 424, z: 2.56 }, "lin"],
    // c-5 : le petit tuyau vers le nez
    [H1, { x: 900, y: 540, z: 1.0 }, "hold"],
    [tNormal, { x: 880, y: 540, z: 1.1 }, "lin"],
    [tTuyau, { x: 640, y: 560, z: 2.2 }],
    [tCoin, { x: 650, y: 540, z: 2.3 }, "lin"],
    [tNez2, { x: 590, y: 640, z: 2.4 }, "lin"],
    [H2, { x: 586, y: 644, z: 2.45 }, "lin"],
    [tMouche, { x: 640, y: 600, z: 1.5 }],
    [D0, { x: 650, y: 596, z: 1.58 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#cfe6dc",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  // --- la tête : les cheveux, le crâne, le nez, le cou ---
  P({
    pts: blob(1020, 400, 520, 440, 14, 3, 0.06),
    smooth: true,
    fill: "#5a3a26",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(1500, 560, 130, 150, 20),
    smooth: true,
    fill: "#5a3a26",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  P({
    pts: [
      [980, 800],
      [1000, 1200],
      [1340, 1200],
      [1300, 760],
    ],
    fill: "#e0a878",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  P({
    pts: [
      [760, 110],
      [1100, 60],
      [1360, 220],
      [1420, 480],
      [1340, 740],
      [1100, 900],
      [840, 900],
      [690, 840],
      [650, 740],
      [600, 700],
      [NZ[0], NZ[1] + 10],
      [600, 560],
      [610, 400],
      [640, 240],
    ],
    smooth: true,
    fill: PEAU,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      `<path d="M${w * 0.16} ${h * 0.82}q${w * 0.08} ${h * 0.04} ${w * 0.16} ${-h * 0.01}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${w * 0.3}" cy="${h * 0.7}" r="34" fill="#f08a9a" opacity=".5"/>`,
  });
  P({
    pts: oval(1180, 560, 60, 80, 16),
    smooth: true,
    fill: "#e8b58a",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  // --- le cerveau ---
  P({
    pts: blob(CV[0], CV[1], 230, 180, 12, 5, 0.1),
    smooth: true,
    fill: "#f6a5c0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
    pivot: CV,
    flow: true,
    anim: (t) => ({
      s: 1 + 0.02 * Math.sin(t * 3) + 0.07 * alerte(t) * Math.abs(Math.sin(t * 12)),
    }),
    over: (w, h) =>
      [0.3, 0.5, 0.7]
        .map(
          (k) =>
            `<path d="M${w * 0.14} ${h * k}q${w * 0.18} ${-h * 0.14} ${w * 0.36} 0t${w * 0.36} 0" stroke="#e07f9c" stroke-width="9" fill="none" stroke-linecap="round"/>`,
        )
        .join(""),
  });
  // le gyrophare de l'alerte
  group(
    {
      pivot: [CV[0], CV[1] - 190],
      flow: true,
      show: (t) => t > tAlerte - 0.3 && t < tRobinets,
      anim: (t) => ({ s: EASES.back(lin(t, tAlerte - 0.3, tAlerte)) }),
    },
    () => {
      P({
        pts: [
          [CV[0] - 220, CV[1] - 480],
          [CV[0] + 220, CV[1] - 480],
          [CV[0], CV[1] - 230],
        ],
        fill: "#ff6a4a",
        alpha: 0.5,
        lift: 0,
        jmp: 0,
        pivot: [CV[0], CV[1] - 230],
        flow: true,
        anim: (t) => ({ r: 50 * Math.sin(t * 9) }),
      });
      P({
        pts: [
          [CV[0] - 40, CV[1] - 190],
          [CV[0] - 30, CV[1] - 250],
          [CV[0], CV[1] - 270],
          [CV[0] + 30, CV[1] - 250],
          [CV[0] + 40, CV[1] - 190],
        ],
        smooth: true,
        fill: "#e0452a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({ pts: rrect(CV[0] - 56, CV[1] - 200, 112, 26, 8), fill: "#2a2f3a", lift: 5, jmp: 0 });
    },
  );
  letters("ALERTE !", 1120, 110, {
    size: 100,
    tin: tAlerte,
    tout: tOuvre + 0.2,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  // --- l'œil ---
  P({
    pts: oval(OE[0], OE[1], 86, 70, 20),
    smooth: true,
    fill: "#fbfdff",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  P({ pts: oval(OE[0] - 40, OE[1], 36, 40, 14), smooth: true, fill: "#6a8f4a", lift: 0, jmp: 0 });
  P({ pts: oval(OE[0] - 52, OE[1], 16, 20, 10), smooth: true, fill: INK, lift: 0, jmp: 0 });
  // les petites étoiles d'acide qui piquent
  [0, 1, 2].forEach((k) =>
    P({
      pts: starPts(OE[0] - 60 + k * 26, OE[1] - 30 + k * 28, 16, 7, 6, k),
      fill: ACIDE,
      lift: 1,
      jmp: 0,
      pivot: [OE[0] - 60 + k * 26, OE[1] - 30 + k * 28],
      flow: true,
      show: (t) => t < tOeil + 0.3,
      anim: (t) => ({
        s: (1 + 0.2 * Math.sin(t * 12 + k)) * (1 - E(t, tGlandes, tOeil + 0.3)),
        r: t * 80,
      }),
    }),
  );
  // --- le nerf (de l'œil au cerveau) et l'ordre du cerveau (du cerveau à la glande) ---
  P({ pts: strip(NERF, 16), fill: "#ffd84a", stock: "sugar", lift: 1, jmp: 0 });
  P({ pts: strip(ORDRE, 14), fill: "#8fd3ff", stock: "sugar", lift: 1, jmp: 0 });
  for (let i = 0; i < 4; i++) {
    P({
      pts: oval(0, 0, 17, 17, 10),
      smooth: true,
      fill: "#fff6c8",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tNerfs - 0.3 && t < tOuvre + 0.3,
      anim: (t) => {
        const u = ((((t - tNerfs) * 1.2 + i / 4) % 1) + 1) % 1,
          p = along(NERF, u);
        return { x: p[0], y: p[1], s: 0.8 + 0.4 * Math.sin(u * Math.PI) };
      },
    });
    P({
      pts: oval(0, 0, 15, 15, 10),
      smooth: true,
      fill: "#ffffff",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tOuvre - 0.1 && t < C3 + 0.3,
      anim: (t) => {
        const u = ((((t - tOuvre) * 1.2 + i / 4) % 1) + 1) % 1,
          p = along(ORDRE, u);
        return { x: p[0], y: p[1], s: 0.8 + 0.4 * Math.sin(u * Math.PI) };
      },
    });
  }
  // --- la glande à larmes, et son robinet ---
  P({
    pts: blob(GL[0], GL[1], 70, 44, 9, 2, 0.1),
    smooth: true,
    fill: "#5fb0e0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    rot: -20,
    pivot: GL,
    flow: true,
    anim: (t) => ({
      s: 1 + 0.12 * Math.max(0, wob(t, tGlandes, 2.5, 3)) + (coule(t) ? 0.04 * Math.sin(t * 9) : 0),
    }),
  });
  group(
    {
      pivot: [GL[0] + 10, GL[1] - 50],
      flow: true,
      show: (t) => t > tRobinets - 0.5,
      anim: (t) => ({ s: EASES.back(lin(t, tRobinets - 0.5, tRobinets - 0.2)) }),
    },
    () => {
      P({ pts: rect(GL[0] + 4, GL[1] - 80, 12, 44), fill: "#8a8f98", lift: 2, jmp: 0 });
      P({
        pts: rrect(GL[0] - 34, GL[1] - 96, 88, 20, 10),
        fill: "#d9482f",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        pivot: [GL[0] + 10, GL[1] - 86],
        flow: true,
        anim: (t) => ({ r: 180 * EASES.io(lin(t, tRobinets - 0.2, tRobinets + 0.3)) }),
      });
    },
  );
  // les larmes qui coulent sur l'œil
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [0, -15],
        [9, 2],
        [0, 11],
        [-9, 2],
      ],
      smooth: true,
      fill: LARME,
      lift: 3,
      jmp: 0,
      flow: true,
      show: coule,
      anim: (t) => {
        const u = ((((t - tRobinets) * 0.9 + i / 5) % 1) + 1) % 1;
        return {
          x: lerp(GL[0] - 20, OE[0] - 70 + (i % 3) * 30, Math.min(1, u * 2)),
          y: lerp(GL[1] + 20, OE[1] + 100, u),
          s: 0.8 + 0.4 * Math.sin(u * Math.PI),
        };
      },
    });
  // --- c-5 : le petit tuyau, du coin de l'œil jusque dans le nez ---
  P({
    pts: strip(TUYAU, 20),
    fill: "#8fd3ff",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    tin: tTuyau - 0.4,
    from: [0, 0, 0],
    snd: false,
    flow: true,
    pivot: [OE[0] - 80, OE[1] + 30],
    anim: (t) => ({ s: 1 + 0.06 * Math.max(0, wob(t, tTuyau, 2.5, 3)) }),
  });
  for (let i = 0; i < 4; i++)
    P({
      pts: oval(0, 0, 9, 11, 10),
      smooth: true,
      fill: "#2f6fd0",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tTrop - 0.2,
      anim: (t) => {
        const u = ((((t - tTrop) * 0.7 + i / 4) % 1) + 1) % 1,
          p = along(TUYAU, u);
        return { x: p[0], y: p[1] };
      },
    });
  // la goutte au nez
  for (let i = 0; i < 3; i++)
    P({
      pts: [
        [0, -18],
        [11, 2],
        [0, 14],
        [-11, 2],
      ],
      smooth: true,
      fill: LARME,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => (t > H1 - 0.5 && t < tMouche + 0.2) || t > 1e9,
      anim: (t) => {
        const u = ((((t - H1) * 0.7 + i / 3) % 1) + 1) % 1;
        return {
          x: NZ[0] + 34,
          y: NZ[1] + 40 + 150 * u * u,
          s: 0.6 + 0.6 * Math.min(1, u * 3),
          a: 1 - u * u,
        };
      },
    });
  // c-6 : le mouchoir
  P({
    pts: rect(NZ[0] - 110, NZ[1] - 30, 190, 170, 3, 8),
    fill: "#fbfdff",
    stock: "fine",
    lift: 9,
    jmp: 0,
    pivot: [NZ[0], NZ[1] + 50],
    flow: true,
    show: (t) => t > tMouche - 0.5,
    anim: (t) => ({
      x: -500 * (1 - EASES.out(lin(t, tMouche - 0.5, tMouche))),
      r: -8 + 6 * Math.sin(t * 16) * (t > tMouche && t < tBeurk ? 1 : 0),
      s: 1 + 0.08 * Math.sin(t * 16) * (t > tMouche && t < tBeurk ? 1 : 0),
    }),
  });
  letters("BEURK !", 1050, 760, {
    size: 90,
    tin: tBeurk,
    tout: tGenial - 0.1,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  letters("GÉNIAL !", 1040, 760, {
    size: 96,
    tin: tGenial,
    tout: D0 - 0.2,
    layer: "fixed",
    jmp: 0,
    snd: false,
    shift: 2,
  });
  label(110, 930, "les nerfs préviennent le cerveau", { tin: tNerfs + 0.2, tout: tOuvre, fs: 56 });
  label(110, 930, "la glande à larmes : un robinet au-dessus de l'œil", {
    tin: tGlandes,
    tout: C3 - 0.1,
    fs: 50,
  });
  label(110, 60, "un petit tuyau va de l'œil… jusque dans le nez", {
    tin: tTuyau + 0.3,
    tout: H2 + 0.2,
    fs: 52,
    rot: -1.5,
  });
}

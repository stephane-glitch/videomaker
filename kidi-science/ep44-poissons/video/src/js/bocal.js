/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le gros poisson rouge de l'épisode, puis :
// Décor A : le salon et le bocal. L'accroche (il ouvre la bouche, il la ferme… il boit ?) et la fin (le chat qui ronronne).
// Décor B : à gauche l'air, à droite l'eau. Zoé prend l'oxygène dans l'air avec ses poumons ; le poisson le prend dans
//           l'eau, où il y en a un peu, dissous comme du sucre. Plus tard : Zoé sous l'eau, qui ne peut pas y respirer.
const EAUC = "#3f8fcf",
  O2 = "#fbfdff",
  SANG = "#d9482f",
  ORANGE = "#f2812e";
// Un gros poisson de profil, tourné vers la GAUCHE ; (x, y) = milieu du corps.
// o : s, mouth(t) → vrai quand la bouche est ouverte, gill(t) → vrai quand l'ouïe est ouverte, cut(t) → vrai : on a
//     soulevé l'opercule, on voit les branchies (un peigne rouge), big(t) → yeux écarquillés, anim, show, layer, into
function grosPoisson(x, y, o = {}) {
  const s = o.s ?? 1,
    base = { layer: o.layer, into: o.into, jmp: 0 },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    m = (t) => (o.mouth ? o.mouth(t) : Math.sin(t * 5.6) > 0),
    g = (t) => (o.gill ? o.gill(t) : !m(t)),
    cut = (t) => !!(o.cut && o.cut(t));
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue
    P({
      ...base,
      pts: [q(210, 0), q(350, -120), q(310, 0), q(350, 120)],
      fill: "#d9622a",
      stock: "sugar",
      lift: 2,
      pivot: q(210, 0),
      flow: true,
      anim: (t) => ({ r: 14 * Math.sin(t * 5 + x) }),
    });
    // la nageoire du dos
    P({
      ...base,
      pts: [q(-70, -128), q(30, -230), q(130, -112)],
      smooth: true,
      fill: "#d9622a",
      stock: "sugar",
      lift: 1,
    });
    // le corps
    P({
      ...base,
      pts: oval(x, y, 250 * s, 150 * s, 30),
      smooth: true,
      fill: o.fill || ORANGE,
      stock: "sugar",
      lift: 4,
      res: 1.5,
      over: (w, h) =>
        `<ellipse cx="${w * 0.52}" cy="${h * 0.82}" rx="${w * 0.36}" ry="${h * 0.2}" fill="#fbe3c0"/>` +
        [0, 1, 2, 3]
          .map(
            (i) =>
              `<path d="M${w * (0.56 + i * 0.09)} ${h * 0.3}q${w * 0.04} ${h * 0.2} 0 ${h * 0.4}" stroke="#d9622a" stroke-width="${6 * s}" fill="none" stroke-linecap="round" opacity=".7"/>`,
          )
          .join(""),
    });
    // les branchies : un peigne rouge, juste derrière la tête (on les voit quand l'opercule est soulevé)
    P({
      ...base,
      pts: strip(curve([q(-96, -96), q(-70, 0), q(-96, 96)], 6), 22 * s),
      fill: "#a52a1e",
      stock: "sugar",
      lift: 1,
      show: cut,
    });
    for (let i = 0; i < 8; i++) {
      const yy = -84 + i * 24;
      P({
        ...base,
        pts: rrect(x + (-76 - Math.abs(yy) * 0.12) * s, y + (yy - 8) * s, 96 * s, 16 * s, 8 * s),
        fill: SANG,
        stock: "sugar",
        lift: 1,
        pivot: q(-76, yy),
        show: cut,
        flow: true,
        anim: (t) => ({ r: 5 * Math.sin(t * 4 + i) }),
      });
    }
    // l'opercule (le volet des ouïes) : il s'entrouvre quand l'eau ressort
    P({
      ...base,
      pts: [q(-112, -118), q(-40, -70), q(-22, 0), q(-40, 70), q(-112, 118), q(-92, 0)],
      smooth: true,
      fill: "#e56f22",
      stock: "sugar",
      lift: 3,
      pivot: q(-104, 0),
      flow: true,
      show: (t) => !cut(t),
      anim: (t) => ({ sx: g(t) ? 1.16 : 1 }),
    });
    // la fente de l'ouïe (sombre) quand elle est ouverte
    P({
      ...base,
      pts: strip(curve([q(-14, -66), q(4, 0), q(-14, 66)], 6), 12 * s, 5 * s),
      fill: "#8f2a1c",
      lift: 0,
      show: (t) => g(t) && !cut(t),
    });
    // la nageoire du côté
    P({
      ...base,
      pts: [q(20, 30), q(120, 60), q(70, 110)],
      smooth: true,
      fill: "#d9622a",
      stock: "sugar",
      lift: 5,
      pivot: q(20, 30),
      flow: true,
      anim: (t) => ({ r: 16 * Math.sin(t * 6 + 1) }),
    });
    // l'œil
    [0, 1].forEach((big) =>
      P({
        ...base,
        pts: oval(x - 160 * s, y - 44 * s, (big ? 40 : 30) * s, (big ? 40 : 30) * s, 16),
        smooth: true,
        fill: "#fbf8f0",
        lift: 1,
        show: (t) => !!(o.big && o.big(t)) === !!big,
        over: (w, h) =>
          `<circle cx="${w / 2 - 6 * s}" cy="${h / 2}" r="${(big ? 10 : 14) * s}" fill="${INK}"/><circle cx="${w / 2 - 10 * s}" cy="${h / 2 - 5 * s}" r="${4 * s}" fill="#fff"/>`,
      }),
    );
    // la bouche : fermée (un petit trait) ou ouverte (un rond sombre)
    P({
      ...base,
      pts: oval(x - 246 * s, y + 24 * s, 9 * s, 16 * s, 10),
      smooth: true,
      fill: "#8f2a1c",
      lift: 1,
      show: (t) => !m(t),
    });
    P({
      ...base,
      pts: oval(x - 240 * s, y + 24 * s, 28 * s, 34 * s, 14),
      smooth: true,
      fill: "#5a1a14",
      lift: 1,
      show: m,
    });
    if (o.more) o.more(base, s, q);
  });
}
// une bulle d'oxygène (un petit rond blanc cerclé de bleu clair)
const o2pts = (r = 13) => oval(0, 0, r, r, 12);
const o2over = (w, h) =>
  `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.24}" fill="none" stroke="#8fd3ff" stroke-width="4"/>`;
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tOuvre1 = cue("a-1", "ouvre"),
    tFerme1 = cue("a-1", "ferme"),
    tOuvre2 = cue("a-1", "l'ouvre"),
    tFerme2 = cue("a-1", "ferme", 1),
    tBoit = cue("a-1", "boit"),
    tJournee = cue("a-1", "journée"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    Z0 = T("z"),
    D0 = T("d"),
    tHors = cue("d-1", "hors"),
    tPlein = cue("d-1", "plein"),
    D2 = cue("d-2") - 0.25,
    tChat = cue("z-1", "chat"),
    tBocal = cue("z-1", "bocal"),
    tRonronne = cue("z-1", "ronronne"),
    tDisZ = cue("z-1", "Dis"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const BX = 960,
    BY = 500,
    BR = 330,
    TABLE = 860;
  // la bouche suit les mots de Zoé, puis elle continue toute seule
  const mouth = (t) =>
    t < tOuvre1 - 0.1
      ? Math.sin(t * 5.6) > 0.3
      : t < tFerme2 + 0.4
        ? (t >= tOuvre1 - 0.1 && t < tFerme1) || (t >= tOuvre2 - 0.05 && t < tFerme2)
        : Math.sin((t - tFerme2) * 5.6) > 0.2;
  const purr = (t) => E(t, tRonronne - 0.2, tRonronne + 0.3);
  const tCat = tChat - 0.6;
  const peur = (t) => t > tHors - 0.4 && t < D2 + 0.4; // l'épuisette approche : le poisson n'est pas d'accord
  S.ones = (t) => t > tRonronne - 0.3 && t < Z2;
  sfx(0.4, "bulles", 0.35);
  sfx(tOuvre1, "goutte", 0.45);
  sfx(tOuvre2, "goutte", 0.45);
  sfx(tBoit, "pop", 0.5);
  sfx(tCat, "whoosh", 0.25);
  sfx(tHors - 0.6, "whoosh", 0.3);
  sfx(tPlein, "chime", 0.4);
  S.cam = camKeys([
    [0, { x: 960, y: 520, z: 1.1 }],
    [tOuvre1 - 0.3, { x: 940, y: 520, z: 1.2 }, "lin"],
    [tOuvre1 + 0.3, { x: 800, y: 520, z: 2.0 }],
    [tFerme2, { x: 790, y: 524, z: 2.15 }, "lin"],
    [tBoit + 0.3, { x: 900, y: 520, z: 1.4 }],
    [tDis, { x: 905, y: 518, z: 1.46 }, "lin"],
    [tDis + 0.8, { x: 960, y: 530, z: 1.0 }],
    [G0, { x: 950, y: 530, z: 1.06 }, "lin"],
    // d-1 : « et si on le sort de l'eau ? »
    [D0, { x: 960, y: 420, z: 1.1 }, "hold"],
    [tHors, { x: 964, y: 370, z: 1.16 }, "lin"],
    [tPlein - 0.2, { x: 966, y: 360, z: 1.2 }, "lin"],
    [tPlein + 0.4, { x: 960, y: 480, z: 0.96 }],
    [D2, { x: 950, y: 486, z: 1.0 }, "lin"],
    // z : le chat
    [Z0, { x: 960, y: 530, z: 1.0 }, "hold"],
    [tChat, { x: 1000, y: 524, z: 1.06 }, "lin"],
    [tBocal, { x: 1250, y: 480, z: 1.5 }],
    [tDisZ, { x: 1256, y: 476, z: 1.58 }, "lin"],
    [Z2 + 0.2, { x: 1100, y: 500, z: 1.25 }],
    [Z2 + 1.0, { x: 960, y: 530, z: 1.0 }],
    [END, { x: 950, y: 534, z: 1.05 }, "lin"],
  ]);
  // --- le salon ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f6dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  fenetre(120, 90, 300, 330, { layer: "board" });
  P({
    layer: "board",
    pts: rect(1380, 250, 440, 24, 3, 2),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  [
    [1410, 50, 170, "#d9486e"],
    [1466, 44, 150, "#3a9d6e"],
    [1516, 56, 190, "#4a7fd0"],
    [1580, 46, 140, "#f2b134"],
    [1700, 110, 120, "#f2812e"],
  ].forEach(([x, w, h, fill]) =>
    P({ layer: "board", pts: rect(x, 250 - h, w, h, x, 2), fill, stock: "sugar", lift: 4, jmp: 0 }),
  );
  P({
    pts: band(-500, 2420, TABLE, 1500, 4, 5, 200),
    fill: "#b3572c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-500, TABLE + 4, 2920, 24, 2, 2),
    fill: "#d07a4a",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // --- le bocal rond ---
  P({
    pts: oval(BX, BY, BR + 16, BR + 16, 48),
    smooth: true,
    fill: "#e9f6ff",
    alpha: 0.5,
    lift: 6,
    jmp: 0,
    res: 1,
  });
  const cb = clipbox(BX - BR, BY - BR, 2 * BR, 2 * BR, "world", true);
  P({
    into: cb,
    pts: rect(BX - BR, BY - BR + 90, 2 * BR, 2 * BR),
    fill: "#5fb0e0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 3 * Math.sin(t * 2) }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="12" fill="#bfe6ff"/>`,
  });
  // le gravier et la plante
  P({
    into: cb,
    pts: band(BX - BR, BX + BR, BY + BR - 90, BY + BR + 10, 5, 10, 40),
    fill: "#e8c880",
    stock: "kraft",
    lift: 1,
    jmp: 0,
  });
  for (let k = 0; k < 3; k++)
    P({
      into: cb,
      pts: curveStrip(
        [
          [BX + 150 + k * 34, BY + BR - 80],
          [BX + 130 + k * 34, BY + 150],
          [BX + 170 + k * 34, BY + 60],
          [BX + 150 + k * 34, BY - 40 - k * 30],
        ],
        20,
      ),
      fill: k % 2 ? "#3a9d6e" : "#2f7a55",
      stock: "sugar",
      lift: 1,
      jmp: 0,
      pivot: [BX + 150 + k * 34, BY + BR - 80],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.2 + k) }),
    });
  // le poisson rouge
  grosPoisson(BX - 30, BY + 40, {
    into: cb,
    s: 0.62,
    mouth,
    big: (t) => t > tCat + 0.6 || peur(t),
    anim: (t) => ({
      x: 14 * Math.sin(t * 0.8) + (t > tCat + 0.6 ? -70 * E(t, tCat + 0.6, tCat + 1.2) : 0),
      y:
        10 * Math.sin(t * 1.3) +
        (peur(t) ? 110 * E(t, tHors - 0.4, tHors + 0.1) + 6 * Math.sin(t * 30) : 0),
      r: 2 * Math.sin(t * 1.1),
    }),
  });
  // les bulles qu'il fait
  bubbles(BX - 250, BY - 200, 120, 240, 4, { into: cb, r: 8, speed: 50, fill: "#e8f6ff", jmp: 0 });
  // le reflet du verre
  P({
    pts: curveStrip(
      [
        [BX - 230, BY - 150],
        [BX - 270, BY - 20],
        [BX - 240, BY + 110],
      ],
      18,
      8,
    ),
    fill: "#ffffff",
    alpha: 0.6,
    lift: 0,
    jmp: 0,
  });
  P({
    pts: rrect(BX - 150, BY - BR - 24, 300, 36, 18),
    fill: "#e9f6ff",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  // d-1 : l'épuisette qui s'approche (elle ne l'attrape pas !)
  group(
    {
      pivot: [BX + 60, BY - BR - 150],
      flow: true,
      show: (t) => t > tHors - 0.7 && t < D2 + 0.4,
      anim: (t) => ({
        y: -700 * (1 - EASES.back(lin(t, tHors - 0.7, tHors))) + 14 * Math.sin(t * 3),
        r: -8 + 5 * Math.sin(t * 2.4),
      }),
    },
    () => {
      P({
        pts: curveStrip(
          [
            [BX + 150, BY - BR - 160],
            [BX + 420, BY - BR - 420],
            [BX + 640, BY - BR - 700],
          ],
          22,
        ),
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: [
          [BX - 60, BY - BR - 160],
          [BX - 20, BY - BR - 40],
          [BX + 60, BY - BR + 6],
          [BX + 140, BY - BR - 40],
          [BX + 180, BY - BR - 160],
        ],
        smooth: true,
        fill: "#bfe6c8",
        alpha: 0.8,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        extra: dots("p-dots", 0.4),
      });
      P({
        pts: rrect(BX - 70, BY - BR - 176, 260, 26, 13),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
    },
  );
  // d-1 : « il y a plein d'oxygène dans l'air ! » : les bulles d'oxygène de la pièce
  for (let i = 0; i < 22; i++) {
    const a = rnd(i * 3 + 4) * TAU,
      d = BR + 110 + rnd(i * 7 + 1) * 380,
      hx = BX + Math.cos(a) * d * 1.5,
      hy = BY - 60 + Math.sin(a) * d * 0.8;
    if (hy > TABLE - 40) continue;
    P({
      pts: o2pts(26),
      smooth: true,
      fill: O2,
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tPlein - 0.2 + (i % 7) * 0.05 && t < D2 + 0.4,
      anim: (t) => ({
        x: hx + 20 * Math.sin(t * 1.1 + i),
        y: hy + 16 * Math.cos(t * 0.9 + i * 2),
        s: EASES.back(lin(t, tPlein - 0.2 + (i % 7) * 0.05, tPlein + 0.1 + (i % 7) * 0.05)),
      }),
      over: o2over,
    });
  }
  // « il boit ? » : une petite paille et un point d'interrogation
  letters("?", 1330, 150, {
    size: 150,
    tin: tBoit + 0.1,
    tout: tDis + 0.3,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // --- le chat de la fin : il regarde le bocal… et il ronronne ---
  const CX = 1560,
    CY = TABLE - 10;
  group(
    {
      pivot: [CX, CY],
      flow: true,
      show: (t) => t > tCat,
      anim: (t) => ({
        x: 700 * (1 - EASES.out(lin(t, tCat, tCat + 0.7))) + 5 * Math.sin(t * 40) * purr(t),
        y: 3 * Math.sin(t * 2.3),
        r: -4 + 2 * Math.sin(t * 1.5),
      }),
    },
    () => {
      // le corps, la queue, la tête
      P({
        pts: curveStrip(
          [
            [CX + 120, CY - 40],
            [CX + 230, CY - 110],
            [CX + 220, CY - 240],
          ],
          36,
          22,
        ),
        fill: "#3a4252",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        pivot: [CX + 120, CY - 40],
        flow: true,
        anim: (t) => ({ r: 10 * Math.sin(t * 2.2) }),
      });
      P({
        pts: [
          [CX - 130, CY],
          [CX - 110, CY - 220],
          [CX + 20, CY - 270],
          [CX + 150, CY - 180],
          [CX + 160, CY],
        ],
        smooth: true,
        fill: "#5d6b80",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      [-1, 1].forEach((d) =>
        P({
          pts: [
            [CX - 70 + d * 74, CY - 380],
            [CX - 70 + d * 108, CY - 480],
            [CX - 70 + d * 20, CY - 420],
          ],
          fill: "#5d6b80",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        }),
      );
      P({
        pts: oval(CX - 70, CY - 330, 128, 104, 22),
        smooth: true,
        fill: "#5d6b80",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        over: (w, h) =>
          // les yeux (ils suivent le poisson, puis se ferment de plaisir), le nez, les moustaches
          `<g><ellipse cx="${w * 0.3}" cy="${h * 0.46}" rx="22" ry="24" fill="#ffd84a"/><ellipse cx="${w * 0.62}" cy="${h * 0.46}" rx="22" ry="24" fill="#ffd84a"/><ellipse cx="${w * 0.26}" cy="${h * 0.47}" rx="6" ry="18" fill="${INK}"/><ellipse cx="${w * 0.58}" cy="${h * 0.47}" rx="6" ry="18" fill="${INK}"/></g><path d="M${w * 0.42} ${h * 0.66}l12 0l-6 10z" fill="#f6a5c0"/><path d="M${w * 0.1} ${h * 0.7}l${-w * 0.2} -10M${w * 0.1} ${h * 0.76}l${-w * 0.2} 8M${w * 0.82} ${h * 0.7}l${w * 0.2} -10M${w * 0.82} ${h * 0.76}l${w * 0.2} 8" stroke="#fbf8f0" stroke-width="4" stroke-linecap="round"/>`,
      });
      P({
        pts: rrect(CX - 180, CY - 372, 180, 60, 20),
        fill: "#5d6b80",
        lift: 0,
        jmp: 0,
        show: (t) => t > tRonronne - 0.1 && t < tDisZ + 1.2,
        over: (w, h) =>
          `<path d="M${w * 0.14} ${h * 0.5}q${w * 0.13} ${h * 0.5} ${w * 0.26} 0M${w * 0.62} ${h * 0.5}q${w * 0.13} ${h * 0.5} ${w * 0.26} 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      });
      [-90, 60].forEach((dx) =>
        P({
          pts: rrect(CX + dx - 34, CY - 60, 68, 70, 30),
          fill: "#6d7b90",
          stock: "sugar",
          lift: 8,
          jmp: 0,
        }),
      );
    },
  );
  // « ron ron » : les lettres qui vibrent
  letters("RON RON", 1180, 120, {
    size: 96,
    tin: tRonronne,
    tout: tDisZ + 0.4,
    layer: "fixed",
    jmp: 0,
    snd: false,
    anim: (t, s, i) => ({ y: 6 * Math.sin(t * 34 + i), r: 3 * Math.sin(t * 30 + i * 2) }),
  });
  P({
    layer: "front",
    pts: oval(-60, 1080, 300, 220, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(170, 60, "La prochaine fois : pourquoi les chats ronronnent ?", {
    tin: tProch + 0.2,
    fs: 52,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
{
  const S = set("B", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const B0 = T("b"),
    tRespire = cue("b-1", "respire"),
    tOxygene = cue("b-1", "oxygène"),
    tAir = cue("b-1", "l'air"),
    tPoumons = cue("b-1", "poumons"),
    B2 = cue("b-2"),
    tEau = cue("b-2", "l'eau"),
    tCache = cue("b-2", "caché"),
    tDissous = cue("b-2", "dissous"),
    tSucre = cue("b-2", "sucre"),
    tVerre = cue("b-2", "verre"),
    B3 = cue("b-3"),
    tInvisible = cue("b-3", "invisible"),
    C0 = T("c"),
    U0 = cue("d-3", "sous") - 0.3,
    tSous = cue("d-3", "sous"),
    tEnvers = cue("d-3", "l'envers"),
    tTrier = cue("d-3", "trier"),
    E0 = T("e");
  const WALL = 960, // la vitre : à gauche l'air, à droite l'eau
    FLOOR = 900;
  const breath = (t) => 0.5 + 0.5 * Math.sin((t - B0) * 2.4); // Zoé inspire (1), expire (0)
  const under = (t) => t > U0 - 0.5; // la deuxième fois : Zoé est sous l'eau
  sfx(tRespire, "pop", 0.5);
  sfx(tAir, "souffle", 0.35);
  sfx(tCache, "chime", 0.4);
  sfx(tSucre, "plouf", 0.3);
  sfx(tSous - 0.2, "bulles", 0.5);
  sfx(tTrier, "pop", 0.5);
  S.cam = camKeys([
    [B0, { x: 1380, y: 520, z: 1.3 }, "hold"],
    [tOxygene, { x: 1300, y: 520, z: 1.2 }, "lin"],
    [tAir - 0.3, { x: 960, y: 530, z: 1.0 }],
    [tAir + 0.4, { x: 520, y: 480, z: 1.5 }],
    [B2, { x: 524, y: 476, z: 1.56 }, "lin"],
    [tEau, { x: 1400, y: 520, z: 1.3 }],
    [tCache, { x: 1410, y: 510, z: 1.4 }, "lin"],
    [tSucre - 0.2, { x: 1440, y: 500, z: 1.44 }, "lin"],
    [tSucre + 0.4, { x: 300, y: 700, z: 1.9 }],
    [B3, { x: 304, y: 696, z: 2.0 }, "lin"],
    [B3 + 0.6, { x: 1400, y: 520, z: 1.25 }],
    [C0, { x: 1410, y: 516, z: 1.34 }, "lin"],
    // d-3 : Zoé sous l'eau
    [U0, { x: 1380, y: 540, z: 1.15 }, "hold"],
    [tEnvers, { x: 1390, y: 530, z: 1.22 }, "lin"],
    [tTrier, { x: 1250, y: 500, z: 1.7 }],
    [E0, { x: 1256, y: 496, z: 1.78 }, "lin"],
  ]);
  // --- à gauche l'air (la chambre), à droite l'eau (le grand aquarium) ---
  P({
    layer: "board",
    pts: rect(-600, -500, 1560, 2100),
    fill: "#f6dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  P({
    layer: "board",
    pts: rect(WALL, -500, 1700, 2100),
    fill: EAUC,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 5; i++)
    P({
      layer: "board",
      pts: blob(1150 + i * 260, 100 + ((i * 431) % 700), 240 + (i % 3) * 50, 130, 10, i + 5, 0.2),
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
    pts: band(-600, WALL, FLOOR, 1600, 4, 5, 200),
    fill: "#b3572c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(WALL, 2700, FLOOR + 30, 1600, 6, 10, 60),
    fill: "#e8c880",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  // --- l'oxygène : beaucoup dans l'air, un peu dans l'eau (caché, dissous) ---
  for (let i = 0; i < 26; i++) {
    const hx = 40 + rnd(i * 3 + 1) * 860,
      hy = 60 + rnd(i * 5 + 2) * 760;
    P({
      pts: o2pts(17),
      smooth: true,
      fill: O2,
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tOxygene - 0.3 + (i % 6) * 0.08,
      anim: (t) => {
        // quelques-unes sont aspirées par le nez de Zoé quand elle inspire
        const go =
          i < 6 && !under(t) && t > tAir ? Math.max(0, Math.sin((t - B0) * 2.4 + i * 0.4)) ** 3 : 0;
        return {
          x: lerp(hx + 20 * Math.sin(t * 0.9 + i), 520, go),
          y: lerp(hy + 16 * Math.cos(t * 0.8 + i * 2), 400, go),
          s: Math.min(1, (t - tOxygene + 0.3 - (i % 6) * 0.08) * 5) * (1 - 0.6 * go),
        };
      },
      over: o2over,
    });
  }
  for (let i = 0; i < 7; i++) {
    const hx = 1060 + rnd(i * 3 + 9) * 780,
      hy = 120 + rnd(i * 5 + 8) * 660;
    P({
      pts: o2pts(17),
      smooth: true,
      fill: O2,
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tCache - 0.3 + i * 0.1,
      anim: (t) => ({
        x: hx + 24 * Math.sin(t * 0.7 + i),
        y: hy + 18 * Math.cos(t * 0.6 + i * 2),
        s:
          EASES.back(lin(t, tCache - 0.3 + i * 0.1, tCache + i * 0.1)) *
          (1 + 0.3 * Math.max(0, wob(t, tInvisible + i * 0.05, 3, 5))),
        a: 0.55 + 0.45 * Math.sin(t * 3 + i) ** 2,
      }),
      over: o2over,
    });
  }
  // --- Zoé (à gauche) : ses poumons se gonflent et se dégonflent ---
  const ZX = 520,
    ZY = 560;
  personnage(ZX, ZY, {
    s: 1.25,
    suit: "#d9486e",
    pants: "#2f4a7a",
    coiffe: "couettes",
    hair: "#5a3a26",
    show: (t) => !under(t),
    anim: (t) => ({ y: -6 * breath(t) }),
    pose: (t) => ({
      aL: 16 + 6 * breath(t),
      aR: 16 + 6 * breath(t),
      mouth: breath(t) > 0.6 ? 1 : 0,
      eyes: 0,
    }),
  });
  const lungs = (cx, cy, k, show, act) =>
    [-1, 1].forEach((d) =>
      P({
        pts: [
          [cx + d * 8 * k, cy - 50 * k],
          [cx + d * 44 * k, cy - 30 * k],
          [cx + d * 52 * k, cy + 30 * k],
          [cx + d * 30 * k, cy + 56 * k],
          [cx + d * 8 * k, cy + 40 * k],
        ],
        smooth: true,
        fill: "#f6a5a0",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        pivot: [cx, cy],
        flow: true,
        show,
        anim: (t) => ({ s: act(t), y: -6 * breath(t) * (under(t) ? 0 : 1) }),
      }),
    );
  lungs(
    ZX,
    ZY - 10,
    1.25,
    (t) => t > tPoumons - 0.4 && t < tEau + 0.3,
    (t) => EASES.back(lin(t, tPoumons - 0.4, tPoumons)) * (0.85 + 0.25 * breath(t)),
  );
  // le verre et le sucre qui fond : on ne le voit plus, mais il est là
  const VX = 300,
    VY = FLOOR;
  P({
    pts: rrect(VX - 150, VY - 30, 300, 34, 12),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  const vb = clipbox(VX - 76, VY - 250, 152, 222);
  P({
    into: vb,
    pts: rect(VX - 76, VY - 200, 152, 180),
    fill: "#5fb0e0",
    alpha: 0.9,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 2 * Math.sin(t * 2.2) }),
  });
  P({
    into: vb,
    pts: rrect(VX - 30, 0, 60, 60, 8),
    fill: "#fbfdff",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    pivot: [VX, 30],
    flow: true,
    show: (t) => t > tSucre - 0.3 && t < tVerre + 1.6,
    anim: (t) => ({
      y: lerp(VY - 520, VY - 100, EASES.in(lin(t, tSucre - 0.3, tSucre))),
      s: 1 - 0.95 * E(t, tSucre + 0.2, tVerre + 1.4),
      r: 30 * lin(t, tSucre - 0.3, tVerre + 1.4),
    }),
  });
  for (let i = 0; i < 10; i++)
    P({
      into: vb,
      pts: oval(0, 0, 5, 5, 8),
      smooth: true,
      fill: "#fbfdff",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tSucre + 0.2,
      anim: (t) => {
        const u = E(t, tSucre + 0.2 + i * 0.08, tVerre + 1.2);
        return {
          x: VX + (rnd(i * 3 + 1) - 0.5) * 120 * u,
          y: VY - 70 - rnd(i * 5 + 2) * 110 * u,
          a: 0.9 * Math.sin(Math.min(1, u * 1.2) * Math.PI) + 0.15,
        };
      },
    });
  P({
    pts: rect(VX - 86, VY - 260, 172, 236),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 16,
    free: `<path d="M${VX - 80} ${VY - 254}L${VX - 70} ${VY - 34}H${VX + 70}L${VX + 80} ${VY - 254}" fill="#ffffff" fill-opacity=".14" stroke="#e9f6ff" stroke-width="10" stroke-linejoin="round"/>`,
  });
  // --- le poisson (à droite), dans son eau ---
  grosPoisson(1420, 520, {
    s: 0.8,
    show: (t) => !under(t),
    anim: (t) => ({ x: 20 * Math.sin(t * 0.8), y: 14 * Math.sin(t * 1.2) }),
  });
  // --- d-3 : Zoé sous l'eau. Ses poumons ne savent pas trier l'oxygène de l'eau ---
  personnage(1380, 520, {
    s: 1.2,
    suit: "#3a9d6e",
    pants: "#3a9d6e",
    coiffe: "couettes",
    hair: "#5a3a26",
    show: under,
    anim: (t) => ({
      y: 600 * (1 - EASES.out(lin(t, U0 - 0.4, U0 + 0.3))) * -1 + 10 * Math.sin(t * 1.6),
      r: 4 * Math.sin(t * 1.1),
    }),
    pose: (t) => ({
      aL: 60 + 20 * Math.sin(t * 2),
      aR: 60 - 20 * Math.sin(t * 2),
      lL: 14 * Math.sin(t * 2.4),
      lR: -14 * Math.sin(t * 2.4),
      mouth: 1,
      eyes: t > tTrier ? 2 : 0,
    }),
  });
  lungs(
    1380,
    510,
    1.2,
    (t) => under(t) && t > tEnvers - 0.3,
    (t) => EASES.back(lin(t, tEnvers - 0.3, tEnvers + 0.1)) * (1 + 0.04 * Math.sin(t * 8)),
  );
  bubbles(1330, 60, 100, 380, 5, { r: 12, speed: 80, fill: "#e8f6ff", jmp: 0, show: under });
  verdict(1560, 380, false, { r: 64, tin: tTrier, tout: E0 - 0.2, jmp: 0 });
  // la vitre de l'aquarium
  P({
    pts: rect(WALL - 14, -500, 28, 2100),
    fill: "#e9f6ff",
    alpha: 0.85,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "nous : l'oxygène de l'air, avec nos poumons", {
    tin: tPoumons - 0.2,
    tout: B2 + 0.2,
    fs: 52,
  });
  label(110, 930, "dans l'eau : un peu d'oxygène, dissous", {
    tin: tDissous - 0.2,
    tout: tSucre + 0.2,
    fs: 52,
  });
  label(110, 60, "comme le sucre fondu : invisible, mais là", {
    tin: tVerre,
    tout: B3 + 0.5,
    fs: 52,
    rot: -1.5,
  });
  label(110, 930, "nos poumons ne trient pas l'oxygène de l'eau", {
    tin: tTrier + 0.2,
    tout: E0 - 0.3,
    fs: 50,
  });
}

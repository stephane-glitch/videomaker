/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la cuisine. L'accroche (on coupe l'oignon, et c'est la fontaine), l'oignon « qui se défend », la bombe
//           lacrymogène en légume, les astuces (le frigo, les lunettes de piscine, le pain de mamie) et la fin :
//           de la neige dans le congélateur.
const OIGNON = "#d9a05a",
  CHAIR = "#f6efe0",
  GAZ = "#c3d64a",
  LARME = "#6fc0f0";
// un oignon entier ; (x, y) = son milieu. o : s, anim, show, layer, into
function oignon(x, y, o = {}) {
  const s = o.s ?? 1,
    base = { layer: o.layer, into: o.into, jmp: 0 },
    q = (dx, dy) => [x + dx * s, y + dy * s];
  return group({ pivot: [x, y + 90 * s], anim: o.anim, show: o.show, flow: true }, () => {
    // la tige sèche, les petites racines
    P({
      ...base,
      pts: [q(-16, -80), q(-6, -150), q(4, -110), q(14, -160), q(18, -80)],
      fill: "#b8823a",
      stock: "kraft",
      lift: 2,
    });
    [-30, -10, 10, 30].forEach((dx, k) =>
      P({
        ...base,
        pts: curveStrip([q(dx * 0.5, 84), q(dx, 104 + (k % 2) * 8)], 5 * s),
        fill: "#e8d8b0",
        lift: 1,
      }),
    );
    P({
      ...base,
      pts: [
        q(0, -92),
        q(70, -60),
        q(104, 10),
        q(70, 78),
        q(0, 94),
        q(-70, 78),
        q(-104, 10),
        q(-70, -60),
      ],
      smooth: true,
      fill: o.fill || OIGNON,
      stock: "sugar",
      lift: 5,
      res: 2,
      over: (w, h) =>
        [-0.26, -0.1, 0.1, 0.26]
          .map(
            (k) =>
              `<path d="M${w * 0.5} ${h * 0.03}C${w * (0.5 + k * 2.2)} ${h * 0.3} ${w * (0.5 + k * 2.2)} ${h * 0.7} ${w * 0.5} ${h * 0.97}" stroke="#b8823a" stroke-width="${4 * s}" fill="none" opacity=".6"/>`,
          )
          .join("") +
        `<ellipse cx="${w * 0.3}" cy="${h * 0.34}" rx="${w * 0.08}" ry="${h * 0.14}" fill="#fff" opacity=".35" transform="rotate(20 ${w * 0.3} ${h * 0.34})"/>`,
    });
    if (o.more) o.more(base, s, q);
  });
}
// une moitié d'oignon, posée à plat (on voit ses anneaux) ; (x, y) = milieu de la base
function demiOignon(x, y, o = {}) {
  const s = o.s ?? 1;
  return P({
    layer: o.layer,
    into: o.into,
    pts: [
      [x - 100 * s, y],
      [x - 84 * s, y - 60 * s],
      [x - 40 * s, y - 96 * s],
      [x + 40 * s, y - 96 * s],
      [x + 84 * s, y - 60 * s],
      [x + 100 * s, y],
    ],
    smooth: false,
    fill: CHAIR,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 2,
    pivot: [x, y],
    flow: true,
    show: o.show,
    anim: o.anim,
    over: (w, h) =>
      [0.86, 0.66, 0.46, 0.26]
        .map(
          (k) =>
            `<path d="M${w * (0.5 - 0.5 * k)} ${h}A${w * 0.5 * k} ${h * k} 0 0 1 ${w * (0.5 + 0.5 * k)} ${h}" stroke="#c9a0c8" stroke-width="${5 * s}" fill="none"/>`,
        )
        .join("") +
      `<path d="M0 ${h}A${w * 0.5} ${h} 0 0 1 ${w} ${h}" stroke="${OIGNON}" stroke-width="${12 * s}" fill="none"/>`,
  });
}
// le gaz de l'oignon : des volutes vert-jaune qui montent de (x, y) en boucle. o : n, h, w, show, amp(t), layer, into
function gaz(x, y, o = {}) {
  const n = o.n ?? 6;
  for (let i = 0; i < n; i++)
    P({
      layer: o.layer,
      into: o.into,
      pts: blob(0, 0, 26, 18, 8, i, 0.25),
      smooth: true,
      fill: GAZ,
      lift: 0,
      jmp: 0,
      flow: true,
      show: o.show,
      anim: (t) => {
        const u = (((t * (o.v ?? 0.5) + i / n) % 1) + 1) % 1,
          p = o.vers
            ? o.vers(u, i, t)
            : [x + (o.w ?? 60) * Math.sin(u * 5 + i * 2) * (0.3 + u), y - (o.h ?? 300) * u];
        return {
          x: p[0],
          y: p[1],
          s: (0.5 + 1.2 * u) * (o.amp ? o.amp(t) : 1),
          a: 0.85 * Math.sin(u * Math.PI),
          r: t * 40 + i * 50,
        };
      },
    });
}
// deux fontaines de larmes qui partent des yeux (ex, ey) = entre les deux yeux
function fontaines(ex, ey, o = {}) {
  [-1, 1].forEach((d) => {
    for (let i = 0; i < 6; i++)
      P({
        layer: o.layer,
        pts: [
          [0, -16],
          [10, 2],
          [0, 12],
          [-10, 2],
        ],
        smooth: true,
        fill: LARME,
        lift: 1,
        jmp: 0,
        flow: true,
        show: o.show,
        anim: (t) => {
          const u = (((t * 1.5 + i / 6) % 1) + 1) % 1,
            k = o.force ? o.force(t) : 1,
            at = o.at ? o.at(t) : [0, 0];
          return {
            x: ex + at[0] + d * (24 + 190 * u * k),
            y: ey + at[1] - 150 * u * k + 440 * u * u,
            r: d * (20 + 120 * u),
            s: (0.8 + 0.5 * u) * Math.min(1, k * 2),
          };
        },
      });
  });
}
{
  const S = set("A", [
    ["board", 0.94],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const tCoupe = cue("a-1", "coupe"),
    tOignon = cue("a-1", "oignon"),
    tSoupe = cue("a-1", "soupe"),
    tPleure = cue("a-1", "pleure"),
    tPourtant = cue("a-1", "Pourtant"),
    tTriste = cue("a-1", "triste"),
    tDis = cue("a-1", "Dis"),
    tOignons = cue("a-1", "oignons"),
    G0 = T("g"),
    B0 = T("b"),
    tDefend = cue("b-1", "défend"),
    tRegarde = cue("b-1", "Regarde"),
    BC = cue("b-1", "près") - 0.3,
    K0 = cue("b-4") - 0.25,
    tBombe = cue("b-4", "bombe"),
    tLegume = cue("b-4", "légume"),
    C0 = T("c"),
    D0 = T("d"),
    tRien = cue("d-1", "rien"),
    tPresque = cue("d-1", "presque"),
    D2 = cue("d-2") - 0.25,
    E0 = T("e"),
    tAstuce = cue("e-1", "astuce"),
    tTrois = cue("e-2", "Trois"),
    tFrigo = cue("e-2", "frigo"),
    tFroid = cue("e-2", "froid"),
    tEndort = cue("e-2", "endort"),
    EB = cue("e-2", "Prends") - 0.3,
    EA = cue("e-2", "alors") - 0.55,
    tLunettes = cue("e-2", "lunettes"),
    E3 = cue("e-3") - 0.25,
    tMarche = cue("e-3", "marche"),
    tVois = cue("e-3", "vois"),
    tPlus = cue("e-3", "plus", 1),
    E4 = cue("e-4") - 0.25,
    tPain = cue("e-4", "pain"),
    tMamie = cue("e-4", "mamie"),
    E5 = cue("e-5") - 0.25,
    tPas = cue("e-5", "pas"),
    tYeux = cue("e-5", "yeux"),
    tDisPas = cue("e-5", "dis"),
    Z0 = T("z"),
    tRange = cue("z-1", "range"),
    tOh = cue("z-1", "Oh"),
    tNeige = cue("z-1", "neige"),
    tDisZ = cue("z-1", "Dis"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const SOL = 770, // le dessus du plan de travail
    KX = 720, // l'enfant
    KY = 520,
    KS = 1.2,
    OX = 1060, // l'oignon sur sa planche
    OY = SOL - 126,
    EYE = [KX, KY - 162 * KS],
    FRX = 1500; // le frigo
  // quand est-ce qu'on pleure ?
  const pleure = (t) =>
    t < G0 + 1
      ? E(t, tPleure - 0.4, tPleure)
      : t > E0 - 0.5 && t < tLunettes - 0.2
        ? 1
        : t > tPas - 0.3 && t < Z0
          ? E(t, tPas - 0.3, tPas + 0.2)
          : 0;
  const lunettes = (t) => t > tLunettes - 0.15 && t < E4 + 0.2;
  const coupe1 = tCoupe + 0.1, // le premier coup de couteau
    coupes = [coupe1, tOignon + 0.45, tSoupe + 0.3, tMarche + 0.3, tVois - 0.2, tVois + 0.5];
  const coup = (t) =>
    coupes.reduce(
      (m, tc) => Math.max(m, t > tc - 0.25 && t < tc + 0.25 ? 1 - Math.abs(t - tc) * 4 : 0),
      0,
    );
  const ouvert = (t) => t >= coupe1; // l'oignon est coupé en deux
  const enZ = (t) => t > Z0 - 1,
    frigoOuvert = (t) => E(t, tFrigo - 0.5, tFrigo - 0.1) * (1 - E(t, EB - 0.5, EB - 0.1)),
    tiroir = (t) => EASES.out(lin(t, tOh - 0.6, tOh));
  coupes.slice(0, 3).forEach((tc) => sfx(tc, "tic", 0.5));
  coupes.slice(3).forEach((tc) => sfx(tc, "tic", 0.45));
  sfx(0.3, "bulles", 0.25);
  sfx(tPleure - 0.3, "goutte", 0.5);
  sfx(tPleure + 0.2, "pluie", 0.2);
  sfx(tTriste + 0.2, "pop", 0.4);
  sfx(tDefend - 0.2, "pop-gros", 0.4);
  sfx(tBombe + 0.3, "souffle", 0.5);
  sfx(tFrigo - 0.5, "porte", 0.4);
  sfx(tEndort, "glacons", 0.3);
  sfx(tLunettes, "pop", 0.5);
  sfx(tPain, "pop", 0.4);
  sfx(tPas + 0.1, "pop-gros", 0.3);
  sfx(tDisPas + 0.3, "chime", 0.35);
  sfx(tOh - 0.6, "porte", 0.4);
  sfx(tOh, "glacons", 0.4);
  sfx(tNeige, "chime", 0.4);
  S.cam = camKeys([
    [0, { x: 900, y: 540, z: 1.25 }],
    [tCoupe - 0.2, { x: 910, y: 544, z: 1.3 }, "lin"],
    [coupe1, { x: OX - 40, y: OY - 40, z: 1.9 }],
    [tSoupe + 0.6, { x: OX - 50, y: OY - 60, z: 2.0 }, "lin"],
    [tPleure - 0.2, { x: KX + 60, y: EYE[1] + 60, z: 1.7 }],
    [tPourtant, { x: KX + 70, y: EYE[1] + 70, z: 1.78 }, "lin"],
    [tTriste, { x: 760, y: 500, z: 1.3 }],
    [tDis, { x: 770, y: 504, z: 1.35 }, "lin"],
    [tDis + 0.8, { x: 960, y: 540, z: 1.0 }],
    [G0, { x: 950, y: 540, z: 1.05 }, "lin"],
    // b-1 : « l'oignon se défend ! »
    [B0, { x: OX - 80, y: OY - 60, z: 1.6 }, "hold"],
    [tRegarde, { x: OX - 60, y: OY - 60, z: 1.7 }, "lin"],
    [BC, { x: OX - 110, y: OY - 30, z: 4.2 }, "in"],
    // b-4 : la bombe lacrymogène en légume
    [K0, { x: OX - 40, y: OY - 80, z: 1.7 }, "hold"],
    [tLegume, { x: OX - 60, y: OY - 120, z: 1.5 }, "lin"],
    [C0, { x: OX - 70, y: OY - 140, z: 1.45 }, "lin"],
    // d-1 : « je ne lui ai rien fait… enfin, presque »
    [D0, { x: 900, y: 540, z: 1.2 }, "hold"],
    [tRien, { x: 890, y: 536, z: 1.26 }, "lin"],
    [tPresque - 0.3, { x: OX - 30, y: SOL - 60, z: 2.2 }],
    [D2, { x: OX - 20, y: SOL - 60, z: 2.3 }, "lin"],
    // e : les astuces
    [E0, { x: 860, y: 520, z: 1.3 }, "hold"],
    [tTrois, { x: 870, y: 520, z: 1.36 }, "lin"],
    [tFrigo - 0.3, { x: FRX + 190, y: 420, z: 1.6 }],
    [tEndort + 0.5, { x: FRX + 190, y: 400, z: 1.9 }, "lin"],
    [EB, { x: FRX + 190, y: 400, z: 1.95 }, "lin"],
    [EA, { x: 800, y: 500, z: 1.2 }, "hold"],
    [tLunettes, { x: KX, y: EYE[1] + 40, z: 2.2 }],
    [E3, { x: KX + 10, y: EYE[1] + 44, z: 2.3 }, "lin"],
    [tMarche + 0.4, { x: 880, y: 520, z: 1.3 }],
    [tVois, { x: 960, y: 600, z: 1.5 }, "lin"],
    [E4, { x: 970, y: 604, z: 1.56 }, "lin"],
    [tPain, { x: KX + 20, y: EYE[1] + 80, z: 1.9 }],
    [tMamie - 0.3, { x: KX + 20, y: EYE[1] + 80, z: 1.96 }, "lin"],
    [tMamie + 0.2, { x: 330, y: 300, z: 2.0 }],
    [E5, { x: 336, y: 300, z: 2.08 }, "lin"],
    [tPas, { x: 800, y: 480, z: 1.3 }],
    [tYeux, { x: 780, y: 440, z: 1.5 }, "lin"],
    [tDisPas + 0.2, { x: 420, y: 330, z: 1.8 }],
    [Z0 - 0.3, { x: 426, y: 330, z: 1.86 }, "lin"],
    // z : le congélateur
    [Z0, { x: 1200, y: 560, z: 1.15 }, "hold"],
    [tRange + 0.6, { x: 1400, y: 600, z: 1.3 }, "lin"],
    [tOh, { x: FRX + 180, y: 800, z: 1.9 }],
    [tDisZ, { x: FRX + 170, y: 780, z: 2.0 }, "lin"],
    [Z2 + 0.2, { x: 1300, y: 600, z: 1.2 }],
    [END, { x: 1290, y: 596, z: 1.26 }, "lin"],
  ]);
  // --- la cuisine : le carrelage du mur, la fenêtre, le plan de travail ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#cfe6ee",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 16 },
        (_, k) => `<path d="M${k * 190 + 60} 0V${h}" stroke="#b6d4de" stroke-width="6"/>`,
      ).join("") +
      Array.from(
        { length: 10 },
        (_, k) => `<path d="M0 ${k * 190 + 100}H${w}" stroke="#b6d4de" stroke-width="6"/>`,
      ).join(""),
  });
  fenetre(60, 110, 250, 300, { layer: "board" });
  // le portrait de mamie
  group(
    {
      pivot: [330, 300],
      flow: true,
      anim: (t) => ({ r: -3 + 3 * Math.max(0, wob(t, tDisPas + 0.3, 2.5, 4)) }),
    },
    () => {
      P({
        layer: "board",
        pts: rrect(210, 150, 240, 300, 30),
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
      P({
        layer: "board",
        pts: rrect(232, 172, 196, 256, 22),
        fill: "#f6c9d2",
        stock: "sugar",
        lift: 1,
        jmp: 0,
      });
      P({
        layer: "board",
        pts: oval(330, 250, 70, 60, 14),
        smooth: true,
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 1,
        jmp: 0,
      });
      P({
        layer: "board",
        pts: oval(330, 220, 34, 30, 12),
        smooth: true,
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      P({
        layer: "board",
        pts: oval(330, 310, 62, 66, 18),
        smooth: true,
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.33}" cy="${h * 0.44}" r="17" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="${w * 0.67}" cy="${h * 0.44}" r="17" fill="none" stroke="${INK}" stroke-width="5"/><path d="M${w * 0.46} ${h * 0.44}h${w * 0.08}" stroke="${INK}" stroke-width="5"/><circle cx="${w * 0.33}" cy="${h * 0.44}" r="5" fill="${INK}"/><circle cx="${w * 0.67}" cy="${h * 0.44}" r="5" fill="${INK}"/><path d="M${w * 0.34} ${h * 0.72}q${w * 0.16} ${h * 0.12} ${w * 0.32} 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${w * 0.2}" cy="${h * 0.62}" r="9" fill="#f08a9a" opacity=".6"/><circle cx="${w * 0.8}" cy="${h * 0.62}" r="9" fill="#f08a9a" opacity=".6"/>`,
      });
      // le clin d'œil de mamie (« ne le dis pas à mamie ! »)
      P({
        layer: "board",
        pts: rect(332, 290, 44, 34),
        fill: "#f2c9a0",
        lift: 0,
        pad: 0,
        jmp: 0,
        show: (t) => t > tDisPas + 0.3 && t < tDisPas + 0.9,
        over: (w, h) =>
          `<path d="M6 ${h / 2}q${w / 2 - 6} 14 ${w - 12} 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      });
      // … et son bout de pain
      P({
        layer: "board",
        pts: rrect(300, 348, 110, 30, 14),
        fill: "#e0a45a",
        stock: "kraft",
        lift: 3,
        jmp: 0,
        rot: -8,
        show: (t) => t > tMamie - 0.2,
      });
    },
  );
  // la marmite de soupe, sur sa plaque
  P({ pts: rrect(170, SOL - 150, 280, 150, 30), fill: "#d9482f", stock: "sugar", lift: 5, jmp: 0 });
  P({ pts: rrect(150, SOL - 170, 320, 34, 14), fill: "#b8301c", stock: "sugar", lift: 6, jmp: 0 });
  [150, 440].forEach((x) =>
    P({ pts: rrect(x - 30, SOL - 120, 44, 24, 10), fill: "#2a2f3a", lift: 2, jmp: 0 }),
  );
  for (let i = 0; i < 4; i++)
    P({
      pts: blob(0, 0, 34, 24, 8, i, 0.2),
      smooth: true,
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * 0.35 + i / 4) % 1) + 1) % 1;
        return {
          x: 310 + 40 * Math.sin(u * 5 + i),
          y: SOL - 180 - 220 * u,
          s: 0.6 + u,
          a: 0.6 * Math.sin(u * Math.PI),
        };
      },
    });
  // --- l'enfant, derrière le plan de travail ---
  personnage(KX, KY, {
    s: KS,
    suit: "#3a9d6e",
    pants: "#2f4a7a",
    coiffe: "couettes",
    hair: "#5a3a26",
    anim: (t) => ({ y: 4 * Math.sin(t * 2.2) - 10 * coup(t), r: 2 * Math.sin(t * 1.3) }),
    pose: (t) => {
      const c = pleure(t) > 0.5 && !lunettes(t);
      return {
        aL: 24,
        aR: 60 - 30 * coup(t),
        head: 3 * Math.sin(t * 1.5) + (t > D0 && t < D2 ? -8 : 0),
        eyes: c ? 1 : t > tPresque - 0.4 && t < D2 ? 0 : 0,
        mouth: c ? 2 : lunettes(t) ? 0 : t > tPain - 0.1 && t < Z0 ? 1 : 0,
        look: t > tPresque - 0.5 && t < D2 ? [-6, -4] : [4, 4],
      };
    },
  });
  // ses lunettes de piscine
  group(
    {
      pivot: EYE,
      flow: true,
      show: lunettes,
      anim: (t) => ({
        y:
          4 * Math.sin(t * 2.2) -
          300 * (1 - EASES.back(lin(t, tLunettes - 0.15, tLunettes + 0.15))),
        r: 2 * Math.sin(t * 1.3),
      }),
    },
    () => {
      P({ pts: rrect(EYE[0] - 80, EYE[1] - 14, 160, 28, 10), fill: "#2a2f3a", lift: 2, jmp: 0 });
      [-1, 1].forEach((d) =>
        P({
          pts: oval(EYE[0] + d * 28, EYE[1], 27, 23, 14),
          smooth: true,
          fill: "#2f6fd0",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          over: (w, h) =>
            `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.33}" ry="${h * 0.3}" fill="#bfe6ff"/><ellipse cx="${w * 0.4}" cy="${h * 0.38}" rx="5" ry="3" fill="#fff"/>`,
        }),
      );
    },
  );
  // son bout de pain dans la bouche (l'astuce de mamie)
  P({
    pts: rrect(KX - 14, KY - 150, 150, 40, 18),
    fill: "#e0a45a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    rot: -6,
    pivot: [KX, KY - 130],
    flow: true,
    show: (t) => t > tPain - 0.15 && t < Z0,
    anim: (t) => ({ s: EASES.back(lin(t, tPain - 0.15, tPain + 0.15)), y: 4 * Math.sin(t * 2.2) }),
    over: (w, h) =>
      [0.3, 0.5, 0.7]
        .map(
          (k) =>
            `<path d="M${w * k} ${h * 0.25}l${w * 0.06} ${h * 0.5}" stroke="#b8823a" stroke-width="5" stroke-linecap="round"/>`,
        )
        .join(""),
  });
  // ses fontaines de larmes
  fontaines(EYE[0], EYE[1] + 4, {
    show: (t) => pleure(t) > 0.05 && !lunettes(t),
    force: pleure,
    at: (t) => [0, 4 * Math.sin(t * 2.2)],
  });
  // --- le plan de travail (devant l'enfant) ---
  P({
    pts: rect(-500, SOL, 2920, 60, 2, 2),
    fill: "#e8c890",
    stock: "kraft",
    lift: 5,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-500, SOL + 56, 2920, 900, 3, 2),
    fill: "#3f8f8a",
    stock: "sugar",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  [300, 900, 1500].forEach((x) =>
    P({ pts: rrect(x, SOL + 150, 180, 26, 12), fill: "#2f6a66", lift: 3, jmp: 0 }),
  );
  // la planche à découper
  P({
    pts: rrect(OX - 290, SOL - 36, 580, 40, 14),
    fill: "#c98f4a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  // --- l'oignon : entier, puis coupé en deux ---
  const oignonLa = (t) => t < tFrigo - 0.6 || (t > EA - 0.2 && t < tRange - 0.2); // il est sur la planche
  gaz(OX, OY - 20, { show: (t) => ouvert(t) && oignonLa(t) && t < D0, h: 380, w: 90 });
  // quand on a les lunettes, le gaz rebondit dessus ; sinon il file vers les yeux
  gaz(0, 0, {
    n: 5,
    show: (t) => t > EA && t < Z0 - 0.3,
    v: 0.6,
    vers: (u, i, t) => {
      const b = lunettes(t) && u > 0.8 ? (u - 0.8) * 5 : 0;
      return [
        lerp(OX - 40, EYE[0] + 60, Math.min(u, 0.8) / 0.8) + 200 * b,
        lerp(OY - 40, EYE[1] + 20, Math.min(u, 0.8) / 0.8) -
          60 * Math.sin((Math.min(u, 0.8) / 0.8) * Math.PI) -
          160 * b,
      ];
    },
  });
  oignon(OX, OY, {
    show: (t) => !ouvert(t),
    anim: (t) => ({ sy: 1 - 0.12 * coup(t), y: 6 * coup(t) }),
  });
  [-1, 1].forEach((d) =>
    demiOignon(OX + d * 110, SOL - 36, {
      show: (t) =>
        ouvert(t) &&
        oignonLa(t) &&
        !(t > K0 - 0.2 && t < C0 + 0.3) &&
        !(t > D0 - 0.5 && t < D2 + 0.5),
      anim: (t) => ({
        x: -d * 110 * (1 - EASES.out(lin(t, coupe1, coupe1 + 0.3))),
        r:
          d * 8 * Math.max(0, wob(t, coupe1 + 0.2, 3, 5)) +
          (t > B0 && t < BC
            ? 4 *
              Math.sin(t * 14) *
              E(t, tDefend - 0.3, tDefend) *
              (1 - E(t, tRegarde - 0.2, tRegarde))
            : 0),
        y:
          -40 *
          Math.abs(Math.sin((t - tDefend + 0.3) * 8)) *
          (t > tDefend - 0.3 && t < tRegarde - 0.2 ? 1 : 0),
      }),
    }),
  );
  // « l'oignon se défend ! » : deux petits gants de boxe
  [-1, 1].forEach((d) =>
    P({
      pts: oval(OX + d * 240, SOL - 110, 44, 40, 14),
      smooth: true,
      fill: "#d9482f",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      pivot: [OX + d * 110, SOL - 80],
      flow: true,
      show: (t) => t > tDefend - 0.35 && t < tRegarde + 0.1,
      anim: (t) => ({
        s:
          EASES.back(lin(t, tDefend - 0.35, tDefend - 0.05)) *
          (1 - E(t, tRegarde - 0.2, tRegarde + 0.1)),
        x: d * 50 * Math.max(0, Math.sin((t - tDefend) * 16 + (d > 0 ? 0 : Math.PI))),
        y: -40 * Math.abs(Math.sin((t - tDefend + 0.3) * 8)),
      }),
      over: (w, h) =>
        `<rect x="${w * 0.2}" y="${h * 0.7}" width="${w * 0.6}" height="${h * 0.2}" rx="6" fill="#fbf8f0"/>`,
    }),
  );
  // --- b-4 : la bombe lacrymogène… en légume ---
  oignon(OX, OY - 10, {
    s: 1.15,
    show: (t) => t > K0 - 0.2 && t < C0 + 0.3,
    anim: (t) => ({
      s: EASES.back(lin(t, K0 - 0.1, K0 + 0.25)),
      sy: 1 - 0.1 * Math.max(0, Math.sin((t - tBombe) * 9)) * (t > tBombe ? 1 : 0),
    }),
    more: (base, s, q) => {
      // le bouton-poussoir, la buse
      P({
        ...base,
        pts: rrect(OX - 30, OY - 200, 60, 44, 10),
        fill: "#d9482f",
        stock: "sugar",
        lift: 6,
      });
      P({ ...base, pts: rect(OX - 60, OY - 188, 34, 14), fill: "#2a2f3a", lift: 1 });
      P({
        ...base,
        pts: rrect(OX - 44, OY - 160, 88, 30, 8),
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 5,
      });
      // l'étiquette : attention, ça pique
      P({
        ...base,
        pts: [q(0, -34), q(44, 40), q(-44, 40)],
        fill: "#ffd84a",
        stock: "sugar",
        lift: 2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.84}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${50 * s}" fill="${INK}">!</text>`,
      });
    },
  });
  for (let i = 0; i < 10; i++)
    P({
      pts: blob(0, 0, 30, 22, 8, i, 0.25),
      smooth: true,
      fill: GAZ,
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tBombe + 0.2 && t < C0 + 0.3,
      anim: (t) => {
        const u = ((((t - tBombe) * 1.3 + i / 10) % 1) + 1) % 1,
          a = Math.PI + (rnd(i * 3) - 0.5) * 0.9;
        return {
          x: OX - 70 + Math.cos(a) * 420 * u,
          y: OY - 190 + Math.sin(a) * 300 * u - 60 * u,
          s: 0.4 + 1.8 * u,
          a: 0.85 * (1 - u),
          r: t * 60,
        };
      },
    });
  letters("PSCHITT !", 380, 110, {
    size: 110,
    tin: tBombe + 0.25,
    tout: C0 - 0.1,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  // --- le couteau ---
  group(
    {
      pivot: [OX + 150, OY - 190],
      flow: true,
      show: (t) => t < tFrigo - 0.6 || t > EA - 0.2,
      anim: (t) => ({
        y: 150 * coup(t) + 6 * Math.sin(t * 2),
        r: -24 + 18 * coup(t),
        x:
          (t > tVois - 0.4 && t < E4 ? 230 * E(t, tVois - 0.4, tVois - 0.25) : 0) -
          (t > K0 - 0.3 && t < C0 + 0.3 ? 900 : 0) +
          (t > D0 && t < D2 ? 260 : 0) +
          (enZ(t) ? 320 : 0),
      }),
    },
    () => {
      P({
        pts: [
          [OX - 120, OY - 210],
          [OX + 150, OY - 222],
          [OX + 150, OY - 160],
          [OX - 60, OY - 160],
        ],
        fill: "#dfe4ea",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      P({
        pts: rrect(OX + 146, OY - 226, 170, 52, 20),
        fill: "#2a2f3a",
        stock: "sugar",
        lift: 9,
        jmp: 0,
      });
    },
  );
  // la carotte qu'on coupe à la place (« je n'y vois plus rien »)
  P({
    pts: [
      [OX + 150, SOL - 70],
      [OX + 400, SOL - 50],
      [OX + 150, SOL - 28],
    ],
    smooth: true,
    fill: "#f2812e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 3,
    show: (t) => t > E0 - 0.5 && t < Z0 - 0.3,
  });
  eclabousse(tVois - 0.2, OX + 300, SOL - 60, 6, { seed: 3, v: 300, fill: "#f2812e" });
  eclabousse(tVois + 0.5, OX + 330, SOL - 60, 6, { seed: 8, v: 300, fill: "#f2812e" });
  // « je ne suis même pas triste ! »
  P({
    pts: oval(1180, 250, 86, 86, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tTriste - 0.5,
    tout: tDis + 0.3,
    from: [80, -60, 14],
    over: (w, h) =>
      `<circle cx="${w * 0.34}" cy="${h * 0.42}" r="9" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.42}" r="9" fill="${INK}"/><path d="M${w * 0.3} ${h * 0.72}q${w * 0.2} ${-h * 0.2} ${w * 0.4} 0" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${w * 0.3} ${h * 0.52}q-6 14 0 22q6 -8 0 -22z" fill="${LARME}"/>`,
  });
  verdict(1270, 180, false, { r: 50, tin: tTriste + 0.1, tout: tDis + 0.3, jmp: 0 });
  letters("?", 1420, 150, {
    size: 150,
    tin: tOignons - 0.2,
    tout: G0 + 0.2,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // d-1 : « enfin, presque » : l'oignon en rondelles, avec un petit drapeau blanc
  [0, 1, 2, 3, 4].forEach((k) =>
    P({
      pts: oval(OX - 150 + k * 76, SOL - 60, 36, 26, 14),
      smooth: true,
      fill: CHAIR,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      show: (t) => t > D0 - 0.5 && t < D2 + 0.5,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.3}" ry="${h * 0.28}" fill="none" stroke="#c9a0c8" stroke-width="4"/><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.14}" ry="${h * 0.12}" fill="none" stroke="#c9a0c8" stroke-width="4"/>`,
    }),
  );
  group(
    {
      pivot: [OX + 180, SOL - 40],
      flow: true,
      show: (t) => t > tPresque - 0.4 && t < D2 + 0.5,
      anim: (t) => ({
        s: EASES.back(lin(t, tPresque - 0.4, tPresque - 0.1)),
        r: 10 * Math.sin(t * 7),
      }),
    },
    () => {
      P({ pts: rect(OX + 176, SOL - 190, 8, 150), fill: "#8a5a3a", lift: 1, jmp: 0 });
      P({
        pts: rect(OX + 184, SOL - 190, 90, 60, 2, 3),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  // --- le frigo (en haut) et le congélateur (le tiroir du bas) ---
  P({
    pts: rrect(FRX, 110, 380, 900, 30),
    fill: "#e8edf4",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  const fb = clipbox(FRX + 24, 134, 332, 500, "world", false);
  P({ into: fb, pts: rect(FRX + 24, 134, 332, 500), fill: "#fff6d8", lift: 0, pad: 0, jmp: 0 });
  [300, 470].forEach((y) =>
    P({ into: fb, pts: rect(FRX + 24, y, 332, 12), fill: "#c9d4de", lift: 1, jmp: 0 }),
  );
  P({
    into: fb,
    pts: rrect(FRX + 50, 210, 60, 90, 14),
    fill: "#fbfdff",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    into: fb,
    pts: rrect(FRX + 250, 360, 70, 110, 14),
    fill: "#f2b134",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  // l'oignon au frais : il grelotte, avec son écharpe, et son gaz s'endort
  oignon(FRX + 190, 380, {
    into: fb,
    s: 0.72,
    show: (t) => t > tFrigo - 0.7 && t < EA,
    anim: (t) => ({
      x: 5 * Math.sin(t * 38) * (1 - 0.7 * E(t, tEndort, tEndort + 1)),
      r: 3 * Math.sin(t * 2),
    }),
    more: (base, s, q) => {
      P({
        ...base,
        pts: rrect(FRX + 190 - 70, 380 + 10, 140, 26, 12),
        fill: "#d9482f",
        stock: "sugar",
        lift: 1,
      });
      P({
        ...base,
        pts: rrect(FRX + 190 + 30, 380 + 20, 26, 70, 10),
        fill: "#d9482f",
        stock: "sugar",
        lift: 1,
      });
    },
  });
  gaz(FRX + 190, 300, {
    into: fb,
    n: 3,
    h: 120,
    w: 30,
    v: 0.18,
    show: (t) => t > tFrigo - 0.3 && t < EA,
    amp: (t) => 1 - 0.6 * E(t, tEndort - 0.2, tEndort + 0.6),
  });
  letters("ZZZ", FRX + 120, 150, {
    size: 56,
    tin: tEndort,
    tout: EB - 0.3,
    jmp: 0,
    snd: false,
    col: [["#bfe6ff", INK]],
  });
  // la porte du frigo : elle s'ouvre en se repliant vers la droite
  P({
    pts: rrect(FRX + 16, 126, 348, 516, 22),
    fill: "#dfe6ee",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    pivot: [FRX + 364, 380],
    flow: true,
    anim: (t) => ({ sx: 1 - 0.86 * frigoOuvert(t) }),
    over: (w, h) =>
      `<rect x="24" y="${h * 0.36}" width="16" height="${h * 0.28}" rx="8" fill="#9aa6b4"/>`,
  });
  // le congélateur : un tiroir qui s'avance, plein de givre et de neige
  const tb = clipbox(FRX + 24, 664, 332, 320, "world", false);
  P({ into: tb, pts: rect(FRX + 24, 664, 332, 320), fill: "#dff1fb", lift: 0, pad: 0, jmp: 0 });
  P({
    into: tb,
    pts: band(FRX + 24, FRX + 356, 860, 1000, 4, 16, 50),
    fill: "#fbfdff",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    into: tb,
    pts: blob(FRX + 250, 850, 90, 50, 9, 3, 0.2),
    smooth: true,
    fill: "#fbfdff",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  demiOignon(FRX + 130, 880, {
    into: tb,
    s: 0.6,
    show: (t) => t > tOh + 0.3,
    anim: (t) => ({ y: -300 * (1 - EASES.out(lin(t, tOh + 0.3, tOh + 0.8))) }),
  });
  for (let i = 0; i < 12; i++) {
    const x = FRX + 40 + rnd(i * 3 + 1) * 300;
    P({
      into: tb,
      pts: starPts(0, 0, 13, 5, 6, i),
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tOh - 0.3,
      anim: (t) => {
        const u = (((t * 0.3 + rnd(i * 7)) % 1) + 1) % 1;
        return {
          x: x + 20 * Math.sin(t * 2 + i),
          y: 680 + 220 * u,
          r: t * 80 + i * 40,
          s: 0.7 + 0.6 * rnd(i),
        };
      },
    });
  }
  P({
    pts: rrect(FRX + 16, 656, 348, 336, 22),
    fill: "#dfe6ee",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    pivot: [FRX + 190, 656],
    flow: true,
    anim: (t) => ({ sy: 1 - 0.8 * tiroir(t) }),
    over: (w, h) =>
      `<rect x="${w * 0.36}" y="20" width="${w * 0.28}" height="16" rx="8" fill="#9aa6b4"/>`,
  });
  letters("3", 1300, 150, {
    size: 150,
    tin: tTrois - 0.1,
    tout: tFrigo - 0.5,
    shift: 1,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  verdict(KX + 240, EYE[1] - 60, true, { r: 56, tin: tMarche, tout: tVois - 0.2, jmp: 0 });
  verdict(KX + 240, EYE[1] - 60, false, { r: 56, tin: tPas + 0.1, tout: tDisPas - 0.1, jmp: 0 });
  P({
    layer: "front",
    pts: oval(-60, 1100, 300, 220, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "astuce n° 1 : l'oignon au frigo, le froid endort le gaz", {
    tin: tFroid,
    tout: EB - 0.2,
    fs: 50,
  });
  label(110, 930, "astuce n° 3 : les lunettes de piscine !", {
    tin: tLunettes + 0.3,
    tout: E4 - 0.1,
    fs: 54,
  });
  label(110, 930, "le pain dans la bouche : ça ne marche pas", {
    tin: tPas + 0.3,
    tout: Z0 - 0.4,
    fs: 54,
  });
  label(150, 60, "La prochaine fois : comment se forme la neige ?", {
    tin: tProch + 0.2,
    fs: 54,
    rot: -1.5,
    from: [0, -90, -4],
  });
}

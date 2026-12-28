/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// une goutte d'eau avec une frimousse
const goutteP = (x, y, r, o = {}) =>
  P({
    jmp: 0,
    snd: false,
    flow: true,
    lift: 2,
    stock: "sugar",
    fill: "#6fc0ee",
    ...o,
    pts: gouttePts(x, y, r),
    smooth: true,
    pivot: [x, y],
    over: o.nu
      ? undefined
      : (w, h) =>
          `<g transform="translate(0 ${h * 0.18})">${frimousse(w, h * 0.8, r / 30, { bouche: o.bouche })}</g>`,
  });
// de la neige qui tombe sur une zone
function neige(x0, w, n, show) {
  for (let i = 0; i < n; i++)
    P({
      pts: oval(0, 0, 7 + (i % 3) * 3, 7 + (i % 3) * 3, 10),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show,
      anim: (t) => {
        const u = modulo(t * (0.1 + 0.03 * (i % 4)) + rnd(i * 7 + 1), 1);
        return { x: x0 + rnd(i * 3 + 2) * w + 50 * Math.sin(t * 1.3 + i), y: -120 + 1300 * u };
      },
    });
}
// ===== Décor H : l'hiver (zone 1 : le sol gelé ; zone 2 : les aiguilles du sapin) =====
{
  const S = set(
    "H",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    H0 = C.HIVER1,
    tGele = cue("w-4", "gèle"),
    tSol = cue("w-4", "sol"),
    tFeu = cue("w-4", "feuilles"),
    tPerd = cue("w-4", "l'arbre"),
    tBcp = cue("w-4", "soif"),
    tImp = cue("w-4", "Impossible"),
    tTous = cue("l-1", "Tous"),
    A0 = C.AIG1,
    tFines = cue("d-4", "fines"),
    tCire = cue("d-4", "cire"),
    tPerd2 = cue("d-4", "perdent"),
    tPeu = cue("d-4", "peu"),
    tChange = cue("d-4", "change"),
    tPetit = cue("d-4", "petit"),
    tPetit2 = cue("d-4", "petit", 1);
  const z1 = (t) => t < C.GACHIS1 + 0.5,
    z2 = (t) => t > A0 - 0.5;
  // ---------- zone 1 : le sol gelé ----------
  P({
    pts: rect(-500, -600, 2700, 1300),
    fill: "#dce8ef",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-500, 2200, 380, 640, 3, 60, 260),
    fill: "#f4f8fb",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-500, 2200, 560, 1700, 7, 10, 140),
    fill: "#7a5a3c",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: 40 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 2 + 1) * W)}" cy="${f1(80 + rnd(i * 5 + 3) * 440)}" rx="${14 + (i % 4) * 6}" ry="${10 + (i % 3) * 4}" fill="#5f4329" opacity=".8"/>`,
      ).join(""),
  });
  // les racines
  const RAC = [
    [
      [540, 580],
      [440, 700],
      [300, 780],
      [240, 900],
    ],
    [
      [570, 580],
      [590, 760],
      [640, 960],
    ],
    [
      [600, 580],
      [720, 680],
      [860, 730],
      [960, 860],
    ],
  ];
  for (const r of RAC)
    P({ pts: strip(r, 56, 14), smooth: true, fill: "#5f3f1e", stock: "kraft", lift: 2, jmp: 0 });
  // l'eau du sol : des gouttes, puis des glaçons
  const EAU = [
    [180, 960],
    [330, 880],
    [560, 1010],
    [720, 980],
    [900, 930],
    [1040, 820],
    [1240, 900],
    [1420, 800],
  ];
  EAU.forEach(([x, y], i) => {
    const tg = tGele - 0.1 + i * 0.09;
    goutteP(x, y, 30, {
      show: (t) => t < tg,
      anim: (t) => ({ y: -8 * Math.abs(Math.sin(t * 3 + i)), r: 6 * Math.sin(t * 2 + i) }),
    });
    P({
      pts: rrect(x - 40, y - 46, 80, 80, 14, 3),
      fill: "#d8f0fb",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      pivot: [x, y],
      rot: (i % 3) * 8 - 8,
      show: (t) => t >= tg,
      anim: (t) => ({ s: 1 + 0.3 * wob(t, tg, 5, 7) }),
      extra: (w, h) =>
        `<path d="M${w * 0.16} ${h * 0.3}L${w * 0.4} ${h * 0.14}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
      over: (w, h) =>
        `<path d="M${w * 0.28} ${h * 0.44}h${w * 0.14}M${w * 0.58} ${h * 0.44}h${w * 0.14}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${w * 0.36} ${h * 0.7}q${w * 0.07} ${-h * 0.08} ${w * 0.14} 0q${w * 0.07} ${h * 0.08} ${w * 0.14} 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    });
    if (i % 2 === 0) sfx(tg, "glacons", 0.2);
  });
  interdit(640, 820, 130, { tin: tImp, tout: tFeu - 0.3 });
  // la neige au sol
  P({
    pts: band(-500, 2200, 520, 600, 5, 12, 120),
    fill: "#ffffff",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // l'arbre : il grelotte quand l'eau gèle
  group(
    {
      pivot: [560, 580],
      flow: true,
      anim: (t) => ({
        x: 5 * Math.sin(t * 46) * E(t, tGele, tGele + 0.2) * (1 - E(t, tFeu - 0.4, tFeu)),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [600, 220],
            [880, 170],
            [1160, 214],
          ],
          60,
          26,
        ),
        smooth: true,
        fill: "#7a4f24",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: strip(
          [
            [520, 140],
            [330, 40],
            [210, -60],
          ],
          54,
          20,
        ),
        smooth: true,
        fill: "#7a4f24",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: [
          [450, 590],
          [486, -400],
          [640, -400],
          [676, 590],
        ],
        fill: "#7a4f24",
        stock: "kraft",
        lift: 5,
        jmp: 0,
        extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".25"/>`,
        over: (w, h) => {
          const cx = w / 2,
            ey = h - 330;
          return `<circle cx="${cx - 36}" cy="${ey}" r="13" fill="#fff"/><circle cx="${cx + 36}" cy="${ey}" r="13" fill="#fff"/><circle cx="${cx - 36}" cy="${ey + 4}" r="7" fill="${INK}"/><circle cx="${cx + 36}" cy="${ey + 4}" r="7" fill="${INK}"/><path d="M${cx - 56} ${ey - 30}l30 10M${cx + 56} ${ey - 30}l-30 10" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><ellipse cx="${cx}" cy="${ey + 50}" rx="14" ry="10" fill="${INK}"/>`;
        },
      });
      // l'écharpe
      P({
        pts: rrect(452, 380, 222, 56, 20, 3),
        fill: ROUGE,
        stock: "coton",
        lift: 4,
        jmp: 0,
        extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".3"/>`,
      });
      P({
        pts: rect(610, 420, 50, 130, 3, 3),
        fill: ROUGE,
        stock: "coton",
        lift: 3,
        jmp: 0,
        pivot: [635, 425],
        flow: true,
        anim: (t) => ({ r: 6 * Math.sin(t * 2.2) }),
        extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".3"/>`,
      });
      // la dernière feuille, au bout de la branche
      P({
        pts: feuillePts(1180, 368, 2.2, 180),
        smooth: true,
        fill: ORANGE,
        stock: "coton",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [1180, 214],
        anim: (t) => ({ r: 7 * Math.sin(t * 1.7), s: 1 + 0.12 * wob(t, tFeu, 4, 6) }),
        extra: (w, h) =>
          `<path d="M${w / 2} 0V${h * 0.92}M${w / 2} ${h * 0.3}l${w * 0.26} ${h * 0.14}M${w / 2} ${h * 0.3}l${-w * 0.26} ${h * 0.14}M${w / 2} ${h * 0.54}l${w * 0.22} ${h * 0.12}M${w / 2} ${h * 0.54}l${-w * 0.22} ${h * 0.12}" stroke="#000" stroke-opacity=".18" stroke-width="8" fill="none" stroke-linecap="round"/>`,
      });
    },
  );
  // l'eau qui s'échappe de la feuille
  for (let i = 0; i < 7; i++)
    goutteP(0, 0, 20, {
      nu: true,
      show: (t) => t > tPerd - 0.15 && z1(t),
      anim: (t) => {
        const u = modulo((t - tPerd) * 0.7 + i / 7, 1);
        return {
          x: 1100 + (i % 4) * 54 + 90 * u,
          y: 420 - 330 * u,
          a: Math.sin(Math.PI * u),
          s: 1 - 0.4 * u,
        };
      },
    });
  sfx(tPerd, "goutte", 0.3);
  neige(-100, 2100, 16, z1);
  // la réserve d'eau de l'arbre : une jauge fixe à l'écran
  const jauge = {
    layer: "hud",
    tin: tFeu - 0.3,
    tout: C.GACHIS1 + 0.3,
    from: [120, 0, 0],
    jmp: 0,
  };
  P({
    ...jauge,
    pts: rrect(1640, 200, 150, 640, 30, 4),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 7,
    snd: "pop",
    over: (w, h) =>
      `<text x="${w / 2}" y="76" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">EAU</text>`,
  });
  P({
    ...jauge,
    snd: false,
    pts: rrect(1666, 310, 98, 500, 20, 3),
    fill: "#6fc0ee",
    stock: "none",
    lift: 0,
    pivot: [1715, 810],
    flow: true,
    anim: (t) => ({ sy: 0.9 - 0.7 * E(t, tFeu + 0.2, tBcp + 0.5) }),
  });
  // ---------- zone 2 : les aiguilles du sapin, de très près ----------
  const X2 = 2600;
  P({
    pts: rect(X2 - 200, -600, 2500, 2300),
    fill: "#dbeee6",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(X2 + 1400, 200, 900, 600, "#ffffff", { a: 0.7 });
  const by = (x) => 760 - (x - 2500) * 0.15;
  P({
    pts: strip(
      [
        [2300, by(2300)],
        [3200, by(3200) - 10],
        [3900, by(3900) + 10],
        [4900, by(4900)],
      ],
      80,
      50,
    ),
    smooth: true,
    fill: "#7a4f24",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  // une aiguille : la verte, sa cire, et (pour deux d'entre elles) la brune qui tombe puis la neuve
  const aiguille = (i, haut, tChute) => {
    const x = 2760 + i * 190 + (haut ? 0 : 90),
      y = by(x) + (haut ? -24 : 24),
      d = haut ? -1 : 1,
      L = 300 + ((i * 37) % 60),
      tip = [x + 100, y + d * L],
      mid = [x + 40, y + d * L * 0.5],
      cl = [[x, y], mid, tip],
      piv = [x, y],
      sway = (t) => 2.5 * Math.sin(t * 1.5 + i + (haut ? 0 : 2)),
      chute = (t) => (tChute ? E(t, tChute + 0.25, tChute + 1.1) : 0);
    const base = { smooth: true, jmp: 0, flow: true, pivot: piv, stock: "roche", lift: 3 };
    P({
      ...base,
      pts: strip(cl, 36, 8),
      fill: (i + (haut ? 0 : 1)) % 2 ? "#2f7d4a" : "#3a8f56",
      show: (t) => !tChute || t < tChute - 0.3,
      anim: (t) => ({ r: sway(t), s: 1 + 0.14 * wob(t, tFines + i * 0.04, 5, 7) }),
    });
    // la cire : une couche claire et brillante
    P({
      ...base,
      pts: strip(cl, 46, 14),
      fill: "#f6fff2",
      alpha: 0.26,
      stock: "none",
      lift: 0,
      show: (t) => t > tCire - 0.1 + i * 0.05 && (!tChute || t < tChute - 0.3),
      anim: (t) => ({ r: sway(t), a: E(t, tCire - 0.1 + i * 0.05, tCire + 0.2 + i * 0.05) }),
    });
    if (tChute) {
      P({
        ...base,
        pts: strip(cl, 36, 8),
        fill: "#a8763a",
        show: (t) => t >= tChute - 0.3 && t < tChute + 1.1,
        anim: (t) => ({
          r: sway(t) + 70 * chute(t) * d,
          y: 700 * chute(t) ** 2,
          x: 60 * chute(t),
          a: 1 - E(t, tChute + 0.8, tChute + 1.1),
        }),
      });
      P({
        ...base,
        pts: strip(cl, 36, 8),
        fill: "#7fc66a",
        show: (t) => t > tChute + 0.5,
        anim: (t) => ({ r: sway(t), s: 0.2 + 0.8 * E(t, tChute + 0.5, tChute + 1.4) }),
      });
      sfx(tChute + 0.25, "pop", 0.24);
    }
    return { x, y, d, L };
  };
  const AIG = [];
  for (let i = 0; i < 9; i++) {
    AIG.push(aiguille(i, true, i === 3 ? tChange - 0.1 : 0));
    AIG.push(aiguille(i, false, i === 5 ? tPetit2 - 0.1 : 0));
  }
  eclat(X2 + 1050, 380, tCire, { n: 8, r: 120 });
  sfx(tCire, "chime", 0.3);
  // l'eau reste à l'intérieur : des gouttes vont et viennent dans l'aiguille
  [2, 6, 9, 13].forEach((k, j) => {
    const g = AIG[k];
    goutteP(0, 0, 13, {
      nu: true,
      lift: 0,
      show: (t) => t > tPerd2 - 0.3 && t < tChange - 0.4,
      anim: (t) => {
        const u = 0.25 + 0.4 * (0.5 + 0.5 * Math.sin(t * 3 + j * 1.7));
        return { x: g.x + 100 * u * u + 8, y: g.y + g.d * g.L * u };
      },
    });
  });
  // une seule goutte s'échappe
  goutteP(0, 0, 18, {
    nu: true,
    show: (t) => t > tPeu - 0.1 && t < tPeu + 1.3,
    anim: (t) => {
      const u = lin(t, tPeu - 0.1, tPeu + 1.3);
      return { x: AIG[8].x + 110 + 60 * u, y: AIG[8].y - AIG[8].L - 200 * u, a: 1 - E(u, 0.7, 1) };
    },
  });
  neige(X2 - 100, 2100, 12, z2);
  P({
    layer: "hud",
    pts: oval(1600, 240, 90, 90, 18),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tTous + 0.2,
    from: [0, 60, -20],
    snd: "pop",
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 44}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="130" fill="${INK}">?</text>`,
  });
  label(110, 90, "DE LA CIRE", { tin: tCire - 0.05, tout: tPerd2 - 0.3 });
  // la comparaison, fixe à l'écran : la feuille perd six gouttes, l'aiguille une seule
  const gouttes = (n, w, y) =>
    Array.from({ length: n }, (_, i) => {
      const gx = w / 2 + (i - (n - 1) / 2) * 44;
      return `<path d="M${gx} ${y - 30}q22 30 0 44q-22 -14 0 -44Z" fill="#4aa8e0"/>`;
    }).join("");
  P({
    layer: "hud",
    pts: rect(70, 60, 380, 300, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -3,
    tin: tPerd2 - 0.15,
    tout: tChange - 0.3,
    from: [-80, -60, -10],
    over: (w, h) =>
      `<path d="M${w / 2} 40q80 70 0 150q-80 -80 0 -150Z" fill="${ORANGE}"/><path d="M${w / 2} 60V200" stroke="#000" stroke-opacity=".25" stroke-width="5"/>${gouttes(6, w, 256)}`,
  });
  P({
    layer: "hud",
    pts: rect(1470, 60, 380, 300, 4, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: 3,
    tin: tPeu - 0.2,
    tout: tChange - 0.3,
    from: [80, -60, 10],
    over: (w, h) =>
      `<path d="M${w / 2 - 60} 190L${w / 2 + 50} 44l14 10L${w / 2 - 40} 196Z" fill="#2f7d4a"/>${gouttes(1, w, 256)}`,
  });
  S.cam = camKeys([
    [H0 - 0.2, { x: 900, y: 420, z: 1.1 }],
    [tGele - 0.3, { x: 900, y: 440, z: 1.14 }, "lin"],
    [tGele + 0.2, { x: 760, y: 800, z: 1.45 }, "io"],
    [tFeu - 0.4, { x: 800, y: 800, z: 1.5 }, "lin"],
    [tFeu + 0.1, { x: 1060, y: 330, z: 1.5 }, "io"],
    [tPerd, { x: 1070, y: 320, z: 1.54 }, "lin"],
    [tPerd + 0.6, { x: 960, y: 480, z: 1.0 }, "io"],
    [C.GACHIS1 + 0.3, { x: 960, y: 476, z: 1.04 }, "lin"],
    [A0 - 0.2, { x: X2 + 960, y: 520, z: 1.0 }, "hold"],
    [tFines - 0.2, { x: X2 + 960, y: 516, z: 1.05 }, "lin"],
    [tFines + 0.2, { x: X2 + 760, y: 440, z: 1.5 }, "io"],
    [tCire - 0.3, { x: X2 + 800, y: 440, z: 1.54 }, "lin"],
    [tCire + 0.1, { x: X2 + 1080, y: 420, z: 1.5 }, "io"],
    [tPerd2 - 0.3, { x: X2 + 1100, y: 420, z: 1.54 }, "lin"],
    [tPerd2 + 0.2, { x: X2 + 960, y: 500, z: 1.1 }, "io"],
    [tChange - 0.4, { x: X2 + 960, y: 496, z: 1.14 }, "lin"],
    [tChange, { x: X2 + 820, y: 440, z: 1.4 }, "io"],
    [tPetit - 0.2, { x: X2 + 830, y: 440, z: 1.44 }, "lin"],
    [tPetit2, { x: X2 + 1300, y: 760, z: 1.4 }, "io"],
    [tTous - 0.2, { x: X2 + 1310, y: 760, z: 1.44 }, "lin"],
    [tTous + 0.3, { x: X2 + 960, y: 520, z: 1.0 }, "io"],
    [C.MELEZE1 + 0.3, { x: X2 + 960, y: 510, z: 1.05 }, "lin"],
  ]);
}
// ===== Décor B : au pied de la feuille, le bouchon de liège =====
{
  const S = set("B", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    B0 = C.BOUCHON1,
    tRecup = B0 - 1.2,
    tPeut = B0 + 0.3,
    tFab = cue("n-3", "fabrique"),
    tBouchon = cue("n-3", "bouchon"),
    tPied = cue("n-3", "pied"),
    tPlus = cue("n-3", "Plus"),
    tPasse = cue("n-3", "passe"),
    tVent = cue("n-3", "vent"),
    tDet = cue("n-3", "détache");
  P({
    pts: rect(-500, -600, 3400, 2300),
    fill: "#d9ecf2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(1500, 200, 900, 600, "#fff0b8", { a: 0.6 });
  cloud(300, 180, 190, { drift: 10, wrap: 2400 });
  // la branche, vue de très près : on voit le tuyau à l'intérieur
  P({
    pts: band(-500, 2900, 800, 1700, 4, 18, 200),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".2"/>`,
  });
  P({ pts: rrect(-500, 880, 1330, 70, 30, 3), fill: "#e8cf9a", stock: "sugar", lift: 1, jmp: 0 });
  // le bourgeon de l'année prochaine, déjà là
  P({
    pts: gouttePts(980, 800, 34),
    smooth: true,
    fill: "#9a5f2a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.3} ${h * 0.6}q${w * 0.2} ${-h * 0.14} ${w * 0.4} 0M${w * 0.34} ${h * 0.78}q${w * 0.16} ${-h * 0.1} ${w * 0.32} 0" stroke="#000" stroke-opacity=".3" stroke-width="4" fill="none"/>`,
  });
  // la tige de la feuille : de la branche (760, 830) jusqu'à la feuille (1240, 360)
  const P0 = [760, 850],
    P1 = [1240, 360],
    dir = [P1[0] - P0[0], P1[1] - P0[1]],
    len = Math.hypot(dir[0], dir[1]),
    ux = dir[0] / len,
    uy = dir[1] / len,
    ang = (Math.atan2(uy, ux) * 180) / Math.PI,
    pos = (u) => [P0[0] + dir[0] * u, P0[1] + dir[1] * u];
  const vole = (t) => E(t, tDet - 0.05, tDet + 1.3);
  group(
    {
      pivot: pos(0.06),
      flow: true,
      anim: (t) => {
        const v = vole(t),
          souffle = E(t, tVent - 0.1, tVent + 0.2);
        return {
          r: 2 * Math.sin(t * 1.4) + 9 * souffle * (1 + 0.3 * Math.sin(t * 14)) + 60 * v,
          x: 1700 * v * v + 200 * v,
          y: -260 * Math.sin(Math.PI * v * 0.8) + 500 * v * v,
        };
      },
    },
    () => {
      P({
        pts: strip([pos(0.05), pos(0.5), pos(1.05)], 120, 90),
        fill: "#c98a3a",
        stock: "coton",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: strip([pos(0.05), pos(0.5), pos(1.0)], 50, 40),
        fill: "#f0d9a0",
        stock: "none",
        lift: 0,
        jmp: 0,
      });
      // la feuille et sa frimousse
      P({
        pts: feuillePts(1460, 150, 3.4, 48),
        smooth: true,
        fill: ORANGE,
        stock: "coton",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<g transform="translate(${w * 0.3} ${h * 0.36})">${frimousse(w * 0.4, h * 0.3, 2.6)}</g><path d="M${w * 0.12} ${h * 0.9}L${w * 0.84} ${h * 0.14}" stroke="#000" stroke-opacity=".14" stroke-width="10" fill="none" stroke-linecap="round"/>`,
      });
    },
  );
  // l'arbre récupère ce qu'il peut : les petits grains redescendent avec leur valise
  for (let i = 0; i < 6; i++) {
    const vert = i % 2 === 0;
    grain(0, 0, 22, {
      fill: vert ? VERT : "#fbf8f0",
      lift: 2,
      show: (t) => t > tRecup - 0.2 && t < tFab + 0.3 + i * 0.12,
      anim: (t) => {
        const u = modulo((t - tRecup) * 0.42 + i / 6, 1),
          p = u < 0.72 ? pos(0.95 - (u / 0.72) * 0.95) : [P0[0] - ((u - 0.72) / 0.28) * 600, 915];
        return {
          x: p[0],
          y: p[1] - 22 + (u >= 0.72 ? 0 : 0) - 6 * Math.abs(Math.sin(t * 9 + i)),
          a: E(u, 0, 0.06) * (1 - E(u, 0.92, 1)),
        };
      },
      more: () =>
        P({ jmp: 0, pts: rrect(16, -4, 26, 20, 4, 2), fill: "#a8552a", stock: "kraft", lift: 2 }),
    });
  }
  // le bouchon de liège : cinq briques, posées en travers de la tige
  for (let k = 0; k < 5; k++) {
    const c = pos(0.13),
      off = (k - 2) * 26,
      cx = c[0] - uy * off,
      cy = c[1] + ux * off;
    P({
      pts: tourne(rrect(cx - 30, cy - 14, 60, 28, 6, 2), cx, cy, ang),
      fill: k % 2 ? "#d2ab72" : "#c49a5e",
      stock: "kraft",
      lift: 6,
      jmp: 0,
      tin: tBouchon - 0.35 + k * 0.14,
      from: [0, -70, 20],
      snd: "pop",
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".3"/>`,
    });
  }
  label(120, 110, "LE BOUCHON DE LIÈGE", { tin: tBouchon + 0.15, tout: tPlus - 0.1 });
  // plus rien ne passe : la goutte arrive par le tuyau, et rebondit sur le bouchon
  goutteP(0, 0, 26, {
    bouche: "o",
    lift: 3,
    show: (t) => t > tPlus - 0.4 && t < tVent + 0.4,
    anim: (t) => {
      const aller = E(t, tPlus - 0.4, tPasse - 0.05),
        retour = E(t, tPasse, tPasse + 0.5),
        p = pos(0.03);
      return {
        x: lerp(200, p[0] - 30, aller) - 240 * retour,
        y: 905 - 60 * Math.sin(Math.PI * retour),
        r: -200 * retour,
        a: 1 - E(t, tVent, tVent + 0.4),
      };
    },
  });
  sfx(tPasse - 0.05, "boing", 0.4);
  burst(pos(0.03)[0] - 30, 880, 70, {
    tin: tPasse - 0.05,
    tout: tPasse + 0.35,
    fill: "#fff",
    snd: false,
  });
  // un coup de vent
  for (let i = 0; i < 7; i++)
    P({
      pts: rrect(0, 0, 360 - (i % 3) * 80, 14, 7, 2),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tVent - 0.2 && t < tDet + 1.5,
      anim: (t) => {
        const u = modulo((t - tVent) * 1.1 + i / 7, 1);
        return {
          x: -500 + 2900 * u,
          y: 120 + i * 100 + 30 * Math.sin(u * 9 + i),
          a: 0.8 * Math.sin(Math.PI * u),
        };
      },
    });
  sfx(tVent - 0.15, "vent", 0.4);
  sfx(tDet, "whoosh", 0.3);
  // les autres feuilles emportées par le vent
  for (let i = 0; i < 5; i++)
    feuille(0, 0, {
      s: 0.9,
      fill: AUTOMNE[i],
      lift: 2,
      show: (t) => t > tVent && t < tDet + 1.5,
      anim: (t) => {
        const u = modulo((t - tVent) * 0.6 + i / 5, 1);
        return {
          x: -200 + 2500 * u,
          y: 200 + i * 110 + 70 * Math.sin(u * 8 + i),
          r: 400 * u + i * 60,
        };
      },
    });
  S.cam = camKeys([
    [B0 - 0.2, { x: 1040, y: 520, z: 1.0 }],
    [tFab - 0.2, { x: 1020, y: 560, z: 1.1 }, "lin"],
    [tFab + 0.3, { x: 820, y: 760, z: 1.8 }, "io"],
    [tPlus - 0.5, { x: 810, y: 764, z: 1.86 }, "lin"],
    [tPlus, { x: 700, y: 820, z: 1.8 }, "io"],
    [tVent - 0.5, { x: 690, y: 820, z: 1.84 }, "lin"],
    [tVent, { x: 1040, y: 540, z: 1.0 }, "io"],
    [tDet, { x: 1040, y: 540, z: 1.03 }, "lin"],
    [tDet + 0.9, { x: 1200, y: 560, z: 1.0 }, "io"],
    [C.GESTE1 + 0.3, { x: 1100, y: 600, z: 1.1 }, "io"],
  ]);
}
// ===== Décor S : sous les feuilles, les vers de terre et les champignons =====
{
  const S = set("S", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    S0 = C.SOL1,
    tVers = cue("e-2", "vers"),
    tChamp = cue("e-2", "champignons"),
    tTransf = cue("e-2", "transformer"),
    tTerre = cue("e-2", "terre", 1),
    tNeuve = cue("e-2", "neuve"),
    tPrint = cue("e-2", "printemps"),
    tArbre = cue("e-2", "l'arbre"),
    tSert = cue("e-2", "servira"),
    tRefaire = cue("e-2", "refaire"),
    tFeuilles = cue("e-2", "feuilles"),
    GY = 300;
  // le ciel : gris d'automne, puis bleu de printemps
  P({
    pts: rect(-500, -1500, 3200, 2000),
    fill: "#cfdfe6",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(-500, -1500, 3200, 2000),
    fill: "#a9dcf5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    flow: true,
    show: (t) => t > tPrint - 0.4,
    anim: (t) => ({ a: E(t, tPrint - 0.4, tPrint + 0.6) }),
  });
  P({
    pts: oval(900, -700, 110, 110, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    show: (t) => t > tPrint - 0.4,
    anim: (t) => ({ y: 300 * (1 - E(t, tPrint - 0.4, tPrint + 1.0)) }),
    over: (w, h) => frimousse(w, h, 2),
  });
  cloud(300, -560, 200, { drift: 12, wrap: 2400 });
  // la terre
  P({
    pts: band(-500, 2700, GY - 10, 1700, 6, 10, 150),
    fill: "#8a6844",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: 50 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 2 + 1) * W)}" cy="${f1(140 + rnd(i * 5 + 3) * 700)}" rx="${14 + (i % 4) * 6}" ry="${10 + (i % 3) * 4}" fill="#6f5234" opacity=".8"/>`,
      ).join(""),
  });
  // la terre toute neuve : une couche sombre et riche qui s'épaissit
  P({
    pts: band(-500, 2700, GY - 6, GY + 150, 8, 8, 110),
    fill: "#4a3320",
    stock: "roche",
    lift: 1,
    jmp: 0,
    res: 0.6,
    pivot: [1000, GY - 6],
    flow: true,
    show: (t) => t > tTransf,
    anim: (t) => ({
      sy: 0.05 + 0.95 * E(t, tTransf, tNeuve + 0.4),
      a: E(t, tTransf, tTransf + 0.5),
    }),
    extra: (W, H) =>
      Array.from(
        { length: 60 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * W)}" cy="${f1(20 + rnd(i * 7 + 2) * 110)}" r="${4 + (i % 3) * 2}" fill="#7a5a3a"/>`,
      ).join(""),
  });
  // les galeries des vers
  const GAL = [
    [
      [150, 560],
      [500, 520],
      [900, 580],
      [1250, 540],
    ],
    [
      [300, 820],
      [700, 860],
      [1100, 800],
      [1500, 850],
    ],
  ];
  for (const g of GAL)
    P({ pts: strip(g, 84), smooth: true, fill: "#5f4329", stock: "none", lift: 0, jmp: 0 });
  // les racines de l'arbre (à droite)
  const TRX = 1660;
  for (const r of [
    [
      [TRX - 30, GY],
      [TRX - 160, 480],
      [TRX - 420, 600],
      [TRX - 600, 760],
    ],
    [
      [TRX, GY],
      [TRX - 20, 600],
      [TRX - 90, 900],
    ],
    [
      [TRX + 30, GY],
      [TRX + 200, 520],
      [TRX + 420, 640],
    ],
  ])
    P({ pts: strip(r, 60, 14), smooth: true, fill: "#5f3f1e", stock: "kraft", lift: 2, jmp: 0 });
  // le tronc et les branches, encore nus
  P({
    pts: [
      [TRX - 90, GY + 20],
      [TRX - 64, -900],
      [TRX + 64, -900],
      [TRX + 90, GY + 20],
    ],
    fill: "#7a4f24",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".25"/>`,
  });
  const BR = [
    [
      [TRX - 40, -300],
      [TRX - 320, -400],
      [TRX - 600, -380],
    ],
    [
      [TRX - 30, -560],
      [TRX - 280, -700],
      [TRX - 520, -760],
    ],
    [
      [TRX + 40, -420],
      [TRX + 300, -520],
      [TRX + 520, -500],
    ],
  ];
  for (const b of BR)
    P({ pts: strip(b, 50, 16), smooth: true, fill: "#7a4f24", stock: "kraft", lift: 4, jmp: 0 });
  // au printemps : les feuilles neuves s'ouvrent sur les branches
  const NEUVES = [
    [TRX - 200, -400, -20],
    [TRX - 360, -440, 10],
    [TRX - 500, -420, -30],
    [TRX - 600, -400, -70],
    [TRX - 180, -680, 20],
    [TRX - 330, -760, -10],
    [TRX - 500, -790, -50],
    [TRX + 200, -510, 30],
    [TRX + 380, -550, 0],
    [TRX + 520, -520, 60],
    [TRX - 280, -330, 170],
    [TRX - 420, -660, 180],
  ];
  NEUVES.forEach(([x, y, rot], i) => {
    const tp = tRefaire - 0.2 + i * 0.1;
    P({
      pts: feuillePts(x, y - 50, 0.8, rot),
      smooth: true,
      fill: i % 3 ? "#7fc66a" : "#9bd67c",
      stock: "coton",
      lift: 4,
      jmp: 0,
      flow: true,
      pivot: [x, y],
      show: (t) => t > tp,
      anim: (t) => ({
        s: E(t, tp, tp + 0.2) + 0.3 * wob(t, tp + 0.2, 5, 7),
        r: 5 * Math.sin(t * 2 + i),
      }),
    });
    if (i % 2 === 0) sfx(tp, "pop", 0.2);
  });
  // la nourriture monte par les racines : des étincelles dorées
  const montee = [
    [TRX - 600, 760],
    [TRX - 420, 600],
    [TRX - 160, 480],
    [TRX - 30, GY],
    [TRX, 0],
    [TRX, -300],
  ];
  for (let i = 0; i < 8; i++)
    P({
      pts: starPts(0, 0, 22, 10, 4),
      fill: "#ffd84a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tArbre - 0.2,
      anim: (t) => {
        const u = modulo((t - tArbre) * 0.45 + i / 8, 1),
          k = u * (montee.length - 1),
          j = Math.min(montee.length - 2, Math.floor(k)),
          f = k - j;
        return {
          x: lerp(montee[j][0], montee[j + 1][0], f),
          y: lerp(montee[j][1], montee[j + 1][1], f),
          r: t * 200,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  sfx(tSert, "chime", 0.3);
  // le tapis de feuilles mortes : il rétrécit peu à peu, mangé par les vers et les champignons
  for (let i = 0; i < 34; i++) {
    const x = -60 + i * 62 + rnd(i * 3) * 30,
      y = GY - 16 - rnd(i * 7 + 1) * 40,
      tm = tTransf - 0.2 + rnd(i * 5 + 2) * (tNeuve - tTransf + 0.5),
      tire = i === 7; // celle que le ver emporte
    feuille(x, y, {
      s: 0.95 + rnd(i) * 0.4,
      fill: AUTOMNE[i % 6],
      lift: 3,
      pivot: [x, y],
      anim: (t) => ({
        r: i * 47 + 90,
        s: 1 - 0.75 * E(t, tm, tm + 0.9),
        a: 1 - E(t, tm + 0.5, tm + 1.0),
        y: tire ? 230 * E(t, tVers + 0.3, tVers + 1.2) : 0,
      }),
      show: (t) => t < tm + 1.0,
    });
  }
  // un ver de terre : une chaîne de ronds qui ondule ; il avance le long de sa galerie
  const ver = (x0, y0, x1, n, ph, o = {}) => {
    for (let k = n - 1; k >= 0; k--)
      P({
        pts: oval(0, 0, k === 0 ? 40 : 34 - k * 1.2, k === 0 ? 38 : 32 - k * 1.2, 14),
        smooth: true,
        fill: k % 2 ? "#e89aa0" : "#f0a8ae",
        stock: "coton",
        lift: k === 0 ? 3 : 2,
        jmp: 0,
        flow: true,
        show: o.show,
        anim: (t) => {
          const u = 0.5 - 0.5 * Math.cos(t * 0.5 + ph),
            hx = lerp(x0, x1, u),
            dirx = Math.sin(t * 0.5 + ph) >= 0 ? 1 : -1;
          return {
            x: hx - dirx * k * 44,
            y: y0 + 16 * Math.sin(t * 5 - k * 0.9 + ph) + (o.dy ? o.dy(t, k) : 0),
          };
        },
        over: k === 0 ? (w, h) => frimousse(w, h, 1.5) : undefined,
      });
  };
  ver(400, 545, 1000, 7, 0.4);
  ver(600, 835, 1300, 8, 2.2);
  // le ver gourmand : il sort la tête, attrape une feuille et la tire dans la terre
  {
    const vx = -60 + 7 * 62 + rnd(21) * 30;
    for (let k = 5; k >= 0; k--)
      P({
        pts: oval(vx, GY + 60 + k * 40, k === 0 ? 40 : 33, k === 0 ? 38 : 31, 14),
        smooth: true,
        fill: k % 2 ? "#e89aa0" : "#f0a8ae",
        stock: "coton",
        lift: k === 0 ? 3 : 2,
        jmp: 0,
        flow: true,
        anim: (t) => ({
          x: 10 * Math.sin(t * 4 + k * 0.8),
          y: 160 - 190 * E(t, tVers - 0.3, tVers + 0.2) + 230 * E(t, tVers + 0.3, tVers + 1.2),
        }),
        over: k === 0 ? (w, h) => frimousse(w, h, 1.5) : undefined,
      });
    sfx(tVers + 0.2, "pop", 0.3);
  }
  // les champignons : le pied, le chapeau, et les fils blancs dans la terre
  const CH = [
    [1080, 1.0, "#c8553a"],
    [1210, 0.7, "#b98a5a"],
    [1330, 1.2, "#c8553a"],
  ];
  P({
    pts: rect(940, GY, 560, 300),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    tin: tChamp + 0.2,
    snd: false,
    free: `<g stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9">${CH.map(([x]) => `<path d="M${x} ${GY}q-40 80 -90 120M${x} ${GY}q10 90 40 170M${x} ${GY}q50 60 110 90M${x - 40} ${GY + 66}q-30 30 -40 70"/>`).join("")}</g>`,
  });
  CH.forEach(([x, s, fill], i) => {
    group(
      {
        pivot: [x, GY],
        flow: true,
        anim: (t) => ({
          s:
            E(t, tChamp - 0.2 + i * 0.15, tChamp + i * 0.15) +
            0.25 * wob(t, tChamp + i * 0.15, 5, 7),
        }),
        show: (t) => t > tChamp - 0.2 + i * 0.15,
      },
      () => {
        P({
          pts: rrect(x - 22 * s, GY - 110 * s, 44 * s, 120 * s, 16 * s, 3),
          fill: "#fbf3e2",
          stock: "coton",
          lift: 4,
          jmp: 0,
          over: (w, h) => `<g transform="translate(0 ${h * 0.3})">${frimousse(w, h * 0.6, s)}</g>`,
        });
        P({
          pts: [
            [x - 90 * s, GY - 100 * s],
            [x - 70 * s, GY - 160 * s],
            [x, GY - 196 * s],
            [x + 70 * s, GY - 160 * s],
            [x + 90 * s, GY - 100 * s],
          ],
          smooth: true,
          fill,
          stock: "coton",
          lift: 5,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.3}" cy="${h * 0.5}" r="${9 * s}" fill="#fff"/><circle cx="${w * 0.56}" cy="${h * 0.3}" r="${7 * s}" fill="#fff"/><circle cx="${w * 0.74}" cy="${h * 0.6}" r="${8 * s}" fill="#fff"/>`,
        });
      },
    );
    sfx(tChamp - 0.2 + i * 0.15, "pop", 0.26);
  });
  sfx(tNeuve, "chime", 0.3);
  S.cam = camKeys([
    [S0 - 0.2, { x: 800, y: 480, z: 1.1 }],
    [tVers - 0.3, { x: 780, y: 480, z: 1.14 }, "lin"],
    [tVers + 0.1, { x: 520, y: 420, z: 1.6 }, "io"],
    [tChamp - 0.4, { x: 540, y: 470, z: 1.66 }, "lin"],
    [tChamp, { x: 1200, y: 300, z: 1.6 }, "io"],
    [tTransf - 0.2, { x: 1190, y: 310, z: 1.66 }, "lin"],
    [tTransf + 0.3, { x: 860, y: 460, z: 1.1 }, "io"],
    [tTerre, { x: 880, y: 440, z: 1.2 }, "lin"],
    [tNeuve + 0.3, { x: 940, y: 360, z: 1.5 }, "io"],
    [tPrint - 0.3, { x: 950, y: 356, z: 1.54 }, "lin"],
    [tPrint + 0.4, { x: 1300, y: 200, z: 1.0 }, "io"],
    [tArbre, { x: 1310, y: 240, z: 1.04 }, "lin"],
    [tSert, { x: 1400, y: 420, z: 1.3 }, "io"],
    [tRefaire - 0.3, { x: 1420, y: 380, z: 1.34 }, "lin"],
    [tRefaire + 0.3, { x: 1420, y: -480, z: 1.15 }, "io"],
    [C.FIN1 + 0.3, { x: 1410, y: -500, z: 1.22 }, "lin"],
  ]);
}

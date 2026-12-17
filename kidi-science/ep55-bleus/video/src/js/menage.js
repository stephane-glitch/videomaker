/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : dans la flaque de sang, de très près. Les globules blancs font le ménage : ils avalent le sang renversé
//           et le transforment (vert, puis jaune).
{
  const S = set(
    "D",
    [
      ["board", 0.93],
      ["world", 1],
      ["front", 1.16, 3],
    ],
    { res: 1.6 },
  );
  const D0 = T("d"),
    tMenage = cue("d-1", "ménage"),
    tGlob = cue("d-1", "globules"),
    tAvalent = cue("d-1", "avalent"),
    tPetit = cue("d-1", "petit"),
    D2 = cue("d-2"),
    tDigerant = cue("d-2", "digérant"),
    tVert = cue("d-2", "vert"),
    tJaune = cue("d-2", "jaune"),
    tVoila = cue("d-2", "Voilà"),
    tCouleur = cue("d-2", "couleur"),
    D3 = cue("d-3") - 0.25;
  // les globules rouges renversés
  const RC = [];
  for (let i = 0; i < 24; i++)
    RC.push([
      170 + (i % 6) * 320 + 90 * (rnd(i) - 0.5) + (Math.floor(i / 6) % 2) * 120,
      200 + Math.floor(i / 6) * 230 + 70 * (rnd(i + 7) - 0.5),
    ]);
  // quatre globules blancs : chacun passe d'un globule rouge au suivant et l'avale
  const PAS = 0.62,
    tA = tAvalent - 0.2,
    arrive = (g) => tGlob - 0.15 + g * 0.18,
    cible = (g, n) => RC[(g + n * 4) % 24],
    mange = (i) => tA + Math.floor(i / 4) * PAS + (i % 4) * 0.09 + 0.3; // l'instant où le globule rouge n° i disparaît
  const gpos = (g, t) => {
    const dep = [
      [-260, 300],
      [2180, 240],
      [-260, 820],
      [2180, 880],
    ][g];
    if (t < tA) {
      const u = EASES.out(lin(t, arrive(g), arrive(g) + 0.7)),
        c = cible(g, 0);
      return [lerp(dep[0], c[0] - 150 * (g % 2 ? -1 : 1), u), lerp(dep[1], c[1], u)];
    }
    const tFin = tA + g * 0.09 + 6 * PAS;
    if (t > tFin) {
      const c = cible(g, 5),
        h = [
          [470, 430],
          [820, 560],
          [1130, 420],
          [1460, 560],
        ][g],
        v = EASES.io(lin(t, tFin, tFin + 0.9));
      return [lerp(c[0], h[0], v), lerp(c[1], h[1], v)];
    }
    const n = Math.min(5, Math.floor((t - tA - g * 0.09) / PAS)),
      a = n <= 0 ? [cible(g, 0)[0] - 150 * (g % 2 ? -1 : 1), cible(g, 0)[1]] : cible(g, n - 1),
      b = n < 6 ? cible(g, Math.max(0, n)) : cible(g, 5),
      u = EASES.io(
        lin(t, tA + g * 0.09 + Math.max(0, n) * PAS, tA + g * 0.09 + Math.max(0, n) * PAS + 0.34),
      );
    return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  };
  const vert = (t) => E(t, tVert - 0.3, tVert + 0.3),
    jaune = (t) => E(t, tJaune - 0.25, tJaune + 0.35);
  S.ones = (t) => t > tGlob - 0.2 && t < tPetit + 1;
  sfx(tGlob - 0.1, "whoosh", 0.3);
  for (let n = 0; n < 6; n++) sfx(tA + n * PAS + 0.3, "pop", 0.3);
  sfx(tVert, "chime", 0.3);
  sfx(tJaune, "chime", 0.35);
  S.cam = camKeys([
    [D0, { x: 960, y: 540, z: 1.25 }],
    [tGlob, { x: 960, y: 540, z: 1.04 }, "out"],
    [D2, { x: 960, y: 545, z: 1.1 }, "lin"],
    [tVert - 0.3, { x: 960, y: 540, z: 1.2 }, "lin"],
    [tVoila, { x: 960, y: 560, z: 1.06 }],
    [D3, { x: 960, y: 566, z: 1.12 }, "lin"],
  ]);
  // --- le fond : le sang sombre, puis vert, puis jaune ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#5a2238",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.4),
  });
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#6f9a4a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.4),
    flow: true,
    show: (t) => vert(t) > 0.01,
    anim: (t) => ({ a: vert(t) }),
  });
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#e3c23a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.4),
    flow: true,
    show: (t) => jaune(t) > 0.01,
    anim: (t) => ({ a: jaune(t) }),
  });
  lueur(960, 500, 1200, 720, "#ffffff", { layer: "board", a: 0.3 });
  // --- les globules rouges, avalés l'un après l'autre ---
  RC.forEach(([x, y], i) => {
    P({
      pts: oval(x, y, 50, 42, 18),
      smooth: true,
      fill: "#a8201a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t < mange(i),
      over: (w, h) => `<ellipse cx="${w / 2}" cy="${h / 2}" rx="20" ry="14" fill="#7d1612"/>`,
      anim: (t) => ({
        r: 20 * Math.sin(t * 1.3 + i),
        x: 8 * Math.sin(t * 1.7 + i * 2),
        y: 6 * Math.cos(t * 1.4 + i),
        s: 1 - 0.6 * E(t, mange(i) - 0.12, mange(i)),
      }),
    });
    // ce qu'il en reste : une petite tache verte, qui jaunit, puis disparaît
    P({
      pts: blob(x, y, 30, 26, 9, i, 0.2),
      smooth: true,
      fill: "#8fbf5a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > mange(i) + 0.3 && t > tVert - 0.4 && t < tJaune + 0.1,
      anim: (t) => ({
        s: EASES.back(lin(t, tVert - 0.4 + (i % 6) * 0.05, tVert - 0.1 + (i % 6) * 0.05)),
      }),
    });
    P({
      pts: blob(x, y, 30, 26, 9, i, 0.2),
      smooth: true,
      fill: "#f6e27a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > tJaune + 0.1,
      anim: (t) => ({
        s: 1 - 0.9 * E(t, tVoila + (i % 6) * 0.1, tCouleur + 0.6),
        a: 1 - E(t, tCouleur, tCouleur + 0.8),
      }),
    });
  });
  // --- les globules blancs ---
  for (let g = 0; g < 4; g++) {
    const dir = g % 2 ? -1 : 1;
    for (let k = 0; k < 2; k++)
      P({
        pts: blob(0, 0, 104, 96, 16, g * 3 + 1, 0.09),
        smooth: true,
        fill: "#fdfcf6",
        stock: "fine",
        lift: 10,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t, st) =>
          t > arrive(g) &&
          (t > tA && t < tA + 6 * PAS + 0.5
            ? Math.floor((t - tA - g * 0.09) / (PAS / 2)) % 2 === k
            : k === 1),
        over: (w, h) =>
          `<ellipse cx="${w * 0.3}" cy="${h * 0.22}" rx="18" ry="11" fill="#fff" opacity=".9"/><circle cx="${w / 2 - 26}" cy="${h * 0.36}" r="10" fill="${INK}"/><circle cx="${w / 2 + 26}" cy="${h * 0.36}" r="10" fill="${INK}"/><ellipse cx="${w * 0.2}" cy="${h * 0.56}" rx="15" ry="9" fill="#f6a5a0" opacity=".7"/><ellipse cx="${w * 0.8}" cy="${h * 0.56}" rx="15" ry="9" fill="#f6a5a0" opacity=".7"/>` +
          (k
            ? `<path d="M${w / 2 - 22} ${h * 0.6}q22 20 44 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`
            : `<ellipse cx="${w / 2}" cy="${h * 0.66}" rx="30" ry="24" fill="#7a1f2a"/>`),
        anim: (t) => {
          const [x, y] = gpos(g, t);
          return {
            x,
            y: y + 6 * Math.sin(t * 5 + g),
            r: dir * 4 * Math.sin(t * 4 + g),
            s: 1 + 0.05 * Math.sin(t * 9 + g),
          };
        },
      });
    // le ventre qui change de couleur : il digère
    for (const [c, f] of [
      ["#a8201a", (t) => E(t, tA + 0.5, tA + 1.2) * (1 - vert(t))],
      ["#8fbf5a", (t) => vert(t) * (1 - jaune(t))],
      ["#f6e27a", (t) => jaune(t) * (1 - E(t, tCouleur, tCouleur + 0.8))],
    ])
      P({
        pts: oval(0, 0, 40, 26, 14),
        smooth: true,
        fill: c,
        lift: 0,
        rim: false,
        shade: 0,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => t > tA && f(t) > 0.02,
        anim: (t) => {
          const [x, y] = gpos(g, t);
          return { x, y: y + 60 + 6 * Math.sin(t * 5 + g), a: 0.85 * f(t) };
        },
      });
  }
  // --- la frise des couleurs : voilà pourquoi un bleu change de couleur ---
  [
    [BLEU, "bleu"],
    [VERT, "vert"],
    [JAUNE, "jaune"],
    ["#f6d2ae", "plus rien"],
  ].forEach(([c, nom], i) => {
    const x = 330 + i * 350,
      g = {
        layer: "fixed",
        res: 1,
        tin: tVoila + i * 0.28,
        tout: D3 - 0.1 + i * 0.03,
        from: [0, 140, i % 2 ? 8 : -8],
        to: [0, 180, 0],
        jmp: 0,
        snd: false,
      };
    P({
      ...g,
      snd: "pop",
      pts: rect(x - 150, 760, 300, 250, i * 5 + 2, 4),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 10,
      rot: [-3, 2, -2, 3][i],
      extra: dots("p-grid", 0.4),
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h * 0.4}" r="72" fill="#f6d2ae"/><ellipse cx="${w / 2}" cy="${h * 0.4}" rx="44" ry="38" fill="${c}" opacity="${i === 3 ? 0 : 0.9}"/><text x="${w / 2}" y="${h * 0.9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="42" fill="${INK}">${nom}</text>`,
    });
    if (i < 3)
      P({
        ...g,
        tin: tVoila + i * 0.28 + 0.14,
        pts: arrowPts(x + 160, 880, 66, 0, 22),
        fill: "#e4572e",
        stock: "sugar",
        lift: 11,
      });
  });
  // premier plan flou
  P({
    layer: "front",
    pts: blob(120, 1040, 300, 200, 12, 3, 0.2),
    smooth: true,
    fill: "#3a1226",
    alpha: 0.8,
    lift: 0,
    rim: false,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: blob(1840, 60, 280, 190, 12, 8, 0.2),
    smooth: true,
    fill: "#3a1226",
    alpha: 0.8,
    lift: 0,
    rim: false,
    jmp: 0,
  });
  label(110, 70, "les globules blancs font le ménage", { tin: tGlob, tout: D2 - 0.15, fs: 50 });
  label(110, 70, "ils transforment le sang", { tin: tDigerant, tout: tVert - 0.35 });
  label(110, 70, "vert… puis jaune !", { tin: tVert, tout: tVoila - 0.15 });
}

// Décor H : la bosse sur le front, en coupe. L'os est juste sous la peau : le sang ne peut pas s'étaler, ça gonfle.
{
  const S = set(
    "H",
    [
      ["board", 0.93],
      ["world", 1],
    ],
    { res: 1.7 },
  );
  const H0 = cue("e-3") - 0.25,
    tBosse = cue("e-3", "bosse"),
    tFront = cue("e-3", "front"),
    E4 = cue("e-4"),
    tOs = cue("e-4", "l'os"),
    tJuste = cue("e-4", "juste"),
    tPlace = cue("e-4", "place"),
    tEtaler = cue("e-4", "s'étaler"),
    tGonfle = cue("e-4", "gonfle"),
    tExt = cue("e-4", "l'extérieur"),
    tFait = cue("e-4", "fait"),
    Z0 = T("z");
  const SK = 430,
    OS = 500,
    gonfle = (t) => E(t, tGonfle - 0.2, tExt + 0.9),
    tChoc = H0 + 0.55;
  S.ones = (t) => (t > tChoc - 0.3 && t < tChoc + 0.6) || (t > tPlace - 0.2 && t < tEtaler + 0.6);
  S.jump = jumpAt([[tChoc, 0.8]]);
  sfx(tChoc, "pop-gros", 0.45);
  sfx(tOs, "tic", 0.5);
  sfx(tPlace, "tic", 0.4);
  sfx(tEtaler, "tic", 0.4);
  sfx(tGonfle, "gonfle", 0.4);
  sfx(tFait + 0.3, "chime", 0.35);
  S.cam = camKeys([
    [H0, { x: 960, y: 480, z: 1.05 }],
    [E4, { x: 960, y: 486, z: 1.1 }, "lin"],
    [tOs + 0.3, { x: 960, y: 560, z: 1.5 }],
    [tPlace - 0.1, { x: 964, y: 556, z: 1.58 }, "lin"],
    [tGonfle, { x: 960, y: 440, z: 1.45 }],
    [tFait, { x: 960, y: 420, z: 1.5 }, "lin"],
    [tFait + 0.6, { x: 1060, y: 440, z: 1.12 }],
    [Z0, { x: 1066, y: 440, z: 1.18 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-700, -900, 3320, 1400),
    fill: "#bfe0ee",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.7),
  });
  lueur(960, 200, 1200, 520, "#ffffff", { layer: "board", a: 0.5 });
  P({
    layer: "board",
    pts: rect(-700, -900, 3320, 1060),
    fill: "#58b0a8",
    stock: "fine",
    lift: 2,
    pad: 0,
    jmp: 0,
    extra: dots("p-tiles", 1),
  });
  // la frange : on est sur le front, juste sous les cheveux
  P({
    pts: [
      [-700, SK + 6],
      [-700, 40],
      [60, 20],
      [330, 120],
      [470, 300],
      [520, SK + 6],
    ],
    smooth: true,
    fill: "#5a3a26",
    stock: "sugar",
    lift: 9,
    jmp: 0.3,
  });
  for (let i = 0; i < 7; i++) {
    const x = 120 + i * 62;
    P({
      pts: strip(
        curve(
          [
            [x - 60, 150 + i * 30],
            [x, 300 + i * 12],
            [x + 40, SK + 4],
          ],
          6,
        ),
        20,
        7,
      ),
      smooth: true,
      fill: i % 2 ? "#6d4a30" : "#4a2e1c",
      stock: "sugar",
      lift: 10,
      jmp: 0.5,
      pivot: [x - 60, 150 + i * 30],
      flow: true,
      anim: (t) => ({ r: 1.5 * Math.sin(t * 1.4 + i) + 8 * Math.max(0, wob(t, tChoc, 3, 4)) }),
    });
  }
  // le cerveau, bien à l'abri sous l'os
  P({
    pts: rect(-700, 780, 3320, 900),
    fill: "#f6b8c0",
    stock: "sugar",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
  });
  for (let i = 0; i < 9; i++)
    P({
      pts: strip(
        curve(
          [
            [-160 + i * 260, 900],
            [-60 + i * 260, 840],
            [40 + i * 260, 900],
            [130 + i * 260, 850],
          ],
          6,
        ),
        16,
      ),
      smooth: true,
      fill: "#e8909e",
      lift: 0,
      rim: false,
      jmp: 0,
    });
  // l'os du crâne : épais, dur
  P({
    pts: band(-700, 2620, OS, 800, 4, 6, 260),
    smooth: true,
    fill: "#fbf3dc",
    stock: "fine",
    lift: 6,
    jmp: 0.2,
    res: 1.2,
    extra: dots("p-hach", 0.5),
    over: (w, h) =>
      Array.from(
        { length: 30 },
        (_, i) =>
          `<ellipse cx="${f1(60 + i * 110)}" cy="${f1(h * 0.5 + 60 * (rnd(i) - 0.5))}" rx="${12 + 8 * rnd(i + 3)}" ry="9" fill="#e6d6a8"/>`,
      ).join(""),
  });
  // le sang coincé entre la peau et l'os… il pousse la peau vers l'extérieur
  group(
    {
      pivot: [960, OS],
      flow: true,
      show: (t) => t > tChoc,
      anim: (t) => ({ sy: 0.25 + 1.5 * gonfle(t), sx: 0.5 + 0.5 * E(t, tChoc, tPlace) }),
    },
    () => {
      P({
        pts: [
          [700, OS],
          [760, OS - 70],
          [960, OS - 100],
          [1160, OS - 70],
          [1220, OS],
        ],
        smooth: true,
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 9,
        jmp: 0,
      });
      P({
        pts: [
          [740, OS],
          [790, OS - 46],
          [960, OS - 66],
          [1130, OS - 46],
          [1180, OS],
        ],
        smooth: true,
        fill: SANG,
        stock: "sugar",
        lift: 0,
        rim: false,
        jmp: 0,
      });
    },
  );
  // la peau du front : fine
  P({
    pts: band(-700, 2620, SK, OS + 8, 3, 4, 260),
    smooth: true,
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 7,
    jmp: 0.3,
    res: 1.2,
  });
  P({
    pts: band(-700, 2620, SK - 4, SK + 12, 3, 4, 260),
    smooth: true,
    fill: "#e3b088",
    lift: 0,
    rim: false,
    jmp: 0.3,
    res: 1.2,
  });
  P({ pts: strip(CLH(), 26), smooth: true, fill: "#e8707e", stock: "sugar", lift: 2, jmp: 0 });
  function CLH() {
    const cl = [];
    for (let x = -360; x <= 2280; x += 60) cl.push([x, SK + 42 + 8 * Math.sin(x / 200)]);
    return cl;
  }
  // les flèches du sang : vers le bas, impossible (elles rebondissent sur l'os)
  for (const dx of [-150, 0, 150])
    P({
      pts: arrowPts(960 + dx, SK + 6, 62, 90, 22),
      fill: "#a8201a",
      stock: "sugar",
      lift: 10,
      jmp: 0,
      flow: true,
      show: (t) => t > tPlace - 0.2 && t < tGonfle - 0.1,
      anim: (t) => ({ y: -30 * Math.abs(Math.sin((t - tPlace) * 8 + dx)) }),
    });
  for (const dx of [-110, 110])
    P({
      pts: arrowPts(960 + dx, OS - 120, 90, -90, 30),
      fill: "#a8201a",
      stock: "sugar",
      lift: 10,
      jmp: 0,
      flow: true,
      show: (t) => t > tGonfle - 0.1 && t < tFait + 0.3,
      anim: (t) => ({ y: -90 * gonfle(t) - 14 * Math.abs(Math.sin(t * 8)) }),
    });
  // le coin du placard qui cogne le front
  group(
    {
      pivot: [960, SK],
      flow: true,
      anim: (t) => {
        const down = EASES.in(lin(t, tChoc - 0.4, tChoc)),
          up = EASES.out(lin(t, tChoc + 0.15, tChoc + 1.1));
        return { y: -700 * (1 - down) - 330 * up, r: 5 * (1 - down) };
      },
    },
    () => {
      P({
        pts: rrect(760, SK - 560, 620, 560, 30),
        fill: "#a8743f",
        stock: "kraft",
        lift: 14,
        jmp: 0,
        extra: dots("p-planches", 1),
      });
      P({
        pts: oval(1300, SK - 280, 26, 26, 14),
        smooth: true,
        fill: "#e9b44c",
        stock: "sugar",
        lift: 16,
        jmp: 0,
      });
    },
  );
  // un petit os épinglé sur… l'os
  group(
    { pivot: [1420, 650], flow: true, anim: (t) => ({ r: -14 + 8 * wob(t, tOs + 0.15, 3, 5) }) },
    () => {
      const g = {
        tin: tOs,
        tout: tGonfle - 0.2,
        from: [0, 80, 20],
        to: [0, 80, -10],
        jmp: 0,
        snd: false,
      };
      P({ ...g, pts: rrect(1320, 630, 200, 40, 18), fill: "#fdfcf6", stock: "fine", lift: 9 });
      for (const [dx, dy] of [
        [-104, -22],
        [-104, 22],
        [104, -22],
        [104, 22],
      ])
        P({
          ...g,
          pts: oval(1420 + dx, 650 + dy, 30, 28, 14),
          smooth: true,
          fill: "#fdfcf6",
          stock: "fine",
          lift: 9,
        });
    },
  );
  // le choc : une étoile sur le front
  P({
    pts: starPts(960, SK - 20, 150, 64, 10, 0.2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    show: (t) => t >= tChoc && t < tChoc + 0.3,
    anim: (t) => ({ s: 0.5 + 2.5 * (t - tChoc), r: 70 * (t - tChoc) }),
  });
  // vue de l'extérieur : le front et sa bosse
  {
    const vx = 1580,
      vy = 330,
      g = {
        layer: "fixed",
        res: 1,
        tin: tFait + 0.3,
        tout: Z0 - 0.2,
        from: [200, -60, 14],
        to: [240, -80, 16],
        jmp: 0,
        snd: false,
      };
    P({
      ...g,
      snd: "pop",
      pts: oval(vx, vy, 230, 230, 30),
      smooth: true,
      fill: "#f7f0dc",
      stock: "fine",
      lift: 12,
    });
    P({
      ...g,
      pts: oval(vx, vy + 70, 170, 190, 26),
      smooth: true,
      fill: "#f6d2ae",
      stock: "sugar",
      lift: 3,
    });
    P({
      ...g,
      pts: [
        [vx - 180, vy - 20],
        [vx - 150, vy - 150],
        [vx, vy - 200],
        [vx + 150, vy - 150],
        [vx + 180, vy - 20],
        [vx + 90, vy - 80],
        [vx, vy - 60],
        [vx - 90, vy - 80],
      ],
      smooth: true,
      fill: "#5a3a26",
      stock: "sugar",
      lift: 5,
    });
    P({
      ...g,
      pts: oval(vx + 30, vy + 20, 52, 46, 16),
      smooth: true,
      fill: "#f08a7a",
      stock: "sugar",
      lift: 7,
      pivot: [vx + 30, vy + 20],
      flow: true,
      anim: (t) => ({ s: 1 + 0.08 * Math.sin(t * 6) }),
    });
    for (const r of [45, -45])
      P({
        ...g,
        pts: rrect(vx + 30 - 46, vy + 20 - 11, 92, 22, 6, 2),
        fill: "#fbf3e2",
        stock: "sugar",
        lift: 8,
        rot: r,
      });
    P({ ...g, pts: anneau(vx, vy, 212, 26), fill: "#e9b44c", stock: "sugar", lift: 13 });
  }
  label(110, 70, "une bosse sur le front ?", { tin: tBosse - 0.1, tout: E4 - 0.1 });
  label(110, 70, "l'os est juste sous la peau", { tin: tOs, tout: tPlace - 0.4 });
  label(110, 70, "pas de place pour s'étaler…", { tin: tPlace - 0.15, tout: tGonfle - 0.25 });
  label(110, 70, "… alors ça gonfle : une bosse !", { tin: tGonfle, tout: Z0 - 0.2, fs: 52 });
}

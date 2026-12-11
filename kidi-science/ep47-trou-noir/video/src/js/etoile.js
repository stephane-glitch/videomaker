/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : la naissance d'un trou noir. Une étoile géante arrive à la fin de sa vie, explose, et son cœur
//           s'effondre : minuscule, mais terriblement lourd (la balance).
// Décor P : la presse. Pour faire un trou noir avec la Terre, il faudrait l'écraser jusqu'à la taille d'une bille.
{
  const S = set("C", [
    ["sky", 0],
    ["world", 1],
  ]);
  const C0 = T("c"),
    tDou = cue("c-1", "d'où"),
    C2 = cue("c-2") - 0.25,
    tGeante = cue("c-2", "géante"),
    tFin = cue("c-2", "fin"),
    tExplose = cue("c-2", "explose"),
    tCoeur = cue("c-2", "cœur"),
    tEffondre = cue("c-2", "s'effondre"),
    tLui = cue("c-2", "lui-même"),
    tMinuscule = cue("c-2", "minuscule"),
    tTerrib = cue("c-2", "terriblement"),
    tLourd = cue("c-2", "lourd"),
    P0 = cue("c-3") - 0.25;
  const EX = 960,
    EY = 500;
  const boum = tExplose + 0.05,
    vieille = (t) => E(t, tFin - 0.3, tExplose - 0.1), // elle rougit et gonfle
    coeur = (t) => 1 - 0.93 * EASES.in(lin(t, tEffondre - 0.2, tLui + 0.1)); // la taille de son cœur
  // la balance
  const BX = 960,
    BY = 760,
    penche = (t) =>
      -17 *
      (EASES.back(lin(t, tLourd - 0.25, tLourd + 0.1)) -
        0.25 * Math.max(0, wob(t, tLourd + 0.1, 2.5, 4)));
  sfx(C0 + 0.2, "vent", 0.12);
  sfx(tFin, "gonfle", 0.35);
  sfx(boum, "tonnerre-fort", 0.4);
  sfx(boum, "pop-gros", 0.5);
  sfx(tEffondre, "whoosh", 0.35);
  sfx(tLui, "goutte", 0.5);
  sfx(tLourd - 0.1, "pop-gros", 0.45);
  const base = camKeys([
    [C0, { x: 960, y: 520, z: 1.0 }, "hold"],
    [C2, { x: 960, y: 516, z: 1.06 }, "lin"],
    [tGeante, { x: 800, y: 540, z: 1.15 }],
    [tFin, { x: 900, y: 520, z: 1.1 }, "lin"],
    [tExplose - 0.2, { x: EX, y: EY, z: 1.25 }, "lin"],
    [boum + 0.3, { x: EX, y: EY, z: 0.92 }, "out"],
    [tCoeur, { x: EX, y: EY, z: 1.0 }, "lin"],
    [tLui, { x: EX - 30, y: EY, z: 2.3 }],
    [tMinuscule - 0.2, { x: EX + 40, y: EY - 10, z: 2.7 }, "lin"],
    [tTerrib, { x: 960, y: 640, z: 1.15 }],
    [P0, { x: 960, y: 644, z: 1.2 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = Math.max(0, 1 - Math.abs(t - boum - 0.15) * 4);
    return k
      ? { x: c.x + 8 * k * Math.sin(t * 43), y: c.y + 6 * k * Math.sin(t * 37 + 1), z: c.z }
      : c;
  };
  cielEtoile("sky", { n: 60 });
  // --- l'étoile géante (et le petit Soleil, pour comparer) ---
  const etoileOn = (t) => t < boum + 0.1;
  P({
    pts: starPts(EX, EY, 400, 300, 18),
    fill: "#bfe6ff",
    lift: 0,
    jmp: 0,
    pivot: [EX, EY],
    flow: true,
    show: etoileOn,
    anim: (t) => ({
      r: t * 10,
      s: (1 + 0.04 * Math.sin(t * 3)) * (1 + 0.2 * vieille(t)),
      a: 0.5 * (1 - vieille(t)),
    }),
  });
  P({
    pts: starPts(EX, EY, 400, 300, 18),
    fill: "#ff8a5a",
    lift: 0,
    jmp: 0,
    pivot: [EX, EY],
    flow: true,
    show: etoileOn,
    anim: (t) => ({
      r: t * 10,
      s: (1 + 0.04 * Math.sin(t * 3)) * (1 + 0.2 * vieille(t)),
      a: 0.6 * vieille(t),
    }),
  });
  P({
    pts: oval(EX, EY, 280, 280, 36),
    smooth: true,
    fill: "#8fd3ff",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    pivot: [EX, EY],
    flow: true,
    show: etoileOn,
    anim: (t) => ({
      s: (1 + 0.02 * Math.sin(t * 3)) * (1 + 0.2 * vieille(t)) + 0.1 * E(t, tExplose - 0.25, boum),
    }),
  });
  P({
    pts: oval(EX, EY, 280, 280, 36),
    smooth: true,
    fill: "#e0452a",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
    pivot: [EX, EY],
    flow: true,
    show: etoileOn,
    anim: (t) => ({
      s: (1 + 0.02 * Math.sin(t * 3)) * (1 + 0.2 * vieille(t)) + 0.1 * E(t, tExplose - 0.25, boum),
      a: vieille(t),
    }),
  });
  // le Soleil, tout petit à côté
  P({
    pts: oval(330, 640, 26, 26, 14),
    smooth: true,
    fill: OR,
    stock: "sugar",
    lift: 3,
    jmp: 0,
    tin: tDou,
    tout: tExplose - 0.3,
    from: [-60, 0, 0],
    flow: true,
    pivot: [330, 640],
    anim: (t) => ({ y: 8 * Math.sin(t * 2), s: 1 + 0.08 * Math.sin(t * 4) }),
  });
  letters("?", 1500, 170, {
    size: 150,
    tin: tDou - 0.2,
    tout: C2 + 0.3,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // --- l'explosion ---
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * TAU + rnd(i) * 0.3,
      v = 700 + rnd(i * 3 + 1) * 700,
      r = 40 + rnd(i * 5 + 2) * 60;
    P({
      pts: blob(0, 0, r, r * 0.8, 9, i, 0.25),
      smooth: true,
      fill: ["#e0452a", "#ff8a5a", OR, "#bfe6ff", "#d9486e"][i % 5],
      stock: "sugar",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t >= boum && t < boum + 2.2,
      anim: (t) => {
        const u = EASES.out(lin(t, boum, boum + 2.0));
        return {
          x: EX + Math.cos(a) * v * u,
          y: EY + Math.sin(a) * v * u,
          r: t * (60 + i * 15),
          s: 1 - 0.6 * u,
          a: 1 - lin(t, boum + 1.2, boum + 2.1),
        };
      },
    });
  }
  burst(EX, EY, 420, { tin: boum, tout: boum + 0.35, fill: "#fff6c8", n: 16 });
  onomato("BOUM !", boum, 600, 80, { size: 170, dur: 1.0 });
  // --- le cœur qui reste : il s'effondre sur lui-même ---
  P({
    pts: oval(EX, EY, 130, 130, 24),
    smooth: true,
    fill: "#fff6c8",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    pivot: [EX, EY],
    flow: true,
    show: (t) => t >= boum && t < tLui + 0.15,
    anim: (t) => ({ s: coeur(t) * (1 + 0.04 * Math.sin(t * 20)) }),
  });
  [0, 90, 180, 270].forEach((deg) => {
    const a = (deg * Math.PI) / 180;
    force(EX - 330 * Math.cos(a), EY - 330 * Math.sin(a), 150, deg, "#fbf8f0", {
      w: 36,
      tin: tCoeur + 0.1,
      tout: tLui,
      snd: false,
      from: [0, 0, 0],
      anim: (t) => ({
        x: 170 * E(t, tEffondre - 0.2, tLui) * Math.cos(a),
        y: 170 * E(t, tEffondre - 0.2, tLui) * Math.sin(a),
      }),
    });
  });
  // … et devient un trou noir, tout petit
  const surBalance = (t) => E(t, tTerrib - 0.3, tTerrib + 0.3);
  trouNoir(EX, EY, {
    s: 0.16,
    gaz: 6,
    show: (t) => t > tLui,
    anim: (t) => {
      const k = surBalance(t),
        a = (penche(t) * Math.PI) / 180;
      // il va se poser sur le plateau gauche de la balance
      return {
        x: lerp(0, BX - 330 * Math.cos(a) - EX, k),
        y: lerp(0, BY - 54 + 330 * Math.sin(-a) - EY, k),
        s: EASES.back(lin(t, tLui, tLui + 0.3)),
      };
    },
  });
  // autour de lui, l'espace semble encore tomber vers le centre
  [0, 90, 180, 270].forEach((dir) =>
    ondes(EX, EY, {
      dir,
      r0: 180,
      r1: 36,
      half: 0.5,
      w: 6,
      period: 0.7,
      fill: "#bfe6ff",
      show: (t) => t > tLui && t < tTerrib - 0.2,
    }),
  );
  // --- la balance : le minuscule trou noir d'un côté, trois soleils de l'autre ---
  group(
    {
      pivot: [BX, BY + 500],
      flow: true,
      show: (t) => t > tTerrib - 0.5,
      anim: (t) => ({ y: 700 * (1 - EASES.out(lin(t, tTerrib - 0.5, tTerrib - 0.05))) }),
    },
    () => {
      P({
        pts: [
          [BX - 26, BY],
          [BX + 26, BY],
          [BX + 50, BY + 260],
          [BX - 50, BY + 260],
        ],
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rrect(BX - 200, BY + 250, 400, 50, 20),
        fill: "#6d4a2a",
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      group({ pivot: [BX, BY], flow: true, anim: (t) => ({ r: penche(t) }) }, () => {
        P({
          pts: rrect(BX - 380, BY - 16, 760, 32, 14),
          fill: "#c98f4a",
          stock: "kraft",
          lift: 6,
          jmp: 0,
        });
        [-1, 1].forEach((d) => {
          P({
            pts: [
              [BX + d * 330 - 110, BY - 40],
              [BX + d * 330 + 110, BY - 40],
              [BX + d * 330 + 80, BY - 14],
              [BX + d * 330 - 80, BY - 14],
            ],
            fill: "#f2b134",
            stock: "sugar",
            lift: 7,
            jmp: 0,
          });
        });
        // les trois soleils
        [
          [-56, -86],
          [56, -86],
          [0, -176],
        ].forEach(([dx, dy], k) =>
          P({
            pts: oval(BX + 330 + dx, BY + dy, 56, 56, 18),
            smooth: true,
            fill: k === 2 ? "#ffcf3a" : OR,
            stock: "sugar",
            lift: 3,
            jmp: 0,
            over: (w, h) =>
              `<circle cx="${w * 0.36}" cy="${h * 0.36}" r="${w * 0.1}" fill="#fff" opacity=".5"/>`,
          }),
        );
      });
      P({
        pts: oval(BX, BY, 30, 30, 14),
        smooth: true,
        fill: "#6d4a2a",
        stock: "kraft",
        lift: 8,
        jmp: 0,
      });
    },
  );
  label(110, 930, "une étoile géante, bien plus grosse que le Soleil", {
    tin: tGeante,
    tout: tExplose - 0.3,
    fs: 52,
  });
  label(110, 60, "son cœur s'effondre sur lui-même", {
    tin: tEffondre,
    tout: tMinuscule,
    fs: 56,
    rot: -1.5,
  });
  label(110, 60, "minuscule… mais plus lourd que plusieurs soleils !", {
    tin: tLourd - 0.1,
    tout: P0 - 0.2,
    fs: 50,
    rot: -1.5,
  });
}
{
  const S = set("P", [
    ["board", 1],
    ["world", 1],
  ]);
  const P0 = cue("c-3") - 0.25,
    tImagine = cue("c-3", "Imagine"),
    tTerre = cue("c-3", "Terre"),
    tEcraser = cue("c-3", "l'écraser"),
    tTaille = cue("c-3", "taille"),
    tBille = cue("c-3", "bille"),
    Q0 = tBille - 0.35;
  const TX = 960,
    TY = 500,
    R0 = 250,
    PETIT = 0.064; // la Terre réduite à la taille d'une bille
  const ecrase = (t) => EASES.io(lin(t, tEcraser - 0.3, tTaille + 0.2)),
    taille = (t) => lerp(1, PETIT, ecrase(t)),
    tOuvre = tTaille + 0.3,
    SOLY = TY + R0 * PETIT + 2; // la table où elle se pose
  S.ones = (t) => t > tEcraser - 0.3 && t < tTaille + 0.3;
  sfx(tTerre - 0.2, "pop", 0.4);
  sfx(tEcraser - 0.3, "craque", 0.45);
  sfx(tEcraser + 0.3, "craque", 0.35);
  sfx(tTaille + 0.2, "pop-gros", 0.4);
  const base = camKeys([
    [P0, { x: 960, y: 520, z: 1.0 }, "hold"],
    [tEcraser - 0.4, { x: 960, y: 516, z: 1.06 }, "lin"],
    [tTaille + 0.2, { x: TX, y: TY, z: 1.6 }, "lin"],
    [Q0, { x: TX, y: TY, z: 2.6 }, "in"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = t > tEcraser - 0.3 && t < tTaille + 0.2 ? 1 : 0;
    return k ? { x: c.x + 3 * Math.sin(t * 43), y: c.y + 2 * Math.sin(t * 37 + 1), z: c.z } : c;
  };
  // l'atelier
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  P({
    pts: rect(-600, SOLY, 3200, 1400),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // la Terre, qu'on écrase
  group(
    {
      pivot: [TX, TY],
      flow: true,
      anim: (t) => ({
        s: taille(t) * (1 + 0.06 * Math.max(0, wob(t, tTerre - 0.2, 3, 5))),
        y: (SOLY - TY - R0 * taille(t)) * E(t, tOuvre, tOuvre + 0.3) * 0,
      }),
    },
    () => {
      terre(TX, TY, R0, { seed: 1, res: 3 });
    },
  );
  // les deux mâchoires de la presse
  [-1, 1].forEach((d) => {
    const x0 = d < 0 ? TX - R0 - 760 : TX + R0 + 60;
    group(
      {
        pivot: [TX, TY],
        flow: true,
        anim: (t) => ({
          x:
            -d * (R0 * (1 - taille(t)) + 0) * (1 - E(t, tOuvre, tOuvre + 0.5)) +
            d * 900 * (1 - EASES.out(lin(t, tImagine - 0.3, tTerre + 0.3))) +
            d * 500 * E(t, tOuvre, tOuvre + 0.6),
        }),
      },
      () => {
        P({
          pts: rect(x0, TY - 300, 700, 600, 3, 3),
          fill: "#8a8f98",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          res: 1,
          over: (w, h) =>
            Array.from(
              { length: 5 },
              (_, k) =>
                `<path d="M${d < 0 ? w - 40 : 40} ${h * (0.14 + k * 0.18)}h${d < 0 ? -w * 0.5 : w * 0.5}" stroke="#6d727a" stroke-width="14" stroke-linecap="round"/>`,
            ).join(""),
        });
        P({
          pts: rect(d < 0 ? x0 + 700 - 6 : x0 - 54, TY - 330, 60, 660, 2, 2),
          fill: "#c9ccd2",
          stock: "sugar",
          lift: 7,
          jmp: 0,
        });
      },
    );
  });
}
{
  // la Terre-bille et une vraie bille de verre, côte à côte, en gros plan
  const S = set("Q", [
    ["board", 1],
    ["world", 1],
  ]);
  const tBille = cue("c-3", "bille"),
    Q0 = tBille - 0.35,
    tNoir = tBille + 0.9,
    D0 = T("d");
  const TX = 740,
    BX = 1180,
    Y = 600,
    R = 130;
  sfx(Q0 + 0.2, "tic", 0.5);
  sfx(tBille + 0.3, "chime", 0.4);
  sfx(tNoir, "pop-gros", 0.45);
  S.cam = camKeys([
    [Q0, { x: 960, y: 560, z: 1.25 }, "hold"],
    [tNoir - 0.2, { x: 960, y: 556, z: 1.32 }, "lin"],
    [tNoir + 0.3, { x: 900, y: 560, z: 1.5 }],
    [D0, { x: 896, y: 560, z: 1.58 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  P({
    pts: rect(-600, Y + R - 6, 3200, 1400),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // la Terre, toute petite maintenant… puis elle devient un trou noir
  group(
    {
      pivot: [TX, Y],
      flow: true,
      show: (t) => t < tNoir + 0.1,
      anim: (t) => ({
        s: (1 + 0.03 * Math.sin(t * 5)) * (1 - E(t, tNoir - 0.15, tNoir + 0.1)),
        r: 6 * Math.sin(t * 2),
      }),
    },
    () => {
      terre(TX, Y, R, { seed: 1 });
    },
  );
  trouNoir(TX, Y, {
    s: 0.8,
    show: (t) => t > tNoir - 0.05,
    anim: (t) => ({ s: EASES.back(lin(t, tNoir - 0.05, tNoir + 0.3)) }),
  });
  // la bille de verre : elle arrive en roulant
  P({
    pts: oval(0, 0, R, R, 30),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    anim: (t) => {
      const u = EASES.out(lin(t, Q0, tBille + 0.1));
      return { x: BX + 900 * (1 - u), y: Y, r: -700 * (1 - u) };
    },
    over: (w, h) =>
      `<path d="M${w * 0.5} ${h * 0.14}c${w * 0.4} ${h * 0.2} ${-w * 0.4} ${h * 0.5} 0 ${h * 0.72}" stroke="#bfe6c8" stroke-width="${w * 0.13}" fill="none" stroke-linecap="round"/><path d="M${w * 0.34} ${h * 0.2}c${w * 0.34} ${h * 0.2} ${-w * 0.34} ${h * 0.44} ${w * 0.04} ${h * 0.62}" stroke="#f2b134" stroke-width="${w * 0.06}" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.24}" cy="${h * 0.22}" rx="${w * 0.09}" ry="${h * 0.05}" fill="#fff" opacity=".7" transform="rotate(-40 ${w * 0.24} ${h * 0.22})"/>`,
  });
  letters("=", 915, 530, { size: 110, tin: tBille + 0.15, tout: tNoir, jmp: 0, snd: false });
  label(110, 930, "la Terre, écrasée à la taille d'une bille : un trou noir !", {
    tin: tBille + 0.2,
    tout: D0 - 0.2,
    fs: 50,
  });
}

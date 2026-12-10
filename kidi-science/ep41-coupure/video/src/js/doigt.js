/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le bout du doigt, en très gros plan, dans la salle de bains. L'accroche (ça saigne… et ça s'arrête tout
// seul : de minuscules ouvrières casquées courent déjà vers la coupure), puis la croûte qu'il ne faut pas gratter.
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tAie = cue("a-1", "Aïe"),
    tSaigne = cue("a-1", "saigne"),
    tOh = cue("a-1", "Oh"),
    tArrete = cue("a-1", "arrête"),
    tSeul = cue("a-1", "seul"),
    tDis = cue("a-1", "Dis"),
    tComment = cue("a-1", "comment"),
    tCoupure = cue("a-1", "coupure"),
    G0 = T("g"),
    E5 = cue("e-5") - 0.2,
    tPas = cue("e-5", "pas"),
    tGratter = cue("e-5", "gratter"),
    E6 = cue("e-6"),
    tToit = cue("e-6", "toit"),
    tChantier = cue("e-6", "chantier"),
    tLave = cue("e-6", "Lave") - 0.25;
  const FX = 960,
    CX = 960,
    CY = 560; // la coupure
  const tCut = tAie - 0.05;
  const late = (t) => t > E5 - 1; // la deuxième fois : la croûte est là
  S.ones = (t) => (t > tCut - 0.5 && t < tCut + 0.6) || (t > tGratter - 0.4 && t < tGratter + 0.6);
  S.jump = jumpAt([[tCut, 0.6]]);
  sfx(tCut - 0.3, "whoosh", 0.3);
  sfx(tCut, "pop", 0.7);
  sfx(tSaigne + 0.4, "goutte", 0.5);
  sfx(tOh + 0.2, "chime", 0.35);
  sfx(tArrete, "bulles", 0.3);
  sfx(tPas, "pop", 0.6);
  sfx(tChantier - 0.2, "tic", 0.6);
  S.cam = camKeys([
    [0, { x: 960, y: 520, z: 1.05 }],
    [tCut, { x: 960, y: 530, z: 1.15 }, "lin"],
    [tSaigne + 0.3, { x: 970, y: 600, z: 1.6 }],
    [tOh, { x: 975, y: 640, z: 1.7 }, "lin"],
    [tArrete + 0.3, { x: 960, y: 560, z: 3.2 }],
    [tSeul + 0.3, { x: 962, y: 560, z: 3.5 }, "lin"],
    [tDis + 0.6, { x: 960, y: 540, z: 1.25 }],
    [tComment, { x: 958, y: 540, z: 1.3 }, "lin"],
    [G0 - 0.3, { x: 960, y: 555, z: 1.6 }, "lin"],
    [G0 + 0.1, { x: 960, y: 560, z: 4.5 }, "in"],
    // la croûte : ne pas gratter
    [E5, { x: 980, y: 540, z: 1.5 }, "hold"],
    [tGratter, { x: 1000, y: 545, z: 1.62 }, "lin"],
    [E6, { x: 1005, y: 548, z: 1.66 }, "lin"],
    [tToit, { x: 960, y: 530, z: 2.3 }],
    [tLave, { x: 962, y: 526, z: 2.45 }, "lin"],
  ]);
  // --- le mur carrelé ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#bfe3e0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 22 },
        (_, i) => `<rect x="${i * 135}" y="0" width="5" height="${h}" fill="#a2d2ce"/>`,
      ).join("") +
      Array.from(
        { length: 15 },
        (_, i) => `<rect x="0" y="${i * 135}" width="${w}" height="5" fill="#a2d2ce"/>`,
      ).join(""),
  });
  P({
    layer: "board",
    pts: rect(1420, 300, 420, 24, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  [
    [1490, 80, 170, "#d9486e"],
    [1610, 100, 110, "#f2b134"],
    [1740, 70, 200, "#3a9d6e"],
  ].forEach(([x, w, h, fill]) =>
    P({
      layer: "board",
      pts: rrect(x - w / 2, 300 - h, w, h, 14),
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
    }),
  );
  // --- le doigt ---
  group(
    {
      pivot: [FX, 1100],
      flow: true,
      anim: (t) => ({
        r: 1.2 * Math.sin(t * 1.3) + 3 * wob(t, tCut, 3, 5),
        y: 5 * Math.sin(t * 1.7),
      }),
    },
    () => {
      P({
        pts: rrect(FX - 270, 150, 540, 1400, 262),
        fill: PEAU,
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 1.5,
        // l'empreinte digitale
        over: (w, h) =>
          [0, 1, 2, 3, 4, 5]
            .map(
              (i) =>
                `<path d="M${90 + i * 26} ${470 - i * 10}q${180 - i * 26} ${-250 + i * 34} ${360 - i * 52} 0" stroke="#e3b489" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>`,
            )
            .join("") +
          [0, 1, 2, 3]
            .map(
              (i) =>
                `<path d="M70 ${560 + i * 60}q200 60 400 0" stroke="#e3b489" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>`,
            )
            .join(""),
      });
      // la coupure : une fente rouge (puis sombre quand le sang a pris)
      const slit = [];
      for (let i = 0; i <= 12; i++)
        slit.push([CX - 110 + (220 * i) / 12, CY - 13 * Math.sin((i / 12) * Math.PI)]);
      for (let i = 12; i >= 0; i--)
        slit.push([CX - 110 + (220 * i) / 12, CY + 13 * Math.sin((i / 12) * Math.PI)]);
      [
        ["#d9482f", (t) => t > tCut && t < tSeul],
        ["#8f2a1c", (t) => t >= tSeul && !late(t)],
      ].forEach(([fill, show]) =>
        P({
          pts: slit,
          smooth: true,
          fill,
          lift: 1,
          jmp: 0,
          rot: -14,
          pivot: [CX, CY],
          show,
          flow: true,
          anim: (t) => ({ s: 1 + 0.2 * Math.max(0, wob(t, tCut, 3, 5)) }),
        }),
      );
      // la goutte de sang : elle grossit, coule… puis plus rien
      P({
        pts: [
          [0, -34],
          [20, 0],
          [14, 22],
          [0, 30],
          [-14, 22],
          [-20, 0],
        ],
        smooth: true,
        fill: SANG,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        show: (t) => t > tCut + 0.2 && t < tSeul + 0.3,
        anim: (t) => {
          const g = EASES.out(lin(t, tCut + 0.2, tSaigne + 0.5)),
            roll = EASES.in(lin(t, tSaigne + 0.5, tOh + 0.2));
          return {
            x: CX + 70,
            y: CY + 30 + 26 * g + 330 * roll,
            s: 0.3 + 1.1 * g,
            a: 1 - E(t, tArrete + 0.4, tSeul + 0.3),
          };
        },
        over: (w, h) =>
          `<ellipse cx="${w * 0.38}" cy="${h * 0.56}" rx="5" ry="8" fill="#fff" opacity=".6"/>`,
      });
      // les minuscules ouvrières casquées (les plaquettes) qui courent vers la coupure
      for (let i = 0; i < 12; i++) {
        const side = i % 2 ? 1 : -1,
          tx = CX - 88 + i * 16,
          t0 = tOh + 0.1 + i * 0.12;
        P({
          pts: oval(0, 0, 9, 8, 10),
          smooth: true,
          fill: "#fbf3dc",
          lift: 2,
          jmp: 0,
          res: 4,
          flow: true,
          show: (t) => t > t0 && t < G0 + 0.3,
          anim: (t) => {
            const u = EASES.out(lin(t, t0, t0 + 0.9));
            return {
              x: lerp(tx + side * 150, tx, u),
              y:
                CY -
                4 +
                (tx - CX) * 0.25 * -1 +
                (1 - u) * (side * 40) +
                3 * Math.abs(Math.sin(t * 12 + i)) * (1 - u),
              r: -14,
            };
          },
          over: (w, h) =>
            `<path d="M${w * 0.14} ${h * 0.46}q${w * 0.36} ${-h * 0.62} ${w * 0.72} 0z" fill="#f2812e"/><circle cx="${w * 0.4}" cy="${h * 0.68}" r="1.1" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.68}" r="1.1" fill="${INK}"/>`,
        });
      }
      // la croûte (la deuxième fois)
      P({
        pts: blob(CX, CY, 128, 34, 11, 4, 0.12),
        smooth: true,
        fill: "#8a4a2a",
        stock: "kraft",
        lift: 3,
        jmp: 0,
        rot: -14,
        show: late,
        over: (w, h) =>
          `<path d="M40 24l30 10l-14 14M${w - 80} 20l-26 14l16 12" stroke="#6b3418" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      });
      // « le toit du chantier » : un petit panneau planté sur la croûte, et deux casques qui dépassent
      P({
        pts: rect(CX + 26, CY - 120, 8, 100),
        fill: "#8b95a6",
        lift: 4,
        jmp: 0,
        tin: tToit - 0.1,
        tout: tLave,
        from: [0, -120, 0],
        snd: false,
      });
      P({
        pts: [
          [CX + 30, CY - 190],
          [CX + 76, CY - 112],
          [CX - 16, CY - 112],
        ],
        fill: "#f2b134",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        tin: tToit,
        tout: tLave,
        from: [0, -120, 12],
        snd: "pop",
        over: (w, h) =>
          `<rect x="${w / 2 - 5}" y="${h * 0.36}" width="10" height="${h * 0.3}" fill="${INK}"/><circle cx="${w / 2}" cy="${h * 0.8}" r="6" fill="${INK}"/>`,
      });
      [-70, 86].forEach((dx, i) =>
        P({
          pts: oval(CX + dx, CY + 14 - dx * 0.25, 16, 14, 12),
          smooth: true,
          fill: "#fbf3dc",
          lift: 2,
          jmp: 0,
          res: 3,
          flow: true,
          show: (t) => t > tChantier - 0.2 && t < tLave + 0.2,
          anim: (t) => ({
            y:
              16 -
              22 * EASES.back(lin(t, tChantier - 0.2 + i * 0.2, tChantier + 0.1 + i * 0.2)) +
              2 * Math.sin(t * 6 + i),
          }),
          over: (w, h) =>
            `<path d="M${w * 0.14} ${h * 0.46}q${w * 0.36} ${-h * 0.62} ${w * 0.72} 0z" fill="#f2812e"/><circle cx="${w * 0.4}" cy="${h * 0.68}" r="1.6" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.68}" r="1.6" fill="${INK}"/>`,
        }),
      );
    },
  );
  // la page du livre, qui passe et coupe
  P({
    pts: rect(0, 300, 700, 520, 4, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 10,
    jmp: 0,
    rot: -14,
    flow: true,
    show: (t) => t < tCut + 0.5,
    anim: (t) => ({ x: lerp(2100, -900, EASES.io(lin(t, tCut - 0.45, tCut + 0.35))) }),
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, i) =>
          `<rect x="40" y="${50 + i * 38}" width="${w - 80 - (i % 3) * 60}" height="9" rx="4" fill="#b9c2cf"/>`,
      ).join(""),
  });
  P({
    pts: starPts(CX, CY, 150, 64, 10, 0.2),
    fill: SANG,
    stock: "sugar",
    lift: 11,
    jmp: 0,
    tin: tCut,
    tout: tCut + 0.45,
    to: [0, 0, 30],
    snd: false,
  });
  onomato("AÏE !", tCut + 0.03, 1250, 130, { size: 130, dur: 1.0, k: 1 });
  // --- l'ongle qui vient gratter (à ne pas faire !) ---
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > E5 - 0.1 && t < tToit,
      anim: (t) => ({
        x:
          lerp(2300, 1240, EASES.out(lin(t, E5 + 0.1, tGratter - 0.2))) +
          14 *
            Math.sin(t * 22) *
            E(t, tGratter - 0.2, tGratter) *
            (1 - E(t, tPas + 1.0, tPas + 1.2)) +
          1200 * EASES.in(lin(t, E6 + 0.2, E6 + 0.8)),
        y: 600,
        r: -8,
      }),
    },
    () => {
      P({
        pts: rrect(-120, -90, 1400, 180, 88),
        fill: PEAU,
        stock: "sugar",
        lift: 10,
        jmp: 0,
        res: 1,
      });
      P({ pts: rrect(-128, -70, 150, 110, 40), fill: "#fde9e4", stock: "sugar", lift: 11, jmp: 0 });
    },
  );
  verdict(1260, 330, false, { r: 80, tin: tPas, tout: E6 + 0.6, jmp: 0 });
  P({
    layer: "front",
    pts: rrect(-300, 930, 560, 400, 60),
    fill: "#f2812e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "on ne gratte pas la croûte !", { tin: tGratter, tout: E6 + 0.5, fs: 56 });
  label(110, 930, "sous la croûte : chantier en cours", {
    tin: tChantier,
    tout: tLave - 0.1,
    fs: 54,
  });
}

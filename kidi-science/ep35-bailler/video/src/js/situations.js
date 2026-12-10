/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : deux moments où l'on bâille (le matin au réveil, en classe quand on s'ennuie) et le cadran du cerveau
// qui « change de vitesse ». Décor P : les parachutistes bâillent juste avant de sauter (leur cerveau se prépare).
{
  const S = set("E", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const E0 = T("e"),
    tMatin = cue("e-1", "matin"),
    tEt = cue("e-1", "Et"),
    tEnnuie = cue("e-1", "m'ennuie"),
    E2 = cue("e-2"),
    tReveille = cue("e-2", "réveille"),
    tChanger = cue("e-2", "changer"),
    tVitesse = cue("e-2", "vitesse"),
    tMeme = cue("e-2", "Même");
  const yawnAt = (t, t0, d = 1.1) =>
    E(t, t0 - 0.16, t0 + 0.14) * (1 - E(t, t0 + d - 0.3, t0 + d + 0.1));
  const y1 = (t) => Math.max(yawnAt(t, tMatin - 0.2, 1.3), yawnAt(t, tReveille + 0.1, 1.2));
  const y2 = (t) => Math.max(yawnAt(t, tEnnuie - 0.1, 1.2), yawnAt(t, tChanger - 0.1, 1.2));
  S.ones = (t) => (t > tVitesse - 0.3 && t < tVitesse + 0.6) || (t > E0 && t < E0 + 0.5);
  S.jump = jumpAt([[tVitesse, 0.4]]);
  sfx(E0 + 0.4, "chime", 0.35);
  sfx(tMatin - 0.2, "baille1", 0.4);
  sfx(tEnnuie - 0.1, "baille2", 0.4);
  sfx(tVitesse, "zap", 0.4);
  S.cam = camKeys([
    [E0, { x: 520, y: 540, z: 1.4 }],
    [tEt - 0.2, { x: 540, y: 530, z: 1.5 }, "lin"],
    [tEt + 0.5, { x: 1400, y: 540, z: 1.4 }],
    [E2 - 0.1, { x: 1390, y: 530, z: 1.5 }, "lin"],
    [E2 + 0.7, { x: 960, y: 540, z: 1.0 }],
    [tChanger, { x: 960, y: 530, z: 1.06 }, "lin"],
    [tVitesse + 0.3, { x: 960, y: 470, z: 1.3 }],
    [tMeme + 0.3, { x: 965, y: 465, z: 1.36 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f2b134",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  // --- la carte du matin : la chambre, le réveil qui sonne ---
  const A = [90, 130, 820, 820];
  P({
    pts: rect(A[0] - 18, A[1] - 18, A[2] + 36, A[3] + 36, 3, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 9,
    jmp: 0,
    rot: -1.5,
  });
  const ca = clipbox(A[0], A[1], A[2], A[3], "world");
  P({
    into: ca,
    pts: rect(A[0], A[1], A[2], A[3]),
    fill: "#bcd8f0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  // la fenêtre et le soleil qui se lève
  P({
    into: ca,
    pts: rect(A[0] + 470, A[1] + 70, 290, 300, 4, 2),
    fill: "#fbf8f0",
    lift: 3,
    jmp: 0,
  });
  const wa = clipbox(A[0] + 490, A[1] + 90, 250, 260, "world");
  ca.el.appendChild(wa.el);
  wa.el.style.left = "490px";
  wa.el.style.top = "90px";
  wa.x = A[0] + 490;
  wa.y = A[1] + 90;
  P({
    into: wa,
    pts: rect(A[0] + 490, A[1] + 90, 250, 260),
    fill: "#ffe9b0",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  P({
    into: wa,
    pts: starPts(A[0] + 615, A[1] + 300, 130, 96, 12, 0),
    fill: "#ffb52e",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: t * 16, y: -60 * EASES.out(lin(t, E0, E0 + 3)) }),
  });
  P({
    into: wa,
    pts: oval(A[0] + 615, A[1] + 300, 84, 84, 20),
    smooth: true,
    fill: "#ffd84a",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: -60 * EASES.out(lin(t, E0, E0 + 3)) }),
  });
  P({ into: ca, pts: rect(A[0] + 608, A[1] + 90, 14, 260), fill: "#fbf8f0", lift: 0, jmp: 0 });
  // le lit, l'enfant qui se redresse en bâillant
  P({
    into: ca,
    pts: rrect(A[0] + 40, A[1] + 520, 120, 260, 30),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  P({
    into: ca,
    pts: rrect(A[0] + 120, A[1] + 430, 170, 110, 40),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  personnage(A[0] + 250, A[1] + 520, {
    into: ca,
    s: 1.1,
    res: 2.4,
    coiffe: "boucles",
    suit: "#8fd3ff",
    hair: "#5a3a26",
    anim: (t) => ({
      r: -34 * (1 - E(t, E0 + 0.5, E0 + 1.3)) + 2 * Math.sin(t * 1.1),
      y: 40 * (1 - E(t, E0 + 0.5, E0 + 1.3)) - 10 * y1(t),
    }),
    pose: (t) => {
      const w = y1(t);
      return {
        aL: 20 + 130 * w,
        aR: 20 + 120 * w,
        mouth: w > 0.5 ? 2 : w > 0.15 ? 1 : 0,
        eyes: w > 0.3 || t < E0 + 0.6 ? 1 : 0,
        head: -8 * w,
        hairR: 10 * w,
      };
    },
  });
  P({
    into: ca,
    pts: rrect(A[0] + 100, A[1] + 620, 640, 240, 40),
    fill: "#d9486e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      [0, 1, 2, 3, 4, 5]
        .map(
          (i) => `<circle cx="${60 + i * 110}" cy="${50 + (i % 2) * 60}" r="20" fill="#f6a8bd"/>`,
        )
        .join(""),
  });
  // le réveil
  group(
    {
      pivot: [A[0] + 640, A[1] + 560],
      flow: true,
      anim: (t) => ({
        r: 9 * Math.sin(t * 50) * (t < E0 + 1.5 ? 1 : 0),
        y: -6 * Math.abs(Math.sin(t * 25)) * (t < E0 + 1.5 ? 1 : 0),
      }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          into: ca,
          pts: oval(A[0] + 640 + d * 46, A[1] + 500, 24, 20, 10),
          smooth: true,
          fill: "#e4572e",
          lift: 2,
          jmp: 0,
        });
      P({
        into: ca,
        pts: oval(A[0] + 640, A[1] + 560, 62, 62, 20),
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        into: ca,
        pts: oval(A[0] + 640, A[1] + 560, 46, 46, 20),
        smooth: true,
        fill: "#fbf8f0",
        lift: 0,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w / 2} ${h / 2}V${h * 0.2}M${w / 2} ${h / 2}H${w * 0.74}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
      });
    },
  );
  // --- la carte de l'ennui : le pupitre, l'horloge qui n'avance pas, la mouche ---
  const B = [1010, 130, 820, 820];
  const inB = (t) => t > tEt - 0.25;
  P({
    pts: rect(B[0] - 18, B[1] - 18, B[2] + 36, B[3] + 36, 5, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 9,
    jmp: 0,
    rot: 1.5,
    tin: tEt - 0.25,
    from: [300, 0, 12],
    snd: "whoosh",
  });
  const cbx = clipbox(B[0], B[1], B[2], B[3], "world");
  P({
    into: cbx,
    pts: rect(B[0], B[1], B[2], B[3]),
    fill: "#d8d2c0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: inB,
  });
  P({
    into: cbx,
    pts: rect(B[0] + 60, B[1] + 60, 420, 250, 6, 2),
    fill: "#2f6b4f",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    show: inB,
    over: (w, h) =>
      `<text x="30" y="90" font-family="Fredoka" font-weight="700" font-size="54" fill="#f4f1ea" opacity=".9">bla bla bla</text><text x="30" y="170" font-family="Fredoka" font-weight="700" font-size="54" fill="#f4f1ea" opacity=".6">bla bla…</text>`,
  });
  P({
    into: cbx,
    pts: oval(B[0] + 660, B[1] + 170, 96, 96, 24),
    smooth: true,
    fill: "#fbf8f0",
    stock: "fine",
    lift: 4,
    jmp: 0,
    show: inB,
    extra: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 6}" fill="none" stroke="#e4572e" stroke-width="12"/>`,
  });
  P({
    into: cbx,
    pts: rect(B[0] + 654, B[1] + 100, 12, 74),
    fill: INK,
    lift: 0,
    jmp: 0,
    show: inB,
    flow: true,
    pivot: [B[0] + 660, B[1] + 170],
    anim: (t) => ({ r: 90 + 6 * Math.floor(t * 0.5) + 5 * wob(t, Math.floor(t * 0.5) * 2, 6, 10) }),
  });
  personnage(B[0] + 400, B[1] + 560, {
    into: cbx,
    s: 1.15,
    res: 2.4,
    coiffe: "couettes",
    suit: "#3a9d6e",
    hair: "#e0992a",
    skin: "#f6d7b8",
    skin2: "#e4b48e",
    show: inB,
    anim: (t) => ({
      r: 6 + 2 * Math.sin(t * 0.8) - 6 * y2(t),
      y: 6 * Math.sin(t * 0.9) - 10 * y2(t),
    }),
    pose: (t) => {
      const w = y2(t);
      return {
        aL: 16 + 30 * w,
        aR: lerp(150, 160, w),
        mouth: w > 0.5 ? 2 : w > 0.15 ? 1 : 0,
        eyes: w > 0.3 ? 1 : (t * 0.4) % 1 < 0.5 ? 1 : 0,
        head: 10 - 16 * w,
        hairR: 8 * w,
      };
    },
  });
  P({
    into: cbx,
    pts: rrect(B[0] + 130, B[1] + 630, 560, 50, 14),
    fill: "#d9a866",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    show: inB,
  });
  P({
    into: cbx,
    pts: rect(B[0] + 160, B[1] + 676, 500, 200, 3, 2),
    fill: "#b3894f",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    show: inB,
  });
  // la mouche qui tourne en rond
  P({
    into: cbx,
    pts: oval(0, 0, 9, 7, 8),
    smooth: true,
    fill: INK,
    lift: 4,
    jmp: 0,
    flow: true,
    show: inB,
    anim: (t) => ({
      x: B[0] + 560 + 150 * Math.sin(t * 2.3),
      y: B[1] + 430 + 90 * Math.sin(t * 3.7 + 1) + 30 * Math.sin(t * 9),
    }),
  });
  // --- le cadran du cerveau : du mode « dodo » au mode « en forme » ---
  const DX = 960,
    DY = 620,
    DR = 250;
  const dg = { tin: tReveille - 0.2, from: [0, 200, 0], jmp: 0.3 };
  const half = [];
  for (let a = 180; a <= 360; a += 6)
    half.push([DX + Math.cos((a * Math.PI) / 180) * DR, DY + Math.sin((a * Math.PI) / 180) * DR]);
  P({
    ...dg,
    pts: half.concat([
      [DX + DR, DY + 40],
      [DX - DR, DY + 40],
    ]),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 11,
    snd: "pop",
  });
  P({
    ...dg,
    snd: false,
    pts: half.map(([x, y]) => [DX + (x - DX) * 0.9, DY + (y - DY) * 0.9]),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 0,
    extra: (w, h) =>
      `<path d="M0 ${h}A${w / 2} ${w / 2} 0 0 1 ${w / 2} 0V${h}Z" fill="#8fb8ff"/><path d="M${w / 2} 0A${w / 2} ${w / 2} 0 0 1 ${w} ${h}H${w / 2}Z" fill="#ffd84a"/><path d="M${w * 0.2} ${h * 0.52}a34 34 0 1 0 30 46a26 26 0 0 1 -30 -46z" fill="#24345a"/><path d="M${w * 0.8} ${h * 0.4}l-34 54h24l-14 46l44 -62h-26z" fill="#e4572e"/>`,
  });
  P({
    ...dg,
    snd: false,
    pts: [
      [DX - 12, DY + 10],
      [DX, DY - DR * 0.82],
      [DX + 12, DY + 10],
    ],
    fill: "#d9482f",
    stock: "sugar",
    lift: 5,
    flow: true,
    pivot: [DX, DY],
    anim: (t) => ({
      r:
        -62 +
        8 * Math.sin(t * 3) * (t < tVitesse ? 1 : 0) +
        124 * EASES.back(lin(t, tVitesse - 0.15, tVitesse + 0.25)) +
        6 * wob(t, tVitesse + 0.25, 4, 5),
    }),
  });
  P({ ...dg, snd: false, pts: oval(DX, DY + 4, 34, 34, 14), smooth: true, fill: INK, lift: 6 });
  label(560, 930, "bâiller réveille le cerveau", {
    tin: tReveille + 0.3,
    tout: tMeme - 0.05,
    fs: 56,
  });
}
{
  const S = set("P", [
    ["sky", 0.3],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tIn = cue("e-2", "Même") - 0.15,
    tPara = cue("e-2", "parachutistes"),
    tBaillent = cue("e-2", "bâillent"),
    tSauter = cue("e-2", "sauter"),
    E3 = cue("e-3"),
    tAvion = cue("e-3", "l'avion"),
    E4 = cue("e-4"),
    tCerv = cue("e-4", "cerveau"),
    tPrep = cue("e-4", "prépare"),
    F0 = T("f");
  const yawnAt = (t, t0, d = 1.1) =>
    E(t, t0 - 0.16, t0 + 0.14) * (1 - E(t, t0 + d - 0.3, t0 + d + 0.1));
  const J1 = tSauter + 0.1,
    J2 = tPrep + 0.55;
  S.ones = (t) => (t > J1 - 0.3 && t < J1 + 0.9) || (t > J2 - 0.3 && t < J2 + 0.6);
  S.jump = jumpAt([[J1, 0.3]]);
  sfx(tIn, "vent", 0.35);
  sfx(tIn + 4, "vent", 0.3);
  sfx(tBaillent, "baille3", 0.4);
  sfx(J1, "whoosh", 0.5);
  sfx(J1 + 1.3, "gonfle", 0.4);
  sfx(E3 + 0.1, "baille2", 0.35);
  sfx(J2, "whoosh", 0.5);
  S.cam = camKeys([
    [tIn, { x: 900, y: 500, z: 1.1 }],
    [tBaillent, { x: 820, y: 470, z: 1.5 }],
    [J1 - 0.1, { x: 830, y: 470, z: 1.56 }, "lin"],
    [J1 + 0.7, { x: 1060, y: 620, z: 1.0 }, "out"],
    [E3, { x: 1050, y: 610, z: 1.03 }, "lin"],
    [E3 + 0.6, { x: 820, y: 470, z: 1.5 }],
    [tPrep, { x: 830, y: 450, z: 1.6 }, "lin"],
    [J2 + 0.6, { x: 1040, y: 600, z: 1.0 }, "out"],
    [F0, { x: 1050, y: 610, z: 1.04 }, "lin"],
  ]);
  P({
    layer: "sky",
    pts: rect(-400, -300, 2720, 1700),
    fill: "#7cc4f2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa3e6"/><stop offset="1" stop-color="#bfe6ff"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#sk)"/>`,
  });
  for (let i = 0; i < 6; i++)
    cloud(0, 120 + i * 170 + (i % 2) * 40, 150 + (i % 3) * 50, {
      layer: "sky",
      seed: i + 3,
      alpha: 0.85,
      torn: 1,
      anim: (t) => ({ x: 2500 - ((t * (260 + i * 60) + i * 520) % 2900) }),
    });
  // --- l'avion : le fuselage, l'aile, la porte ouverte ---
  group(
    {
      pivot: [600, 400],
      flow: true,
      anim: (t) => ({ y: 8 * Math.sin(t * 1.7), r: 0.8 * Math.sin(t * 1.1) }),
    },
    () => {
      P({
        pts: [
          [-300, 560],
          [300, 520],
          [520, 760],
          [60, 800],
        ],
        fill: "#c3cbd8",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: rrect(-500, 130, 1640, 560, 240),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        res: 1,
        extra: (w, h) => `<rect x="0" y="${h * 0.66}" width="${w}" height="46" fill="#e4572e"/>`,
      });
      for (let i = 0; i < 3; i++)
        P({
          pts: oval(160 + i * 170, 330, 46, 46, 16),
          smooth: true,
          fill: "#8fd3ff",
          stock: "sugar",
          lift: 0,
          jmp: 0,
          extra: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 5}" fill="none" stroke="#8b95a6" stroke-width="8"/>`,
        });
      P({ pts: rrect(640, 220, 330, 440, 30), fill: "#3a4252", stock: "sugar", lift: 0, jmp: 0 });
      P({ pts: rrect(990, 220, 60, 440, 20), fill: "#dfe4ec", stock: "sugar", lift: 4, jmp: 0 });
      // le voyant vert « sautez »
      P({
        pts: oval(700, 190, 22, 22, 12),
        smooth: true,
        fill: "#3a9d6e",
        lift: 2,
        jmp: 0,
        flow: true,
        anim: (t) => ({ s: (t * 2) % 1 < 0.5 ? 1.2 : 0.9 }),
      });
    },
  );
  // --- les parachutistes ---
  const para = (k, suit, t0, tj, tyawn, o) => {
    const fall = (t) => lin(t, tj, tj + 0.9);
    group(
      {
        pivot: [800, 470],
        flow: true,
        show: (t) => t > t0 && fall(t) < 1,
        anim: (t) => {
          const inn = 1 - EASES.out(lin(t, t0, t0 + 0.6)),
            f = fall(t),
            ant = E(t, tj - 0.3, tj - 0.05) * (f > 0 ? 0 : 1);
          return {
            x: -160 * inn + 320 * f,
            y:
              8 * Math.sin(t * 1.7) +
              20 * ant -
              70 * Math.sin(Math.min(1, f * 2.2) * Math.PI) * (f < 0.45 ? 1 : 0) +
              1100 * f * f,
            r: 200 * f * f,
            sy: 1 - 0.08 * ant,
          };
        },
      },
      () => {
        // le sac du parachute
        P({
          pts: rrect(800 - 86, 470 - 96, 172, 190, 40),
          fill: "#5d6b80",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        personnage(800, 470, {
          s: 0.95,
          res: 2.4,
          coiffe: "court",
          suit,
          pants: "#3a4252",
          ...o,
          pose: (t) => {
            const w = yawnAt(t, tyawn, 1.2),
              f = fall(t);
            return {
              aL: f > 0 ? 150 : 16 + 130 * w,
              aR: f > 0 ? 150 : 16 + 120 * w,
              lL: f > 0 ? -30 : -4,
              lR: f > 0 ? 30 : 4,
              mouth: w > 0.5 ? 2 : w > 0.15 || f > 0 ? 1 : 0,
              eyes: w > 0.3 ? 1 : f > 0 ? 2 : 0,
              head: -8 * w,
            };
          },
        });
        // le casque et les lunettes
        P({
          pts: [
            [800 - 66, 470 - 168],
            [800 - 56, 470 - 232],
            [800, 470 - 250],
            [800 + 56, 470 - 232],
            [800 + 66, 470 - 168],
            [800, 470 - 190],
          ],
          smooth: true,
          fill: k ? "#f2b134" : "#d9482f",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
        P({ pts: rrect(800 - 60, 470 - 188, 120, 20, 10), fill: "#2a2f3b", lift: 2, jmp: 0 });
        for (const d of [-1, 1])
          P({ pts: rect(800 + d * 36 - 9, 470 - 80, 18, 150), fill: "#2a2f3b", lift: 2, jmp: 0 });
      },
    );
    // plus bas, le parachute s'ouvre
    const cx = 1500 - k * 420,
      cy = 800 + k * 60;
    group(
      {
        pivot: [cx, cy],
        flow: true,
        show: (t) => t > tj + 1.2,
        anim: (t) => ({
          x: -70 * (t - tj - 1.2),
          y: 26 * (t - tj - 1.2) + 8 * Math.sin(t * 2),
          r: 5 * Math.sin(t * 1.4),
          s: EASES.back(lin(t, tj + 1.2, tj + 1.6)),
        }),
      },
      () => {
        for (const d of [-1, 0, 1])
          P({
            pts: strip(
              [
                [cx + d * 100, cy - 60],
                [cx + d * 12, cy + 96],
              ],
              4,
            ),
            fill: "#fbf8f0",
            lift: 0,
            jmp: 0,
          });
        P({
          pts: [
            [cx - 150, cy - 50],
            [cx - 110, cy - 130],
            [cx, cy - 170],
            [cx + 110, cy - 130],
            [cx + 150, cy - 50],
            [cx + 75, cy - 70],
            [cx, cy - 56],
            [cx - 75, cy - 70],
          ],
          smooth: true,
          fill: k ? "#f2b134" : "#d9482f",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          extra: (w, h) =>
            `<path d="M${w * 0.33} 0V${h}M${w * 0.66} 0V${h}" stroke="#fbf8f0" stroke-width="10"/>`,
        });
        P({
          pts: rrect(cx - 16, cy + 90, 32, 50, 12),
          fill: suit,
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: oval(cx, cy + 78, 17, 17, 10),
          smooth: true,
          fill: k ? "#f2b134" : "#d9482f",
          lift: 4,
          jmp: 0,
        });
      },
    );
  };
  para(1, "#2f6f8f", E3 - 0.4, J2, E3 + 0.25, {
    skin: "#c98f62",
    skin2: "#a8703f",
    hair: "#2a2320",
  });
  para(0, "#3a9d6e", tIn - 1, J1, tBaillent, {});
  // la porte (le montant devant eux)
  P({
    pts: rrect(590, 200, 70, 480, 20),
    fill: "#dfe4ec",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 8 * Math.sin(t * 1.7) }),
  });
  // « leur cerveau se prépare » : une bulle avec un cerveau et un éclair
  P({
    pts: oval(1080, 250, 130, 104, 24),
    smooth: true,
    fill: "#fbf8f0",
    stock: "fine",
    lift: 10,
    jmp: 0,
    tin: tCerv - 0.1,
    tout: J2 - 0.05,
    to: [0, -80, 10],
    from: [-60, 60, -10],
    snd: "pop",
    flow: true,
    anim: (t) => ({ s: 1 + 0.06 * Math.sin(t * 12), y: 8 * Math.sin(t * 1.7) }),
    over: (w, h) =>
      `<g transform="translate(${w / 2 - 34} ${h / 2})"><ellipse rx="56" ry="42" fill="#f3a3b3"/><path d="M0 -38V38M-40 -6q12 -18 24 0M14 -8q12 -18 24 0M-36 18q12 14 24 0M16 16q12 14 24 0" stroke="#d9627a" stroke-width="6" fill="none"/></g><path d="M${w / 2 + 62} ${h / 2 - 46}l-30 50h22l-12 42l40 -58h-24z" fill="#f2b134"/>`,
  });
  for (let i = 0; i < 2; i++)
    P({
      pts: oval(960 - i * 40, 350 + i * 36, 20 - i * 7, 20 - i * 7, 10),
      smooth: true,
      fill: "#fbf8f0",
      lift: 8,
      jmp: 0,
      tin: tCerv - 0.2 + i * 0.05,
      tout: J2 - 0.05,
      snd: false,
    });
  label(280, 925, "juste avant de sauter… ils bâillent !", {
    tin: tBaillent + 0.4,
    tout: E3 - 0.05,
    fs: 52,
  });
}

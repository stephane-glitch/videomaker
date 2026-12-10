/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor T : le coin repas. Pas de pain (les miettes s'envolent jusque dans les yeux) : des tortillas.
// Pas de pop-corn non plus. Et l'eau se boit à la paille, sinon elle part en boule.
{
  const S = set("T", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const F0 = T("f"),
    tPain = cue("f-1", "pain"),
    tMiettes = cue("f-1", "miettes"),
    tYeux = cue("f-1", "yeux"),
    tMange = cue("f-1", "mange"),
    tPlates = cue("f-1", "plates"),
    tTort = cue("f-1", "tortillas"),
    F2 = cue("f-2"),
    tPop = cue("f-2", "pop"),
    F3 = cue("f-3"),
    tPaille = cue("f-3", "paille"),
    tSinon = cue("f-3", "Sinon"),
    tBoule = cue("f-3", "boule"),
    H0 = T("h");
  const A = [540, 610],
    B = [1390, 610],
    K = 1.1;
  const VA = [A[0], A[1] - 156 * K]; // le visage de l'astronaute de gauche
  const BR = [960, 390]; // le pain, puis la tortilla
  const tCrac = tMiettes - 0.15,
    tAie = tYeux - 0.1,
    tSplash = tBoule - 0.25;
  S.ones = (t) =>
    (t > tCrac - 0.2 && t < tCrac + 0.6) ||
    (t > tMange - 0.3 && t < tMange + 0.9) ||
    (t > tSplash - 0.2 && t < tSplash + 0.6);
  S.jump = jumpAt([
    [tCrac, 0.5],
    [tAie, 0.3],
  ]);
  sfx(tCrac, "craque", 0.5);
  sfx(tMange + 0.1, "whoosh", 0.4);
  sfx(tSplash, "bulles", 0.5);
  S.cam = camKeys([
    [F0, { x: 960, y: 520, z: 1.1 }],
    [tPain, { x: 960, y: 500, z: 1.16 }, "lin"],
    [tCrac + 0.3, { x: 940, y: 470, z: 1.24 }],
    [tAie - 0.3, { x: 930, y: 470, z: 1.27 }, "lin"],
    [tAie + 0.3, { x: 660, y: 440, z: 1.6 }],
    [tMange - 0.1, { x: 670, y: 440, z: 1.66 }, "lin"],
    [tMange + 0.6, { x: 960, y: 510, z: 1.08 }],
    [tTort, { x: 950, y: 480, z: 1.2 }],
    [F2, { x: 945, y: 476, z: 1.24 }, "lin"],
    [F2 + 0.7, { x: 1130, y: 420, z: 1.32 }],
    [F3, { x: 1140, y: 420, z: 1.36 }, "lin"],
    [F3 + 0.7, { x: 1260, y: 500, z: 1.44 }],
    [tSinon, { x: 1250, y: 500, z: 1.48 }, "lin"],
    [tSplash + 0.7, { x: 1080, y: 400, z: 1.56 }],
    [H0, { x: 1040, y: 390, z: 1.66 }, "lin"],
  ]);
  moduleISS({
    accent: "#e4572e",
    seed: 9,
    hublot: [1700, 300, 130],
    rails: [],
    keep: (cx, cy) => cy < 400 && cx < 1300,
  });
  // des sachets de repas collés à la paroi par du velcro
  for (let i = 0; i < 5; i++)
    P({
      layer: "board",
      pts: rect(150 + i * 96, 760 + (i % 2) * 10, 84, 108, i, 2),
      fill: ["#cfd6e0", "#f2b134", "#cfd6e0", "#3a9d6e", "#d9486e"][i],
      stock: "fine",
      lift: 3,
      jmp: 0,
      rot: (i - 2) * 3,
      extra: (w, h) =>
        `<rect x="10" y="${h * 0.3}" width="${w - 20}" height="${h * 0.36}" fill="#fbf8f0"/>`,
    });
  // --- les deux astronautes, derrière la table ---
  const crumbEye = (t) => t > tAie && t < tMange + 0.2;
  astronaute(A[0], A[1], {
    s: K,
    res: 2.4,
    coiffe: "queue",
    anim: (t) => ({ y: 8 * Math.sin(t * 0.9), r: 2 * Math.sin(t * 0.6) + 5 * wob(t, tAie, 4, 4) }),
    pose: (t) => {
      const hold = E(t, tTort - 0.2, tTort + 0.4);
      return {
        aR: crumbEye(t)
          ? 150
          : 20 +
            70 * E(t, tPain - 0.3, tPain + 0.1) * (1 - E(t, tCrac + 0.5, tCrac + 1)) +
            74 * hold,
        aL: crumbEye(t) ? 150 : 16 + 4 * Math.sin(t),
        eyes: crumbEye(t)
          ? 1
          : t > tCrac && t < tAie
            ? 2
            : t > tSplash && t < tSplash + 1.6
              ? 2
              : 0,
        mouth: crumbEye(t) ? 1 : t > tCrac && t < tAie ? 1 : 0,
        head: crumbEye(t) ? 8 * Math.sin(t * 22) : 0,
        look: t > F2 && t < F3 ? [6, -3] : t > tSinon ? [7, -2] : [4, -2],
      };
    },
  });
  const drink = (t) => E(t, F3 + 0.1, F3 + 0.6) * (1 - E(t, tSinon - 0.1, tSinon + 0.3));
  astronaute(B[0], B[1], {
    s: K,
    res: 2.4,
    coiffe: "court",
    suit: "#2f6f8f",
    pants: "#3a4252",
    hair: "#2a2320",
    skin: "#c98f62",
    skin2: "#a8703f",
    anim: (t) => ({
      y: 8 * Math.sin(t * 0.9 + 2),
      r: 2 * Math.sin(t * 0.5 + 1) - 4 * E(t, tPop, tPop + 0.5) * (1 - E(t, F3 - 0.2, F3 + 0.2)),
    }),
    pose: (t) => ({
      aL: 18 + 62 * E(t, F3, F3 + 0.5),
      aR: 16 + 4 * Math.sin(t * 1.1),
      eyes: t > tSplash - 0.1 && t < tSplash + 1.2 ? 2 : 0,
      mouth: drink(t) > 0.8 || (t > tSplash - 0.1 && t < tSplash + 1.2) ? 1 : 0,
      head: -8 * E(t, tPop, tPop + 0.5) * (1 - E(t, F3 - 0.2, F3 + 0.2)),
      look: t > F2 && t < F3 ? [-5, -6] : t > tSplash ? [-7, -3] : [-4, -1],
    }),
  });
  // --- la table : une plaque de métal, tout y est tenu par des élastiques ---
  P({ pts: rect(880, 780, 160, 400), fill: "#8b95a6", stock: "sugar", lift: 3, jmp: 0 });
  P({ pts: rrect(330, 742, 1260, 56, 24), fill: "#c3cbd8", stock: "sugar", lift: 8, jmp: 0 });
  for (const x of [420, 760, 1100, 1440])
    P({ pts: rect(x, 738, 14, 64), fill: "#e4572e", lift: 2, jmp: 0 });
  [
    [470, "#3a9d6e"],
    [1070, "#f2b134"],
    [1180, "#d9486e"],
  ].forEach(([x, c], i) =>
    P({
      pts: rect(x, 650, 86, 100, i + 3, 2),
      fill: "#cfd6e0",
      stock: "fine",
      lift: 4,
      jmp: 0,
      rot: (i - 1) * 4,
      extra: (w, h) =>
        `<rect x="10" y="${h * 0.28}" width="${w - 20}" height="${h * 0.4}" fill="${c}"/>`,
    }),
  );
  // --- le pain interdit : on croque, et les miettes partent dans tous les sens ---
  P({
    pts: [
      [BR[0] - 78, BR[1] + 78],
      [BR[0] - 78, BR[1] - 30],
      [BR[0] - 94, BR[1] - 60],
      [BR[0] - 62, BR[1] - 92],
      [BR[0], BR[1] - 100],
      [BR[0] + 62, BR[1] - 92],
      [BR[0] + 94, BR[1] - 60],
      [BR[0] + 78, BR[1] - 30],
      [BR[0] + 78, BR[1] + 78],
    ],
    smooth: true,
    fill: "#c98a4a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    tin: tPain - 0.35,
    tout: tMange - 0.1,
    to: [0, -260, 50],
    from: [-200, -60, -30],
    snd: "pop",
    flow: true,
    anim: (t) => ({
      r: 6 * Math.sin(t * 0.8) + 14 * wob(t, tCrac, 3, 5),
      y: 8 * Math.sin(t * 1.1),
      s: 1 - 0.08 * Math.max(0, wob(t, tCrac, 2, 6)),
    }),
    extra: (w, h) =>
      `<path d="M${w * 0.12} ${h * 0.9}V${h * 0.42}Q${w * 0.06} ${h * 0.2} ${w * 0.3} ${h * 0.14}H${w * 0.7}Q${w * 0.94} ${h * 0.2} ${w * 0.88} ${h * 0.42}V${h * 0.9}Z" fill="#f3dfb4"/>`,
  });
  verdict(BR[0] + 120, BR[1] - 90, false, {
    r: 56,
    tin: tPain + 0.3,
    tout: tMange - 0.15,
    to: [0, -200, 30],
    jmp: 0,
  });
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU + rnd(i) * 0.4,
      sp = 150 + rnd(i * 3 + 1) * 260,
      eye = i < 4;
    P({
      pts: blob(0, 0, 7 + rnd(i * 7) * 7, 6 + rnd(i * 5) * 5, 6, i, 0.3),
      fill: i % 3 ? "#f3dfb4" : "#c98a4a",
      lift: 4,
      jmp: 0,
      flow: true,
      res: 2.4,
      anim: (t) => {
        if (t < tCrac || t > tMange + 0.6) return { o: 0 };
        const u = EASES.out(lin(t, tCrac, tCrac + 0.7)),
          d = t - tCrac;
        let x = BR[0] + Math.cos(a) * (sp * u + 16 * d) + 14 * Math.sin(d * 1.3 + i),
          y = BR[1] + Math.sin(a) * (sp * u * 0.8 + 12 * d) + 12 * Math.sin(d * 1.7 + i * 2);
        if (eye) {
          const g = E(t, tAie - 0.9, tAie);
          x = lerp(x, VA[0] + (i % 2 ? 26 : -24), g);
          y = lerp(y, VA[1] - 4 + (i > 1 ? 10 : 0), g);
        }
        const out = EASES.in(lin(t, tMange - 0.1, tMange + 0.6));
        return {
          x: x + 900 * out,
          y: y - 300 * out,
          r: d * (90 + i * 20),
          a: eye && t > tAie + 0.15 ? 0 : 1,
        };
      },
    });
  }
  // --- la tortilla : elle arrive comme un frisbee, et rien ne s'en échappe ---
  const tx = (t) =>
    kf(t, [
      [tMange, 2250],
      [tMange + 0.75, BR[0] + 20, "out"],
      [F2, BR[0]],
      [F2 + 0.8, A[0] + 250],
      [H0, A[0] + 244],
    ]);
  const ty = (t) =>
    kf(t, [
      [tMange, 180],
      [tMange + 0.75, BR[1] + 20, "out"],
      [F2, BR[1] + 10],
      [F2 + 0.8, A[1] - 150],
      [H0, A[1] - 146],
    ]);
  group(
    {
      pivot: BR,
      flow: true,
      show: (t) => t > tMange,
      anim: (t) => ({
        x: tx(t) - BR[0],
        y: ty(t) - BR[1] + 6 * Math.sin(t * 1.2),
        r: -720 * (1 - EASES.out(lin(t, tMange, tMange + 0.9))) + 5 * Math.sin(t * 0.7),
      }),
    },
    () => {
      P({
        pts: oval(BR[0], BR[1], 112, 108, 22),
        smooth: true,
        fill: "#f0dcae",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 2.4,
        extra: (w, h) =>
          [0, 1, 2, 3, 4, 5, 6]
            .map(
              (i) =>
                `<ellipse cx="${w * (0.2 + 0.6 * rnd(i + 1))}" cy="${h * (0.2 + 0.6 * rnd(i * 3 + 2))}" rx="${10 + rnd(i) * 12}" ry="${7 + rnd(i + 4) * 8}" fill="#d9a866" opacity=".8"/>`,
            )
            .join(""),
      });
      P({
        pts: blob(BR[0] - 10, BR[1] + 6, 62, 50, 9, 4, 0.2),
        smooth: true,
        fill: "#a8703f",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        res: 2.4,
        tin: tTort - 0.1,
        from: [0, -40, 0],
        snd: "pop",
      });
      for (let i = 0; i < 3; i++)
        P({
          pts: oval(BR[0] - 36 + i * 34, BR[1] - 6 + (i % 2) * 22, 17, 17, 12),
          smooth: true,
          fill: "#ffe27a",
          lift: 2,
          jmp: 0,
          res: 2.4,
          tin: tTort + 0.12 + i * 0.09,
          from: [0, -40, 0],
          snd: i ? false : "pop",
        });
    },
  );
  // --- pas de pop-corn non plus : il passe, interdit lui aussi ---
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        if (t < tPop - 0.4 || t > F3 + 0.8) return { o: 0 };
        const u = EASES.out(lin(t, tPop - 0.4, tPop + 0.5)),
          out = EASES.in(lin(t, F3, F3 + 0.8));
        return {
          x: lerp(1960, 1160, u) + 12 * Math.sin(t * 1.1),
          y: lerp(60, 300, u) + 10 * Math.sin(t * 1.4) - 420 * out,
          r: 20 * Math.sin(t * 0.8) + 200 * out,
        };
      },
    },
    () => {
      popcorn(0, 0, { s: 1.5, seed: 12, jmp: 0, lift: 8 });
      verdict(70, -64, false, { r: 44, tin: tPop + 0.5, jmp: 0, lift: 10 });
    },
  );
  // --- le sachet d'eau et sa paille ; si on appuie trop, l'eau part en boule ---
  const SX = B[0] - 190,
    SY = B[1] - 20;
  group(
    {
      pivot: [SX, SY],
      flow: true,
      anim: (t) => {
        const d = E(t, F3, F3 + 0.5);
        return {
          x: lerp(-40, 70, d),
          y: lerp(90, -6, d) + 8 * Math.sin(t * 0.9 + 2),
          r: lerp(-8, 30, d),
        };
      },
    },
    () => {
      P({
        pts: rect(SX + 26, SY - 124, 12, 80),
        fill: "#fbf8f0",
        lift: 3,
        jmp: 0,
        rot: 30,
        pivot: [SX + 30, SY - 50],
        res: 2.4,
      });
      P({
        pts: [
          [SX - 50, SY - 66],
          [SX + 46, SY - 74],
          [SX + 58, SY + 62],
          [SX - 44, SY + 70],
        ],
        fill: "#cfd6e0",
        stock: "fine",
        lift: 6,
        jmp: 0,
        res: 2.4,
        pivot: [SX, SY],
        anim: (t) => ({
          sx: 1 - 0.22 * E(t, tSinon + 0.2, tSplash) + 0.1 * Math.max(0, wob(t, tSplash, 2, 5)),
        }),
        extra: (w, h) =>
          `<rect x="${w * 0.14}" y="${h * 0.3}" width="${w * 0.72}" height="${h * 0.4}" rx="8" fill="#fbf8f0"/><path d="M${w * 0.5} ${h * 0.36}c-12 18 -16 26 -16 32a16 16 0 0 0 32 0c0 -6 -4 -14 -16 -32z" fill="#4aa8e8"/>`,
      });
    },
  );
  bouleEau(0, 0, 58, {
    res: 2.4,
    lift: 10,
    wob: 0.1,
    anim: (t) => {
      if (t < tSplash - 0.1) return { o: 0 };
      const g = EASES.back(lin(t, tSplash - 0.1, tSplash + 0.3)),
        u = EASES.out(lin(t, tSplash, tSplash + 1.6));
      return {
        x: lerp(B[0] - 150, 1010, u) + 12 * Math.sin(t * 1.3),
        y: lerp(B[1] - 120, 340, u) + 10 * Math.sin(t * 1.7),
        s: g * (0.5 + 0.5 * u),
      };
    },
  });
  for (let i = 0; i < 2; i++)
    bouleEau(0, 0, 18 - i * 5, {
      res: 2.4,
      anim: (t) => {
        if (t < tSplash + 0.1) return { o: 0 };
        const u = EASES.out(lin(t, tSplash + 0.1, tSplash + 1.4));
        return {
          x: B[0] - 150 - (60 + i * 90) * u,
          y: B[1] - 120 - (20 + i * 110) * u + 8 * Math.sin(t * 2 + i),
          s: Math.min(1, u * 4),
        };
      },
    });
  label(1090, 900, "une tortilla : zéro miette", { tin: tTort + 0.25, tout: F2 - 0.05, fs: 56 });
  label(180, 120, "l'eau se boit à la paille", {
    tin: tPaille - 0.1,
    tout: tSinon + 0.2,
    fs: 56,
    rot: -2,
  });
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor T : la piqûre vue de très près. La peau en coupe, un petit vaisseau de sang, un nerf. La trompe de la moustique
//           cache six outils : deux scies, deux pinces, une paille, un tuyau à salive. Puis le corps se défend :
//           la peau gonfle, et ça gratte.
{
  const S = set(
    "T",
    [
      ["sky", 0],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.TROMPE1,
    tAig = cue("d-1", "aiguille"),
    tMieux = cue("d-2", "Mieux"),
    tTrousse = cue("d-2", "trousse"),
    tDans = cue("d-2", "Dans"),
    tSix = cue("d-2", "six"),
    tScies = cue("d-2", "scies"),
    tPinces = cue("d-2", "pinces"),
    tPaille = cue("d-2", "paille"),
    tTuyau = cue("d-2", "tuyau"),
    tSalive = cue("d-2", "salive"),
    tBeurk = cue("d-3", "Beurk"),
    tSa = cue("d-4", "Sa"),
    tDurcir = cue("d-4", "durcir"),
    tEndort = cue("d-4", "endort"),
    tRien = cue("d-4", "rien"),
    tEnsuite = cue("d-4", "Ensuite"),
    tDefend = cue("d-4", "défend"),
    tGonfler = cue("d-4", "gonfler"),
    tGratte = cue("d-4", "gratte"),
    FIN = COUPE.GRAT1;
  const SY = 560, // la surface de la peau
    VY = 840, // le milieu du petit vaisseau de sang
    MX = 930, // la moustique
    MS = 4.2,
    TIP = [MX - 60 * MS, SY - 2 * MS]; // le bout de la trompe
  const part = (t) => E(t, tEnsuite - 0.3, tEnsuite + 0.9); // elle s'en va
  // ===== le fond : la chambre, la nuit, toute floue =====
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#2c3a70",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<radialGradient id="gFondT" cx=".7" cy=".2" r=".9"><stop offset="0" stop-color="#5a6ab0"/><stop offset="1" stop-color="#1c2650"/></radialGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gFondT)"/>`,
  });
  lueur(1500, 160, 460, 460, "#ffe9a0", { layer: "sky", a: 0.5, res: 1 });
  // ===== la peau en coupe =====
  // le dessous : la couche profonde
  P({
    pts: rect(-900, SY + 110, 3900, 1100),
    fill: "#eba58c",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from(
        { length: 70 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h)}" rx="26" ry="16" fill="#f2b8a0" opacity=".6"/>`,
      ).join(""),
  });
  // le vaisseau de sang et ses globules qui défilent
  P({
    pts: rect(-900, VY - 60, 3900, 120, 2, 5),
    fill: "#c23a34",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      `<rect width="${w}" height="12" fill="#8f2a26"/><rect y="${h - 12}" width="${w}" height="12" fill="#8f2a26"/>`,
  });
  // le sang durcit autour de la paille… puis la salive le rend liquide
  const durcit = (t) => E(t, tPaille + 0.9, tTuyau + 0.4) * (1 - E(t, tSa + 0.2, tDurcir));
  for (let i = 0; i < 16; i++) {
    const y = VY - 30 + (i % 3) * 30,
      sp = 150 + (i % 4) * 30;
    P({
      pts: oval(0, y, 30, 22, 14),
      smooth: true,
      fill: "#e8544a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [0, y],
      flow: true,
      anim: (t) => {
        const x0 = modulo((t - t0) * sp + i * 250, 3300) - 800,
          d = durcit(t),
          // en durcissant, les globules proches de la paille s'agglutinent
          near = Math.exp(-(((x0 - TIP[0]) / 260) ** 2));
        return {
          x: lerp(x0, TIP[0] + (i % 5) * 26 - 50, d * near),
          y: (VY - y) * 0.6 * d * near,
          r: (t * 60 + i * 40) * (1 - d * near),
        };
      },
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.24}" ry="${h * 0.24}" fill="#c23a34"/>`,
    });
  }
  // la couche du dessus et la surface : trois formes (à plat, un petit bouton, un gros bouton rouge)
  const bouton = (t) => (t < tGonfler - 0.2 ? 0 : t < tGonfler + 0.35 ? 1 : 2);
  [0, 46, 110].forEach((h, k) => {
    const top = [];
    for (let x = -900; x <= 3000; x += 30)
      top.push([x, SY - h * Math.exp(-(((x - TIP[0]) / 230) ** 2))]);
    P({
      pts: [...top, [3000, SY + 130], [-900, SY + 130]],
      fill: k === 2 ? "#f0a896" : "#f2c9a0",
      stock: "coton",
      lift: 5,
      pad: 0,
      jmp: 0,
      res: 0.75,
      show: (t) => bouton(t) === k,
      art: k
        ? `<ellipse cx="${TIP[0]}" cy="${SY - h * 0.4}" rx="${150 + k * 40}" ry="${h * 0.9}" fill="#e0457b" opacity="${k === 2 ? 0.55 : 0.3}"/>`
        : undefined,
    });
  });
  // quelques poils
  for (let i = 0; i < 9; i++) {
    const x = -300 + i * 330 + (i === 3 ? 120 : 0);
    if (Math.abs(x - TIP[0]) < 150) continue;
    P({
      pts: strip(
        curve(
          [
            [x, SY + 20],
            [x + 16, SY - 60],
            [x + 50, SY - 110],
          ],
          5,
        ),
        9,
        3,
      ),
      fill: "#c9a27a",
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [x, SY],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.6 + i) }),
    });
  }
  // --- le nerf : une petite sonnette sous la peau. Elle sonne quand on coupe… sauf si la salive l'endort ---
  const NX = TIP[0] + 330,
    NY = SY + 190;
  const dort = (t) => E(t, tEndort - 0.2, tEndort + 0.3) * (1 - E(t, tGratte - 0.5, tGratte - 0.2));
  const sonne = (t) =>
    (t > tScies && t < tPinces + 0.9 ? 1 - dort(t) : 0) * 0.5 + (t > tGratte - 0.3 ? 1 : 0);
  P({
    pts: strip(
      curve(
        [
          [NX + 700, VY + 240],
          [NX + 300, VY + 120],
          [NX + 80, NY + 120],
          [NX, NY + 30],
        ],
        7,
      ),
      16,
      8,
    ),
    fill: "#f2b134",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  group(
    {
      pivot: [NX, NY - 30],
      flow: true,
      anim: (t) => ({ r: 16 * Math.sin(t * 30) * sonne(t) + 24 * dort(t), y: 8 * dort(t) }),
    },
    () => {
      P({
        pts: [
          [NX - 46, NY + 36],
          [NX - 36, NY - 20],
          [NX, NY - 50],
          [NX + 36, NY - 20],
          [NX + 46, NY + 36],
        ],
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(NX, NY + 44, 13, 13, 10),
        smooth: true,
        fill: "#c9921c",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      // les yeux : ouverts, ou fermés quand elle dort
      for (const d of [-1, 1]) {
        P({
          pts: oval(NX + d * 15, NY, 6, 7, 8),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          show: (t) => dort(t) < 0.5,
        });
        P({
          pts: rect(NX + d * 15 - 9, NY - 1, 18, 5),
          fill: INK,
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          show: (t) => dort(t) >= 0.5,
        });
      }
    },
  );
  // « zzz » quand le nerf dort, « ! » quand il sonne
  for (let i = 0; i < 3; i++)
    P({
      pts: rect(NX + 50 + i * 34, NY - 90 - i * 40, 40, 44),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      flow: true,
      show: (t) => dort(t) > 0.7 && modulo(t * 0.9 - i * 0.2, 1) < 0.75,
      anim: (t) => ({ y: -14 * modulo(t * 0.9 - i * 0.2, 1) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${34 + i * 10}" fill="#fff6e0">z</text>`,
    });
  for (const d of [-1, 1])
    P({
      pts: strip(
        [
          [NX + d * 60, NY - 50],
          [NX + d * 96, NY - 80],
        ],
        9,
      ),
      fill: "#d9342b",
      stock: "none",
      lift: 1,
      jmp: 0,
      snd: false,
      flow: true,
      show: (t) => sonne(t) > 0.3 && Math.floor(t * 8) % 2 === 0,
    });
  sfx(tScies + 0.2, "sonnette", 0.2);
  sfx(tGratte - 0.25, "sonnette", 0.35);
  // ===== les six outils, sous la peau =====
  // un outil : une lame fine qui descend depuis le bout de la trompe. dx : écart, prof : profondeur, w : largeur
  const outil = (dx, prof, w, fill, tin, o = {}) =>
    P({
      pts: o.pts
        ? o.pts(TIP[0] + dx, SY - 16, prof)
        : strip(
            [
              [TIP[0] + dx, SY - 16],
              [TIP[0] + dx * (o.ecart ?? 1.6), SY + prof],
            ],
            w,
            w * 0.35,
          ),
      fill,
      stock: "sugar",
      lift: o.lift ?? 3,
      jmp: 0,
      snd: false,
      pivot: [TIP[0] + dx, SY - 16],
      flow: true,
      show: (t) => t > tin && t < tEnsuite - 0.22,
      anim: (t) => {
        const k = E(t, tin, tin + 0.5) * (1 - E(t, tEnsuite - 0.5, tEnsuite - 0.2));
        return { sy: 0.05 + 0.95 * k, ...(o.anim ? o.anim(t, k) : {}) };
      },
      extra: o.extra,
    });
  // deux scies : des lames à dents, qui vont et viennent
  for (const d of [-1, 1])
    outil(d * 26, 170, 16, "#aeb6c4", tScies - 0.1, {
      pts: (x, y, prof) => {
        const p = [[x - 7, y]];
        for (let i = 0; i <= 8; i++)
          p.push([x + d * (i % 2 ? 9 : 1) + d * i * 2.4, y + (prof * i) / 8]);
        p.push([x - 7 + d * 16, y + prof + 14], [x - 7, y + prof * 0.9]);
        return d > 0 ? p : p;
      },
      anim: (t, k) => ({ y: 14 * Math.sin(t * 26) * (t < tPinces + 0.6 ? 1 : 0.15) * k }),
    });
  sfx(tScies, "gratte", 0.35);
  // deux pinces : elles écartent
  for (const d of [-1, 1])
    outil(d * 12, 200, 13, "#7d8798", tPinces - 0.1, {
      ecart: 1,
      anim: (t, k) => ({
        r: -d * (10 * E(t, tPinces + 0.3, tPinces + 0.7) + 2 * Math.sin(t * 5)) * k,
      }),
    });
  sfx(tPinces + 0.3, "tic", 0.5);
  // la paille : elle va jusqu'au sang, et le sang monte dedans
  outil(0, VY - SY + 10, 26, "#fffdf6", tPaille - 0.1, { ecart: 1, lift: 4 });
  P({
    pts: strip(
      [
        [TIP[0], SY - 16],
        [TIP[0], VY + 4],
      ],
      14,
    ),
    fill: "#d9342b",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    snd: false,
    pivot: [TIP[0], VY + 4],
    flow: true,
    show: (t) => t > tPaille + 0.45 && t < tEnsuite - 0.5,
    anim: (t) => ({ sy: E(t, tPaille + 0.45, tPaille + 1.2) }),
  });
  sfx(tPaille + 0.5, "bulles", 0.3);
  // le tuyau à salive, et les gouttes de salive qu'il envoie
  outil(40, 150, 9, "#3fb8a8", tTuyau - 0.1, { ecart: 2.4 });
  const SAL = [TIP[0] + 96, SY + 150];
  for (let i = 0; i < 6; i++) {
    const ti = tTuyau + 0.4 + i * 0.5,
      a = 0.3 + i * 0.5,
      tx = i === 5 ? NX - SAL[0] - 20 : 90 * Math.cos(a) + i * 12,
      ty = i === 5 ? NY - SAL[1] - 10 : 70 * Math.sin(a) + 40;
    P({
      pts: gouttePts(SAL[0], SAL[1], 14),
      smooth: true,
      fill: "#3fd0b8",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      snd: false,
      pivot: SAL,
      flow: true,
      show: (t) => t > ti && t < tGonfler + 1.2,
      anim: (t) => {
        const k = EASES.out(lin(t, ti, ti + 0.9));
        return { x: tx * k, y: ty * k, s: 0.4 + 0.8 * k + 0.1 * Math.sin(t * 6 + i) };
      },
    });
    if (i < 3) sfx(ti, "goutte", 0.22);
  }
  // ===== les défenseurs : des globules blancs à bouclier, qui foncent sur la salive =====
  for (let i = 0; i < 5; i++) {
    const ti = tDefend - 0.4 + i * 0.16,
      gx = SAL[0] + 60 * Math.cos(i * 1.3) + 40,
      gy = SAL[1] + 50 * Math.sin(i * 1.3) + 50;
    group(
      {
        pivot: [0, 0],
        flow: true,
        show: (t) => t > ti,
        anim: (t) => {
          const k = EASES.out(lin(t, ti, ti + 0.8));
          return {
            x: lerp(TIP[0] + 900 + i * 90, gx, k),
            y: lerp(VY, gy, k) - 40 * Math.sin(Math.PI * k),
            r: 8 * Math.sin(t * 6 + i),
            s: 1 + 0.08 * Math.sin(t * 9 + i),
          };
        },
      },
      () => {
        P({
          pts: blob(0, 0, 36, 34, 12, i + 4, 0.1),
          smooth: true,
          fill: "#fffdf6",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          extra: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="5" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="5" fill="${INK}"/><path d="M${w * 0.3} ${h * 0.3}L${w * 0.44} ${h * 0.36}M${w * 0.7} ${h * 0.3}L${w * 0.56} ${h * 0.36}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
        });
        P({
          pts: [
            [-50, -18],
            [-22, -22],
            [-22, 10],
            [-36, 26],
            [-50, 10],
          ],
          smooth: false,
          fill: "#2f9fd3",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
      },
    );
  }
  sfx(tDefend - 0.3, "whoosh", 0.3);
  // ===== la moustique =====
  moustique(MX, SY, {
    s: MS,
    ventre: (t) => E(t, tPaille + 0.9, tSa + 2.5),
    tete: (t) => 2 * Math.sin(t * 2),
    trompe: (t) => 2 * Math.sin(t * 9) * (t > tScies && t < tPinces ? 1 : 0),
    vol: (t) => t < t0 + 0.55 || part(t) > 0.05,
    anim: (t) => ({
      y:
        -700 * (1 - EASES.out(lin(t, t0 - 0.1, t0 + 0.55))) -
        900 * part(t) ** 2 +
        4 * Math.sin(t * 3),
      x: 300 * (1 - EASES.out(lin(t, t0 - 0.1, t0 + 0.55))) + 500 * part(t),
      sy: 1 - 0.06 * wob(t, t0 + 0.55, 3, 5),
    }),
  });
  sfx(t0 - 0.1, "moustique", 0.4);
  sfx(tEnsuite - 0.2, "moustique", 0.4);
  // l'aiguille à coudre de Zoé (« c'est une aiguille ? »)
  P({
    pts: strip(
      [
        [TIP[0] - 240, SY - 420],
        [TIP[0] - 150, SY - 40],
      ],
      16,
      4,
    ),
    fill: "#cfd6e2",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tAig - 0.3,
    tout: tMieux + 0.2,
    from: [-200, -100, -30],
    to: [-500, -300, -200],
    snd: "pop",
    extra: (w, h) =>
      `<ellipse cx="${w * 0.2}" cy="${h * 0.08}" rx="${w * 0.1}" ry="${h * 0.04}" fill="#2c3a70"/>`,
  });
  P({
    pts: oval(TIP[0] - 330, SY - 330, 56, 56, 20),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tAig - 0.1,
    tout: tMieux + 0.1,
    from: [0, 60, -20],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.78}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="92" fill="${INK}">?</text>`,
  });
  // ===== la trousse à outils (fixe à l'écran) : les six outils rangés =====
  {
    const cx = 1130,
      cy = 60,
      W = 700,
      g = {
        layer: "hud",
        jmp: 0,
        tin: tTrousse - 0.25,
        tout: tBeurk - 0.4,
        from: [0, -360, 4],
        to: [0, -380, -4],
        snd: false,
      };
    P({
      ...g,
      pts: rect(cx, cy, W, 250, 4, 5),
      fill: "#8a5f3a",
      stock: "kraft",
      lift: 10,
      rot: 2,
      snd: "pop",
      extra: (w, h) =>
        `<rect y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="#7a4f2c"/>` +
        Array.from(
          { length: 7 },
          (_, i) =>
            `<rect x="${(w * i) / 6 - 3}" y="${h * 0.62}" width="6" height="${h * 0.38}" fill="#5d3a20"/>`,
        ).join("") +
        `<path d="M0 ${h * 0.62}H${w}" stroke="#f2b134" stroke-width="5" stroke-dasharray="14 10"/>`,
    });
    const noms = [tScies, tScies + 0.25, tPinces, tPinces + 0.25, tPaille, tTuyau];
    noms.forEach((tn, i) => {
      const x = cx + W / 12 + (i * W) / 6,
        tin = tDans + 0.1 + i * 0.32,
        c = ["#aeb6c4", "#aeb6c4", "#7d8798", "#7d8798", "#fffdf6", "#3fb8a8"][i];
      P({
        ...g,
        tin,
        from: [0, -120, 0],
        snd: i % 2 ? false : "tic",
        pts:
          i < 2
            ? (() => {
                const p = [[x - 12, cy + 30]];
                for (let k = 0; k <= 8; k++) p.push([x + (k % 2 ? 16 : 4), cy + 30 + k * 22]);
                p.push([x - 12, cy + 200]);
                return p;
              })()
            : strip(
                [
                  [x, cy + 30],
                  [x + (i < 4 ? (i === 2 ? -8 : 8) : 0), cy + 208],
                ],
                i === 4 ? 26 : i === 5 ? 12 : 18,
                i === 4 ? 26 : 5,
              ),
        fill: c,
        stock: "sugar",
        lift: 12,
        rot: 2,
        pivot: [x, cy + 120],
        flow: true,
        anim: (t) => ({
          s: 1 + 0.35 * wob(t, tn, 3, 4) * (t > tn - 0.05 ? 1 : 0),
          y: -16 * Math.abs(wob(t, tn, 2.4, 3)),
        }),
      });
    });
  }
  onomato("BEURK !", tBeurk, 1060, 120, { size: 110, dur: 0.9, k: 1 });
  label(110, 70, "deux scies", { tin: tScies - 0.2, tout: tPinces - 0.45 });
  label(110, 70, "deux pinces", { tin: tPinces - 0.2, tout: tPaille - 0.45 });
  label(110, 70, "une paille pour boire", { tin: tPaille - 0.2, tout: tTuyau - 0.45 });
  label(110, 70, "un tuyau pour la salive", { tin: tTuyau - 0.2, tout: tBeurk - 0.5 });
  label(110, 70, "le sang reste liquide", { tin: tDurcir - 0.5, tout: tEndort - 0.45 });
  label(110, 70, "la peau est endormie", { tin: tEndort - 0.2, tout: tEnsuite - 0.4 });
  label(110, 70, "ton corps se défend", { tin: tDefend - 0.4, tout: tGonfler - 0.45 });
  label(110, 70, "ça gonfle, et ça gratte !", { tin: tGonfler - 0.2, tout: FIN - 0.25 });
  S.cam = camKeys([
    [t0 - 0.2, { x: MX - 150, y: 330, z: 1.0 }],
    [tAig, { x: MX - 220, y: 340, z: 1.1 }, "lin"],
    [tMieux, { x: MX - 240, y: 340, z: 1.14 }, "lin"],
    [tDans, { x: MX - 220, y: 360, z: 1.1 }, "io"],
    [tSix + 0.6, { x: TIP[0] + 160, y: SY - 40, z: 1.5 }, "io"],
    [tScies - 0.3, { x: TIP[0] + 170, y: SY - 30, z: 1.54 }, "lin"],
    [tScies + 0.3, { x: TIP[0] + 120, y: SY + 90, z: 2.0 }, "io"],
    [tPaille - 0.3, { x: TIP[0] + 130, y: SY + 100, z: 2.06 }, "lin"],
    [tPaille + 0.4, { x: TIP[0] + 140, y: SY + 170, z: 1.7 }, "io"],
    [tTuyau, { x: TIP[0] + 150, y: SY + 170, z: 1.74 }, "lin"],
    [tSalive, { x: TIP[0] + 180, y: SY + 150, z: 1.9 }, "io"],
    [tBeurk, { x: TIP[0] + 190, y: SY + 150, z: 1.96 }, "lin"],
    [tSa, { x: TIP[0] + 80, y: SY + 220, z: 1.8 }, "io"],
    [tEndort - 0.4, { x: TIP[0] + 60, y: SY + 230, z: 1.86 }, "lin"],
    [tEndort + 0.2, { x: NX - 80, y: NY - 30, z: 2.0 }, "io"],
    [tEnsuite - 0.4, { x: NX - 90, y: NY - 30, z: 2.06 }, "lin"],
    [tEnsuite + 0.4, { x: TIP[0] + 260, y: SY - 40, z: 1.15 }, "io"],
    [tDefend, { x: TIP[0] + 250, y: SY + 60, z: 1.3 }, "lin"],
    [tGonfler, { x: TIP[0] + 200, y: SY + 30, z: 1.5 }, "io"],
    [FIN + 0.2, { x: TIP[0] + 160, y: SY - 10, z: 1.6 }, "lin"],
  ]);
}

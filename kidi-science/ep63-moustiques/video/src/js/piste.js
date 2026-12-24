/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor P : la piste. La maison en coupe, la nuit ; le souffle du dormeur (du gaz carbonique) sort par la fenêtre et
//           traverse le jardin. À plus de dix mètres, près de la mare, la moustique le sent et remonte la piste.
{
  const S = set(
    "P",
    [
      ["sky", 0],
      ["world", 1],
      ["front", 1.25, 5],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.PISTE1,
    tSouffles = cue("c-2", "souffles"),
    tGaz = cue("c-2", "gaz"),
    tCarb = cue("c-2", "carbonique"),
    tRepere = cue("c-2", "repère"),
    tDix = cue("c-2", "dix"),
    tRemonte = cue("c-2", "remonte"),
    tPres = cue("c-2", "près"),
    tChaleur = cue("c-2", "chaleur"),
    tOdeur = cue("c-2", "l'odeur"),
    tAlors = cue("c-3", "Alors"),
    tArreter = cue("c-3", "d'arrêter"),
    tRespirer = cue("c-3", "respirer"),
    tMauvaise = cue("c-4", "Mauvaise"),
    tIdee = cue("c-4", "idée"),
    FIN = COUPE.TROMPE1;
  const GY = 860, // le sol du jardin
    WXR = 760, // le mur de la maison, côté jardin
    M = 240; // un mètre
  // ===== le ciel de nuit =====
  cielEtoile("sky", { n: 60, fill: "#0e1632", glow: "#243a72" });
  P({
    layer: "sky",
    pts: oval(1500, 190, 80, 80, 28),
    smooth: true,
    fill: "#fff6d0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "sky",
    pts: oval(1536, 170, 70, 70, 28),
    smooth: true,
    fill: "#16224a",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
  });
  lueur(1500, 190, 420, 420, "#bfd0ff", { layer: "sky", a: 0.4, res: 1 });
  // ===== le jardin =====
  P({
    pts: (() => {
      const p = [[600, 1300]];
      for (let x = 600; x <= 4300; x += 120)
        p.push([x, 600 + 40 * Math.sin(x * 0.004) - ((x * 13) % 30)]);
      p.push([4300, 1300]);
      return p;
    })(),
    smooth: true,
    fill: "#1d3a3a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(500, GY, 3900, 500, 2, 3),
    fill: "#2a5a48",
    stock: "coton",
    lift: 4,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from({ length: 150 }, (_, i) => {
        const x = f1(rnd(i * 5 + 3) * w),
          y = f1(12 + rnd(i * 9 + 1) * 160);
        return `<path d="M${x} ${y}l-6 -18M${x} ${y}l2 -22M${x} ${y}l8 -16" stroke="#3f7a5a" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      }).join(""),
  });
  // des buissons, un nain de jardin, un réverbère
  for (const [x, w] of [
    [1250, 230],
    [2100, 300],
    [2760, 220],
  ])
    P({
      pts: blob(x, GY - 60, w, 110, 14, x, 0.16),
      smooth: true,
      fill: "#24503f",
      stock: "coton",
      lift: 5,
      jmp: 0,
      pivot: [x, GY],
      flow: true,
      anim: (t) => ({ r: 1.2 * Math.sin(t * 1.1 + x) }),
    });
  {
    const x = 1700;
    P({ pts: rect(x - 7, GY - 420, 14, 420), fill: "#1a2030", stock: "none", lift: 3, jmp: 0 });
    P({
      pts: [
        [x - 40, GY - 420],
        [x + 40, GY - 420],
        [x + 26, GY - 500],
        [x - 26, GY - 500],
      ],
      fill: "#ffe08a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    lueur(x, GY - 440, 360, 360, "#ffe08a", { a: 0.55 });
  }
  {
    const x = 2440,
      y = GY;
    P({
      pts: [
        [x - 40, y],
        [x + 40, y],
        [x + 30, y - 90],
        [x - 30, y - 90],
      ],
      fill: "#2f6fc4",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: oval(x, y - 116, 32, 30, 14),
      smooth: true,
      fill: "#f2c9a0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M${w * 0.1} ${h * 0.6}Q${w / 2} ${h * 1.3} ${w * 0.9} ${h * 0.6}Z" fill="#fffdf6"/>`,
    });
    P({
      pts: [
        [x - 34, y - 132],
        [x + 34, y - 132],
        [x + 6, y - 230],
      ],
      fill: "#d9342b",
      stock: "sugar",
      lift: 7,
      jmp: 0,
    });
  }
  // la mare et ses roseaux, tout au bout
  const PX = 3550;
  P({
    pts: blob(PX, GY + 30, 420, 60, 20, 4, 0.06),
    smooth: true,
    fill: "#27507a",
    stock: "coton",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.4}" cy="${h * 0.4}" rx="${w * 0.2}" ry="${h * 0.12}" fill="#5f8fc0" opacity=".6"/>`,
  });
  const REED = [PX - 250, GY - 300];
  for (let i = 0; i < 5; i++) {
    const x = PX - 330 + i * 80 + (i === 1 ? 0 : (i * 37) % 30),
      h = i === 1 ? 300 : 220 + ((i * 71) % 130);
    group(
      { pivot: [x, GY + 20], flow: true, anim: (t) => ({ r: 1.6 * Math.sin(t * 1.3 + i) }) },
      () => {
        P({
          pts: rect(x - 5, GY + 20 - h, 10, h),
          fill: "#3f7a4a",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
        P({
          pts: rect(x - 15, GY - h - 50, 30, 90, i, 3),
          fill: "#6a4a2c",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
      },
    );
  }
  // la règle : un trait par mètre, de la fenêtre jusqu'à la mare
  P({
    pts: rect(WXR, GY + 150, 11 * M + 60, 70, 2, 2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
    tin: tDix - 1.3,
    from: [0, 200, 0],
    snd: "pop",
    extra: (w, h) => {
      let s = "";
      for (let i = 0; i <= 11; i++) {
        s += `<rect x="${i * M + 20}" width="6" height="${i % 5 ? 30 : 50}" fill="${INK}"/>`;
        if (i === 5 || i === 10)
          s += `<text x="${i * M + 23}" y="${h - 6}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK}">${i} m</text>`;
      }
      for (let i = 0; i < 44; i++)
        s += `<rect x="${i * 60 + 50}" width="3" height="16" fill="${INK}" opacity=".5"/>`;
      return s;
    },
  });
  // ===== la maison en coupe : la chambre =====
  // le mur extérieur (avec la fenêtre ouverte) et le toit
  P({
    pts: rect(-700, -300, 1400, 1700),
    fill: "#2c3a70",
    stock: "coton",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  P({ pts: rect(WXR - 60, -300, 60, 660), fill: "#c9b28a", stock: "kraft", lift: 9, jmp: 0 });
  P({ pts: rect(WXR - 60, 640, 60, 760), fill: "#c9b28a", stock: "kraft", lift: 9, jmp: 0 });
  P({ pts: rect(WXR - 76, 630, 110, 24, 2, 2), fill: "#f3ead8", stock: "sugar", lift: 10, jmp: 0 });
  // le battant de la fenêtre, ouvert vers le jardin
  P({
    pts: [
      [WXR, 362],
      [WXR + 170, 330],
      [WXR + 170, 600],
      [WXR, 632],
    ],
    fill: "#9fb6d0",
    stock: "none",
    alpha: 0.45,
    lift: 3,
    jmp: 0,
    over: (w, h) =>
      `<path d="M2 ${h * 0.12}L${w - 4} 4V${h * 0.9}L2 ${h - 4}Z" fill="none" stroke="#f3ead8" stroke-width="12"/>`,
  });
  P({
    pts: rect(-700, GY - 20, 1400, 600, 2, 3),
    fill: "#8a5f3a",
    stock: "board",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // le lit et le dormeur
  const BX = 330,
    BY = 770,
    BS = 1.3,
    MOUTH = [BX + 10, BY - 150 * BS];
  P({ pts: rect(60, 500, 50, 380, 2, 3), fill: "#7a5236", stock: "board", lift: 8, jmp: 0 });
  P({ pts: rect(100, 740, 560, 110, 3, 4), fill: "#f3ead8", stock: "coton", lift: 7, jmp: 0 });
  P({
    pts: blob(200, 700, 110, 60, 14, 3, 0.06),
    smooth: true,
    fill: "#fffdf6",
    stock: "coton",
    lift: 8,
    jmp: 0,
  });
  // la chaleur du corps : un halo orangé
  lueur(BX, BY - 170, 420, 420, "#ff8a3c", {
    a: 0.75,
    show: (t) => t > tChaleur - 0.25,
    anim: (t) => ({ s: 0.9 + 0.12 * Math.sin(t * 5) }),
    pivot: [BX, BY - 170],
    flow: true,
  });
  const retient = (t) =>
    E(t, tArreter - 0.1, tArreter + 0.3) * (1 - E(t, tMauvaise + 0.25, tMauvaise + 0.4));
  nounours(BX, BY, {
    s: BS,
    bras: (t, d) =>
      retient(t) > 0.5 ? 60 + 10 * Math.sin(t * 20) : 12 + 4 * Math.sin(t * 1.4 + d),
    peur: (t) => retient(t) > 0.5 || (t > tMauvaise + 0.3 && t < FIN),
    anim: (t) => ({
      sy: 1 + 0.03 * Math.sin(t * 2.2) * (1 - retient(t)) + 0.05 * retient(t),
      sx: 1 + 0.06 * retient(t),
      x: 4 * Math.sin(t * 30) * retient(t) * E(t, tRespirer, tMauvaise),
    }),
  });
  // il retient son souffle : la tête rougit, puis vire au violet
  for (const [c, a, b] of [
    ["#e0362c", tArreter + 0.2, tRespirer + 0.4],
    ["#7a3fb0", tRespirer + 0.4, tMauvaise + 0.3],
  ])
    P({
      pts: oval(BX, BY - 170 * BS, 66 * BS, 60 * BS, 20),
      smooth: true,
      fill: c,
      stock: "none",
      alpha: 0.4,
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      show: (t) => t > a && t < b,
    });
  for (const d of [-1, 1])
    P({
      pts: oval(BX + d * 50 * BS, BY - 150 * BS, 26, 24, 14),
      smooth: true,
      fill: "#c98a5a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      snd: false,
      pivot: [BX + d * 50 * BS, BY - 150 * BS],
      flow: true,
      show: (t) => retient(t) > 0.3,
      anim: (t) => ({ s: 0.6 + 0.7 * retient(t) + 0.08 * Math.sin(t * 18) }),
    });
  P({
    pts: [
      [110, 760],
      [650, 760],
      [660, 870],
      [100, 870],
    ],
    fill: "#d9534b",
    stock: "coton",
    lift: 10,
    jmp: 0,
    extra: (w, h) =>
      `<rect width="${w}" height="18" fill="#fffdf6"/>` +
      Array.from(
        { length: 5 },
        (_, i) =>
          `<rect x="${(w * (i * 2 + 1)) / 10}" y="18" width="${w / 10}" height="${h}" fill="#f2b134" opacity=".8"/>`,
      ).join(""),
  });
  // la chaussette et son odeur
  P({
    pts: [
      [566, 600],
      [600, 600],
      [604, 680],
      [650, 692],
      [646, 724],
      [574, 720],
    ],
    smooth: true,
    fill: "#57c79a",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    extra: (w, h) =>
      [0.2, 0.45]
        .map((u) => `<rect y="${h * u}" width="${w}" height="${h * 0.1}" fill="#fffdf6"/>`)
        .join(""),
  });
  P({ pts: rect(566, 590, 40, 300, 2, 3), fill: "#7a5236", stock: "board", lift: 9, jmp: 0 });
  for (let i = 0; i < 6; i++) {
    const sock = i >= 3,
      x = sock ? 590 + (i - 3) * 34 : BX - 70 + i * 70,
      y = sock ? 590 : BY - 330;
    P({
      pts: strip(
        curve(
          [
            [x, y],
            [x + 18, y - 40],
            [x - 16, y - 80],
            [x + 10, y - 120],
          ],
          5,
        ),
        9,
        4,
      ),
      fill: sock ? "#b8d84a" : "#f2c078",
      stock: "none",
      alpha: 0.9,
      lift: 1,
      jmp: 0,
      snd: false,
      flow: true,
      show: (t) => t > tOdeur - 0.3 + i * 0.07,
      anim: (t) => ({ y: -40 * modulo(t * 0.7 + i * 0.23, 1), sx: 1 + 0.3 * Math.sin(t * 4 + i) }),
    });
  }
  // ===== le souffle : des bouffées de gaz carbonique qui suivent la piste =====
  const PISTE = curve(
    [
      MOUTH,
      [560, 520],
      [WXR + 40, 490],
      [1100, 420],
      [1500, 520],
      [1900, 400],
      [2300, 520],
      [2700, 420],
      [3050, 500],
      [REED[0] - 40, REED[1] - 40],
    ],
    10,
  );
  const NB = 16;
  const souffle = (t) => (t > tArreter && t < tMauvaise + 0.3 ? 0 : 1);
  for (let i = 0; i < NB; i++)
    P({
      pts: blob(0, 0, 46, 38, 12, i + 2, 0.14),
      smooth: true,
      fill: "#b8c4dc",
      stock: "coton",
      alpha: 0.8,
      lift: 1,
      jmp: 0,
      snd: false,
      pivot: [0, 0],
      flow: true,
      show: (t) => {
        const u = modulo((t - t0) * 0.13 + i / NB, 1);
        // quand il retient son souffle, plus rien ne sort : les bouffées déjà parties continuent
        const born = t - u / 0.13;
        return t > tSouffles - 0.3 && (born < tArreter || born > tMauvaise + 0.3);
      },
      anim: (t) => {
        const u = modulo((t - t0) * 0.13 + i / NB, 1),
          [x, y] = along(PISTE, u);
        return { x, y: y + 16 * Math.sin(t * 2 + i), s: 0.5 + 1.5 * u, r: 20 * Math.sin(t + i) };
      },
    });
  sfx(tSouffles - 0.2, "souffle", 0.3);
  // la grosse bouffée de « Mauvaise idée »
  for (let i = 0; i < 7; i++)
    P({
      pts: blob(MOUTH[0], MOUTH[1], 60, 50, 12, i + 9, 0.14),
      smooth: true,
      fill: "#b8c4dc",
      stock: "coton",
      alpha: 0.85,
      lift: 1,
      jmp: 0,
      snd: false,
      pivot: MOUTH,
      flow: true,
      show: (t) => t > tMauvaise + 0.3 && t < tMauvaise + 1.9,
      anim: (t) => {
        const k = EASES.out(lin(t, tMauvaise + 0.3, tMauvaise + 1.9));
        return {
          x: (120 + i * 70) * k,
          y: (i % 2 ? -1 : 1) * (10 + i * 16) * k - 40 * k,
          s: 0.3 + (0.5 + i * 0.16) * k,
        };
      },
    });
  sfx(tMauvaise + 0.3, "souffle", 0.5);
  // ===== la moustique : au repos sur un roseau, puis elle remonte la piste en zigzag =====
  const HOV = [BX + 330, BY - 330]; // là où elle tourne, près du lit
  function mp(t) {
    if (t < tRemonte) return { x: REED[0], y: REED[1], vol: false };
    if (t < tPres + 0.4) {
      const u = E(t, tRemonte, tPres + 0.4),
        [x, y] = along(PISTE, 1 - u);
      return {
        x: lerp(x, HOV[0], E(t, tPres - 0.3, tPres + 0.4)),
        y: lerp(y, HOV[1], E(t, tPres - 0.3, tPres + 0.4)) + 70 * Math.sin(u * 40) * (1 - u),
        vol: true,
      };
    }
    // près du lit : elle tourne ; quand il ne respire plus, elle perd la piste ; à la grosse bouffée, elle fonce
    const perdue = retient(t),
      fonce = E(t, tIdee + 0.2, FIN + 0.1);
    return {
      x:
        HOV[0] +
        60 * Math.sin(t * 3) +
        160 * perdue * Math.sin(t * 2.2) -
        (HOV[0] - BX - 60) * fonce,
      y: HOV[1] + 40 * Math.sin(t * 4.4) - 90 * perdue + (BY - 250 - HOV[1]) * fonce,
      vol: true,
    };
  }
  moustique(0, 0, {
    s: 1.1,
    vol: (t) => mp(t).vol,
    peur: (t) => t > tRepere - 0.1 && t < tRemonte,
    tete: (t) => (t > tRepere - 0.1 && t < tRemonte ? -14 : 0),
    anim: (t) => ({ x: mp(t).x, y: mp(t).y, r: mp(t).vol ? 8 * Math.sin(t * 9) : 0 }),
  });
  sfx(tRemonte, "moustique", 0.4);
  sfx(tAlors, "moustique", 0.3);
  // le « ! » quand elle repère le gaz, le « ? » quand elle perd la piste
  for (const [txt, c, a, b, pos] of [
    ["!", "#ffd84a", tRepere - 0.15, tRemonte, () => [REED[0] + 130, REED[1] - 190]],
    ["?", "#ffd84a", tArreter + 0.5, tMauvaise + 0.3, () => [HOV[0], HOV[1] - 300]],
  ])
    P({
      pts: oval(pos()[0], pos()[1], 56, 56, 20),
      smooth: true,
      fill: c,
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: a,
      tout: b,
      from: [0, 60, -20],
      to: [0, -60, 10],
      snd: "pop",
      pivot: pos(),
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 3.4), s: 1 + 0.3 * wob(t, a + 0.05, 3, 5) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.78}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="92" fill="${INK}">${txt}</text>`,
    });
  // des herbes floues, devant
  for (let i = 0; i < 12; i++) {
    const x = 900 + i * 300;
    P({
      layer: "front",
      pts: [
        [x - 40, 1300],
        [x + (i % 2 ? 20 : -16), 1170 - ((i * 53) % 60)],
        [x + 40, 1300],
      ],
      smooth: true,
      fill: "#16302a",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [x, 1300],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.3 + i) }),
    });
  }
  label(110, 70, "le gaz carbonique de ton souffle", { tin: tGaz - 0.2, tout: tRepere - 0.6 });
  label(110, 70, "à plus de 10 mètres !", { tin: tDix - 0.3, tout: tRemonte - 0.2 });
  label(110, 70, "de près : ta chaleur, ton odeur", { tin: tChaleur - 0.3, tout: tAlors - 0.2 });
  S.cam = camKeys([
    [t0 - 0.2, { x: 460, y: 560, z: 1.7 }],
    [tSouffles + 0.4, { x: 520, y: 560, z: 1.5 }, "lin"],
    [tCarb + 0.3, { x: 900, y: 540, z: 1.2 }, "io"],
    [tRepere - 0.7, { x: 1100, y: 540, z: 1.16 }, "lin"],
    [tRepere + 0.1, { x: REED[0] - 200, y: REED[1] + 60, z: 1.6 }, "io"],
    [tDix - 0.5, { x: REED[0] - 220, y: REED[1] + 70, z: 1.64 }, "lin"],
    [tDix + 0.2, { x: 2080, y: 620, z: 0.64 }, "io"],
    [tRemonte, { x: 2060, y: 620, z: 0.66 }, "lin"],
    [tPres, { x: 900, y: 560, z: 1.2 }, "io"],
    [tChaleur, { x: 500, y: 540, z: 1.45 }, "io"],
    [tAlors, { x: 480, y: 540, z: 1.5 }, "lin"],
    [tArreter + 0.3, { x: 440, y: 520, z: 1.7 }, "io"],
    [tMauvaise + 0.2, { x: 430, y: 520, z: 1.76 }, "lin"],
    [tMauvaise + 0.6, { x: 500, y: 520, z: 1.4 }, "out"],
    [FIN + 0.2, { x: 470, y: 520, z: 1.56 }, "lin"],
  ]);
}

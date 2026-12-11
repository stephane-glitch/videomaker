/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor K : pourquoi six branches ? Trois endroits du même décor :
//   1) le vrai flocon et les deux « faux » (cinq et sept branches) ; 2) les molécules d'eau qui se donnent la main en anneau ;
//   3) la petite plaque à six coins : les coins attrapent la vapeur et deviennent des branches.
const NUIT = "#1d3a66";
{
  const S = set("K", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const C0 = T("c"),
    tSix = cue("c-1", "six"),
    tCinq = cue("c-1", "cinq"),
    tSept = cue("c-1", "sept"),
    C2 = cue("c-2") - 0.25,
    tMolecules = cue("c-2", "molécules"),
    tGelent = cue("c-2", "gèlent"),
    tMain = cue("c-2", "main"),
    tAnneaux = cue("c-2", "anneaux"),
    tCotes = cue("c-2", "côtés"),
    tToujours = cue("c-2", "Toujours"),
    C3 = cue("c-3") - 0.25,
    tCotes3 = cue("c-3", "côtés"),
    tCoins = cue("c-3", "coins"),
    tDepassent = cue("c-3", "dépassent"),
    tVap = cue("c-3", "vapeur"),
    tPoussent = cue("c-3", "poussent"),
    tBranches = cue("c-3", "branches"),
    D0 = T("d");
  const Z1 = [960, 540],
    Z2 = [4000, 540],
    Z3 = [7000, 540],
    RA = 136; // rayon d'un anneau de six molécules
  const fond = ([x, y], seed) => {
    P({
      layer: "board",
      pts: rect(x - 1500, y - 900, 3000, 1800),
      fill: NUIT,
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 1,
    });
    P({
      layer: "board",
      pts: blob(x, y, 760, 470, 14, seed, 0.12),
      smooth: true,
      fill: "#2a4f86",
      alpha: 0.7,
      lift: 0,
      jmp: 0,
      res: 1,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 0.5 + seed), s: 1 + 0.03 * Math.sin(t * 0.8) }),
    });
    neigeTombe(9, {
      layer: "board",
      r: 6,
      v: 0.05,
      alpha: 0.5,
      x0: x - 1000,
      x1: x + 1000,
      y0: y - 640,
      y1: y + 640,
      seed,
    });
  };
  sfx(tSix, "chime", 0.35);
  sfx(tCinq + 0.3, "zap", 0.22);
  sfx(tSept + 0.3, "zap", 0.22);
  sfx(tGelent, "glacons", 0.35);
  [0, 1, 2, 3, 4, 5].forEach((k) => sfx(tMain - 0.2 + k * 0.12, "tic", 0.45));
  sfx(tToujours, "chime", 0.4);
  [0, 1, 2, 3, 4, 5].forEach((k) => sfx(tCotes3 - 0.5 + k * 0.1, "tic", 0.4));
  [0, 1, 2, 3, 4, 5].forEach((k) => sfx(tCoins - 0.5 + k * 0.1, "pop", 0.35));
  sfx(tPoussent, "gonfle", 0.3);
  sfx(tBranches - 0.1, "chime", 0.5);
  S.cam = camKeys([
    // 1) six, pas cinq, pas sept
    [C0, { x: 960, y: 530, z: 1.5 }, "hold"],
    [tCinq - 0.3, { x: 960, y: 536, z: 1.6 }, "lin"],
    [tCinq + 0.1, { x: 960, y: 540, z: 1.0 }],
    [C2, { x: 960, y: 540, z: 1.05 }, "lin"],
    // 2) les molécules
    [C2 + 0.01, { x: Z2[0], y: Z2[1], z: 1.25 }, "hold"],
    [tGelent - 0.3, { x: Z2[0], y: Z2[1], z: 1.35 }, "lin"],
    [tMain, { x: Z2[0], y: Z2[1], z: 2.3 }],
    [tToujours - 0.2, { x: Z2[0], y: Z2[1], z: 2.45 }, "lin"],
    [tToujours + 0.5, { x: Z2[0], y: Z2[1], z: 1.15 }],
    [C3, { x: Z2[0], y: Z2[1], z: 1.08 }, "lin"],
    // 3) la plaque à six coins
    [C3 + 0.01, { x: Z3[0], y: Z3[1], z: 2.6 }, "hold"],
    [tCoins + 0.7, { x: Z3[0], y: Z3[1], z: 2.9 }, "lin"],
    [tDepassent, { x: Z3[0] + 95, y: Z3[1] - 56, z: 4.4 }],
    [tVap - 0.2, { x: Z3[0] + 100, y: Z3[1] - 60, z: 4.6 }, "lin"],
    [tVap + 0.5, { x: Z3[0], y: Z3[1], z: 1.9 }],
    [tPoussent, { x: Z3[0], y: Z3[1], z: 1.8 }, "lin"],
    [tBranches, { x: Z3[0], y: Z3[1], z: 1.38 }],
    [D0, { x: Z3[0], y: Z3[1], z: 1.45 }, "lin"],
  ]);
  // ===== 1) le vrai flocon, et les deux faux =====
  fond(Z1, 1);
  flocon(Z1[0], Z1[1] - 10, {
    s: 1.75,
    style: 0,
    anim: (t) => ({
      r: 4 * Math.sin(t * 0.9),
      s: 1 - 0.3 * E(t, tCinq - 0.3, tCinq + 0.1) + 0.05 * Math.max(0, wob(t, tSix, 4, 6)),
    }),
  });
  [
    [5, 380, tCinq],
    [7, 1540, tSept],
  ].forEach(([n, x, t0]) => {
    flocon(x, 530, {
      s: 1.9,
      n,
      brins: [[0.55, 34]],
      fill: "#dfe9f5",
      coeur: "#b9c8e0",
      show: (t) => t > t0 - 0.3,
      anim: (t) => ({
        s: EASES.back(lin(t, t0 - 0.3, t0)),
        r: 6 * Math.sin(t * 1.1 + n) + 14 * Math.max(0, wob(t, t0 + 0.3, 4, 5)),
      }),
    });
    verdict(x + 150, 330, false, { r: 70, tin: t0 + 0.3, lift: 9 });
    letters(String(n), x - 36, 800, { size: 100, tin: t0 - 0.15, snd: false, jmp: 0, shift: n });
  });
  letters("6", Z1[0] - 36, 800, { size: 110, tin: tCinq + 0.15, snd: false, jmp: 0, shift: 1 });
  verdict(Z1[0] + 150, 330, true, { r: 70, tin: tSept + 0.55, lift: 9 });
  // ===== 2) les molécules d'eau : six qui se tiennent par la main =====
  fond(Z2, 2);
  const sommet = (c, k, r = RA) => [
      c[0] + r * Math.cos(((k * 60 - 90) * Math.PI) / 180),
      c[1] + r * Math.sin(((k * 60 - 90) * Math.PI) / 180),
    ],
    gel = (t) => EASES.io(lin(t, tGelent - 0.6, tGelent + 0.35));
  // les côtés de l'anneau (dessous)
  [0, 1, 2, 3, 4, 5].forEach((k) => {
    const a = sommet(Z2, k),
      b = sommet(Z2, k + 1),
      m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      out = sommet(Z2, k + 0.5, RA * 0.87 + 52);
    P({
      pts: strip([a, b], 12),
      fill: "#ffd84a",
      lift: 1,
      jmp: 0,
      tin: tAnneaux - 0.3 + k * 0.08,
      tout: C3,
      from: [0, 0, 0],
      snd: false,
    });
    // les mains qui se serrent : un petit éclat
    P({
      pts: starPts(m[0], m[1], 26, 11, 6, k),
      fill: "#ffffff",
      lift: 2,
      jmp: 0,
      tin: tMain - 0.2 + k * 0.12,
      tout: tMain + 0.5 + k * 0.12,
      from: [0, 0, 60],
      snd: false,
    });
    // un, deux… six côtés
    P({
      pts: oval(out[0], out[1], 22, 22, 12),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: out,
      tin: tCotes - 0.55 + k * 0.1,
      tout: tToujours + 0.3,
      from: [0, 0, 0],
      snd: k === 0 ? "tic" : false,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK}">${k + 1}</text>`,
    });
  });
  // les voisines : le même anneau, encore et encore (« toujours six »)
  {
    const vus = [0, 1, 2, 3, 4, 5].map((k) => sommet(Z2, k));
    let n = 0;
    for (let j = 0; j < 6; j++) {
      const c = [
        Z2[0] + RA * 1.732 * Math.cos((j * 60 * Math.PI) / 180),
        Z2[1] + RA * 1.732 * Math.sin((j * 60 * Math.PI) / 180),
      ];
      for (let m = 0; m < 6; m++) {
        const v = sommet(c, m);
        if (vus.some((u) => Math.hypot(u[0] - v[0], u[1] - v[1]) < 8)) continue;
        vus.push(v);
        const t0 = tToujours - 0.05 + n * 0.035;
        n++;
        moleculeEau({
          R: 38,
          fill: VAPEUR,
          lift: 2,
          tin: t0,
          from: [0, 0, 30],
          snd: false,
          anim: () => ({ x: v[0], y: v[1], r: m * 60 - 90 + 270 }),
        });
      }
    }
  }
  // les six molécules : elles gigotent (vapeur), puis elles gèlent en anneau
  [0, 1, 2, 3, 4, 5].forEach((k) => {
    const libre = [
        Z2[0] + [-420, -200, 330, 440, 140, -300][k],
        Z2[1] + [-170, 210, -220, 130, 250, -30][k],
      ],
      v = sommet(Z2, k);
    moleculeEau({
      R: 38,
      fill: VAPEUR,
      lift: 4,
      anim: (t) => {
        const g = gel(t),
          x = libre[0] + 90 * Math.sin(t * 1.6 + k * 2) + 40 * Math.sin(t * 3.1 + k),
          y = libre[1] + 90 * Math.cos(t * 1.3 + k * 1.7);
        return {
          x: lerp(x, v[0], g),
          y: lerp(y, v[1], g),
          r:
            lerp(t * (60 + k * 14), k * 60 - 90 + 270, g) +
            5 * Math.sin(t * 22 + k) * (1 - E(t, tMain - 0.3, tMain + 0.3)) * g,
          s: 1 + 0.12 * Math.max(0, wob(t, tMain - 0.2 + k * 0.12, 5, 7)),
        };
      },
    });
  });
  // ===== 3) la plaque à six coins, puis les six branches =====
  fond(Z3, 3);
  const pousse = (t) => 0.15 + 0.85 * EASES.io(lin(t, tVap + 0.2, tBranches - 0.2)),
    FS = 2.4, // taille du flocon
    bout = (g) => (0.22 + 0.78 * g) * 110 * FS, // où est le bout d'une branche
    coin = (k) => ((-90 + k * 60) * Math.PI) / 180;
  group(
    {
      pivot: Z3,
      flow: true,
      anim: (t) => ({
        r: 3 * Math.sin(t * 0.8) + 8 * Math.max(0, wob(t, tBranches - 0.1, 3, 5)),
        s: 1 + 0.06 * Math.max(0, wob(t, tBranches - 0.1, 3.5, 5)),
      }),
    },
    () => {
      flocon(Z3[0], Z3[1], { s: FS, style: 0, pousse });
      P({
        pts: hexa(Z3[0], Z3[1], 112, 30),
        fill: GLACE,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        extra: (w, h) => {
          // le dessin des anneaux, tout petit, à l'intérieur
          let d = "";
          for (let j = -3; j <= 3; j++)
            for (let i = -3; i <= 3; i++)
              d += `<path d="${poly(hexa(w / 2 + i * 42 + (j % 2 ? 21 : 0), h / 2 + j * 36.4, 24, 30))}" fill="none" stroke="${GLACE2}" stroke-width="4"/>`;
          return d;
        },
      });
      const H = hexa(Z3[0], Z3[1], 112, 30);
      [0, 1, 2, 3, 4, 5].forEach((k) => {
        P({
          pts: strip([H[k], H[(k + 1) % 6]], 14),
          fill: "#ffd84a",
          lift: 1,
          jmp: 0,
          tin: tCotes3 - 0.5 + k * 0.1,
          tout: tCoins + 0.3 + k * 0.05,
          from: [0, 0, 0],
          snd: false,
        });
        const c = [Z3[0] + 112 * Math.cos(coin(k)), Z3[1] + 112 * Math.sin(coin(k))];
        P({
          pts: oval(c[0], c[1], 17, 17, 12),
          smooth: true,
          fill: "#f2812e",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          pivot: c,
          tin: tCoins - 0.5 + k * 0.1,
          tout: tVap + 0.3 + k * 0.05,
          from: [0, 0, 0],
          snd: false,
          flow: true,
          anim: (t) => ({
            s:
              1 +
              0.35 *
                Math.max(0, Math.sin((t - tDepassent) * 9)) *
                E(t, tDepassent - 0.2, tDepassent),
          }),
        });
      });
    },
  );
  // la vapeur arrive de partout : elle touche d'abord les coins, puis le bout des branches
  for (let i = 0; i < 26; i++) {
    const k = (1 + i) % 6,
      ta = tVap - 0.15 + i * 0.145,
      a = coin(k),
      a0 = a + (rnd(i * 3 + 1) - 0.5) * 0.9,
      r1 = bout(pousse(ta)) + 14;
    moleculeEau({
      R: 17,
      fill: "#7fb6ee",
      lift: 5,
      show: (t) => t > ta - 1.8 && t < ta,
      anim: (t) => {
        const u = EASES.in(lin(t, ta - 1.8, ta)),
          r = lerp(760, r1, u),
          aa = lerp(a0, a, u);
        return {
          x: Z3[0] + r * Math.cos(aa),
          y: Z3[1] + r * Math.sin(aa),
          r: t * 200 + i * 40,
          a: 0.5 + 0.5 * u,
        };
      },
    });
    if (i % 2 === 0) sfx(ta, "tic", 0.25);
    P({
      pts: starPts(Z3[0] + r1 * Math.cos(a), Z3[1] + r1 * Math.sin(a), 20, 8, 4, 0),
      fill: "#ffffff",
      lift: 5,
      jmp: 0,
      tin: ta,
      tout: ta + 0.2,
      from: [0, 0, 40],
      snd: false,
    });
  }
  // la vapeur qui traîne autour de la plaque, avant d'être attrapée
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + 0.4,
      r = 230 + (i % 3) * 110;
    moleculeEau({
      R: 17,
      fill: "#7fb6ee",
      lift: 3,
      show: (t) => t > C3 - 0.3 && t < tVap + 0.4 + i * 0.12,
      anim: (t) => ({
        x: Z3[0] + r * Math.cos(a + 0.12 * Math.sin(t * 1.1 + i)) + 14 * Math.sin(t * 2.3 + i),
        y:
          Z3[1] + r * 0.8 * Math.sin(a + 0.12 * Math.sin(t * 1.1 + i)) + 12 * Math.cos(t * 1.9 + i),
        r: t * 90 + i * 50,
        a: 0.75,
        s: 1 - E(t, tVap + i * 0.12, tVap + 0.4 + i * 0.12),
      }),
    });
  }
  [0, 1, 2, 3, 4, 5].forEach((k) => {
    const a = coin(k) + 0.52,
      x = Z3[0] + 330 * Math.cos(a),
      y = Z3[1] + 330 * Math.sin(a);
    P({
      pts: starPts(x, y, 30, 10, 4, 0),
      fill: "#ffd84a",
      lift: 2,
      jmp: 0,
      tin: tBranches - 0.1 + k * 0.05,
      tout: tBranches + 1.2,
      from: [0, 0, 40],
      snd: false,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 1 + 0.3 * Math.sin(t * 14 + k) }),
    });
  });
  label(110, 930, "des anneaux à six côtés", { tin: tCotes - 0.1, tout: C3 - 0.15 });
  label(110, 930, "six coins… six branches !", { tin: tBranches - 0.3, tout: D0 - 0.15 });
}

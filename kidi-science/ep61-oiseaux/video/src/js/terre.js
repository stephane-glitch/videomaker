/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor T : la Terre vue de l'espace. La sterne arctique va du Grand Nord aux glaces du Sud et revient :
//           70 000 km par an. Puis la caméra recule : en une vie, trois allers-retours jusqu'à la Lune.
{
  const S = set(
    "T",
    [
      ["sky", 0],
      ["far", 0.25],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.GLO1,
    tSterne = cue("e-1", "sterne"),
    tNord = cue("e-1", "Grand"),
    tSud = cue("e-1", "Sud"),
    tRev = cue("e-1", "revient"),
    tKm = cue("e-1", "soixante"),
    tVie = cue("e-1", "Dans"),
    tTrois = cue("e-1", "trois"),
    tLune = cue("e-1", "Lune"),
    tZ = cue("e-2", "Lune") - 0.4,
    tComment = cue("e-2", "comment"),
    FIN = COUPE.BAL1;
  const CX = 960,
    CY = 540,
    RT = 300,
    LX = 3700,
    LY = 430,
    RL = 140,
    LON0 = -30,
    rad = Math.PI / 180;
  // projection « globe » : latitude, longitude → point sur le disque
  const pr = (lat, lon) => {
    const d = clamp(lon - LON0, -86, 86) * rad;
    return [CX + RT * Math.cos(lat * rad) * Math.sin(d), CY - RT * Math.sin(lat * rad)];
  };
  const terrePath = (ll) => smoothD(ll.map(([a, b]) => pr(a, b)));
  cielEtoile("sky", { n: 80 });
  // quelques grosses étoiles et une planète au loin
  for (let i = 0; i < 14; i++) {
    const x = -400 + ((i * 631) % 5200),
      y = -500 + ((i * 397) % 1900),
      r = 9 + (i % 4) * 4;
    P({
      layer: "far",
      pts: starPts(x, y, r, r * 0.4, 4, i),
      fill: i % 3 ? "#fff" : "#ffe9a0",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.35 * Math.sin(t * 2.2 + i * 1.7), r: t * 14 }),
    });
  }
  lueur(CX, CY, RT * 1.5, RT * 1.5, "#6fc0ff", { a: 0.5, mid: 0.72 });
  // --- la Terre ---
  const NA = [
      [70, -160],
      [71, -125],
      [68, -95],
      [73, -80],
      [60, -65],
      [52, -56],
      [45, -62],
      [40, -74],
      [31, -81],
      [25, -80],
      [30, -90],
      [26, -97],
      [19, -96],
      [21, -87],
      [15, -84],
      [9, -80],
      [10, -85],
      [16, -95],
      [23, -106],
      [32, -117],
      [48, -124],
      [60, -150],
    ],
    GR = [
      [83, -35],
      [81, -18],
      [70, -22],
      [60, -43],
      [66, -53],
      [76, -68],
      [80, -60],
    ],
    SA = [
      [12, -72],
      [10, -62],
      [5, -52],
      [0, -50],
      [-5, -35],
      [-13, -38],
      [-23, -42],
      [-34, -54],
      [-41, -63],
      [-52, -69],
      [-55, -68],
      [-46, -75],
      [-37, -73],
      [-18, -70],
      [-5, -81],
      [2, -79],
      [8, -77],
    ],
    AF = [
      [35, -6],
      [37, 10],
      [33, 12],
      [31, 32],
      [22, 37],
      [12, 43],
      [11, 51],
      [0, 42],
      [-10, 40],
      [-25, 34],
      [-34, 26],
      [-34, 18],
      [-18, 12],
      [-5, 12],
      [4, 9],
      [5, -4],
      [4, -8],
      [11, -16],
      [21, -17],
      [28, -13],
    ],
    EU = [
      [36, -9],
      [43, -9],
      [48, -4],
      [51, 2],
      [54, 8],
      [58, 6],
      [63, 5],
      [70, 20],
      [70, 40],
      [66, 60],
      [50, 60],
      [40, 55],
      [36, 36],
      [41, 28],
      [38, 24],
      [40, 18],
      [44, 12],
      [43, 4],
      [37, -2],
    ],
    UK = [
      [50, -5],
      [58, -7],
      [58, -2],
      [52, 1],
    ],
    IS = [
      [66, -23],
      [66, -15],
      [63.5, -17],
      [64, -23],
    ];
  P({
    pts: oval(CX, CY, RT, RT, 56),
    smooth: true,
    fill: "#2f7fc4",
    stock: "coton",
    lift: 10,
    jmp: 0,
    defs: `<radialGradient id="gTerreO" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#0b2a55" stop-opacity="0"/><stop offset="1" stop-color="#06173a" stop-opacity=".55"/></radialGradient>`,
    art:
      [NA, SA].map((c) => `<path d="${terrePath(c)}" fill="#6fb86a"/>`).join("") +
      `<path d="${terrePath(AF)}" fill="#d9b45f"/>` +
      `<path d="${smoothD(blob(pr(-2, 20)[0], pr(-2, 20)[1], 62, 44, 9, 4, 0.2))}" fill="#6fb86a"/>` +
      `<path d="${terrePath(EU)}" fill="#7fc070"/><path d="${terrePath(UK)}" fill="#7fc070"/>` +
      `<path d="${terrePath(GR)}" fill="#f4f8fc"/><path d="${terrePath(IS)}" fill="#f4f8fc"/>` +
      // les glaces des deux pôles
      `<path d="${smoothD(blob(CX, CY - RT * 0.985, RT * 0.4, RT * 0.1, 13, 3, 0.3))}" fill="#fbfdff"/>` +
      `<path d="${smoothD(blob(CX + 6, CY + RT * 0.97, RT * 0.56, RT * 0.13, 15, 8, 0.3))}" fill="#fbfdff"/>` +
      `<circle cx="${CX}" cy="${CY}" r="${RT}" fill="url(#gTerreO)"/>`,
  });
  // les nuages glissent sur le globe
  {
    const globe = clipbox(CX - RT, CY - RT, 2 * RT, 2 * RT, "world", true);
    for (let i = 0; i < 7; i++) {
      const y = CY - 230 + i * 74 + (i % 2) * 20,
        w = 70 + ((i * 37) % 60),
        sp = 9 + (i % 3) * 5;
      P({
        into: globe,
        pts: blob(CX - RT - 120, y, w, 15 + (i % 3) * 5, 10, i + 30, 0.3),
        smooth: true,
        fill: "#ffffff",
        stock: "coton",
        alpha: 0.82,
        lift: 2,
        jmp: 0,
        flow: true,
        anim: (t) => ({ x: modulo((t - t0) * sp + i * 197, 2 * RT + 240) }),
      });
    }
  }
  // --- la route : aller (jaune), retour (orange) ---
  const ALLER = curve(
      [
        pr(72, -24),
        pr(55, -30),
        pr(35, -28),
        pr(15, -24),
        pr(-5, -14),
        pr(-25, -2),
        pr(-45, 2),
        pr(-60, -12),
        pr(-70, -28),
      ],
      6,
    ),
    RETOUR = curve(
      [
        pr(-70, -28),
        pr(-50, -26),
        pr(-30, -22),
        pr(-10, -30),
        pr(10, -40),
        pr(30, -46),
        pr(50, -42),
        pr(64, -32),
        pr(72, -24),
      ],
      6,
    );
  const u1 = (t) => E(t, tNord - 0.25, tSud + 0.35),
    u2 = (t) => E(t, tRev - 0.15, tKm + 0.25);
  const pointille = (cl, n, u, fill, tout) => {
    for (let i = 1; i < n; i++) {
      const [x, y] = along(cl, i / n);
      P({
        pts: oval(x, y, 7, 7, 10),
        smooth: true,
        fill,
        stock: "none",
        lift: 2,
        jmp: 0,
        snd: false,
        flow: true,
        show: (t) => u(t) > i / n && t < tout,
        anim: (t) => ({ s: 1 + 0.25 * Math.sin(t * 5 - i * 0.6) }),
      });
    }
  };
  pointille(ALLER, 26, u1, "#ffd84a", tZ + 0.3);
  pointille(RETOUR, 26, u2, "#ff9d3c", tZ + 0.3);
  // les deux drapeaux : départ (Grand Nord), arrivée (glaces du Sud)
  for (const [k, [x, y], c, tin] of [
    [0, pr(72, -24), "#ffd84a", tNord - 0.4],
    [1, pr(-70, -28), "#ff9d3c", tSud - 0.1],
  ])
    group({ pivot: [x, y], flow: true, anim: (t) => ({ r: 6 * wob(t, tin, 3, 4) }) }, () => {
      P({
        pts: rect(x - 3, y - 62, 6, 64),
        fill: "#5d4a3a",
        stock: "none",
        lift: 3,
        jmp: 0,
        tin,
        from: [0, 30, 0],
        snd: "pop",
      });
      P({
        pts: [
          [x + 3, y - 62],
          [x + 46, y - 50],
          [x + 3, y - 36],
        ],
        fill: c,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        tin: tin + 0.05,
        from: [0, 30, 0],
        snd: false,
      });
    });
  // --- la Lune ---
  lueur(LX, LY, RL * 1.7, RL * 1.7, "#fff6d0", { a: 0.4, mid: 0.7 });
  P({
    pts: oval(LX, LY, RL, RL, 44),
    smooth: true,
    fill: "#dedad0",
    stock: "roche",
    lift: 8,
    jmp: 0,
    defs: `<radialGradient id="gLuneO" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".65" stop-color="#3a3a4a" stop-opacity="0"/><stop offset="1" stop-color="#1c1c2c" stop-opacity=".5"/></radialGradient>`,
    art:
      [
        [-50, -40, 34, 28],
        [44, 10, 26, 22],
        [-20, 56, 40, 24],
        [62, -66, 18, 15],
        [-84, 26, 16, 14],
        [14, -84, 14, 11],
      ]
        .map(
          ([dx, dy, a, b], i) =>
            `<path d="${smoothD(blob(LX + dx, LY + dy, a, b, 10, i + 5, 0.14))}" fill="#bdb8ac"/><path d="${smoothD(blob(LX + dx + 3, LY + dy + 4, a * 0.7, b * 0.66, 9, i + 9, 0.14))}" fill="#aaa598"/>`,
        )
        .join("") + `<circle cx="${LX}" cy="${LY}" r="${RL}" fill="url(#gLuneO)"/>`,
  });
  // --- les trois allers-retours Terre-Lune ---
  const A = [CX + 180, CY - 250],
    B = [LX - 100, LY - 110];
  const arcs = [0, 1, 2].map((k) => {
    const h = 540 - k * 190;
    return curve(
      [A, [lerp(A[0], B[0], 0.3), A[1] - h * 0.8], [lerp(A[0], B[0], 0.7), B[1] - h * 0.8], B],
      10,
    );
  });
  const uArc = (k) => (t) => E(t, tTrois - 0.35 + k * 0.5, tTrois + 0.35 + k * 0.5);
  arcs.forEach((cl, k) => {
    const n = 30;
    for (let i = 1; i < n; i++) {
      const [x, y] = along(cl, i / n);
      P({
        pts: oval(x, y, 15, 15, 10),
        smooth: true,
        fill: ["#ffd84a", "#ff9d3c", "#ff6f7d"][k],
        stock: "none",
        lift: 2,
        jmp: 0,
        snd: false,
        flow: true,
        show: (t) => uArc(k)(t) > i / n && t < tZ + 0.25,
        anim: (t) => ({ s: 1 + 0.25 * Math.sin(t * 5 - i * 0.5) }),
      });
    }
    // la pastille numérotée au sommet de l'arc
    const [nx, ny] = along(cl, 0.5);
    group(
      {
        pivot: [nx, ny],
        flow: true,
        anim: (t) => ({ s: 1 + 0.3 * wob(t, tTrois + 0.1 + k * 0.5, 3, 5) }),
      },
      () => {
        P({
          pts: oval(nx, ny, 74, 74, 22),
          smooth: true,
          fill: ["#ffd84a", "#ff9d3c", "#ff6f7d"][k],
          stock: "sugar",
          lift: 8,
          jmp: 0,
          tin: tTrois + 0.05 + k * 0.5,
          tout: tZ + 0.2,
          from: [0, 60, -20],
          to: [0, -80, 10],
          snd: "pop",
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="104" fill="${INK}">${k + 1}</text>`,
        });
      },
    );
  });
  // le petit drapeau planté sur la Lune : un poisson (le plat préféré de la sterne)
  {
    const fx = LX + 62,
      fy = LY - RL + 20,
      tin = tZ + 0.55;
    group({ pivot: [fx, fy], flow: true, anim: (t) => ({ r: 9 * wob(t, tin, 3, 4) }) }, () => {
      P({
        pts: rect(fx - 3, fy - 120, 6, 124),
        fill: "#8a8fa0",
        stock: "none",
        lift: 3,
        jmp: 0,
        tin,
        from: [0, -160, 10],
        snd: "tic",
      });
      P({
        pts: rect(fx + 3, fy - 120, 92, 58, 3, 2),
        fill: "#fffdf6",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        tin,
        from: [0, -160, 10],
        snd: false,
        over: (w, h) =>
          `<path d="M${w * 0.2} ${h * 0.5}Q${w * 0.45} ${h * 0.14} ${w * 0.7} ${h * 0.5}Q${w * 0.45} ${h * 0.86} ${w * 0.2} ${h * 0.5}Z" fill="#2f7fc4"/><path d="M${w * 0.68} ${h * 0.5}L${w * 0.88} ${h * 0.24}V${h * 0.76}Z" fill="#2f7fc4"/><circle cx="${w * 0.34}" cy="${h * 0.44}" r="3" fill="#fff"/>`,
      });
    });
  }
  // --- la sterne arctique : blanche, calotte noire, bec rouge ---
  {
    const H0 = [CX + 10, CY - RT - 170]; // au début : elle fait du surplace au-dessus des glaces du Nord
    const Lpos = [LX - 60, LY - RL - 120];
    const VOY = curve(
      [pr(72, -24), [CX + 300, CY - 560], [2300, -330], [LX - 500, LY - 520], Lpos],
      10,
    );
    const u3 = (t) => E(t, tVie + 0.5, tLune + 0.35);
    const pose = (t) => {
      const bob = 9 * Math.sin(t * 3.1);
      if (t < tNord - 0.25)
        return { x: H0[0], y: H0[1] + bob, r: -4 + 3 * Math.sin(t * 2), s: 0.95 };
      if (t < tRev - 0.15) {
        const [x, y, a] = along(ALLER, u1(t));
        const k = E(t, tNord - 0.25, tNord + 0.5);
        return {
          x: lerp(H0[0], x, k),
          y: lerp(H0[1], y, k),
          r: clamp(a, -70, 70) * k,
          s: lerp(0.95, 0.34, k),
        };
      }
      if (t < tVie + 0.5) {
        const [x, y, a] = along(RETOUR, u2(t));
        return {
          x,
          y: y + (u2(t) >= 1 ? bob * 0.4 : 0),
          r: u2(t) >= 1 ? -8 : clamp(a, -70, 70),
          s: 0.34,
        };
      }
      const [x, y, a] = along(VOY, u3(t));
      const k = u3(t),
        fin = E(t, tZ - 0.2, tZ + 0.45);
      return {
        x,
        y: y + (k >= 1 ? bob * 0.5 : 0),
        r: k >= 1 ? -6 + 3 * Math.sin(t * 2) : clamp(a, -40, 40) * (1 - k * k),
        s: lerp(lerp(0.34, 1.3, Math.sin(Math.PI * Math.min(k * 1.6, 0.5))), 0.8, fin),
      };
    };
    oiseauVol(0, 0, {
      dos: "#e3e9f0",
      ventre: "#ffffff",
      aile: "#c9d3df",
      bec: "#d9342b",
      calotte: "#1d1d24",
      queue: "fourche",
      bat: (t) => t * 4.2,
      anim: pose,
      more: (q, b) => {
        // la médaille de la championne
        group(
          {
            pivot: q(40, 14),
            flow: true,
            show: (t) => t > t0 + 0.75 && t < tNord + 0.1,
            anim: (t) => ({ r: 14 * Math.sin(t * 3.4), s: 1 + 0.5 * wob(t, t0 + 0.75, 3, 5) }),
          },
          () => {
            P({
              ...b,
              pts: [q(28, 10), q(52, 10), q(46, 70), q(34, 70)],
              fill: "#d9342b",
              stock: "sugar",
              lift: 3,
            });
            P({
              ...b,
              pts: starPts(q(40, 96)[0], q(40, 96)[1], 42, 34, 12, 0),
              fill: "#f2b134",
              stock: "sugar",
              lift: 5,
              over: (w, h) =>
                `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.33}" fill="#ffd84a"/><text x="${w / 2}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${h * 0.5}" fill="#8a5a10">1</text>`,
            });
          },
        );
        // le casque d'astronaute (sur la Lune)
        P({
          ...b,
          pts: oval(q(76, -8)[0], q(76, -8)[1], 50, 50, 26),
          smooth: true,
          fill: "#cfe9ff",
          alpha: 0.42,
          stock: "none",
          lift: 0,
          rim: false,
          show: (t) => t > tLune - 0.1,
          extra: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 4}" fill="none" stroke="#fff" stroke-width="7"/><path d="M${w * 0.24} ${h * 0.4}Q${w * 0.3} ${h * 0.2} ${w * 0.5} ${h * 0.16}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        });
      },
    });
    sfx(t0 + 0.75, "chime", 0.4);
    sfx(tNord - 0.2, "whoosh", 0.3);
    sfx(tVie + 0.6, "whoosh", 0.35);
    sfx(tLune - 0.1, "pop", 0.4);
  }
  // --- le compteur des kilomètres ---
  {
    const cx = 1130,
      cy = 56,
      km = (t) => Math.round((35000 * u1(t) + 35000 * u2(t)) / 100) * 100,
      g = {
        layer: "hud",
        jmp: 0,
        tin: tNord - 0.1,
        tout: tVie + 0.3,
        from: [0, -220, 6],
        to: [0, -240, 4],
        snd: false,
      };
    P({
      ...g,
      pts: rect(cx, cy, 700, 150, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: 1.5,
      snd: "pop",
      extra: dots("p-grid", 0.4),
    });
    compteur(cx + 36, cy + 22, 5, km, {
      layer: "hud",
      w: 76,
      h: 106,
      gap: 8,
      sep: 18,
      pad: false,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tNord - 0.05, tout: tVie + 0.3, from: [0, -220, 6], to: [0, -240, 4] },
    });
    P({
      ...g,
      pts: rect(cx + 470, cy + 36, 210, 84),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      rot: 1.5,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="${INK}">km</text>`,
    });
    sfx(tNord + 0.2, "compteur", 0.35);
    sfx(tRev, "compteur", 0.35);
    sfx(tKm + 0.25, "chime", 0.4);
  }
  label(110, 70, "la sterne arctique", { tin: tSterne - 0.3, tout: tNord - 0.3 });
  label(110, 70, "3 allers-retours Terre-Lune !", { tin: tTrois - 0.4, tout: tZ + 0.1 });
  P({
    layer: "hud",
    pts: oval(1420, 330, 150, 150, 30),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tComment - 0.1,
    from: [0, 90, -20],
    snd: false,
    flow: true,
    anim: (t) => ({ r: 7 * Math.sin(t * 3.2), s: 1 + 0.35 * wob(t, tComment - 0.1, 3, 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="230" fill="${INK}">?</text>`,
  });
  sfx(tComment - 0.1, "pop", 0.4);
  S.cam = camKeys([
    [t0 - 0.2, { x: CX + 60, y: CY - RT - 110, z: 2.3 }],
    [tNord - 0.3, { x: CX + 70, y: CY - RT - 90, z: 2.4 }, "lin"],
    [tNord + 0.7, { x: CX + 30, y: CY, z: 1.5 }, "io"],
    [tVie + 0.2, { x: CX + 60, y: CY, z: 1.56 }, "lin"],
    [tVie + 1.2, { x: 2330, y: 330, z: 0.55 }, "io"],
    [tZ - 0.15, { x: 2370, y: 320, z: 0.57 }, "lin"],
    [tZ + 0.5, { x: LX + 150, y: LY - 110, z: 1.9 }, "io"],
    [FIN + 0.2, { x: LX + 160, y: LY - 120, z: 2.02 }, "lin"],
  ]);
}

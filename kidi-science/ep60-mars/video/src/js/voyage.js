/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor V : le voyage, vu d'au-dessus. Le Soleil au milieu, la Terre et Mars qui tournent chacune à sa vitesse
//           (un tour en 12 mois pour la Terre, en 22 mois et demi pour Mars), et la capsule qui file de l'une à l'autre :
//           sept mois de voyage.
{
  const S = set(
    "V",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 2 },
  );
  const t0 = COUPE.VOY1,
    tEnv = cue("d-1", "envoyé"),
    tSept = cue("d-1", "Sept"),
    tL = tEnv - 0.1, // le départ
    tA = COUPE.SOL3 - 0.1, // l'arrivée
    SX = 760,
    SY = 560,
    RT = 230, // l'orbite de la Terre
    RM = 350, // celle de Mars (une fois et demie plus loin du Soleil)
    mois = (t) => (7 * (t - tL)) / (tA - tL),
    rad = (d) => (d * Math.PI) / 180,
    pos = (r, deg) => [SX + r * Math.cos(rad(deg)), SY - r * Math.sin(rad(deg))],
    aTerre = (t) => 200 + 30 * mois(t),
    aMars = (t) => 248.7 + 15.9 * mois(t),
    // la capsule : elle part de la Terre et s'éloigne du Soleil en tournant dans le même sens
    capsule = (u) => pos(lerp(RT, RM, u ** 0.9), 200 + 160 * (1 - (1 - u) ** 1.08));
  P({
    pts: rect(-700, -600, 3200, 2400),
    fill: "#0d1230",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
    defs: `<radialGradient id="gVoy" cx=".46" cy=".48" r=".5"><stop offset="0" stop-color="#2a3170"/><stop offset="1" stop-color="#0a0e28"/></radialGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#gVoy)"/>` +
      Array.from(
        { length: 260 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h)}" r="${f1(1.6 + 3 * rnd(i))}" fill="${i % 6 ? "#fff6dc" : "#bfe3ff"}" opacity="${f1(0.35 + 0.6 * rnd(i + 3))}"/>`,
      ).join(""),
  });
  for (let i = 0; i < 16; i++) {
    const r = 6 + rnd(i * 2 + 1) * 8;
    P({
      pts: starPts(rnd(i * 3 + 4) * 2200 - 200, rnd(i * 5 + 2) * 1300 - 100, r, r * 0.36, 4, i),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 0.75 + 0.45 * Math.sin(t * (1.6 + (i % 5) * 0.5) + i) }),
    });
  }
  // les deux orbites, en pointillés
  for (const [r, col] of [
    [RT, "#8fd3ff"],
    [RM, "#ff9a6a"],
  ])
    P({
      pts: oval(SX, SY, r + 8, r + 8, 40),
      smooth: true,
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="6 16" stroke-linecap="round" opacity=".7"/>`,
    });
  // le Soleil
  lueur(SX, SY, 300, 300, "#ffd98a", { a: 0.7, mid: 0.4 });
  P({
    pts: starPts(SX, SY, 104, 80, 14),
    fill: "#ffb23f",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: t * 14, s: 1 + 0.04 * Math.sin(t * 4) }),
  });
  P({
    pts: oval(SX, SY, 74, 74, 28),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // la trace de la capsule : des pointillés qui s'allument derrière elle
  for (let i = 1; i < 34; i++) {
    const u = i / 34,
      [x, y] = capsule(u);
    P({
      pts: oval(x, y, 5.5, 5.5, 8),
      smooth: true,
      fill: "#fff6dc",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      show: (t) => mois(t) / 7 > u + 0.02,
    });
  }
  // la Terre et Mars, avec leur petite étiquette
  const planete = (r, ang, dessin, nom, col, dx) => {
    const p0 = pos(r === RT ? RT : RM, 0),
      mv = (t) => {
        const [x, y] = pos(r === RT ? RT : RM, ang(t));
        return { x: x - p0[0], y: y - p0[1] };
      };
    dessin(p0[0], p0[1], mv);
    P({
      pts: rect(p0[0] + dx, p0[1] - 74, nom.length * 21 + 34, 44, 3, 3),
      fill: col,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      rot: -3,
      flow: true,
      anim: mv,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="31" fill="#fff6e0">${nom}</text>`,
    });
  };
  planete(
    RT,
    aTerre,
    (x, y, mv) => {
      lueur(x, y, 64, 64, "#8fd3ff", { a: 0.6, mid: 0.5, flow: true, anim: mv });
      P({
        pts: oval(x, y, 30, 30, 20),
        smooth: true,
        fill: "#3f8fc4",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        flow: true,
        anim: mv,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.38}" cy="${h * 0.4}" rx="11" ry="9" fill="#6fb167"/><ellipse cx="${w * 0.68}" cy="${h * 0.66}" rx="8" ry="7" fill="#6fb167"/><ellipse cx="${w * 0.6}" cy="${h * 0.2}" rx="9" ry="4" fill="#fdfcf6"/>`,
      });
    },
    "la Terre",
    "#2f6f8f",
    -200,
  );
  planete(
    RM,
    aMars,
    (x, y, mv) => {
      lueur(x, y, 54, 54, "#ff8a5c", { a: 0.6, mid: 0.5, flow: true, anim: mv });
      P({
        pts: oval(x, y, 23, 23, 18),
        smooth: true,
        fill: "#cf6a30",
        stock: "roche",
        lift: 5,
        jmp: 0,
        flow: true,
        anim: (t) => ({ ...mv(t), s: 1 + 0.5 * wob(t, tA - 0.05, 3, 5) }),
        extra: (w, h) =>
          `<ellipse cx="${w * 0.4}" cy="${h * 0.56}" rx="9" ry="6" fill="#8f421c" opacity=".7"/><ellipse cx="${w / 2}" cy="${h * 0.08}" rx="10" ry="5" fill="#fdfcf6"/>`,
      });
    },
    "Mars",
    "#c9642a",
    34,
  );
  // la capsule, et la petite flamme de son moteur
  {
    const ou = (t) => capsule(clamp(mois(t) / 7));
    group(
      {
        pivot: [0, 0],
        flow: true,
        show: (t) => t >= tL - 0.02 && t < tA + 0.3,
        anim: (t) => {
          const [x, y] = ou(t),
            [x2, y2] = capsule(clamp(mois(t) / 7 + 0.02));
          return { x, y, r: (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI, s: 1 + 0.5 * bumpV(t) };
        },
      },
      () => {
        P({
          pts: [
            [-34, 0],
            [-18, -9],
            [-18, 9],
          ],
          fill: "#ff8a1f",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          pivot: [-18, 0],
          flow: true,
          anim: (t) => ({ sx: 0.7 + 0.5 * Math.abs(Math.sin(t * 31)) }),
        });
        P({
          pts: [
            [-18, -13],
            [8, -13],
            [24, 0],
            [8, 13],
            [-18, 13],
          ],
          smooth: false,
          fill: "#f4f0e4",
          stock: "fine",
          lift: 6,
          jmp: 0,
          over: (w, h) =>
            `<rect x="${w * 0.3}" y="0" width="${w * 0.14}" height="${h}" fill="#2f6f8f"/>`,
        });
      },
    );
    function bumpV(t) {
      return E(t, tL, tL + 0.15) - E(t, tL + 0.3, tL + 0.6);
    }
    // l'éclat du départ
    P({
      pts: starPts(...pos(RT, 200), 60, 16, 8),
      fill: "#ffe9a0",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tL - 0.03 && t < tL + 0.4,
      anim: (t) => ({
        s: 0.3 + 1.6 * lin(t, tL, tL + 0.4),
        r: 200 * (t - tL),
        a: 1 - lin(t, tL + 0.15, tL + 0.4),
      }),
    });
  }
  // --- le compteur des mois ---
  {
    const cx = 1300,
      cy = 70,
      g = { layer: "hud", jmp: 0, tin: tSept - 0.75, from: [0, -220, 6], snd: false };
    P({
      ...g,
      pts: rect(cx, cy, 520, 150, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: 1.5,
      snd: "pop",
      extra: dots("p-grid", 0.4),
    });
    P({
      ...g,
      pts: rect(cx + 20, cy + 36, 200, 84),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      rot: 1.5,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">voyage :</text>`,
    });
    compteur(cx + 232, cy + 22, 1, (t) => clamp(Math.floor(mois(t) + 0.08), 0, 7), {
      layer: "hud",
      w: 84,
      h: 108,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tSept - 0.7, from: [0, -220, 6] },
    });
    P({
      ...g,
      pts: rect(cx + 326, cy + 36, 170, 84),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      rot: 1.5,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">mois</text>`,
    });
    for (let m = 1; m <= 7; m++) sfx(tL + ((m - 0.08) * (tA - tL)) / 7, "tic", 0.4);
  }
  sfx(tL, "whoosh", 0.4);
  sfx(tL + 0.05, "feu", 0.3);
  S.cam = camKeys([
    [t0 - 0.2, { x: pos(RT, 200)[0] + 40, y: pos(RT, 200)[1] - 20, z: 2.1 }],
    [tL + 0.1, { x: pos(RT, 200)[0] + 30, y: pos(RT, 200)[1] - 20, z: 2.0 }, "lin"],
    [tL + 1.0, { x: 800, y: 560, z: 1.18 }, "io"],
    [tA - 0.9, { x: 830, y: 560, z: 1.2 }, "lin"],
    [tA + 0.25, { x: pos(RM, 0)[0], y: pos(RM, 0)[1], z: 3.2 }, "in"],
  ]);
  S.ones = (t) => t > tL - 0.1;
}

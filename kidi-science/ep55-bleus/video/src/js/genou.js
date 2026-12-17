/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le genou de Zoé, assise au bord de son lit. L'accroche (rouge hier soir, bleu ce matin),
//           le bleu qui change de couleur comme un caméléon, et la fin (le vélo).
const cadre = (x, y, w, h, r, th) => {
  const c = rrect(x, y, w, h, r, 5);
  return strip(c.concat([c[0], c[1]]), th);
};
const SANG = "#d9342b",
  BLEU = "#5b55b8",
  VERT = "#7aa04a",
  JAUNE = "#e3c23a";
{
  const S = set(
    "A",
    [
      ["board", 0.92],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 2 },
  );
  const tHier = cue("a-1", "Hier"),
    tRouge = cue("a-1", "rouge"),
    tMatin = cue("a-1", "matin"),
    tBleu = cue("a-1", "bleu"),
    tDou = cue("a-1", "D'où"),
    tBleus = cue("a-1", "bleus"),
    G0 = T("g"),
    D3 = cue("d-3") - 0.25,
    tVert = cue("d-3", "vert"),
    tJaune = cue("d-3", "jaune"),
    tCam = cue("d-3", "caméléon"),
    D4 = cue("d-4"),
    tDeux = cue("d-4", "deux"),
    tNettoye = cue("d-4", "nettoyé"),
    E0 = T("e"),
    Z0 = T("z"),
    tRepare = cue("z-1", "répare"),
    tTrop = cue("z-1", "Trop"),
    tJen = cue("z-1", "J'en"),
    tVelo = cue("z-1", "vélo"),
    tDis = cue("z-1", "Dis"),
    tDebout = cue("z-1", "debout"),
    tRoule = cue("z-1", "roule"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const KX = 912,
    KY = 604,
    SOL = 960,
    jour = (t) => (t > 60 ? 1 : E(t, tMatin - 0.25, tMatin + 0.15)),
    etat = (t) => (t < tMatin - 0.05 ? 0 : t < tVert ? 1 : t < tJaune ? 2 : t < Z0 ? 3 : -1),
    efface = (t) => 1 - E(t, tDeux, tNettoye + 0.5); // le jaune s'efface en deux semaines
  S.ones = (t) => (t > tMatin - 0.3 && t < tMatin + 0.4) || (t > tCam - 0.5 && t < tCam + 0.5);
  sfx(tHier, "pop", 0.35);
  sfx(tMatin - 0.25, "whoosh", 0.3);
  sfx(tBleu, "pop", 0.45);
  sfx(tBleus, "chime", 0.3);
  sfx(D3 + 0.25, "pop", 0.4);
  sfx(tVert, "pop", 0.45);
  sfx(tJaune, "pop", 0.45);
  sfx(tCam - 0.4, "whoosh", 0.3);
  sfx(tDeux, "compteur", 0.35);
  sfx(tNettoye + 0.5, "chime", 0.35);
  sfx(tRepare, "chime", 0.3);
  sfx(tVelo - 0.6, "whoosh", 0.25);
  sfx(tDebout, "tic", 0.4);
  S.cam = camKeys([
    [0, { x: KX, y: 600, z: 2.1 }],
    [tMatin - 0.3, { x: KX + 4, y: 596, z: 2.3 }, "lin"],
    [tMatin + 0.35, { x: 1080, y: 500, z: 1.3 }],
    [tDou, { x: 1090, y: 496, z: 1.36 }, "lin"],
    [tDou + 0.55, { x: KX, y: 590, z: 1.9 }],
    [G0, { x: KX, y: 588, z: 2.02 }, "lin"],
    [D3, { x: KX, y: 600, z: 2.2 }, "hold"],
    [tCam - 0.35, { x: KX, y: 596, z: 2.32 }, "lin"],
    [tCam + 0.35, { x: 760, y: 520, z: 1.5 }],
    [D4, { x: 764, y: 520, z: 1.55 }, "lin"],
    [tDeux, { x: 900, y: 560, z: 1.3 }],
    [E0, { x: 904, y: 560, z: 1.38 }, "lin"],
    [Z0, { x: KX, y: 590, z: 1.9 }, "hold"],
    [tTrop + 0.6, { x: KX, y: 586, z: 2.02 }, "lin"],
    [tJen + 0.7, { x: 1100, y: 560, z: 1.02 }],
    [END, { x: 1110, y: 556, z: 1.08 }, "lin"],
  ]);
  // --- la chambre : le mur, le plancher, la fenêtre (la nuit, puis le matin) ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 1480),
    fill: "#f6dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.8),
  });
  lueur(1300, 360, 1000, 640, "#fff6cf", {
    layer: "board",
    a: 0.6,
    flow: true,
    anim: (t) => ({ a: 0.6 * jour(t) }),
  });
  P({
    pts: rect(-700, SOL, 3320, 700),
    fill: "#b98752",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-planches", 1),
  });
  P({
    pts: rect(-700, SOL - 36, 3320, 42),
    fill: "#fbf6ea",
    stock: "fine",
    lift: 5,
    pad: 0,
    jmp: 0,
  });
  {
    const fx = 1380,
      fy = 110,
      fw = 400,
      fh = 420;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 100, fy + 120, 170, { into: box, drift: 12, wrap: 640, lift: 2 });
    P({
      into: box,
      pts: starPts(fx + 290, fy + 130, 100, 70, 12, 0.1),
      fill: "#f6b21a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [fx + 290, fy + 130],
      flow: true,
      anim: (t) => ({ r: t * 10 }),
    });
    P({
      into: box,
      pts: oval(fx + 290, fy + 130, 62, 62, 20),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    // la nuit par-dessus : elle s'efface au matin
    P({
      into: box,
      pts: rect(fx, fy, fw, fh),
      fill: "#16224f",
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => jour(t) < 0.98,
      anim: (t) => ({ a: 1 - jour(t) }),
      over: (w, h) =>
        Array.from(
          { length: 10 },
          (_, i) =>
            `<circle cx="${f1(30 + rnd(i) * (w - 60))}" cy="${f1(30 + rnd(i + 9) * (h - 60))}" r="${2 + (i % 3)}" fill="#fff6b0"/>`,
        ).join(""),
    });
    P({
      into: box,
      pts: croissantPts(fx + 290, fy + 130, 64),
      smooth: true,
      fill: "#fff2a8",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      rot: -110,
      flow: true,
      show: (t) => jour(t) < 0.98,
      anim: (t) => ({ a: 1 - jour(t), y: -200 * jour(t) }),
    });
    P({ pts: cadre(fx, fy, fw, fh, 6, 28), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 8, fy, 16, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx, fy + fh * 0.5, fw, 16), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 30, fy + fh + 6, fw + 60, 28, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
  }
  // le poster au mur
  P({
    pts: rect(520, 110, 300, 230, 6, 4),
    fill: "#8fcfc4",
    stock: "fine",
    lift: 5,
    jmp: 0.4,
    rot: -2,
    over: (w, h) =>
      `<circle cx="${w * 0.3}" cy="${h * 0.56}" r="46" fill="none" stroke="#fbf6ea" stroke-width="10"/><circle cx="${w * 0.7}" cy="${h * 0.56}" r="46" fill="none" stroke="#fbf6ea" stroke-width="10"/><path d="M${w * 0.3} ${h * 0.56}L${w * 0.48} ${h * 0.3}L${w * 0.7} ${h * 0.56}M${w * 0.48} ${h * 0.3}L${w * 0.44} ${h * 0.2}" stroke="#e4572e" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  });
  pin(670, 124, "world");
  // --- le lit ---
  P({ pts: rect(820, 850, 56, 110, 3, 2), fill: "#8a5a32", stock: "kraft", lift: 4, jmp: 0.3 });
  P({ pts: rrect(-400, 700, 1300, 170, 44), fill: "#fdfcf6", stock: "fine", lift: 8, jmp: 0.3 });
  P({
    pts: [
      [-400, 660],
      [420, 676],
      [470, 760],
      [440, 880],
      [-400, 884],
    ],
    smooth: true,
    fill: "#3a9d8f",
    stock: "sugar",
    lift: 10,
    jmp: 0.4,
    extra: dots("p-raies", 0.9),
  });
  // le nounours, calé contre la couverture
  group(
    {
      pivot: [150, 600],
      flow: true,
      anim: (t) => ({ r: 2 * Math.sin(t * 1.1) + 6 * wob(t, tBleu, 2.5, 4) }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          pts: oval(150 + d * 74, 470, 34, 34, 14),
          smooth: true,
          fill: "#a8743f",
          stock: "kraft",
          lift: 4,
          jmp: 0.5,
          over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="16" fill="#d9a86c"/>`,
        });
      P({
        pts: oval(150, 610, 104, 96, 20),
        smooth: true,
        fill: "#b9814a",
        stock: "kraft",
        lift: 5,
        jmp: 0.5,
      });
      P({
        pts: oval(150, 530, 92, 84, 20),
        smooth: true,
        fill: "#b9814a",
        stock: "kraft",
        lift: 6,
        jmp: 0.5,
        over: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h * 0.66}" rx="34" ry="26" fill="#e9c99a"/><circle cx="${w / 2 - 30}" cy="${h * 0.42}" r="8" fill="${INK}"/><circle cx="${w / 2 + 30}" cy="${h * 0.42}" r="8" fill="${INK}"/><ellipse cx="${w / 2}" cy="${h * 0.6}" rx="10" ry="7" fill="${INK}"/><path d="M${w / 2} ${h * 0.64}v10q-12 10 -22 0M${w / 2} ${h * 0.7 + 4}q12 10 22 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      });
    },
  );
  // la guirlande de fanions au mur
  for (let i = 0; i < 9; i++)
    P({
      pts: [
        [-40 + i * 150, 250 + 40 * Math.sin(i * 0.7)],
        [60 + i * 150, 250 + 40 * Math.sin((i + 0.66) * 0.7)],
        [10 + i * 150, 340 + 40 * Math.sin(i * 0.7)],
      ],
      fill: ["#e4572e", "#2f6f8f", "#f2b134", "#3a9d6e", "#d9486e"][i % 5],
      stock: "sugar",
      lift: 4,
      jmp: 0.5,
      pivot: [10 + i * 150, 250 + 40 * Math.sin(i * 0.7)],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.8 + i) }),
    });
  // --- la jambe : la cuisse posée sur le lit, le genou, le mollet qui pend (et se balance) ---
  group(
    {
      pivot: [KX, KY],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 2.2) + 10 * wob(t, tBleu, 3, 5) }),
    },
    () => {
      // le mollet (plus rond derrière), la chaussette, la basket
      P({
        pts: [
          [KX - 80, KY - 10],
          [KX + 66, KY - 10],
          [KX + 62, KY + 120],
          [KX + 50, KY + 262],
          [KX - 52, KY + 262],
          [KX - 98, KY + 110],
        ],
        smooth: true,
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.2} ${h * 0.3}q-10 ${h * 0.2} 6 ${h * 0.4}" stroke="#e0b088" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`,
      });
      P({
        pts: rrect(KX - 66, KY + 226, 128, 70, 18),
        fill: "#fbf6ea",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        extra: dots("p-raies", 0.5),
        over: (w, h) =>
          `<rect y="8" width="${w}" height="11" fill="#e4572e"/><rect y="26" width="${w}" height="7" fill="#2f6f8f"/>`,
      });
      P({
        pts: rrect(KX - 92, KY + 330, 264, 30, 14, 3),
        fill: "#fbf6ea",
        stock: "fine",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: [
          [KX - 88, KY + 338],
          [KX - 84, KY + 280],
          [KX + 30, KY + 274],
          [KX + 96, KY + 300],
          [KX + 160, KY + 316],
          [KX + 168, KY + 340],
        ],
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.42} ${h * 0.34}l${w * 0.14} ${h * 0.22}M${w * 0.5} ${h * 0.26}l${w * 0.14} ${h * 0.22}M${w * 0.58} ${h * 0.2}l${w * 0.12} ${h * 0.2}" stroke="#fbf6ea" stroke-width="6" stroke-linecap="round"/><path d="M${w * 0.74} ${h * 0.5}q${w * 0.14} ${h * 0.06} ${w * 0.22} ${h * 0.34}" stroke="#fbf6ea" stroke-width="7" fill="none" opacity=".8"/>`,
      });
    },
  );
  // la cuisse (plus large près du short), le short
  P({
    pts: [
      [300, KY - 100],
      [640, KY - 92],
      [KX - 30, KY - 76],
      [KX - 10, KY + 72],
      [640, KY + 86],
      [300, KY + 100],
    ],
    smooth: true,
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  P({
    pts: [
      [150, KY - 116],
      [560, KY - 112],
      [590, KY - 20],
      [572, KY + 108],
      [150, KY + 116],
    ],
    smooth: true,
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w - 34} 8V${h - 8}" stroke="#8fc3d9" stroke-width="10" stroke-linecap="round"/><path d="M${w * 0.34} ${h * 0.2}q${w * 0.16} ${h * 0.1} ${w * 0.2} ${h * 0.34}" stroke="#1f4f68" stroke-width="5" fill="none" stroke-dasharray="12 9"/>`,
  });
  // le genou
  P({
    pts: blob(KX, KY, 108, 104, 22, 0, 0),
    smooth: true,
    fill: "#f6d2ae",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    over: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="30" ry="20" fill="#fff" opacity=".28" transform="rotate(-24 ${w * 0.36} ${h * 0.3})"/><path d="M${w * 0.16} ${h * 0.7}q${w * 0.1} ${h * 0.12} ${w * 0.26} ${h * 0.14}" stroke="#e0b088" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,
  });
  // le bleu : rouge, puis bleu, vert, jaune
  [SANG, BLEU, VERT, JAUNE].forEach((c, k) => {
    const t0 = [0, tMatin - 0.05, tVert, tJaune][k];
    P({
      pts: blob(KX + 4, KY - 4, 66, 58, 12, 4, 0.18),
      smooth: true,
      fill: c,
      alpha: 0.86,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [KX, KY],
      flow: true,
      show: (t) => etat(t) === k && (k < 3 || efface(t) > 0.02),
      anim: (t) => ({
        s: 1 + 0.25 * Math.max(0, wob(t, t0, 4, 8)) + 0.03 * Math.sin(t * 3),
        a: k === 3 ? efface(t) : 1,
      }),
    });
    P({
      pts: blob(KX + 10, KY, 32, 26, 10, 7, 0.2),
      smooth: true,
      fill: ["#a8201a", "#3b3690", "#557a30", "#c9a52a"][k],
      alpha: 0.7,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [KX, KY],
      flow: true,
      show: (t) => etat(t) === k && (k < 3 || efface(t) > 0.02),
      anim: (t) => ({ a: k === 3 ? efface(t) : 1 }),
    });
  });
  // hier soir : ça lance… de petites étoiles de douleur autour du genou
  for (let i = 0; i < 4; i++)
    P({
      pts: starPts(0, 0, 30, 12, 5, 0),
      fill: i % 2 ? "#ffd84a" : "#ff8a5a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t < tMatin - 0.2,
      anim: (t) => {
        const a = t * 3.2 + (i * TAU) / 4;
        return {
          x: KX + 170 * Math.cos(a),
          y: KY + 150 * Math.sin(a),
          r: t * 160,
          s: 0.7 + 0.4 * Math.abs(Math.sin(t * 7 + i)),
        };
      },
    });
  // les éclats quand tout est nettoyé, puis réparé
  for (const [dx, dy, t0] of [
    [-130, -120, tNettoye + 0.5],
    [140, -90, tNettoye + 0.65],
    [120, 110, tNettoye + 0.8],
    [-140, -110, tRepare],
    [150, -80, tRepare + 0.15],
    [-120, 120, tRepare + 0.3],
  ])
    P({
      pts: starPts(KX + dx, KY + dy, 40, 11, 4, 0),
      fill: "#fff6b0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [KX + dx, KY + dy],
      flow: true,
      show: (t) => t > t0 && t < t0 + 2.6,
      anim: (t) => ({
        s: EASES.back(lin(t, t0, t0 + 0.25)) * (0.8 + 0.3 * Math.abs(Math.sin(t * 5 + dx))),
        r: t * 60,
      }),
    });
  // le caméléon : il vient voir ce genou qui change de couleur comme lui
  cameleon(600, KY - 76, {
    s: 0.8,
    show: (t) => t > tCam - 0.45 && t < E0 + 0.5,
    teintes: [
      { fill: BLEU, dark: "#3b3690" },
      { fill: VERT, dark: "#557a30", a: (t) => (Math.floor((t - tCam) / 0.7) % 3 >= 1 ? 1 : 0) },
      { fill: JAUNE, dark: "#c9a52a", a: (t) => (Math.floor((t - tCam) / 0.7) % 3 === 2 ? 1 : 0) },
    ],
    look: (t) => [3, 2 * Math.sin(t * 3)],
    anim: (t) => {
      const u = EASES.in(lin(t, tCam - 0.45, tCam - 0.1));
      return {
        y: -520 * (1 - u) - 26 * Math.abs(wob(t, tCam - 0.1, 3, 5)),
        sy: 1 - 0.12 * wob(t, tCam - 0.1, 4, 7),
      };
    },
  });
  // le calendrier : deux semaines
  P({
    layer: "fixed",
    pts: rect(1470, 60, 150, 132, 2, 2),
    fill: "#e4572e",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
    tin: tDeux - 0.4,
    tout: E0 - 0.25,
    to: [0, -160, 0],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="#fff6e0">jour</text>`,
  });
  compteur(1640, 60, 2, (t) => 1 + 13 * E(t, tDeux, tNettoye + 0.4), {
    layer: "fixed",
    w: 92,
    h: 132,
    pad: false,
    g: { tin: tDeux - 0.4, tout: E0 - 0.25, to: [0, -160, 0], res: 1 },
  });
  // le petit globule blanc, fier de lui
  group(
    {
      pivot: [KX + 150, KY - 150],
      flow: true,
      show: (t) => t > tRepare - 0.2 && t < tJen + 0.9,
      anim: (t) => ({
        y: -30 * Math.abs(Math.sin((t - tRepare) * 7)),
        r: 6 * Math.sin(t * 7),
        s: EASES.back(lin(t, tRepare - 0.2, tRepare + 0.1)),
      }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          pts: strip(
            [
              [KX + 150 + d * 40, KY - 150],
              [KX + 150 + d * 86, KY - 210],
            ],
            16,
          ),
          fill: "#fdfcf6",
          stock: "fine",
          lift: 5,
          jmp: 0,
        });
      P({
        pts: blob(KX + 150, KY - 150, 58, 54, 14, 3, 0.1),
        smooth: true,
        fill: "#fdfcf6",
        stock: "fine",
        lift: 7,
        jmp: 0,
        over: (w, h) => frimousse(w, h, 2),
      });
    },
  );
  // le vélo de la fin
  velo(1560, SOL, {
    s: 1.0,
    show: (t) => t > tVelo - 0.8,
    tourne: (t) => -360 * (2.2 * EASES.out(lin(t, tVelo - 0.8, tDis)) + 0.5 * lin(t, tDis, END)),
    anim: (t) => ({
      x: 900 * (1 - EASES.out(lin(t, tVelo - 0.8, tDis))) - 160 * lin(t, tDis, END),
      r:
        5 *
        Math.sin((t - tDebout) * 6) *
        E(t, tDebout - 0.2, tDebout + 0.2) *
        (1 - E(t, tRoule + 0.6, tRoule + 1.2)),
    }),
  });
  letters("?", 1640, 380, {
    size: 150,
    tin: tRoule - 0.2,
    jmp: 0,
    shift: 1,
    anim: (t) => ({ r: 5 * Math.sin(t * 4.5), y: -10 * Math.abs(Math.sin(t * 4.5)) }),
  });
  letters("?", 1010, 330, {
    size: 130,
    tin: tBleus - 0.3,
    tout: G0 + 0.5,
    jmp: 0,
    shift: 4,
    anim: (t) => ({ r: 6 * Math.sin(t * 5) }),
  });
  // premier plan flou
  P({
    layer: "front",
    pts: oval(260, 1150, 520, 150, 30),
    smooth: true,
    fill: "#d9486e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    extra: dots("p-pois", 0.8),
  });
  // la nuit : toute la chambre est dans la pénombre
  P({
    layer: "front",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#1a2050",
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    show: (t) => jour(t) < 0.98,
    anim: (t) => ({ a: 0.24 * (1 - jour(t)) }),
  });
  label(110, 70, "hier soir : tout rouge", { tin: tHier, tout: tMatin - 0.35 });
  label(110, 70, "ce matin : bleu !", { tin: tMatin + 0.1, tout: tDou - 0.15 });
  label(110, 70, "d'où ça vient ?", { tin: tDou + 0.15, tout: G0 - 0.25 });
  label(110, 70, "en deux semaines : plus de bleu", { tin: tDeux + 0.2, tout: E0 - 0.25, fs: 52 });
  label(110, 70, "le corps se répare tout seul", { tin: tRepare - 0.3, tout: tJen - 0.2 });
  label(250, 880, "la prochaine fois : le vélo", { tin: tProch - 0.3 });
}

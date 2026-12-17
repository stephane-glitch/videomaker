/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor H : le chemin vu du dessus. Le vélo monte vers le haut de l'image et laisse la trace de ses roues :
//           de grands zigzags quand il va lentement, presque une ligne droite quand il va vite.
{
  const S = set("H", [["world", 1]], { res: 2 });
  const tPetite = cue("d-3", "petite"),
    tLent = cue("d-3", "lentement"),
    tPlus = cue("d-3", "Plus"),
    tVite = cue("d-3", "vite", 1),
    tEq = cue("e-3", "équilibre"),
    tPeu = cue("e-3", "peu"),
    END = SCHED.total;
  const HX = 960,
    HY = 600,
    W = 2600;
  const fin = (t) => t > COUPE.E1 + 1;
  const rapide = (t) => (fin(t) ? 0.42 : E(t, tPlus - 0.25, tPlus + 0.9));
  const vH = (t) => (t < COUPE.H1 - 1 ? 0 : fin(t) ? 640 : lerp(330, 1150, rapide(t)));
  const DISTH = parcours(vH, END + 1);
  // les zigzags : larges et lents à petite vitesse, serrés et rapides à grande vitesse
  const PHASE = parcours(
    (t) => TAU / (fin(t) ? 1.5 : lerp(3, 0.8, E(t, tPlus - 0.25, tPlus + 0.9))),
    END + 1,
  );
  const ampli = (t) => (fin(t) ? 46 : lerp(112, 24, E(t, tPlus - 0.25, tPlus + 0.9)));
  const xb = (t) => ampli(t) * Math.sin(PHASE(t));
  const cap = (t) =>
    (Math.atan2((xb(t + 0.02) - xb(t - 0.02)) / 0.04, Math.max(200, vH(t))) * 180) / Math.PI;
  S.ones = (t) => t > tPlus - 0.3 && t < tPlus + 1.2;
  sfx(tPlus - 0.1, "whoosh", 0.35);
  sfx(tPlus + 0.5, "sonnette", 0.25);
  sfx(tPeu, "chime", 0.3);
  S.cam = camKeys([
    [COUPE.H1, { x: HX, y: 570, z: 1.14 }],
    [tPlus - 0.2, { x: HX, y: 566, z: 1.24 }, "lin"],
    [tPlus + 0.9, { x: HX, y: 620, z: 1.0 }],
    [COUPE.E1, { x: HX, y: 616, z: 1.07 }, "lin"],
    [COUPE.H2, { x: HX, y: 580, z: 1.34 }, "hold"],
    [COUPE.A5, { x: HX, y: 640, z: 0.98 }, "lin"],
  ]);
  // ce qui défile vers le bas de l'image
  const descend = (x0, y0, fn) =>
    group(
      {
        pivot: [x0, y0],
        flow: true,
        anim: (t) => ({ y: boucle(y0 + DISTH(t), W) - 700 - y0 }),
      },
      () => fn(x0, y0),
    );
  // --- l'herbe et le chemin ---
  P({
    pts: rect(-600, -500, 3120, 2100),
    fill: "#74b95a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  // l'herbe a des touffes et des fleurs qui défilent
  for (const j of [0, 1])
    for (const side of [-1, 1])
      group(
        {
          pivot: [0, 0],
          flow: true,
          anim: (t) => ({ y: boucle(DISTH(t) + j * 1300, 2600) - 1400 }),
        },
        () =>
          P({
            pts: rect(side < 0 ? -500 : 1330, 0, 1090, 1302),
            fill: side < 0 ? "#74b95a" : "#78bd5e",
            stock: "sugar",
            lift: 0,
            pad: 0,
            jmp: 0,
            res: 1,
            over: (w, h) =>
              Array.from({ length: 70 }, (_, i) => {
                const x = rnd(i * 3 + j * 50 + side) * w,
                  y = rnd(i * 7 + j * 31 + 2) * (h - 30);
                return i % 5 === 0
                  ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="8" fill="${["#fff6e0", "#ffd84a", "#f08aa8"][i % 3]}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#e4572e"/>`
                  : `<path d="M${f1(x)} ${f1(y + 18)}l-6 -18l9 13l5 -17l4 22z" fill="#5da548"/>`;
              }).join(""),
          }),
      );
  for (const j of [0, 1])
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({ y: boucle(DISTH(t) + j * 1300, 2600) - 1400 }),
      },
      () =>
        P({
          pts: rect(590, 0, 740, 1302),
          fill: "#ecd6a6",
          stock: "sugar",
          lift: 0,
          pad: 0,
          jmp: 0,
          res: 1.5,
          over: (w, h) =>
            `<rect width="12" height="${h}" fill="#c9b47c"/><rect x="${w - 12}" width="12" height="${h}" fill="#c9b47c"/>` +
            Array.from({ length: 60 }, (_, i) => {
              const x = 30 + rnd(i * 7 + 3) * (w - 60),
                y = rnd(i * 11 + 5) * h;
              return i % 3
                ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${4 + (i % 3) * 2}" ry="${5 + (i % 4) * 2}" fill="${i % 2 ? "#cdb27a" : "#f6e7c2"}"/>`
                : `<path d="M${f1(x)} ${f1(y)}v${22 + (i % 5) * 8}" stroke="#d6bf8c" stroke-width="4" stroke-linecap="round"/>`;
            }).join(""),
        }),
    );
  // une marelle dessinée à la craie
  descend(960, 300, (x, y) =>
    P({
      pts: rect(x - 110, y - 330, 220, 660),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      shade: 0,
      over: (w, h) =>
        [
          [55, 550, 110],
          [55, 440, 110],
          [0, 330, 110],
          [110, 330, 110],
          [55, 220, 110],
          [0, 110, 110],
          [110, 110, 110],
        ]
          .map(
            ([cx, cy, c], i) =>
              `<rect x="${cx}" y="${cy}" width="${c}" height="${c}" fill="none" stroke="#fffdf4" stroke-width="7" opacity=".9"/><text x="${cx + 55}" y="${cy + 74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="#fffdf4" opacity=".9">${i + 1}</text>`,
          )
          .join("") +
        `<path d="M0 110a110 110 0 0 1 220 0" fill="none" stroke="#fffdf4" stroke-width="7" opacity=".9"/>`,
    }),
  );
  // une flaque
  descend(1180, 1650, (x, y) =>
    P({
      pts: blob(x, y, 100, 60, 10, 7, 0.2),
      smooth: true,
      fill: "#a9cfe0",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0,
      over: (w, h) =>
        `<ellipse cx="${w * 0.4}" cy="${h * 0.4}" rx="${w * 0.2}" ry="${h * 0.12}" fill="#e6f4fa" opacity=".8"/>`,
    }),
  );
  // --- au bord du chemin : la mare, les arbres, le banc, le pique-nique ---
  descend(250, 500, (x, y) => {
    P({
      pts: blob(x, y, 250, 190, 12, 3, 0.14),
      smooth: true,
      fill: "#6fb7d6",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0,
      over: (w, h) =>
        `<ellipse cx="${w * 0.3}" cy="${h * 0.34}" rx="34" ry="24" fill="#4f9a5c"/><ellipse cx="${w * 0.7}" cy="${h * 0.7}" rx="28" ry="20" fill="#5aa866"/><circle cx="${w * 0.7}" cy="${h * 0.68}" r="8" fill="#f08aa8"/><path d="M${w * 0.4} ${h * 0.6}q30 -14 60 0M${w * 0.2} ${h * 0.6}q20 -10 40 0" stroke="#e6f4fa" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    });
    // le canard, qui tourne en rond
    group(
      {
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ x: 90 * Math.cos(t * 0.9), y: 60 * Math.sin(t * 0.9), r: t * 51.6 + 90 }),
      },
      () => {
        P({
          pts: oval(x, y, 34, 24, 14),
          smooth: true,
          fill: "#fdfcf6",
          stock: "fine",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: oval(x + 30, y, 16, 15, 12),
          smooth: true,
          fill: "#fdfcf6",
          stock: "fine",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: [
            [x + 42, y - 7],
            [x + 60, y],
            [x + 42, y + 7],
          ],
          fill: "#f29a2e",
          lift: 5,
          jmp: 0,
        });
      },
    );
  });
  const cime = (x0, y0, r, c1, c2) =>
    descend(x0, y0, (x, y) => {
      P({
        pts: blob(x + 34, y + 44, r, r * 0.96, 12, x0, 0.1),
        smooth: true,
        fill: "#3f7a36",
        stock: "none",
        alpha: 0.45,
        lift: 0,
        rim: false,
        jmp: 0,
      });
      P({
        pts: blob(x, y, r, r * 0.96, 14, x0 + 1, 0.1),
        smooth: true,
        fill: c1,
        stock: "sugar",
        torn: 2,
        deckle: false,
        lift: 12,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ r: 2.5 * Math.sin(t * 1.2 + x0) }),
      });
      P({
        pts: blob(x - r * 0.2, y - r * 0.22, r * 0.56, r * 0.52, 10, x0 + 2, 0.12),
        smooth: true,
        fill: c2,
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
    });
  cime(330, 1350, 190, "#3a9d6e", "#5db57f");
  cime(1700, 250, 210, "#3a9d6e", "#5db57f");
  cime(1560, 1900, 170, "#2f8a5f", "#4fa878");
  cime(120, 2250, 160, "#2f8a5f", "#4fa878");
  // le banc
  descend(1450, 900, (x, y) => {
    P({
      pts: rect(x - 34, y - 130, 86, 268),
      fill: "#3f7a36",
      stock: "none",
      alpha: 0.4,
      lift: 0,
      rim: false,
      jmp: 0,
    });
    for (let i = 0; i < 3; i++)
      P({
        pts: rrect(x - 40 + i * 28, y - 140, 22, 280, 8),
        fill: i % 2 ? "#b97a3e" : "#c98a4a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
  });
  // la nappe du pique-nique
  descend(1640, 1250, (x, y) => {
    P({
      pts: rect(x - 150, y - 120, 300, 240, 4, 4),
      fill: "#fbf6ea",
      stock: "fine",
      lift: 3,
      jmp: 0,
      rot: 8,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-ging)" opacity=".9"/>`,
    });
    P({
      pts: oval(x - 50, y - 20, 50, 50, 16),
      smooth: true,
      fill: "#c98a4a",
      stock: "kraft",
      lift: 7,
      jmp: 0,
    });
    P({
      pts: oval(x - 50, y - 20, 32, 32, 14),
      smooth: true,
      fill: "#e9c98a",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: oval(x + 70, y + 50, 34, 34, 14),
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      over: (w, h) =>
        `<path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fff6e0" stroke-width="6"/>`,
    });
  });
  for (const [x0, y0, r] of [
    [470, 100, 70],
    [1420, 1560, 80],
    [500, 1880, 60],
    [1380, 420, 60],
  ])
    descend(x0, y0, (x, y) =>
      P({
        pts: blob(x, y, r, r * 0.8, 10, x0, 0.16),
        smooth: true,
        fill: "#4f9a5c",
        stock: "sugar",
        torn: 2,
        deckle: false,
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.3}" cy="${h * 0.4}" r="7" fill="#f08aa8"/><circle cx="${w * 0.6}" cy="${h * 0.3}" r="7" fill="#fff6e0"/><circle cx="${w * 0.68}" cy="${h * 0.66}" r="7" fill="#ffd84a"/>`,
      }),
    );
  // --- la trace des roues ---
  const N = 72,
    DT = 0.05;
  for (let i = 1; i <= N; i++)
    P({
      pts: rrect(HX - 8, HY + 112, 16, 24, 7, 3),
      fill: "#a98a52",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      res: 1,
      flow: true,
      show: (t) => t - i * DT > (fin(t) ? COUPE.H2 - 1.5 : COUPE.H1 - 1.5),
      anim: (t) => {
        const u = t - i * DT;
        return { x: xb(u - 0.1), y: DISTH(t) - DISTH(u), r: cap(u - 0.1) };
      },
    });
  // --- le vélo et son pilote, vus du dessus ---
  lueur(HX + 20, HY + 30, 230, 120, "#3a3530", {
    a: 0.35,
    blend: "multiply",
    flow: true,
    pivot: [HX, HY],
    anim: (t) => ({ x: xb(t), r: -90 + cap(t) }),
  });
  group({ pivot: [0, 0], flow: true, anim: (t) => ({ x: HX + xb(t), y: HY }) }, () =>
    veloHaut({
      res: 2,
      anim: (t) => ({ r: -90 + cap(t) }),
      guidon: (t) => clamp((cap(t + 0.14) - cap(t)) * 1.5, -34, 34),
      more: (b, s) => {
        // le nounours : le corps, les bras tendus vers le guidon, la tête et ses oreilles
        P({
          ...b,
          pts: oval(-74, 0, 46, 56, 16),
          smooth: true,
          fill: "#b9814a",
          stock: "kraft",
          lift: 9,
        });
        for (const d of [-1, 1])
          P({
            ...b,
            pts: strip(
              [
                [-50, d * 40],
                [40, d * 62],
                [104, d * 62],
              ],
              26,
              22,
            ),
            fill: "#a8743f",
            stock: "kraft",
            lift: 10,
          });
        for (const d of [-1, 1])
          P({
            ...b,
            pts: oval(-44, d * 44, 18, 18, 12),
            smooth: true,
            fill: "#a8743f",
            stock: "kraft",
            lift: 11,
            over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="8" fill="#d9a86c"/>`,
          });
        P({
          ...b,
          pts: oval(-36, 0, 50, 48, 18),
          smooth: true,
          fill: "#b9814a",
          stock: "kraft",
          lift: 12,
          over: (w, h) =>
            `<ellipse cx="${w * 0.8}" cy="${h / 2}" rx="14" ry="17" fill="#e9c99a"/><ellipse cx="${w * 0.9}" cy="${h / 2}" rx="5" ry="7" fill="${INK}"/>`,
        });
      },
    }),
  );
  // les traits de vitesse
  for (let i = 0; i < 8; i++)
    P({
      pts: rrect(i % 2 ? 380 + (i % 3) * 70 : 1400 + (i % 3) * 70, 0, 9, 200 + (i % 3) * 90, 4, 2),
      fill: "#ffffff",
      stock: "none",
      alpha: 0.75,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => vH(t) > 900,
      anim: (t) => ({ y: boucle(i * 330 + t * 2300, 2200) - 500 }),
    });
  label(110, 70, "lentement : de grands zigzags", { tin: tPetite + 0.3, tout: tPlus - 0.35 });
  label(110, 70, "vite : il file presque droit", { tin: tPlus + 0.6, tout: COUPE.E1 - 0.25 });
  label(110, 70, "tomber un tout petit peu… tout le temps", {
    tin: tEq + 0.35,
    tout: COUPE.A5 - 0.25,
  });
}

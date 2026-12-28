/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// une toute petite crevette (une artémie) ; (x, y) = sa tête. o : s, d (1 = nage vers la droite), plein(t) (0..1 : le colorant dans son ventre), anim, show
function crevette(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // les pattes qui battent
    for (let k = 0; k < 6; k++)
      P({
        jmp: 0,
        pts: strip([q(-40 - k * 34, 14), q(-52 - k * 34, 62)], 9 * s, 4 * s),
        fill: "#f3b9a8",
        stock: "none",
        lift: 0,
        pivot: q(-40 - k * 34, 14),
        flow: true,
        anim: (t) => ({ r: 26 * Math.sin(t * 9 - k * 0.8) }),
      });
    // la queue en éventail
    P({
      jmp: 0,
      pts: [q(-250, -6), q(-320, -40), q(-306, 4), q(-320, 44)],
      fill: "#f3b9a8",
      stock: "coton",
      lift: 2,
    });
    // le corps
    P({
      jmp: 0,
      pts: strip([q(0, 0), q(-90, -16), q(-180, -10), q(-262, 2)], 62 * s, 22 * s),
      smooth: true,
      fill: "#fbdcd0",
      stock: "coton",
      lift: 3,
      over: (w, h) =>
        Array.from(
          { length: 6 },
          (_, k) =>
            `<path d="M${w * (0.2 + k * 0.12)} 0V${h}" stroke="#e9a48e" stroke-width="3" opacity=".6"/>`,
        ).join(""),
    });
    // le colorant dans son ventre
    if (o.plein)
      P({
        jmp: 0,
        pts: oval(...q(-90, -8), 62 * s, 17 * s, 14),
        smooth: true,
        fill: CAROT,
        stock: "none",
        lift: 0,
        pivot: q(-90, -8),
        flow: true,
        anim: (t) => ({ sx: 0.1 + 0.9 * o.plein(t), a: 0.9 * E(o.plein(t), 0, 0.15) }),
      });
    // la tête et ses deux yeux
    P({
      jmp: 0,
      pts: oval(...q(8, -2), 36 * s, 34 * s, 14),
      smooth: true,
      fill: "#fbdcd0",
      stock: "coton",
      lift: 3,
      over: (w, h) =>
        `<path d="M${w * 0.36} ${h * 0.68}q${w * 0.14} ${h * 0.12} ${w * 0.28} 0" stroke="${INK}" stroke-width="${3.5 * s}" fill="none" stroke-linecap="round"/>`,
    });
    for (const e of [-1, 1])
      P({
        jmp: 0,
        pts: oval(...q(10 + e * 16, -34), 11 * s, 11 * s, 10),
        smooth: true,
        fill: INK,
        stock: "none",
        lift: 0,
      });
  });
}
// ===== Décor A : sous l'eau du lac salé, les algues et les crevettes =====
{
  const S = set(
    "A",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    A0 = C.ALGUE1,
    tSales = cue("b-3", "salés"),
    tAlgues = cue("b-3", "algues"),
    tFab = cue("b-3", "fabriquent"),
    tCol = cue("b-3", "colorant"),
    tMeme = cue("b-3", "même"),
    tCarottes = cue("b-3", "carottes"),
    tMange = cue("b-4", "mange"),
    tDes = cue("c-1", "Des"),
    tCrev = cue("c-1", "crevettes"),
    tAval = cue("c-1", "avalent"),
    tMatin = cue("c-1", "matin"),
    tSoir = cue("c-1", "soir");
  P({
    pts: rect(-500, -600, 2920, 2300),
    fill: "#7ccbd0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 100, 1300, 700, "#d8fbff", { a: 0.7 });
  // les rayons de lumière dans l'eau
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [200 + i * 360, -300],
        [320 + i * 360, -300],
        [120 + i * 360, 1300],
        [-80 + i * 360, 1300],
      ],
      fill: "#ffffff",
      alpha: 0.1,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.4 + i) }),
    });
  // le fond : du sel en cristaux
  P({
    pts: band(-500, 2420, 940, 1700, 5, 16, 140),
    fill: "#ecdcbc",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (let i = 0; i < 12; i++)
    P({
      pts: rrect(
        40 + i * 160 + (i % 3) * 30,
        900 + (i % 2) * 40,
        70 - (i % 3) * 14,
        70 - (i % 3) * 14,
        8,
        3,
      ),
      fill: "#ffffff",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      rot: i * 23,
      flow: true,
      anim: (t) => ({ s: 1 + 0.2 * wob(t, tSales + i * 0.04, 5, 7) }),
    });
  bubbles(200, 100, 300, 800, 5, { r: 10 });
  bubbles(1400, 100, 300, 800, 5, { r: 10, seed: 4 });
  // au fond, les pattes des flamants plantées dans l'eau, et des herbes
  for (const [px, k] of [
    [140, 1],
    [230, 1],
    [1700, 0.9],
    [1790, 0.9],
    [1010, 0.6],
    [1060, 0.6],
  ]) {
    P({
      pts: rect(px - 11 * k, -700, 22 * k, 1650),
      fill: "#e9909c",
      alpha: 0.55,
      stock: "sugar",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [px, -700],
      anim: (t) => ({ r: 0.4 * Math.sin(t * 0.8 + px) }),
    });
    P({
      pts: oval(px, 300 + 200 * k, 20 * k, 20 * k, 10),
      smooth: true,
      fill: "#e9909c",
      alpha: 0.55,
      stock: "sugar",
      lift: 0,
      jmp: 0,
    });
  }
  for (let i = 0; i < 9; i++)
    P({
      pts: strip(
        curve(
          [
            [60 + i * 230, 960],
            [90 + i * 230, 820],
            [50 + i * 230, 700 - (i % 3) * 50],
          ],
          6,
        ),
        30,
        8,
      ),
      smooth: true,
      fill: i % 2 ? "#5fa888" : "#4f9878",
      alpha: 0.8,
      stock: "roche",
      lift: 1,
      jmp: 0,
      pivot: [60 + i * 230, 960],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 1.2 + i) }),
    });
  // les algues : vertes, puis pleines de colorant orange
  const ALG = [
    [330, 360],
    [640, 560],
    [900, 300],
    [1180, 520],
    [1500, 340],
    [1650, 660],
    [420, 740],
    [960, 760],
  ];
  // celles que les crevettes avalent : [algue, instant, x de la bouche, y de la bouche]
  const CRV = [
    [330, 560, 1],
    [1560, 500, -1],
    [900, 560, 1],
  ];
  const REPAS = [
    [1, tAval - 0.1, 0],
    [3, tAval + 0.3, 1],
    [6, tMatin - 0.1, 0],
    [5, tMatin + 0.35, 1],
    [7, tSoir - 0.1, 2],
    [2, tSoir + 0.35, 2],
  ];
  ALG.forEach(([x, y], i) => {
    const rep = REPAS.find((r) => r[0] === i),
      te = rep ? rep[1] : 1e9,
      cv = rep ? CRV[rep[2]] : null;
    group(
      {
        pivot: [x, y],
        flow: true,
        show: (t) => t < te + 0.4,
        anim: (t) => {
          const k = E(t, te, te + 0.4);
          return {
            x: 20 * Math.sin(t * 0.9 + i) + (cv ? (cv[0] + cv[2] * 30 - x) * k : 0),
            y:
              16 * Math.sin(t * 1.3 + i * 2) -
              50 * wob(t, tAlgues + i * 0.05, 4, 6) +
              (cv ? (cv[1] - y) * k : 0),
            s: 1 - 0.85 * k,
            r: 8 * Math.sin(t * 1.1 + i),
          };
        },
      },
      () => {
        for (const d of [-1, 1])
          P({
            jmp: 0,
            pts: strip(
              [
                [x + d * 16, y - 70],
                [x + d * 50, y - 130],
                [x + d * 34, y - 190],
              ],
              9,
              4,
            ),
            smooth: true,
            fill: "#6fa84a",
            stock: "none",
            lift: 0,
            pivot: [x + d * 16, y - 70],
            flow: true,
            anim: (t) => ({ r: 14 * Math.sin(t * 6 + i + d) }),
          });
        P({
          jmp: 0,
          pts: oval(x, y, 66, 82, 18),
          smooth: true,
          fill: "#9ccc5a",
          stock: "coton",
          lift: 4,
          over: (w, h) => frimousse(w, h, 1.5),
        });
        P({
          jmp: 0,
          pts: oval(x, y, 66, 82, 18),
          smooth: true,
          fill: CAROT,
          stock: "coton",
          lift: 0,
          flow: true,
          show: (t) => t > tFab - 0.1 + i * 0.08,
          anim: (t) => ({ a: 0.92 * E(t, tFab - 0.1 + i * 0.08, tCol + 0.3 + i * 0.05) }),
          over: (w, h) => frimousse(w, h, 1.5),
        });
      },
    );
    if (i % 2 === 0) sfx(tFab + i * 0.08, "pop", 0.16);
    if (rep) sfx(te + 0.3, "pop", 0.3);
  });
  label(640, 90, "UN COLORANT ORANGE", { tin: tCol - 0.1, tout: tMange - 0.3 });
  // le même que celui des carottes : une carte fixe à l'écran
  P({
    layer: "hud",
    pts: rect(1420, 560, 400, 300, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: 3,
    tin: tMeme - 0.1,
    tout: tDes - 0.1,
    from: [80, 60, 10],
    over: (w, h) =>
      `<circle cx="${w * 0.24}" cy="${h / 2}" r="52" fill="${CAROT}"/><text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="90" fill="${INK}">=</text><path d="M${w * 0.7} ${h * 0.3}h${w * 0.16}l${-w * 0.06} ${h * 0.34}l${-w * 0.02} ${h * 0.14}l${-w * 0.02} ${-h * 0.14}Z" fill="${CAROT}"/><path d="M${w * 0.78} ${h * 0.3}l-14 -40M${w * 0.78} ${h * 0.3}v-48M${w * 0.78} ${h * 0.3}l14 -40" stroke="#5f9a4c" stroke-width="9" stroke-linecap="round"/>`,
  });
  // les crevettes : elles arrivent et avalent les algues du matin au soir
  CRV.forEach(([x, y, d], j) => {
    const mes = REPAS.filter((r) => r[2] === j).map((r) => r[1]);
    crevette(x, y, {
      s: 1.25,
      d,
      plein: (t) => mes.reduce((a, tm) => a + 0.5 * E(t, tm + 0.3, tm + 0.7), 0),
      show: (t) => t > tCrev - 0.5,
      anim: (t) => ({
        x:
          -d * 1500 * (1 - E(t, tCrev - 0.5 + j * 0.2, tCrev + 0.4 + j * 0.2)) +
          d *
            30 *
            mes.reduce((a, tm) => a + E(t, tm, tm + 0.2) * (1 - E(t, tm + 0.3, tm + 0.6)), 0),
        y: 18 * Math.sin(t * 2 + j * 2),
        r: 4 * Math.sin(t * 1.6 + j),
      }),
    });
  });
  sfx(tCrev - 0.3, "bulles", 0.2);
  S.cam = camKeys([
    [A0 - 0.2, { x: 960, y: 700, z: 1.3 }],
    [tSales + 0.3, { x: 960, y: 720, z: 1.4 }, "lin"],
    [tAlgues + 0.2, { x: 960, y: 520, z: 1.0 }, "io"],
    [tFab - 0.3, { x: 960, y: 516, z: 1.04 }, "lin"],
    [tFab + 0.2, { x: 760, y: 440, z: 1.6 }, "io"],
    [tMeme - 0.3, { x: 790, y: 440, z: 1.66 }, "lin"],
    [tMeme + 0.2, { x: 1000, y: 520, z: 1.1 }, "io"],
    [tMange, { x: 1000, y: 516, z: 1.14 }, "lin"],
    [tMange + 0.5, { x: 1300, y: 480, z: 1.5 }, "io"],
    [tDes, { x: 1310, y: 480, z: 1.54 }, "lin"],
    [tCrev, { x: 960, y: 540, z: 1.0 }, "io"],
    [tAval - 0.3, { x: 960, y: 540, z: 1.03 }, "lin"],
    [tAval + 0.2, { x: 620, y: 560, z: 1.5 }, "io"],
    [tMatin, { x: 660, y: 580, z: 1.54 }, "lin"],
    [tSoir, { x: 1000, y: 620, z: 1.4 }, "io"],
    [C.BEC1 + 0.3, { x: 1000, y: 620, z: 1.46 }, "lin"],
  ]);
}
// ===== Décor B : le bec à l'envers dans l'eau, une passoire =====
{
  const S = set("B", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    B0 = C.BEC1,
    tPlonge = cue("c-1", "plonge"),
    tEnvers = cue("c-1", "l'envers"),
    tFiltre = cue("c-1", "filtre"),
    tRessort = cue("c-1", "ressort"),
    tRestent = cue("c-1", "restent"),
    SURF = 250;
  P({
    pts: rect(-500, -900, 2920, 1200),
    fill: "#fde6d2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-500, 2420, 40, 300, 3, 70, 300),
    fill: "#d9b3cf",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-500, SURF, 2920, 1500),
    fill: "#7ccbd0",
    stock: "coton",
    lift: 1,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(700, 500, 1100, 600, "#d8fbff", { a: 0.6 });
  P({
    pts: band(-500, 2420, 960, 1700, 5, 16, 140),
    fill: "#ecdcbc",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  // la surface de l'eau
  P({
    pts: band(-500, 2420, SURF - 14, SURF + 16, 7, 8, 60),
    fill: "#ffffff",
    alpha: 0.8,
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      x: 30 * Math.sin(t * 1.2),
      y: 6 * Math.sin(t * 2) + 14 * wob(t, tPlonge + 0.2, 5, 5),
    }),
  });
  // la tête du flamant : elle plonge, à l'envers
  const plonge = (t) => E(t, tPlonge - 0.2, tPlonge + 0.35);
  group(
    {
      pivot: [1500, -200],
      flow: true,
      anim: (t) => ({
        y:
          -440 * (1 - plonge(t)) +
          14 * Math.sin(t * 3) * (1 - plonge(t)) +
          10 * Math.sin(t * 5) * plonge(t),
        r: 3 * Math.sin(t * 2.4) * plonge(t) - 6 * wob(t, tEnvers, 4, 6),
      }),
    },
    () => {
      P({
        jmp: 0,
        pts: strip(
          [
            [1560, -500],
            [1500, 100],
            [1380, 400],
            [1220, 520],
          ],
          120,
          100,
        ),
        smooth: true,
        fill: ROSE,
        stock: "coton",
        lift: 4,
      });
      // le bec : le bout noir, la fente et son peigne
      P({
        jmp: 0,
        pts: [
          [1040, 470],
          [840, 452],
          [680, 420],
          [560, 350],
          [480, 330],
          [452, 392],
          [530, 480],
          [680, 560],
          [840, 596],
          [1040, 610],
        ],
        smooth: true,
        fill: "#fdeef0",
        stock: "sugar",
        lift: 5,
        extra: (w, h) =>
          `<path d="M0 0H${w * 0.2}L${w * 0.26} ${h}H0Z" fill="${INK}"/><path d="M${w * 0.06} ${h * 0.2}Q${w * 0.3} ${h * 0.56} ${w} ${h * 0.6}" stroke="#7a4a52" stroke-width="12" fill="none"/>` +
          Array.from({ length: 16 }, (_, k) => {
            const u = 0.3 + k * 0.042;
            return `<path d="M${w * u} ${h * (0.34 + 0.3 * u)}v${h * 0.16}" stroke="#7a4a52" stroke-width="5" opacity=".8"/>`;
          }).join(""),
      });
      P({
        jmp: 0,
        pts: oval(1150, 540, 160, 140, 22),
        smooth: true,
        fill: ROSE,
        stock: "coton",
        lift: 6,
        over: (w, h) =>
          `<circle cx="${w * 0.4}" cy="${h * 0.62}" r="26" fill="#fff"/><circle cx="${w * 0.37}" cy="${h * 0.62}" r="14" fill="${INK}"/>`,
      });
    },
  );
  sfx(tPlonge + 0.1, "plouf", 0.4);
  eclat(520, SURF, tPlonge + 0.15, { n: 10, r: 200 });
  // l'eau et les crevettes entrent par le bout du bec
  const entree = (u) => [lerp(40, 470, u), lerp(760, 380, u)];
  for (let i = 0; i < 6; i++) {
    // une petite crevette : elle entre, elle glisse le long de la fente, elle reste
    P({
      jmp: 0,
      pts: strip(
        [
          [-26, 0],
          [0, -14],
          [26, 0],
        ],
        20,
        8,
      ),
      smooth: true,
      fill: "#f6a08a",
      stock: "coton",
      lift: 3,
      flow: true,
      show: (t) => t > tPlonge + 0.5,
      anim: (t) => {
        const u = modulo((t - tPlonge) * 0.36 + i / 6, 1),
          p =
            u < 0.5
              ? entree(u / 0.5)
              : [lerp(470, 1000, (u - 0.5) / 0.5), lerp(380, 530, (u - 0.5) / 0.5)];
        return {
          x: p[0],
          y: p[1] + 10 * Math.sin(t * 6 + i),
          r: 30 * Math.sin(t * 5 + i),
          a: E(u, 0, 0.08) * (1 - E(u, 0.9, 1)),
        };
      },
    });
    // l'eau : elle entre avec les crevettes, puis elle ressort par le peigne
    P({
      jmp: 0,
      pts: gouttePts(0, 0, 18),
      smooth: true,
      fill: "#d8fbff",
      stock: "none",
      lift: 0,
      flow: true,
      show: (t) => t > tPlonge + 0.5,
      anim: (t) => {
        const u = modulo((t - tPlonge) * 0.4 + i / 6 + 0.08, 1),
          xs = 600 + (i % 3) * 120,
          p =
            u < 0.4
              ? entree(u / 0.4)
              : u < 0.6
                ? [lerp(470, xs, (u - 0.4) / 0.2), lerp(380, 470 + (i % 3) * 30, (u - 0.4) / 0.2)]
                : [xs - 40 * ((u - 0.6) / 0.4), lerp(470 + (i % 3) * 30, 900, (u - 0.6) / 0.4)];
        return {
          x: p[0],
          y: p[1],
          r: u < 0.6 ? 60 : 180,
          a: 0.9 * E(u, 0, 0.08) * (1 - E(u, 0.85, 1)),
        };
      },
    });
  }
  // les flèches : l'eau ressort
  for (let i = 0; i < 3; i++)
    P({
      jmp: 0,
      pts: arrowPts(600 + i * 120, 640 + i * 20, 150, 100, 26),
      fill: "#ffffff",
      alpha: 0.85,
      stock: "none",
      lift: 0,
      tin: tRessort - 0.15 + i * 0.08,
      snd: false,
      flow: true,
      anim: (t) => ({ y: 20 * modulo(t * 1.5 + i * 0.3, 1) }),
    });
  sfx(tRessort, "goutte", 0.3);
  sfx(tRestent, "pop", 0.3);
  label(120, 110, "IL FILTRE", { tin: tFiltre - 0.05, tout: C.PASSOIRE - 0.1 });
  S.cam = camKeys([
    [B0 - 0.2, { x: 960, y: 420, z: 1.0 }],
    [tPlonge + 0.4, { x: 960, y: 440, z: 1.05 }, "lin"],
    [tEnvers, { x: 1000, y: 520, z: 1.3 }, "io"],
    [tFiltre - 0.3, { x: 1000, y: 520, z: 1.34 }, "lin"],
    [tFiltre + 0.2, { x: 760, y: 520, z: 1.7 }, "io"],
    [tRessort, { x: 740, y: 560, z: 1.74 }, "lin"],
    [tRestent, { x: 820, y: 540, z: 1.5 }, "io"],
    [C.PLUME1 + 0.3, { x: 830, y: 540, z: 1.56 }, "lin"],
  ]);
}
// ===== Décor F : les plumes, du gris au rose (puis au blanc) =====
{
  const S = set(
    "F",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    F0 = C.PLUME1,
    tOu = cue("c-2", "où"),
    tCorps = cue("c-3", "corps"),
    tRange = cue("c-3", "range"),
    tPlumes = cue("c-3", "plumes"),
    tPoussent = cue("c-3", "poussent"),
    tApres = cue("c-3", "après"),
    tGris = cue("c-3", "gris"),
    tRose = cue("c-3", "rose"),
    tDeux = cue("c-3", "deux"),
    tTrois = cue("c-3", "trois"),
    tArrete = cue("d-1", "arrête"),
    tCrev = cue("d-1", "crevettes"),
    tPalit = cue("d-2", "pâlit"),
    tNouv = cue("d-2", "nouvelles"),
    tBlanches = cue("d-2", "blanches");
  P({
    pts: rect(-500, -700, 2920, 2500),
    fill: "#fbeadf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(900, 500, 1200, 800, "#ffffff", { a: 0.7 });
  // les pattes
  for (const dx of [-60, 70])
    P({
      pts: strip(
        [
          [880 + dx, 860],
          [876 + dx, 1500],
        ],
        36,
      ),
      fill: "#c9a4a8",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
  // le cou : gris, puis rose, puis pâle
  const cou = [
    [1240, 560],
    [1440, 330],
    [1360, 60],
    [1330, -400],
  ];
  const rosit = (t) => E(t, tGris - 0.2, tDeux),
    palit = (t) => E(t, tPalit, tBlanches + 0.4);
  P({ pts: strip(cou, 140, 100), smooth: true, fill: GRISP, stock: "coton", lift: 4, jmp: 0 });
  P({
    pts: strip(cou, 140, 100),
    smooth: true,
    fill: ROSE,
    stock: "coton",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => rosit(t) > 0.01,
    anim: (t) => ({ a: rosit(t) }),
  });
  P({
    pts: strip(cou, 140, 100),
    smooth: true,
    fill: PALE,
    stock: "coton",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => palit(t) > 0.01,
    anim: (t) => ({ a: palit(t) }),
  });
  // le corps
  P({
    pts: oval(900, 640, 440, 270, 30),
    smooth: true,
    fill: GRISP,
    stock: "coton",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: oval(900, 640, 440, 270, 30),
    smooth: true,
    fill: ROSE,
    stock: "coton",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => rosit(t) > 0.01,
    anim: (t) => ({ a: 0.9 * rosit(t) }),
  });
  P({
    pts: oval(900, 640, 440, 270, 30),
    smooth: true,
    fill: PALE,
    stock: "coton",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => palit(t) > 0.01,
    anim: (t) => ({ a: palit(t) }),
  });
  // le ventre : la réserve de colorant
  const VX = 980,
    VY = 800;
  P({
    pts: oval(VX, VY, 110, 66, 18),
    smooth: true,
    fill: "#fbf3ea",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    tout: tArrete + 0.6,
  });
  // les plumes : la grise, puis la rose qui pousse à sa place, puis la blanche
  const PL = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 6; c++) PL.push([560 + c * 112 + r * 36, 470 + r * 96]);
  const N = PL.length;
  PL.forEach(([x, y], i) => {
    const k = (i * 7) % N,
      tp = tPoussent - 0.3 + (k / N) * (tDeux - tPoussent + 0.3),
      tw = tPalit + 0.1 + (k / N) * (tBlanches - tPalit + 0.6),
      base = [x + 70, y + 28],
      mk = (fill, t0, lift) =>
        P({
          pts: plumePts(x, y, 1.15, -68),
          smooth: true,
          fill,
          stock: "coton",
          lift,
          jmp: 0,
          flow: true,
          pivot: base,
          show: t0 == null ? undefined : (t) => t > t0,
          anim: (t) => ({
            r: 3 * Math.sin(t * 1.6 + i),
            s: t0 == null ? 1 : 0.2 + 0.8 * E(t, t0, t0 + 0.5) + 0.2 * wob(t, t0 + 0.5, 5, 7),
          }),
          over: (w, h) =>
            `<path d="M${w * 0.08} ${h * 0.3}L${w * 0.94} ${h * 0.72}" stroke="#fff" stroke-opacity=".55" stroke-width="5"/>`,
        });
    mk("#a8a29c", null, 4);
    mk(i % 2 ? ROSE : ROSEF, tp, 3);
    mk("#fdf4f5", tw, 3);
    // le grain de colorant : il part du ventre et monte dans la plume
    P({
      pts: oval(0, 0, 17, 17, 10),
      smooth: true,
      fill: CAROT,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tOu - 0.6 && t < tp + 0.1,
      anim: (t) => {
        const u = E(t, tp - 0.7, tp),
          hx = VX - 70 + (i % 6) * 28,
          hy = VY - 20 + Math.floor(i / 6) * 22;
        return {
          x: lerp(hx, base[0], u),
          y: lerp(hy, base[1], u) + 5 * Math.sin(t * 5 + i) * (1 - u),
          s: E(t, tOu - 0.6 + i * 0.03, tOu - 0.4 + i * 0.03),
        };
      },
    });
    if (i % 3 === 0) sfx(tp, "pop", 0.18);
  });
  // le « ? » de Zoé
  P({
    pts: oval(1500, 760, 62, 62, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tOu - 0.2,
    tout: tCorps + 0.2,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="88" fill="${INK}">?</text>`,
  });
  // le calendrier, fixe à l'écran : un an, deux ans, trois ans
  [
    ["1 AN", tGris - 0.1, -3],
    ["2 ANS", tDeux - 0.05, 2],
    ["3 ANS", tTrois - 0.05, -2],
  ].forEach(([txt, tc, rot]) =>
    P({
      layer: "hud",
      pts: rect(1470, 70, 360, 300, 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      rot,
      tin: tc,
      tout: tArrete - 0.2,
      from: [0, -200, 14],
      over: (w, h) =>
        `<rect width="${w}" height="70" fill="#d9342b"/><circle cx="${w * 0.25}" cy="35" r="12" fill="#fbf8f0"/><circle cx="${w * 0.75}" cy="35" r="12" fill="#fbf8f0"/><text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="104" fill="${INK}">${txt}</text>`,
    }),
  );
  // plus de crevettes : l'assiette barrée, fixe à l'écran
  P({
    layer: "hud",
    pts: rect(90, 70, 360, 300, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -3,
    tin: tArrete - 0.1,
    from: [-80, -60, -10],
    over: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h * 0.62}" rx="140" ry="40" fill="#dfe6ee"/>` +
      [0, 1, 2]
        .map(
          (k) =>
            `<path d="M${w * (0.26 + k * 0.18)} ${h * 0.56}q30 -70 60 0" stroke="#f6a08a" stroke-width="22" fill="none" stroke-linecap="round"/>`,
        )
        .join(""),
  });
  interdit(270, 220, 130, { layer: "hud", tin: tCrev - 0.1 });
  S.cam = camKeys([
    [F0 - 0.2, { x: 1000, y: 760, z: 1.6 }],
    [tOu + 0.3, { x: 1000, y: 750, z: 1.7 }, "lin"],
    [tCorps + 0.3, { x: 960, y: 560, z: 1.0 }, "io"],
    [tPlumes - 0.3, { x: 960, y: 556, z: 1.04 }, "lin"],
    [tPlumes + 0.2, { x: 860, y: 580, z: 1.5 }, "io"],
    [tApres, { x: 900, y: 580, z: 1.56 }, "lin"],
    [tGris, { x: 960, y: 540, z: 1.0 }, "io"],
    [tArrete - 0.3, { x: 960, y: 536, z: 1.05 }, "lin"],
    [tArrete + 0.3, { x: 900, y: 560, z: 1.15 }, "io"],
    [tPalit, { x: 900, y: 560, z: 1.18 }, "lin"],
    [tPalit + 0.5, { x: 860, y: 580, z: 1.5 }, "io"],
    [C.ZOO1 + 0.3, { x: 900, y: 580, z: 1.56 }, "lin"],
  ]);
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor V : les oies, vues d'au-dessus. Elles volent en V : chacune se glisse dans l'air brassé par celle de devant.
//           Celle de tête se fatigue le plus : elles se relaient.
// Décor R : les cyclistes du Tour de France, qui font pareil.
{
  const S = set(
    "V",
    [
      ["far", 0.3, 2.5],
      ["mid", 0.6],
      ["world", 1],
      ["front", 1.3, 4],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.V1,
    tOies = cue("d-1", "oies"),
    tForme = cue("d-1", "forme"),
    tFatiguer = cue("d-2", "fatiguer"),
    tChaque = cue("d-2", "Chaque"),
    tGlisse = cue("d-2", "glisse"),
    tBrasse = cue("d-2", "brassé"),
    tDevant = cue("d-2", "devant"),
    tAir = cue("d-2", "air", 1),
    tPorte = cue("d-2", "porte"),
    tTete = cue("d-2", "tête"),
    tTravail = cue("d-2", "travail"),
    tRelaient = cue("d-2", "relaient"),
    FIN = COUPE.TOUR1;
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  // --- tout en bas : la campagne qui défile ---
  for (const k of [0, 1])
    P({
      layer: "far",
      pts: rect(-300, -300, 3400, 1700),
      fill: "#8fc49a",
      stock: "coton",
      lift: 0,
      rim: false,
      pad: 0,
      jmp: 0,
      res: 0.6,
      flow: true,
      anim: (t) => ({ x: 3400 * k - modulo(t * 150, 3400) }),
      extra: (w, h) => {
        let d = "";
        for (let i = 0; i < 90; i++) {
          const x = (i % 10) * 340 + rnd(i) * 60,
            y = Math.floor(i / 10) * 190 + rnd(i + 3) * 40;
          d += `<path d="M${f1(x)} ${f1(y)}l${f1(300 + rnd(i * 3) * 40)} ${f1(-20 + rnd(i * 5) * 40)}l${f1(20 - rnd(i * 7) * 40)} ${f1(170)}l${f1(-310)} ${f1(10)}Z" fill="${["#a6cf7a", "#eed074", "#7fb167", "#d9c06a", "#9fc46a"][i % 5]}" stroke="#6fa05a" stroke-width="5"/>`;
        }
        // une rivière et une route, qui continuent d'une image à l'autre
        d += `<path d="M0 ${h * 0.3}C${w * 0.25} ${h * 0.1} ${w * 0.5} ${h * 0.6} ${w * 0.75} ${h * 0.36}S${w} ${h * 0.3} ${w} ${h * 0.3}" stroke="#5fb0dc" stroke-width="40" fill="none"/><path d="M0 ${h * 0.8}C${w * 0.3} ${h * 0.9} ${w * 0.6} ${h * 0.66} ${w} ${h * 0.8}" stroke="#f1e6cf" stroke-width="14" fill="none"/>`;
        for (let i = 0; i < 14; i++)
          d += `<rect x="${f1(rnd(i * 11) * w)}" y="${f1(rnd(i * 13) * h)}" width="34" height="26" fill="#f7f0dc"/><path d="M${f1(rnd(i * 11) * w - 4)} ${f1(rnd(i * 13) * h)}l21 -16l21 16Z" fill="#d9482f"/>`;
        return d;
      },
    });
  P({
    layer: "far",
    pts: rect(-300, -300, 3400, 1700),
    fill: "#eaf6f2",
    stock: "none",
    alpha: 0.42,
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.25,
  });
  // des nuages, plus bas que les oies
  for (let i = 0; i < 5; i++)
    cloud(0, 0, 260 + (i % 3) * 80, {
      layer: "mid",
      fill: "#ffffff",
      flat: 0.4,
      seed: i * 7 + 2,
      alpha: 0.9,
      anim: (t) => ({
        x: 2500 - modulo(t * (240 + i * 30) + i * 700, 3400),
        y: 120 + ((i * 233) % 860),
      }),
    });
  // --- une oie, vue de dessus ; elle vole vers la droite ---
  // place(t) → [x, y] ; bat(t) → battements ; sueur(t) → 0..1
  const oie = (place, bat, sueur) => {
    const b = { jmp: 0, res: 2 };
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => {
          const [x, y] = place(t);
          return { x, y: y + 5 * Math.sin(t * 3 + x * 0.01), s: 0.66 };
        },
      },
      () => {
        ombreSol(-40, 90, 170, 60, { layer: "mid", a: 0.22, color: "#1c3a2a" });
        // les ailes : vues de dessus, elles raccourcissent quand elles battent
        for (const d of [-1, 1])
          P({
            ...b,
            pts: [
              [34, d * 16],
              [10, d * 150],
              [-40, d * 232],
              [-84, d * 240],
              [-70, d * 150],
              [-52, d * 20],
            ],
            smooth: true,
            fill: "#8f8474",
            stock: "sugar",
            lift: 7,
            pivot: [0, d * 14],
            flow: true,
            anim: (t) => ({
              sy: 0.62 + 0.38 * Math.abs(Math.cos(bat(t) * Math.PI)),
              r: d * 6 * Math.sin(bat(t) * Math.PI),
            }),
            extra: (w, h) =>
              Array.from(
                { length: 6 },
                (_, i) =>
                  `<path d="M${w * (0.2 + i * 0.1)} ${d > 0 ? h * 0.3 : h * 0.7}L${w * (0.1 + i * 0.1)} ${d > 0 ? h : 0}" stroke="#6a6052" stroke-width="5" opacity=".6"/>`,
              ).join(""),
          });
        // la queue, le corps, le cou, la tête et le bec
        P({
          ...b,
          pts: [
            [-70, -22],
            [-128, -34],
            [-140, 0],
            [-128, 34],
            [-70, 22],
          ],
          smooth: true,
          fill: "#f1ece0",
          stock: "sugar",
          lift: 6,
        });
        P({
          ...b,
          pts: oval(-10, 0, 84, 36, 20),
          smooth: true,
          fill: "#a09482",
          stock: "sugar",
          lift: 9,
        });
        P({
          ...b,
          pts: strip(
            [
              [60, 0],
              [150, 0],
            ],
            22,
            16,
          ),
          fill: "#8f8474",
          stock: "sugar",
          lift: 8,
        });
        P({
          ...b,
          pts: oval(160, 0, 22, 17, 12),
          smooth: true,
          fill: "#8f8474",
          stock: "sugar",
          lift: 9,
        });
        P({
          ...b,
          pts: [
            [176, -9],
            [206, 0],
            [176, 9],
          ],
          fill: "#f2812e",
          stock: "none",
          lift: 8,
        });
        for (const d of [-1, 1])
          P({
            ...b,
            pts: oval(164, d * 11, 3.5, 3.5, 8),
            smooth: true,
            fill: INK,
            stock: "none",
            lift: 0,
            rim: false,
          });
        // les gouttes de sueur de celle qui est en tête
        if (sueur)
          for (let i = 0; i < 4; i++)
            P({
              ...b,
              pts: gouttePts(0, 0, 9),
              smooth: true,
              fill: "#8fd3ff",
              stock: "none",
              lift: 2,
              pivot: [0, 0],
              flow: true,
              show: (t) => sueur(t) > 0.3,
              anim: (t) => {
                const u = modulo(t * 1.8 + i / 4, 1);
                return {
                  x: 150 - 150 * u,
                  y: (i % 2 ? 1 : -1) * (30 + 60 * u),
                  r: -90,
                  a: 1 - u,
                  s: 0.7 + 0.5 * sueur(t),
                };
              },
            });
      },
    );
  };
  // les places du V : la tête à droite, deux branches vers l'arrière
  const TX = 1240,
    TY = 540,
    DX = 236,
    DY = 160,
    slot = (rang, cote) => [TX - rang * DX, TY + cote * rang * DY],
    tRelais = tRelaient - 0.75, // le relais : celle de tête recule, la deuxième passe devant
    rel = (t) => E(t, tRelais, tRelais + 1.3),
    entree = (t) => -1500 * (1 - EASES.out(lin(t, t0 - 0.3, t0 + 1.1)));
  // la branche du haut tourne : 1 → tête, 2 → 1, 3 → 2, et l'ancienne tête va au bout (3)
  const haut = (r) => (t) => {
    const a = slot(r, -1),
      b2 = slot(r - 1, -1);
    return [lerp(a[0], b2[0], rel(t)) + entree(t), lerp(a[1], b2[1], rel(t))];
  };
  const tete = (t) => {
    const u = rel(t),
      a = slot(0, 0),
      b2 = slot(3, -1);
    // elle s'écarte vers le haut pour laisser passer les autres, puis se range au bout
    return [lerp(a[0], b2[0], u) + entree(t), lerp(a[1], b2[1], u) - 150 * Math.sin(u * Math.PI)];
  };
  const fatigue = (t) => (t < tRelais + 0.6 ? E(t, tTete - 0.4, tTravail) : 0);
  for (let r = 3; r >= 1; r--) {
    oie(
      (t) => [slot(r, 1)[0] + entree(t), slot(r, 1)[1]],
      (t) => t * 2.4 + r * 0.3,
      null,
    );
    oie(
      haut(r),
      (t) => t * (r === 1 ? 2.4 + 1.4 * rel(t) : 2.4) + r * 0.5,
      r === 1 ? (t) => (t > tRelais + 0.9 ? 0.6 : 0) : null,
    );
  }
  oie(tete, (t) => t * 3.8 - 1.2 * rel(t) * (t - tRelais), fatigue);
  // --- l'air brassé : des tourbillons qui partent du bout des ailes ---
  for (let r = 0; r < 3; r++)
    for (const c of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const [sx, sy] = slot(r, c === 1 ? 1 : -1);
        P({
          pts: strip(
            Array.from({ length: 16 }, (_, k) => {
              const a = k * 0.55,
                rr = 5 + k * 2.2;
              return [rr * Math.cos(a), rr * Math.sin(a) * 0.8];
            }),
            7,
            4,
          ),
          fill: "#ffffff",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          res: 2,
          pivot: [0, 0],
          flow: true,
          show: (t) => t > tChaque - 0.2 && t < tRelais + 0.1,
          anim: (t) => {
            const u = modulo(t * 1.3 + i / 3 + r * 0.2, 1);
            return {
              x: sx - 50 - 180 * u,
              y: sy + c * (152 - 24 * u),
              r: -c * 520 * u,
              s: 0.7 + 1.2 * u,
              a:
                Math.min(1, (t - tChaque + 0.2) * 3) *
                Math.sin(Math.min(1, u * 4) * 1.57) *
                (1 - u),
            };
          },
        });
      }
  // la lueur qui montre l'air porteur, sous l'aile de celle qui suit
  for (const c of [-1, 1])
    lueur(slot(1, c)[0] - 10, slot(1, c)[1] - c * 76, 150, 100, "#bfe3ff", {
      a: 0.7,
      mid: 0.5,
      flow: true,
      show: (t) => t > tAir - 0.5 && t < tTete - 0.2,
      anim: (t) => ({ a: bump(t, tAir - 0.5, tTete - 0.2) * (0.7 + 0.3 * Math.sin(t * 8)) }),
    });
  // le V, souligné d'un trait clair (« en forme de V »)
  for (const c of [-1, 1])
    P({
      pts: strip(
        [
          slot(0, 0).map((v, i) => v + (i ? 0 : 120)),
          [slot(3, c)[0] - 160, slot(3, c)[1] + c * 90],
        ],
        16,
      ),
      fill: "#fff6c8",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tForme + 0.1 && t < tFatiguer,
      anim: (t) => ({ a: 0.8 * bump(t, tForme + 0.1, tFatiguer) }),
    });
  label(110, 70, "l'air brassé par celle de devant", { tin: tBrasse - 0.4, tout: tAir - 0.4 });
  label(110, 70, "celle de tête se fatigue le plus", { tin: tTete - 0.2, tout: tRelais - 0.1 });
  label(110, 70, "elles se relaient", { tin: tRelais + 0.25, tout: FIN - 0.25 });
  sfx(t0 + 0.2, "vent", 0.4);
  sfx(tChaque, "souffle", 0.3);
  sfx(tRelais, "whoosh", 0.35);
  S.cam = camKeys([
    [t0 - 0.2, { x: 900, y: 540, z: 1.0 }],
    [tForme + 0.6, { x: 900, y: 540, z: 0.96 }, "lin"],
    [tChaque, { x: 960, y: 540, z: 1.0 }, "io"],
    [tGlisse + 0.3, { x: 1100, y: 440, z: 1.9 }, "io"],
    [tAir, { x: 1080, y: 430, z: 2.0 }, "lin"],
    [tTete, { x: 1110, y: 450, z: 1.9 }, "lin"],
    [tTete + 0.6, { x: 1260, y: 540, z: 2.2 }, "io"],
    [tRelais - 0.2, { x: 1270, y: 540, z: 2.3 }, "lin"],
    [tRelais + 0.6, { x: 940, y: 500, z: 1.0 }, "io"],
    [FIN + 0.2, { x: 960, y: 500, z: 1.05 }, "lin"],
  ]);
  S.ones = (t) => t < t0 + 1.2 || (t > tRelais - 0.2 && t < tRelais + 1.5);
}
{
  // --- Décor R : le Tour de France ---
  const S = set(
    "R",
    [
      ["sky", 0.05],
      ["far", 0.25],
      ["mid", 0.55],
      ["world", 1],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.TOUR1,
    tCycl = cue("d-3", "cyclistes"),
    tFrance = cue("d-3", "France"),
    FIN = COUPE.GLO1;
  const GY = 860,
    av = (t) => 520 * (t - t0); // la route défile
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1500),
    fill: "#8fd3ff",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f95dc"/><stop offset=".6" stop-color="#a6d8f6"/><stop offset="1" stop-color="#eaf6ee"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielR)"/>`,
  });
  lueur(500, 220, 420, 420, "#fff6c8", { layer: "sky", a: 0.8, mid: 0.38 });
  P({
    layer: "sky",
    pts: oval(500, 220, 64, 64, 30),
    smooth: true,
    fill: "#ffe14d",
    stock: "none",
    lift: 2,
    jmp: 0,
  });
  // les montagnes, les champs de tournesols : ils défilent
  for (const k of [0, 1]) {
    const pts = [[-200, 1300]];
    for (let x = -200; x <= 3200; x += 170)
      pts.push([x, 560 - 190 * Math.abs(Math.sin(x / 470 + 0.6)) - 60 * Math.sin(x / 170)]);
    pts.push([3200, 1300]);
    P({
      layer: "far",
      pts,
      fill: "#8a9fc0",
      stock: "coton",
      lift: 2,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 3400 * k - modulo(av(t) * 0.25, 3400) }),
      extra: (w, h) =>
        Array.from(
          { length: 8 },
          (_, i) =>
            `<path d="M${w * (0.07 + i * 0.125)} ${h * 0.02}l-60 110l50 -30l30 40l40 -50l50 30Z" fill="#ffffff" opacity=".9"/>`,
        ).join(""),
    });
    P({
      layer: "mid",
      pts: rect(-230, 700, 3460, 600),
      fill: "#f2c13a",
      stock: "coton",
      lift: 3,
      rim: false,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 3400 * k - modulo(av(t) * 0.55, 3400) }),
      extra: (w, h) =>
        Array.from(
          { length: 150 },
          (_, i) =>
            `<circle cx="${f1(rnd(i * 3) * w)}" cy="${f1(20 + rnd(i * 7) * 150)}" r="${f1(10 + rnd(i) * 8)}" fill="#f7d84a" stroke="#c9921c" stroke-width="5"/><circle cx="${f1(rnd(i * 3) * w)}" cy="${f1(20 + rnd(i * 7) * 150)}" r="4" fill="#6a4a30"/>`,
        ).join("") + `<rect x="0" y="0" width="${w}" height="14" fill="#6fa04a"/>`,
    });
    // la route et ses pointillés
    P({
      pts: rect(-230, GY - 20, 3460, 400),
      fill: "#6d7078",
      stock: "roche",
      lift: 4,
      rim: false,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 3400 * k - modulo(av(t), 3400) }),
      extra: (w, h) =>
        `<rect x="0" y="0" width="${w}" height="12" fill="#f7f0dc"/><path d="M0 ${h * 0.4}H${w}" stroke="#f7f0dc" stroke-width="12" stroke-dasharray="100 70"/>`,
    });
  }
  // les spectateurs : des fanions au bord de la route
  for (let i = 0; i < 9; i++)
    P({
      pts: [
        [0, 0],
        [70, 22],
        [0, 44],
      ],
      fill: ["#d9342b", "#f7f0dc", "#2f5bd3", "#f2c13a"][i % 4],
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [0, 22],
      flow: true,
      anim: (t) => ({
        x: 2300 - modulo(av(t) * 0.8 + i * 300, 2700),
        y: GY - 120 - (i % 2) * 30,
        r: 8 * Math.sin(t * 9 + i),
      }),
    });
  // quatre cyclistes en file : celui de devant prend le vent
  const coureur = (i, col) => {
    const x = 1480 - i * 390,
      s = 0.62,
      b = { jmp: 0 },
      ped = (t) => (av(t) / (112 * s)) * 57.3 * 0.6 + i * 50;
    group(
      {
        pivot: [x, GY],
        flow: true,
        anim: (t) => ({
          x: -1500 * (1 - EASES.out(lin(t, t0 - 0.2, t0 + 0.7))) + 8 * Math.sin(t * 2 + i),
          y: 0,
        }),
      },
      () => {
        ombreSol(x, GY + 6, 190, 18, { a: 0.4, color: "#1c1d22" });
        velo(x, GY, {
          s,
          fill: col,
          anim: () => ({ sx: -1 }),
          tourne: (t) => (av(t) / (112 * s)) * 57.3,
        });
        // la jambe qui pédale, le corps penché, les bras, la tête et le casque
        P({
          ...b,
          pts: strip(
            [
              [x - 36 * s, GY - 250 * s],
              [x + 10 * s, GY - 110 * s],
            ],
            26 * s,
            18 * s,
          ),
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 7,
          pivot: [x - 36 * s, GY - 250 * s],
          flow: true,
          anim: (t) => ({
            r: 22 * Math.sin((ped(t) * Math.PI) / 180),
            sy: 1 - 0.14 * Math.cos((ped(t) * Math.PI) / 180),
          }),
        });
        P({
          ...b,
          pts: [
            [x - 70 * s, GY - 250 * s],
            [x - 40 * s, GY - 300 * s],
            [x + 110 * s, GY - 380 * s],
            [x + 150 * s, GY - 340 * s],
            [x + 20 * s, GY - 236 * s],
          ],
          smooth: true,
          fill: col,
          stock: "sugar",
          lift: 9,
        });
        P({
          ...b,
          pts: strip(
            [
              [x + 120 * s, GY - 350 * s],
              [x + 180 * s, GY - 262 * s],
            ],
            20 * s,
            16 * s,
          ),
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 8,
        });
        P({
          ...b,
          pts: oval(x + 164 * s, GY - 400 * s, 38 * s, 36 * s, 16),
          smooth: true,
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 10,
        });
        P({
          ...b,
          pts: [
            [x + 122 * s, GY - 406 * s],
            [x + 140 * s, GY - 446 * s],
            [x + 190 * s, GY - 446 * s],
            [x + 206 * s, GY - 410 * s],
          ],
          smooth: true,
          fill: "#2a2c33",
          stock: "sugar",
          lift: 11,
        });
        P({
          ...b,
          pts: oval(x + 180 * s, GY - 398 * s, 4 * s, 4 * s, 8),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          rim: false,
        });
      },
    );
  };
  ["#f2c13a", "#3a9d6e", "#d9342b", "#2f5bd3"].forEach((c, i) => coureur(i, c));
  // le vent, qui frappe le premier
  for (let i = 0; i < 9; i++)
    P({
      pts: [
        [0, -3],
        [110, -1.5],
        [118, 0],
        [110, 1.5],
        [0, 3],
      ],
      fill: "#ffffff",
      stock: "none",
      alpha: 0.85,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const u = modulo(t * 2.2 + i / 9, 1);
        return {
          x: 2100 - 640 * u,
          y: GY - 420 + i * 44 - (u > 0.7 ? (u - 0.7) * 160 * (i < 5 ? 1 : -0.6) : 0),
          a: Math.sin(u * Math.PI),
        };
      },
    });
  label(110, 70, "comme les cyclistes !", { tin: tCycl - 0.1, tout: FIN - 0.25 });
  sfx(t0 + 0.1, "vent", 0.4);
  S.cam = camKeys([
    [t0 - 0.2, { x: 860, y: 640, z: 1.3 }],
    [tFrance, { x: 940, y: 630, z: 1.18 }, "out"],
    [FIN + 0.2, { x: 1000, y: 620, z: 1.24 }, "lin"],
  ]);
  S.ones = (t) => true;
}

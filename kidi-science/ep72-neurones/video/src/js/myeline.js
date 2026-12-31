/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor M : la gaine de myéline. En haut, un fil nu (lent) ; au milieu, un gros fil qu'on emballe de manchons de graisse.
//       Le signal saute d'un trou à l'autre… et les manchons deviennent des moutons : saute-mouton ! =====
{
  const S = set(
    "M",
    [
      ["sky", 0.08],
      ["far", 0.35, 2.5],
      ["world", 1],
      ["front", 1.3, 4],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const M0 = COUPE.MYELINE,
    M1 = COUPE.CHOC,
    tEmballes = cue("c-4", "emballés"),
    tGraisse = cue("c-4", "graisse"),
    tMyeline = cue("c-4", "myéline"),
    tTrou = cue("c-4", "trou"),
    tSignal = cue("c-4", "signal"),
    tSaute = cue("c-4", "saute"),
    tMouton = cue("c-4", "mouton"),
    tJouent = cue("c-5", "jouent"),
    tMouton2 = cue("c-5", "mouton"),
    AY = 660, // le gros fil
    BY = 250, // le fil nu, en haut
    X0 = 260,
    LM = 330, // la longueur d'un manchon
    TROU = 64,
    NM = 11,
    mx = (k) => X0 + k * (LM + TROU), // le début du manchon k
    noeud = (k) => mx(k) - TROU / 2; // le milieu du trou qui précède le manchon k
  fondCorps(-600, 5200, { n: 12, m: 40 });
  // ---------- le fil nu, en haut : son signal avance à petits pas ----------
  P({
    pts: rect(-700, BY - 22, 6000, 44, 2, 1),
    fill: NEUR,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.8,
    over: (w, h) =>
      Array.from(
        { length: Math.floor(w / 46) },
        (_, k) =>
          `<rect x="${f1(20 + k * 46)}" y="${h * 0.3}" width="12" height="${h * 0.4}" rx="5" fill="${NEUR3}" opacity=".45"/>`,
      ).join(""),
  });
  const lentX = (t) => 240 + 95 * (t - M0);
  etincelle((t) => [lentX(t), BY - 40 + 5 * Math.sin(t * 6), 1], { r: 26, yeux: true });
  // ---------- le gros fil ----------
  P({
    pts: rect(-700, AY - 34, 6000, 68, 2, 1),
    fill: NEUR,
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.8,
    over: (w, h) =>
      Array.from(
        { length: Math.floor(w / 46) },
        (_, k) =>
          `<rect x="${f1(20 + k * 46)}" y="${h * 0.32}" width="12" height="${h * 0.36}" rx="5" fill="${NEUR3}" opacity=".45"/>`,
      ).join(""),
  });
  // ---------- les manchons de myéline : ils s'enroulent l'un après l'autre ; plus tard, ils deviennent des moutons ----------
  const tWrap = (k) => tEmballes - 0.1 + k * 0.17,
    tTete = (k) => tMouton + 0.25 + k * 0.07; // les têtes et les pattes de mouton sortent
  // le passage de l'étincelle au-dessus d'un manchon l'écrase un peu
  const SAUTS = [
      [tSaute - 0.1, 0.33], // le signal saute de trou en trou
      [tJouent - 0.15, 0.34], // saute-mouton !
    ],
    NH = 8; // le nombre de sauts d'un passage
  const pos = (run, t) => {
    const [t0, dt] = SAUTS[run],
      k = (t - t0) / dt;
    if (k < 0 || k > NH) return null;
    const i = Math.floor(k),
      u = k - i;
    return [lerp(noeud(i), noeud(i + 1), u), AY - 150 - 150 * Math.sin(Math.PI * u), i, u];
  };
  const ecrase = (k, t) => {
    let m = 0;
    for (let r = 0; r < SAUTS.length; r++) {
      const [t0, dt] = SAUTS[r],
        tk = t0 + (k + 1) * dt; // l'instant où l'étincelle retombe juste après le manchon k
      m = Math.max(m, Math.max(0, wob(t, tk, 4, 9)));
    }
    return m;
  };
  for (let k = 0; k < NM; k++) {
    const x = mx(k),
      cx = x + LM / 2;
    group(
      {
        pivot: [cx, AY + 70],
        flow: true,
        show: (t) => t > tWrap(k),
        anim: (t) => ({
          sy:
            kf(t, [
              [tWrap(k), 0.1],
              [tWrap(k) + 0.16, 1.14, "out"],
              [tWrap(k) + 0.3, 1, "io"],
            ]) *
            (1 - 0.1 * ecrase(k, t)),
          sx: 1 + 0.04 * ecrase(k, t),
          y: -16 * Math.max(0, wob(t, tTete(k), 3, 6)),
        }),
      },
      () => {
        // les pattes (elles sortent quand le manchon devient mouton)
        for (const dx of [-110, -70, 70, 110])
          P({
            pts: rrect(cx + dx - 11, AY + 60, 22, 76, 9, 2),
            fill: "#4a4038",
            stock: "sugar",
            lift: 3,
            jmp: 0,
            pivot: [cx + dx, AY + 60],
            flow: true,
            show: (t) => t > tTete(k),
            anim: (t) => ({
              sy: kf(t, [
                [tTete(k), 0.05],
                [tTete(k) + 0.2, 1.1, "out"],
                [tTete(k) + 0.32, 1, "io"],
              ]),
            }),
          });
        // le manchon : un gros rouleau couleur beurre
        P({
          pts: rrect(x, AY - 92, LM, 184, 80, 6),
          fill: MYEL,
          stock: "coton",
          lift: 6,
          jmp: 0,
          extra: (w, h) =>
            // les tours du rouleau
            Array.from(
              { length: 6 },
              (_, i) =>
                `<path d="M${f1(w * (0.12 + i * 0.15))} ${h * 0.06}q${-w * 0.05} ${h * 0.44} 0 ${h * 0.88}" stroke="#e6cf8a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`,
            ).join("") +
            `<ellipse cx="${w * 0.5}" cy="${h * 0.2}" rx="${w * 0.36}" ry="${h * 0.07}" fill="#fff" opacity=".5"/>`,
        });
        // la tête du mouton, sa queue
        group(
          {
            pivot: [x + LM - 30, AY - 40],
            flow: true,
            show: (t) => t > tTete(k),
            anim: (t) => ({
              s: kf(t, [
                [tTete(k), 0.1],
                [tTete(k) + 0.2, 1.15, "out"],
                [tTete(k) + 0.32, 1, "io"],
              ]),
              r: 6 * Math.sin(t * 3 + k) - 10 * ecrase(k, t),
            }),
          },
          () => {
            for (const d of [-1, 1])
              P({
                pts: oval(x + LM + 10 + d * 50, AY - 78, 30, 14, 10),
                smooth: true,
                fill: "#4a4038",
                stock: "sugar",
                lift: 6,
                jmp: 0,
                rot: d * 24,
              });
            P({
              pts: oval(x + LM + 10, AY - 40, 50, 60, 16),
              smooth: true,
              fill: "#4a4038",
              stock: "sugar",
              lift: 7,
              jmp: 0,
              over: (w, h) =>
                `<circle cx="${w * 0.32}" cy="${h * 0.4}" r="9" fill="#fff"/><circle cx="${w * 0.68}" cy="${h * 0.4}" r="9" fill="#fff"/><circle cx="${w * 0.34}" cy="${h * 0.42}" r="4.5" fill="${INK}"/><circle cx="${w * 0.7}" cy="${h * 0.42}" r="4.5" fill="${INK}"/><path d="M${w * 0.4} ${h * 0.72}q${w * 0.1} ${h * 0.08} ${w * 0.2} 0" stroke="#f2a9b8" stroke-width="5" fill="none" stroke-linecap="round"/>`,
            });
            // la houppette de laine
            P({
              pts: blob(x + LM + 10, AY - 96, 34, 22, 10, k + 3, 0.2),
              smooth: true,
              fill: "#fffaf0",
              stock: "coton",
              lift: 8,
              jmp: 0,
            });
          },
        );
        P({
          pts: oval(x + 6, AY - 20, 26, 24, 10),
          smooth: true,
          fill: "#fffaf0",
          stock: "coton",
          lift: 5,
          jmp: 0,
          show: (t) => t > tTete(k),
        });
      },
    );
    if (k < 8) sfx(tWrap(k), k % 2 ? "tic" : "pop", 0.22);
  }
  sfx(tMouton + 0.3, "pop", 0.3);
  // ---------- les petites flèches qui montrent les trous ----------
  for (let k = 2; k < 5; k++)
    P({
      pts: arrowPts(noeud(k), AY - 250, 120, 90, 30),
      fill: JAUNE,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      tin: tTrou - 0.25 + (k - 2) * 0.12,
      tout: tSignal - 0.1,
      from: [0, -80, 0],
      to: [0, -80, 0],
      snd: k === 2 ? "pop" : false,
      flow: true,
      anim: (t) => ({ y: 16 * Math.abs(Math.sin(t * 6 + k)) }),
    });
  // ---------- l'étincelle qui saute de trou en trou (deux passages) ----------
  for (let r = 0; r < 2; r++) {
    etincelle(
      (t) => {
        const p = pos(r, t);
        return p ? [p[0], p[1], 1] : null;
      },
      { r: 38, yeux: true },
    );
    for (let i = 0; i <= NH; i++)
      sfx(SAUTS[r][0] + i * SAUTS[r][1], r ? "boing" : "tic", r ? 0.16 : 0.24);
  }
  // un éclat à chaque trou où elle rebondit
  for (let k = 0; k <= NM; k++)
    lueur(noeud(k), AY, 120, 120, "#fff09a", {
      a: 0.9,
      flow: true,
      show: (t) => SAUTS.some(([t0, dt]) => t > t0 + k * dt - 0.04 && t < t0 + k * dt + 0.22),
      anim: (t) => ({ s: 0.6 + 0.6 * Math.abs(Math.sin(t * 20)) }),
    });
  sfx(tMouton2 - 0.3, "bee", 0.3);
  label(1180, 130, "la myéline", { tin: tMyeline - 0.15, tout: tTrou - 0.4 });
  // ---------- la caméra ----------
  const keys = camKeys([
    [M0 - 0.3, { x: 900, y: 470, z: 1.0 }],
    [tEmballes, { x: 960, y: 480, z: 1.02 }, "lin"],
    [tMyeline + 0.6, { x: 1700, y: 540, z: 0.92 }, "io"],
    [tTrou - 0.3, { x: 1760, y: 540, z: 0.94 }, "lin"],
    [tTrou + 0.3, { x: noeud(3), y: AY - 60, z: 1.9 }, "io"],
    [tSignal - 0.1, { x: noeud(3) + 30, y: AY - 60, z: 2.0 }, "lin"],
    [tSaute - 0.1, { x: noeud(0) + 280, y: 500, z: 1.05 }, "io"],
    [SAUTS[0][0] + NH * SAUTS[0][1], { x: noeud(NH) + 280, y: 500, z: 1.05 }, "lin"],
    [tJouent - 0.32, { x: noeud(NH) + 340, y: 500, z: 1.1 }, "lin"],
    [tJouent - 0.3, { x: noeud(0) + 220, y: 560, z: 1.3 }, "hold"],
    [M1 + 0.3, { x: noeud(NH) + 220, y: 560, z: 1.3 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = keys(t);
    // pendant les sauts, la caméra suit l'étincelle
    for (let r = 0; r < 2; r++) {
      const p = pos(r, t);
      if (p) return { x: p[0] + (r ? 220 : 280), y: c.y, z: c.z };
    }
    return c;
  };
  S.ones = (t) => t > tSaute - 0.2;
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le bureau, vu de dessus, et la tablette. L'expérience de l'accroche : avec le doigt ça marche, avec le gant
//           ça ne marche plus, avec une saucisse… ça marche ! Et la fin : Zoé range sa saucisse.
const PEAU = "#f2c9a0",
  ROSE = "#e58f86",
  LAINE = "#d9482f",
  ELEC = "#ffd84a";
// un doigt qui pointe vers le haut ; (x, y) = le bout du doigt. o : anim, show, ongle (faux : vu de profil), layer
function doigt(x, y, o = {}) {
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      pts: rrect(x - 70, y - 16, 140, 1000, 70),
      fill: o.fill || PEAU,
      stock: "sugar",
      lift: o.lift ?? 12,
      jmp: 0,
      res: 1,
    });
    if (o.ongle !== false)
      P({
        layer: o.layer,
        pts: rrect(x - 44, y - 2, 88, 96, 40),
        fill: "#fbe3d0",
        stock: "sugar",
        lift: 1,
        jmp: 0,
      });
    P({ layer: o.layer, pts: rect(x - 50, y + 230, 100, 8), fill: "#e0a878", lift: 0, jmp: 0 });
  });
}
// une moufle en laine ; (x, y) = le bout
function gant(x, y, o = {}) {
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      pts: oval(x + 122, y + 250, 52, 110, 16),
      smooth: true,
      fill: "#c23a24",
      stock: "sugar",
      lift: 10,
      jmp: 0,
      rot: -24,
      pivot: [x + 100, y + 330],
    });
    P({
      layer: o.layer,
      pts: rrect(x - 110, y - 16, 220, 1000, 104),
      fill: LAINE,
      stock: "sugar",
      lift: 12,
      jmp: 0,
      res: 1,
      extra: (w, h) =>
        Array.from(
          { length: 16 },
          (_, k) =>
            `<path d="M10 ${40 + k * 34}q${w / 4} 16 ${w / 2 - 10} 0t${w / 2 - 10} 0" stroke="#b8301c" stroke-width="5" fill="none" opacity=".7"/>`,
        ).join(""),
    });
    P({
      layer: o.layer,
      pts: rrect(x - 124, y + 470, 248, 90, 20),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      extra: (w, h) =>
        Array.from(
          { length: 9 },
          (_, k) => `<path d="M${14 + k * 28} 8v${h - 16}" stroke="#d9cdb8" stroke-width="6"/>`,
        ).join(""),
    });
  });
}
// une saucisse ; (x, y) = le bout
function saucisse(x, y, o = {}) {
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      pts: rrect(x - 62, y - 14, 124, o.long ?? 640, 62),
      fill: ROSE,
      stock: "sugar",
      lift: 12,
      jmp: 0,
      res: 1,
      over: (w, h) =>
        `<path d="M${w * 0.26} ${h * 0.08}v${h * 0.7}" stroke="#f6b8b0" stroke-width="16" stroke-linecap="round"/>` +
        [0.2, 0.42, 0.64]
          .map((k) => `<circle cx="${w * 0.66}" cy="${h * k}" r="6" fill="#c9605c" opacity=".6"/>`)
          .join(""),
    });
    P({
      layer: o.layer,
      pts: [
        [x - 16, y - 12],
        [x - 30, y - 44],
        [x + 30, y - 44],
        [x + 16, y - 12],
      ],
      fill: "#c9605c",
      stock: "sugar",
      lift: 1,
      jmp: 0,
    });
  });
}
// des ronds qui partent d'un point : l'écran a « senti » le toucher
function ronds(x, y, t0, o = {}) {
  [0, 1, 2].forEach((k) =>
    P({
      layer: o.layer,
      into: o.into,
      pts: oval(x, y, 60, 60, 24),
      smooth: true,
      fill: "none",
      lift: 0,
      jmp: 0,
      pad: 12,
      free: `<circle cx="${x}" cy="${y}" r="56" fill="none" stroke="${o.fill || "#2f6fd0"}" stroke-width="9"/>`,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 + k * 0.16 && t < t0 + 1.0 + k * 0.16,
      anim: (t) => {
        const u = lin(t, t0 + k * 0.16, t0 + 1.0 + k * 0.16);
        return { s: 0.3 + (o.grand ?? 2) * u, a: 1 - u };
      },
    }),
  );
}
// la tablette posée sur le bureau : renvoie la boîte de son écran
function tablette(cx, cy, w, h, o = {}) {
  P({
    pts: rrect(cx - w / 2 - 50, cy - h / 2 - 50, w + 100, h + 100, 50),
    fill: "#2a2f3a",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    res: 1,
  });
  const cb = clipbox(cx - w / 2, cy - h / 2, w, h, "world", false);
  P({
    into: cb,
    pts: rect(cx - w / 2, cy - h / 2, w, h),
    fill: o.fill || "#fdf6e3",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  return cb;
}
{
  const S = set("A", [
    ["board", 1],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const tDoigt = cue("a-1", "doigt"),
    tMarche1 = cue("a-1", "marche"),
    tGant = cue("a-1", "gant"),
    tNe = cue("a-1", "ne"),
    tPlus = cue("a-1", "plus"),
    tSaucisse = cue("a-1", "saucisse"),
    tMarche2 = cue("a-1", "marche", 2),
    tDis = cue("a-1", "Dis"),
    tComment = cue("a-1", "comment"),
    tPose = cue("a-1", "pose"),
    G0 = T("g"),
    B0 = T("b"),
    tVitre = cue("b-1", "vitre"),
    Z0 = T("z"),
    tFort = cue("z-1", "fort"),
    tRanger = cue("z-1", "ranger"),
    tToi = cue("z-1", "toi"),
    tQuoi = cue("z-1", "quoi"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const CX = 960,
    CY = 520,
    W = 1100,
    H = 680;
  const P1 = [800, 470],
    PG = [1130, 590],
    PS = [1010, 360],
    P4 = [900, 560];
  // les instants où ça touche l'écran
  const t1 = tMarche1 - 0.35,
    tg = tNe - 0.6,
    ts = tMarche2 - 0.35,
    t4 = tPose - 0.1;
  sfx(t1, "tic", 0.5);
  sfx(t1 + 0.08, "chime", 0.4);
  [0, 0.4, 0.8].forEach((d) => sfx(tg + d, "tic", 0.4));
  sfx(tPlus + 0.1, "pop-gros", 0.3);
  sfx(ts, "tic", 0.5);
  sfx(ts + 0.08, "chime", 0.45);
  sfx(t4, "tic", 0.5);
  sfx(tRanger + 0.5, "porte", 0.35);
  sfx(tQuoi, "chime", 0.4);
  S.cam = camKeys([
    [0, { x: 960, y: 560, z: 1.05 }],
    [tDoigt - 0.2, { x: 950, y: 556, z: 1.1 }, "lin"],
    [t1, { x: 850, y: 500, z: 1.5 }],
    [tGant - 0.6, { x: 856, y: 500, z: 1.56 }, "lin"],
    [tg, { x: 1080, y: 590, z: 1.5 }],
    [tPlus + 0.2, { x: 1086, y: 592, z: 1.58 }, "lin"],
    [ts - 0.3, { x: 1000, y: 430, z: 1.45 }],
    [tDis - 0.1, { x: 1004, y: 428, z: 1.54 }, "lin"],
    [tDis + 0.7, { x: 960, y: 560, z: 1.0 }],
    [tPose, { x: 940, y: 560, z: 1.2 }, "lin"],
    [G0, { x: 930, y: 560, z: 1.3 }, "lin"],
    // b-1 : « plongeons dans la vitre ! »
    [B0, { x: 960, y: 540, z: 1.1 }, "hold"],
    [tVitre + 0.4, { x: 960, y: 520, z: 3.2 }, "in"],
    // z : on range la saucisse
    [Z0, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tFort, { x: 960, y: 556, z: 1.06 }, "lin"],
    [tRanger, { x: 1200, y: 620, z: 1.3 }],
    [tToi - 0.2, { x: 1210, y: 624, z: 1.36 }, "lin"],
    [tToi + 0.5, { x: 960, y: 540, z: 1.1 }],
    [END, { x: 960, y: 534, z: 1.18 }, "lin"],
  ]);
  // --- le bureau ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#b3572c",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(60, 120, 250, 330, 3, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 3,
    jmp: 0,
    rot: -8,
    over: (w, h) =>
      Array.from(
        { length: 6 },
        (_, k) =>
          `<path d="M30 ${50 + k * 44}h${w - 60 - (k % 3) * 40}" stroke="#bfc6d0" stroke-width="7" stroke-linecap="round"/>`,
      ).join(""),
  });
  [
    ["#d9486e", 1740, 200, 20],
    ["#3a9d6e", 1790, 230, 32],
    ["#f2b134", 1700, 250, 8],
  ].forEach(([c, x, y, r]) =>
    P({
      layer: "board",
      pts: rrect(x, y, 40, 300, 16),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      rot: r,
    }),
  );
  // la boîte à goûter (pour ranger la saucisse à la fin)
  P({ pts: rrect(1560, 700, 340, 300, 40), fill: "#3f8f8a", stock: "sugar", lift: 5, jmp: 0 });
  P({ pts: rrect(1590, 730, 280, 240, 26), fill: "#2f6a66", stock: "sugar", lift: 0, jmp: 0 });
  // --- la tablette et son dessin ---
  const cb = tablette(CX, CY, W, H);
  P({
    into: cb,
    pts: rect(CX - W / 2, CY - H / 2, W, H),
    fill: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    free:
      `<circle cx="${CX - 400}" cy="${CY - 220}" r="60" fill="#ffd84a"/>` +
      Array.from(
        { length: 8 },
        (_, k) =>
          `<path d="M${CX - 400 + 80 * Math.cos((k * TAU) / 8)} ${CY - 220 + 80 * Math.sin((k * TAU) / 8)}l${22 * Math.cos((k * TAU) / 8)} ${22 * Math.sin((k * TAU) / 8)}" stroke="#f2b134" stroke-width="10" stroke-linecap="round"/>`,
      ).join("") +
      `<path d="M${CX - 550} ${CY + 250}q200 -90 400 -20t420 -40t280 30" stroke="#6aa84a" stroke-width="16" fill="none" stroke-linecap="round"/>` +
      `<path d="M${CX + 300} ${CY + 200}v-130l80 -70l80 70v130z" fill="none" stroke="#d9486e" stroke-width="12" stroke-linejoin="round"/>`,
  });
  // les tampons « étoile » : là où l'écran a senti qu'on le touchait
  [
    [P1, t1, "#2f6fd0"],
    [PS, ts, "#d9486e"],
    [P4, t4, "#3a9d6e"],
  ].forEach(([p, tt, c], k) => {
    P({
      into: cb,
      pts: starPts(p[0], p[1], 64, 28, 5, -0.3),
      fill: c,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: p,
      flow: true,
      show: (t) => t > tt && t < Z0 - 1,
      anim: (t) => ({
        s: EASES.back(lin(t, tt, tt + 0.25)),
        r: 20 * Math.max(0, wob(t, tt, 3, 5)),
      }),
    });
    ronds(p[0], p[1], tt, { into: cb, fill: c });
  });
  // le gant : il tapote trois fois… rien
  verdict(PG[0] + 190, PG[1] - 150, false, {
    r: 64,
    tin: tPlus - 0.1,
    tout: tSaucisse - 0.7,
    jmp: 0,
  });
  // --- les trois « outils » : le doigt, le gant, la saucisse ---
  const arrive = (t, a, b, c) => EASES.out(lin(t, a, b)) * (1 - EASES.in(lin(t, c, c + 0.5)));
  doigt(P1[0], P1[1], {
    show: (t) => t < tGant,
    anim: (t) => ({ y: 760 * (1 - arrive(t, tDoigt - 0.7, t1, t1 + 0.7)), r: -8 }),
  });
  gant(PG[0], PG[1], {
    show: (t) => t > tGant - 1 && t < tSaucisse,
    anim: (t) => ({
      y:
        760 * (1 - arrive(t, tGant - 0.8, tg, tPlus + 0.4)) +
        (t > tg && t < tPlus ? 60 * Math.abs(Math.sin((t - tg) * 7.85)) : 0),
      r: 10,
    }),
  });
  saucisse(PS[0], PS[1], {
    show: (t) => t > tSaucisse - 1.2 && t < tDis + 1.2,
    anim: (t) => ({
      y: 900 * (1 - arrive(t, tSaucisse - 0.9, ts, tDis + 0.2)),
      r: -6 + 4 * Math.sin(t * 6),
    }),
  });
  doigt(P4[0], P4[1], {
    show: (t) => t > tComment - 0.5 && t < G0 + 0.5,
    anim: (t) => ({ y: 760 * (1 - EASES.out(lin(t, tComment - 0.4, t4))), r: -8 }),
  });
  doigt(CX, CY + 60, {
    show: (t) => t > B0 - 0.3 && t < Z0 - 1,
    anim: (t) => ({ y: 760 * (1 - EASES.out(lin(t, B0, B0 + 0.4))), r: 0 }),
  });
  letters("?", 1500, 150, {
    size: 150,
    tin: tPose + 0.2,
    tout: G0 + 0.2,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // --- z : la saucisse posée sur le bureau, que Zoé range dans sa boîte ---
  const range = (t) => EASES.io(lin(t, tRanger - 0.1, tRanger + 0.7));
  saucisse(0, 0, {
    long: 250,
    show: (t) => t > Z0 - 1,
    anim: (t) => ({
      x: lerp(1640, 1730, range(t)),
      y: lerp(470, 760, range(t)) - 120 * Math.sin(range(t) * Math.PI),
      r: lerp(80, 8, range(t)) + 3 * Math.sin(t * 3),
    }),
  });
  // le couvercle de la boîte
  P({
    pts: rrect(1560, 700, 340, 300, 40),
    fill: "#58b0a8",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    show: (t) => t > tRanger + 0.5,
    anim: (t) => ({ x: 420 * (1 - EASES.back(lin(t, tRanger + 0.5, tRanger + 0.9))) }),
    over: (w, h) =>
      `<rect x="${w * 0.36}" y="${h * 0.44}" width="${w * 0.28}" height="${h * 0.12}" rx="14" fill="#2f6a66"/>`,
  });
  // sur l'écran : de gros points d'interrogation
  ["#2f6fd0", "#d9486e", "#3a9d6e"].forEach((c, k) =>
    P({
      into: cb,
      pts: rect(CX - 330 + k * 250, CY - 150, 160, 300),
      fill: "none",
      lift: 0,
      pad: 0,
      jmp: 0,
      flow: true,
      pivot: [CX - 250 + k * 250, CY],
      show: (t) => t > tToi - 0.2 + k * 0.15,
      anim: (t) => ({
        s: EASES.back(lin(t, tToi - 0.2 + k * 0.15, tToi + 0.15 + k * 0.15)),
        r: 8 * Math.sin(t * 2.5 + k * 2),
        y: 14 * Math.sin(t * 3 + k),
      }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.84}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="300" fill="${c}">?</text>`,
    }),
  );
  label(170, 930, "Et toi, c'est quoi, ta question ?", {
    tin: tQuoi - 0.2,
    fs: 60,
    rot: -1.5,
    from: [0, 90, 4],
  });
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// un petit éclat de chaleur (une étoile orange)
const chaleurP = (o = {}) =>
  P({
    jmp: 0,
    snd: false,
    flow: true,
    stock: "none",
    lift: 0,
    fill: "#ffb02e",
    ...o,
    pts: starPts(0, 0, o.r ?? 26, (o.r ?? 26) * 0.46, 4),
  });
// ===== Décor P : la patte en coupe, le sang chaud et le sang froid =====
{
  const S = set(
    "P",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    P0 = C.PATTE1,
    tPattes = cue("c-1", "pattes"),
    tChaud = cue("c-1", "chaud"),
    tDescend = cue("c-1", "descend"),
    tFrole = cue("c-1", "frôle"),
    tFroid = cue("c-1", "froid"),
    tRemonte = cue("c-1", "remonte"),
    tDonne = cue("c-1", "donne"),
    tPassage = cue("c-1", "passage"),
    tRetourne = cue("c-1", "retourne"),
    tCorps = cue("c-1", "corps"),
    tFuir = cue("c-1", "fuir"),
    tGlace = cue("c-1", "glace"),
    tDonc = cue("c-2", "Donc"),
    tVolent = cue("c-2", "volent"),
    tChaleur = cue("c-2", "chaleur"),
    tExact = cue("c-3", "Exactement"),
    Y0 = 60, // le haut des tuyaux (le corps)
    Y1 = 800, // le bas (le pied)
    XA = 850, // le sang chaud qui descend
    XV = 1010; // le sang froid qui remonte
  P({
    pts: rect(-500, -700, 2920, 2500),
    fill: "#dceef7",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 300, 1100, 700, "#ffffff", { a: 0.7 });
  // la glace, en bas, avec sa frimousse déçue
  P({
    pts: band(-500, 2420, 900, 1800, 5, 10, 160),
    fill: "#f4fafd",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
    over: (w, h) =>
      `<circle cx="${w * 0.56}" cy="110" r="12" fill="${INK}"/><circle cx="${w * 0.6}" cy="110" r="12" fill="${INK}"/><path d="M${w * 0.565} 160q${w * 0.015} -22 ${w * 0.03} 0" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  });
  // le ventre du manchot, en haut
  P({
    pts: oval(930, -420, 760, 560, 30),
    smooth: true,
    fill: NOIRM,
    stock: "coton",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: oval(960, -440, 600, 520, 30),
    smooth: true,
    fill: BLANCM,
    stock: "coton",
    lift: 1,
    jmp: 0,
  });
  // la patte : la peau, puis l'intérieur
  P({
    pts: [
      [700, 60],
      [1160, 60],
      [1130, 760],
      [1420, 830],
      [1440, 900],
      [640, 900],
      [660, 820],
      [730, 760],
    ],
    smooth: true,
    fill: "#4a4f5c",
    stock: "coton",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: [
      [760, 40],
      [1100, 40],
      [1080, 780],
      [1340, 850],
      [720, 850],
      [780, 780],
    ],
    smooth: true,
    fill: "#f6dcd4",
    stock: "none",
    lift: 0,
    jmp: 0,
  });
  // les deux tuyaux, collés l'un à l'autre : rouge en haut, bleu en bas
  const tuyau = (x, id) =>
    P({
      pts: rrect(x - 56, Y0 - 300, 112, Y1 - Y0 + 330, 50, 3),
      fill: "#e0473a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      extra: (w, h) =>
        `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0.3" stop-color="${CHAUD}"/><stop offset="1" stop-color="${FROID}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`,
    });
  tuyau(XA, "gA69");
  tuyau(XV, "gV69");
  // le coude, sous le pied : le sang fait demi-tour
  P({
    pts: strip(
      [
        [XA, Y1 - 10],
        [XA + 30, Y1 + 40],
        [XV - 30, Y1 + 40],
        [XV, Y1 - 10],
      ],
      100,
    ),
    smooth: true,
    fill: FROID,
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  // les gouttes de sang : rouges en haut, bleues en bas
  const goutteSang = (i, descend) => {
    const pos = (t) => {
      const u = modulo((t - P0) * 0.2 + i / 5, 1);
      return descend ? u : 1 - u;
    };
    for (const k of [0, 1])
      P({
        jmp: 0,
        pts: oval(0, 0, 40, 40, 16),
        smooth: true,
        fill: k ? FROID : CHAUD,
        stock: "sugar",
        lift: 2,
        flow: true,
        anim: (t) => {
          const v = pos(t),
            f = E(v, 0.25, 0.9); // 0 = chaud (en haut), 1 = froid (en bas)
          return {
            x: descend ? XA : XV,
            y: lerp(Y0 - 160, Y1, v),
            a: (k ? f : 1) * E(v, 0, 0.06) * (1 - E(v, 0.94, 1)),
          };
        },
        over: (w, h) => frimousse(w, h, 1.1),
      });
  };
  for (let i = 0; i < 5; i++) {
    goutteSang(i, true);
    goutteSang(i, false);
  }
  // les flèches : il descend, il remonte
  P({
    jmp: 0,
    pts: arrowPts(XA - 150, 260, 220, 90, 34),
    fill: CHAUD,
    stock: "sugar",
    lift: 4,
    tin: tDescend - 0.15,
    tout: tDonc,
    from: [0, -120, 0],
    snd: false,
  });
  P({
    jmp: 0,
    pts: arrowPts(XV + 150, 560, 220, -90, 34),
    fill: FROID,
    stock: "sugar",
    lift: 4,
    tin: tRemonte - 0.15,
    tout: tDonc,
    from: [0, 120, 0],
    snd: false,
  });
  // la chaleur saute d'un tuyau à l'autre, puis remonte vers le corps
  for (let i = 0; i < 8; i++)
    chaleurP({
      show: (t) => t > tDonne - 0.3,
      anim: (t) => {
        const u = modulo((t - tDonne) * 0.5 + i / 8, 1),
          y0 = 200 + (i % 4) * 150,
          saut = E(u, 0, 0.3),
          monte = E(u, 0.3, 1);
        return {
          x: lerp(XA, XV, saut),
          y:
            y0 -
            40 * Math.sin(Math.PI * saut) -
            (y0 + 200) * monte * (t > tRetourne - 0.3 ? 1 : 0.15),
          r: t * 200,
          a: Math.sin(Math.PI * Math.min(1, u * 1.1)),
          s: 1 + 0.3 * Math.sin(t * 9 + i),
        };
      },
    });
  sfx(tDonne, "chime", 0.3);
  sfx(tPassage, "pop", 0.2);
  // au lieu de fuir dans la glace : une seule étincelle descend, et le panneau l'arrête
  chaleurP({
    r: 22,
    show: (t) => t > tFuir - 0.3 && t < tDonc,
    anim: (t) => {
      const u = E(t, tFuir - 0.3, tGlace);
      return {
        x: 930,
        y: lerp(700, 860, u) - 80 * E(t, tGlace, tGlace + 0.4),
        r: t * 200,
        a: 1 - E(t, tGlace + 0.2, tGlace + 0.6),
      };
    },
  });
  interdit(930, 930, 90, { tin: tGlace - 0.2, tout: tDonc + 0.2 });
  label(120, 100, "LE SANG CHAUD", { tin: tChaud - 0.2, tout: tFroid - 0.5, fill: "#ffd9d2" });
  label(1240, 100, "LE SANG FROID", { tin: tFroid - 0.2, tout: tDonne - 0.3, fill: "#d6e6fa" });
  // les deux températures, fixes à l'écran
  carteTxt(110, 80, 360, 210, "38 °C", {
    tin: tRetourne - 0.1,
    tout: tExact + 0.3,
    ink: "#c0392b",
    fs: 100,
  });
  carteTxt(110, 800, 360, 210, "0 °C", {
    tin: tDonc + 0.1,
    tout: tExact + 0.3,
    ink: "#2c5fa8",
    fs: 100,
    rot: 3,
  });
  S.cam = camKeys([
    [P0 - 0.1, { x: 930, y: 760, z: 2.2 }],
    [P0 + 0.6, { x: 930, y: 520, z: 1.0 }, "out"],
    [tChaud - 0.3, { x: 930, y: 516, z: 1.04 }, "lin"],
    [tChaud + 0.2, { x: 880, y: 300, z: 1.5 }, "io"],
    [tFrole, { x: 900, y: 420, z: 1.56 }, "lin"],
    [tFroid, { x: 980, y: 660, z: 1.5 }, "io"],
    [tRemonte, { x: 990, y: 600, z: 1.54 }, "lin"],
    [tDonne, { x: 930, y: 440, z: 1.8 }, "io"],
    [tPassage + 0.4, { x: 930, y: 420, z: 1.86 }, "lin"],
    [tRetourne + 0.3, { x: 930, y: 330, z: 1.2 }, "io"],
    [tFuir - 0.3, { x: 930, y: 326, z: 1.24 }, "lin"],
    [tFuir + 0.2, { x: 930, y: 800, z: 1.6 }, "io"],
    [tDonc, { x: 930, y: 800, z: 1.66 }, "lin"],
    [tDonc + 0.5, { x: 930, y: 540, z: 1.0 }, "io"],
    [tVolent, { x: 930, y: 540, z: 1.03 }, "lin"],
    [tChaleur, { x: 1040, y: 860, z: 1.6 }, "io"],
    [C.MANTEAU1 + 0.3, { x: 1050, y: 860, z: 1.7 }, "lin"],
  ]);
}
// ===== Décor C : le manteau en coupe, la graisse et les plumes =====
{
  const S = set(
    "C",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    C0 = C.MANTEAU1,
    tEmballe = cue("c-3", "emballé"),
    tGraisse = cue("c-3", "graisse"),
    tPlumes = cue("c-3", "plumes"),
    tSerrees = cue("c-3", "serrées"),
    tTuiles = cue("c-3", "tuiles");
  // le froid dehors (en haut)
  P({
    pts: rect(-500, -700, 2920, 1400),
    fill: "#bfd8ec",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // le corps bien chaud (en bas)
  P({
    pts: band(-500, 2420, 820, 1900, 4, 14, 180),
    fill: "#f0a08e",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  lueur(960, 1040, 1200, 300, "#ffd070", { a: 0.7 });
  // la graisse : une couche épaisse et moelleuse
  P({
    pts: band(-500, 2420, 600, 860, 6, 18, 150),
    fill: "#ffe08a",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
    pivot: [960, 860],
    flow: true,
    anim: (t) => ({ sy: 1 + 0.1 * wob(t, tGraisse, 4, 6) }),
    extra: (W, H) =>
      Array.from(
        { length: 34 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 2 + 1) * W)}" cy="${f1(50 + rnd(i * 5 + 3) * (H - 90))}" rx="${30 + (i % 4) * 10}" ry="${22 + (i % 3) * 6}" fill="#fff3c4" opacity=".8"/>`,
      ).join(""),
  });
  // la peau
  P({
    pts: band(-500, 2420, 560, 620, 9, 6, 120),
    fill: "#5a5f6c",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // les plumes : quatre rangées de tuiles qui se recouvrent
  for (let r = 3; r >= 0; r--)
    for (let c = 0; c < 15; c++) {
      const x = -140 + c * 150 + (r % 2) * 75,
        y = 560 - r * 62;
      P({
        pts: [
          [x - 84, y - 110],
          [x + 84, y - 110],
          [x + 84, y - 20],
          [x, y + 24],
          [x - 84, y - 20],
        ],
        smooth: true,
        fill: (c + r) % 2 ? "#2b2f3a" : "#3a3f4c",
        stock: "coton",
        lift: 4,
        jmp: 0,
        flow: true,
        pivot: [x, y - 110],
        anim: (t) => ({
          sy: 1 + 0.16 * wob(t, tPlumes + c * 0.03 + r * 0.05, 5, 7),
          y: -8 * wob(t, tTuiles + c * 0.02, 5, 7),
        }),
        over: (w, h) =>
          `<path d="M${w / 2} ${h * 0.1}V${h * 0.86}" stroke="#fff" stroke-opacity=".18" stroke-width="5"/>`,
      });
    }
  // la chaleur reste dedans : elle monte, et rebondit sous les plumes
  for (let i = 0; i < 8; i++)
    chaleurP({
      anim: (t) => {
        const u = modulo(t * 0.5 + i / 8, 1);
        return {
          x: 200 + i * 220 + 30 * Math.sin(t * 2 + i),
          y: 1000 - 330 * Math.sin(Math.PI * u),
          r: t * 160,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  // le vent et la neige glissent sur les tuiles
  for (let i = 0; i < 10; i++)
    P({
      pts: oval(0, 0, 12, 12, 10),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 0.4 + i / 10, 1);
        return {
          x: -200 + 2400 * u,
          y: 60 + (i % 5) * 50 + 200 * u - 150 * Math.abs(Math.sin(u * 9 + i)) + 60,
        };
      },
    });
  for (let i = 0; i < 4; i++)
    P({
      pts: rrect(0, 0, 320 - i * 40, 14, 7, 2),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 0.8 + i / 4, 1);
        return { x: -500 + 2900 * u, y: 40 + i * 70, a: 0.8 * Math.sin(Math.PI * u) };
      },
    });
  label(120, 760, "LA GRAISSE", { tin: tGraisse - 0.1, tout: tPlumes - 0.3 });
  // serrées comme des tuiles : le toit, fixe à l'écran
  carteTxt(1400, 80, 420, 330, "", {
    tin: tTuiles - 0.4,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<path d="M${W * 0.1} ${H * 0.5}L${W / 2} ${H * 0.12}L${W * 0.9} ${H * 0.5}Z" fill="#c8553a"/>` +
      Array.from({ length: 3 }, (_, r) =>
        Array.from(
          { length: 5 - r },
          (_, c) =>
            `<path d="M${W * (0.2 + r * 0.07 + c * 0.13)} ${H * (0.5 - r * 0.11)}q${W * 0.065} ${-H * 0.09} ${W * 0.13} 0" stroke="#8a2f1c" stroke-width="5" fill="none"/>`,
        ).join(""),
      ).join("") +
      `<rect x="${W * 0.2}" y="${H * 0.5}" width="${W * 0.6}" height="${H * 0.36}" fill="#f3e2c0"/><rect x="${W * 0.44}" y="${H * 0.62}" width="${W * 0.12}" height="${H * 0.24}" fill="#8a5a2c"/>`,
  });
  S.cam = camKeys([
    [C0 - 0.2, { x: 960, y: 700, z: 1.5 }],
    [tEmballe, { x: 960, y: 690, z: 1.56 }, "lin"],
    [tEmballe + 0.5, { x: 960, y: 560, z: 1.0 }, "io"],
    [tGraisse - 0.2, { x: 960, y: 560, z: 1.03 }, "lin"],
    [tGraisse + 0.3, { x: 900, y: 740, z: 1.5 }, "io"],
    [tPlumes - 0.3, { x: 920, y: 740, z: 1.54 }, "lin"],
    [tPlumes + 0.2, { x: 1000, y: 420, z: 1.6 }, "io"],
    [tTuiles, { x: 1040, y: 410, z: 1.66 }, "lin"],
    [tTuiles + 0.5, { x: 960, y: 520, z: 1.05 }, "io"],
    [C.TORTUE1 + 0.3, { x: 960, y: 516, z: 1.1 }, "lin"],
  ]);
}
// ===== Décor T : la tempête, et la tortue =====
{
  const S = set("T", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    T0 = C.TORTUE1,
    tVent = cue("d-1", "vent"),
    tFort = cue("d-1", "fort"),
    tSerrent = cue("d-2", "serrent"),
    tMilliers = cue("d-2", "milliers"),
    tTortue = cue("d-2", "tortue"),
    tMilieu = cue("d-2", "milieu"),
    tChaud = cue("d-2", "chaud"),
    tTour = cue("d-2", "tour"),
    tBord = cue("d-2", "bord"),
    tCentre = cue("d-2", "centre"),
    CX = 960,
    CY = 700;
  fondBanquise(-900, 3700, 620);
  P({
    pts: rect(-900, -900, 3700, 2400),
    fill: "#8fa8c6",
    alpha: 0.35,
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  // la chaleur du milieu
  lueur(CX, CY - 60, 520, 330, "#ff9a5a", {
    a: 0.85,
    flow: true,
    show: (t) => t > tMilieu - 0.2,
    anim: (t) => ({ a: E(t, tMilieu - 0.2, tChaud + 0.4) }),
  });
  // les manchots : éparpillés, puis serrés en rond, et qui tournent lentement
  const N = 44,
    serre = (t) => E(t, tSerrent - 0.3, tMilliers + 0.4);
  const ordre = Array.from({ length: N }, (_, i) => i).sort(
    (a, b) => rnd(a * 3 + 1) - rnd(b * 3 + 1),
  );
  ordre.forEach((i, rang) => {
    // la place dans la tortue : une spirale ; rang 0 = tout derrière
    const k = i / N,
      rr = Math.sqrt(k),
      ang0 = i * 2.4,
      x0 = CX + (rnd(i * 5 + 2) - 0.5) * 2300,
      y0 = 560 + rnd(i * 7 + 3) * 420,
      vedette = i === N - 1; // celui du bord, au bonnet rouge
    const place = (t) => {
      const tourne = t > tTour ? (t - tTour) * 0.12 : 0,
        entre = vedette ? E(t, tBord + 0.2, tCentre + 0.8) : 0,
        r = (vedette ? lerp(1.02, 0.12, entre) : rr) * 1,
        a = ang0 + tourne;
      return [CX + Math.cos(a) * r * 430, CY - 60 + Math.sin(a) * r * 200];
    };
    mini(0, 0, {
      s: 0.86,
      d: i % 2 ? 1 : -1,
      anim: (t) => {
        const p = place(t),
          g = serre(t);
        return {
          x: lerp(x0, p[0], g) + 14 * Math.sin(t * 3 + i) * (1 - g),
          y: lerp(y0, p[1], g) - 10 * Math.abs(Math.sin(t * 5 + i)) * (g > 0 && g < 1 ? 1 : 0.3),
          r: 5 * Math.sin(t * 4 + i) + 8 * (1 - g) * Math.sin(t * 9 + i),
        };
      },
      more: vedette
        ? () =>
            P({
              jmp: 0,
              pts: [
                [-36, -150],
                [0, -214],
                [36, -150],
              ],
              smooth: true,
              fill: "#e0473a",
              stock: "coton",
              lift: 4,
            })
        : undefined,
    });
  });
  // la flèche : du bord vers le centre
  P({
    jmp: 0,
    pts: arrowPts(CX + 560, CY - 200, 240, 160, 36),
    fill: "#e0473a",
    stock: "sugar",
    lift: 6,
    tin: tBord,
    tout: tCentre + 1.2,
    from: [120, -60, 0],
    snd: false,
  });
  sfx(tBord + 0.2, "pop", 0.3);
  // le vent et la neige
  for (let i = 0; i < 8; i++)
    P({
      pts: rrect(0, 0, 420 - (i % 3) * 90, 16, 8, 2),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 1.3 + i / 8, 1);
        return {
          x: -700 + 3300 * u,
          y: 60 + i * 120 + 30 * Math.sin(u * 9 + i),
          a: 0.85 * Math.sin(Math.PI * u),
        };
      },
    });
  rafales(-600, 3100, 26, () => true, 3);
  sfx(T0 + 0.1, "vent", 0.4);
  sfx(tSerrent, "vent", 0.3);
  sfx(tChaud, "chime", 0.3);
  label(120, 100, "LA TORTUE", { tin: tTortue - 0.1, tout: tTour - 0.2 });
  S.cam = camKeys([
    [T0 - 0.2, { x: 960, y: 560, z: 1.1 }],
    [tSerrent - 0.3, { x: 980, y: 560, z: 1.16 }, "lin"],
    [tSerrent + 0.4, { x: 960, y: 580, z: 1.0 }, "io"],
    [tTortue, { x: 960, y: 580, z: 1.04 }, "lin"],
    [tMilieu, { x: 960, y: 620, z: 1.5 }, "io"],
    [tTour - 0.2, { x: 960, y: 620, z: 1.56 }, "lin"],
    [tTour + 0.4, { x: 1040, y: 600, z: 1.25 }, "io"],
    [tCentre + 0.6, { x: 1000, y: 620, z: 1.4 }, "lin"],
    [C.OEUF1 + 0.3, { x: 980, y: 630, z: 1.5 }, "lin"],
  ]);
}
// ===== Décor O : la nuit polaire, l'œuf sur les pieds du papa =====
{
  const S = set(
    "O",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    O0 = C.OEUF1,
    GY = 880,
    PX = 760,
    NX = 1480,
    tPose = cue("d-3", "posé"),
    tGlace = cue("d-3", "glace"),
    tJamais = cue("d-4", "Jamais"),
    tPapa = cue("d-4", "papa"),
    tPieds = cue("d-4", "pieds"),
    tPli = cue("d-4", "pli"),
    tChaud = cue("d-4", "chaud"),
    tDeux = cue("d-4", "deux"),
    tMois = cue("d-4", "mois"),
    tManger = cue("d-4", "manger"),
    E0 = T("e"),
    tDebout = cue("e-1", "debout"),
    tManger2 = cue("e-1", "manger"),
    tPieds2 = cue("e-1", "pieds"),
    tTomber = cue("e-2", "tomber");
  fondBanquise(-900, 3700, GY, { nuit: true });
  // les étoiles et l'aurore
  P({
    pts: rect(-900, -900, 3700, 1300),
    fill: "none",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    free: Array.from(
      { length: 60 },
      (_, i) =>
        `<circle cx="${f1(-800 + rnd(i * 3 + 1) * 3500)}" cy="${f1(-700 + rnd(i * 7 + 2) * 1000)}" r="${3 + (i % 3) * 2}" fill="#fff" opacity="${0.5 + 0.5 * rnd(i)}"/>`,
    ).join(""),
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: strip(
        [
          [-300, 160 - i * 90],
          [400, 40 - i * 90],
          [1100, 180 - i * 90],
          [1800, 60 - i * 90],
          [2400, 160 - i * 90],
        ],
        70 - i * 14,
      ),
      smooth: true,
      fill: i === 1 ? "#8ff0c8" : "#5fe0a8",
      alpha: 0.5,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        y: 30 * Math.sin(t * 0.7 + i),
        x: 60 * Math.sin(t * 0.4 + i * 2),
        a: 0.6 + 0.4 * Math.sin(t * 1.1 + i),
      }),
    });
  // la lune qui passe : deux mois
  P({
    pts: oval(0, 0, 60, 60, 20),
    smooth: true,
    fill: "#fff6d0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => {
      const u = E(t, tDeux - 0.3, tManger);
      return { x: 300 + 500 * Math.sin(u * TAU * 2), y: 200 - 60 * Math.cos(u * TAU * 2) };
    },
  });
  // les autres papas, au fond
  for (let i = 0; i < 6; i++)
    mini(-100 + i * 150, GY - 110 - (i % 2) * 30, {
      s: 0.56,
      d: i % 2 ? 1 : -1,
      anim: (t) => ({ r: 3 * Math.sin(t * 2 + i) }),
    });
  for (let i = 0; i < 4; i++)
    mini(1850 + i * 140, GY - 120 - (i % 2) * 30, {
      s: 0.56,
      d: -1,
      anim: (t) => ({ r: 3 * Math.sin(t * 2 + i) }),
    });
  // le papa
  manchot(PX, GY + 30, {
    s: 1.5,
    ailes: (t, e) =>
      8 + 4 * Math.sin(t * 2) + 30 * E(t, tPapa - 0.1, tPapa + 0.2) * (1 - E(t, tPli, tPli + 0.4)),
    tete: (t) =>
      3 * Math.sin(t * 1.2) +
      26 * E(t, tPieds - 0.2, tPieds + 0.2) * (1 - E(t, tDeux - 0.4, tDeux)) +
      10 * E(t, tManger - 0.2, tManger + 0.2) * (1 - E(t, E0, E0 + 0.4)),
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.5), y: -20 * wob(t, tJamais, 4, 6) }),
  });
  // l'œuf : sur la glace, puis il roule sur les pieds du papa
  const oeufX = (t) => lerp(PX + 520, PX + 30, E(t, tPapa + 0.2, tPieds + 0.1)),
    oeufY = (t) => lerp(GY + 40, GY - 36, E(t, tPieds - 0.3, tPieds + 0.1));
  P({
    pts: oval(0, 0, 62, 80, 18),
    smooth: true,
    fill: "#fbf6e8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      x: oeufX(t),
      y:
        oeufY(t) -
        30 *
          Math.abs(Math.sin((t - tPapa) * 9)) *
          E(t, tPapa + 0.2, tPapa + 0.3) *
          (1 - E(t, tPieds, tPieds + 0.1)),
      r: -360 * E(t, tPapa + 0.2, tPieds + 0.1) + 6 * Math.sin(t * 5) * (t < tJamais ? 1 : 0),
    }),
    over: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.14}" ry="${h * 0.12}" fill="#fff" opacity=".8"/>`,
  });
  sfx(tPieds, "pop", 0.3);
  // le pli de peau : il descend sur l'œuf, bien au chaud
  P({
    pts: oval(PX + 26, GY - 150, 112, 84, 20),
    smooth: true,
    fill: BLANCM,
    stock: "coton",
    lift: 6,
    jmp: 0,
    flow: true,
    show: (t) => t > tPli - 0.3,
    anim: (t) => ({ y: 96 * E(t, tPli - 0.3, tPli + 0.3), a: E(t, tPli - 0.3, tPli - 0.1) }),
  });
  lueur(PX + 30, GY - 20, 260, 170, "#ffb070", {
    a: 0.8,
    flow: true,
    show: (t) => t > tChaud - 0.2,
    anim: (t) => ({ a: E(t, tChaud - 0.2, tChaud + 0.4) * (0.8 + 0.2 * Math.sin(t * 4)) }),
  });
  sfx(tChaud, "chime", 0.3);
  // la question de Zoé : l'œuf sur la glace ?
  P({
    pts: oval(PX + 520, GY - 180, 62, 62, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tPose,
    tout: tJamais + 0.3,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="88" fill="${INK}">?</text>`,
  });
  interdit(PX + 520, GY + 20, 120, { tin: tJamais - 0.05, tout: tPapa + 0.2 });
  // ----- le nounours essaie : un œuf sur les pieds… -----
  const essai = (t) => t > E0 - 0.2;
  nounours(NX, GY + 30, {
    s: 2,
    bras: (t, d) => 60 + 20 * Math.sin(t * 6 + d) * (t > tPieds2 && t < tTomber + 0.3 ? 1 : 0.2),
    peur: (t) => t > tTomber - 0.1,
    show: essai,
    anim: (t) => ({
      x: 900 * (1 - E(t, E0 - 0.2, E0 + 0.4)),
      r: 5 * Math.sin(t * 5) * (t > tPieds2 && t < tTomber ? 1 : 0.2),
    }),
  });
  P({
    pts: oval(0, 0, 54, 70, 18),
    smooth: true,
    fill: "#fbf6e8",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    show: (t) => t > tPieds2 - 0.3,
    anim: (t) => {
      const pose = E(t, tPieds2 - 0.3, tPieds2),
        chute = E(t, tTomber - 0.1, tTomber + 0.8);
      return {
        x: NX + 70 + 14 * Math.sin(t * 6) * (1 - chute) - 520 * chute,
        y:
          lerp(GY - 300, GY - 34, pose) +
          70 * E(chute, 0, 0.2) -
          60 * Math.abs(Math.sin(chute * 9)) * (1 - chute),
        r: 10 * Math.sin(t * 6) * (1 - chute) - 500 * chute,
      };
    },
    over: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.14}" ry="${h * 0.12}" fill="#fff" opacity=".8"/>`,
  });
  sfx(tTomber, "boing", 0.4);
  // la souris rattrape l'œuf
  souris(NX - 520, GY + 40, {
    s: 0.9,
    bras: (t, d) => 14 + 120 * E(t, tTomber + 0.3, tTomber + 0.6),
    show: (t) => t > tTomber - 0.2,
    anim: (t) => ({
      x: -700 * (1 - E(t, tTomber - 0.2, tTomber + 0.4)),
      y: -30 * wob(t, tTomber + 0.8, 4, 6),
    }),
  });
  // ----- les cartes fixes à l'écran -----
  [
    ["1 MOIS", tDeux - 0.1, -3],
    ["2 MOIS", tMois - 0.05, 2],
  ].forEach(([txt, tc, rot]) =>
    carteTxt(1440, 70, 400, 300, txt, {
      tin: tc,
      tout: E0 + 0.2,
      rot,
      from: [0, -200, 14],
      ty: 0.78,
      fs: 92,
      dessin: (W, H) =>
        `<rect width="${W}" height="70" fill="#d9342b"/><circle cx="${W * 0.25}" cy="35" r="12" fill="#fbf8f0"/><circle cx="${W * 0.75}" cy="35" r="12" fill="#fbf8f0"/>`,
    }),
  );
  // sans manger : le poisson barré
  carteTxt(100, 70, 380, 280, "", {
    tin: tManger - 0.3,
    tout: E0 + 0.2,
    dessin: (W, H) =>
      `<ellipse cx="${W * 0.46}" cy="${H / 2}" rx="110" ry="50" fill="#7fb6d6"/><path d="M${W * 0.72} ${H / 2}l60 -50v100Z" fill="#7fb6d6"/><circle cx="${W * 0.3}" cy="${H * 0.44}" r="9" fill="${INK}"/>`,
  });
  interdit(290, 210, 130, { layer: "hud", tin: tManger - 0.1, tout: E0 + 0.2 });
  rafales(-200, 2400, 12, () => true);
  S.cam = camKeys([
    [O0 - 0.2, { x: PX + 380, y: 720, z: 1.5 }],
    [tGlace, { x: PX + 400, y: 730, z: 1.56 }, "lin"],
    [tJamais + 0.3, { x: PX + 300, y: 600, z: 1.1 }, "io"],
    [tPapa, { x: PX + 300, y: 600, z: 1.13 }, "lin"],
    [tPieds, { x: PX + 60, y: 720, z: 1.6 }, "io"],
    [tPli - 0.2, { x: PX + 60, y: 724, z: 1.64 }, "lin"],
    [tPli + 0.4, { x: PX + 40, y: 760, z: 1.9 }, "io"],
    [tDeux - 0.3, { x: PX + 40, y: 756, z: 1.96 }, "lin"],
    [tDeux + 0.3, { x: 960, y: 520, z: 1.0 }, "io"],
    [E0 - 0.2, { x: 960, y: 516, z: 1.04 }, "lin"],
    [E0 + 0.5, { x: 1100, y: 560, z: 1.15 }, "io"],
    [tPieds2 - 0.3, { x: 1110, y: 560, z: 1.19 }, "lin"],
    [tPieds2 + 0.2, { x: NX + 20, y: 700, z: 1.6 }, "io"],
    [tTomber - 0.2, { x: NX + 20, y: 704, z: 1.66 }, "lin"],
    [tTomber + 0.6, { x: 1160, y: 620, z: 1.2 }, "io"],
    [C.FIN1 + 0.3, { x: 1160, y: 616, z: 1.26 }, "lin"],
  ]);
}

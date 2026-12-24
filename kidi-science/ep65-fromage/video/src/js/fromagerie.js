/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// une pastille ronde avec un texte (température, poids…)
const pastilleTxt = (x, y, r, txt, fill, o = {}) =>
  P({
    jmp: 0,
    ...o,
    pts: oval(x, y, r, r, 20),
    smooth: true,
    fill,
    stock: "sugar",
    lift: 7,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + (o.fs ?? 56) * 0.36}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${o.fs ?? 56}" fill="${o.ink || "#fff"}">${txt}</text>`,
  });
// ===== Décor F : la fromagerie (le chaudron, la presse, la balance) =====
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
    F0 = C.FROM1,
    tLait = cue("b-3", "lait"),
    tCailler = cue("b-3", "cailler"),
    tPresse = cue("b-3", "presse"),
    tObtient = cue("b-3", "obtient"),
    tRoue = cue("b-3", "roue"),
    tMeule = cue("b-3", "meule"),
    tPese = cue("b-3", "pèse"),
    tLourd = cue("b-3", "lourd"),
    tAdulte = cue("b-3", "adulte"),
    GY = 860,
    AX = 760, // le chaudron
    PX = 2400, // la presse
    BX = 4300; // la balance
  // le mur blanchi, les poutres, le sol de pierre
  P({
    pts: rect(-700, -500, 6400, 1400),
    fill: "#f1ead8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) =>
          `<rect x="${i * 740 + 200}" y="0" width="54" height="${h}" fill="#8a5a2b" opacity=".85"/>`,
      ).join("") +
      `<rect x="0" y="${h - 330}" width="${w}" height="330" fill="url(#p-tiles)" opacity=".5"/><rect x="0" y="230" width="${w}" height="60" fill="#8a5a2b" opacity=".9"/>`,
  });
  P({
    pts: rect(-700, GY, 6400, 600),
    fill: "#b9ad9a",
    stock: "roche",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".25"/>`,
  });
  // une fenêtre sur la montagne
  fenetre(120, 330, 360, 300, {
    sky: "#a9dcf5",
    inside: (bx, x, y, w, h) => {
      P({
        into: bx,
        pts: [
          [x, y + h],
          [x + w * 0.2, y + h * 0.4],
          [x + w * 0.42, y + h * 0.7],
          [x + w * 0.66, y + h * 0.26],
          [x + w, y + h * 0.8],
          [x + w, y + h],
        ],
        fill: "#7fa0b8",
        lift: 0,
        jmp: 0,
        extra: (W, H) =>
          `<path d="M${W * 0.56} ${H * 0.26}L${W * 0.66} 0L${W * 0.78} ${H * 0.3}Z" fill="#fff"/>`,
      });
      P({ into: bx, pts: rect(x, y + h * 0.8, w, h * 0.2), fill: "#8fcf6a", lift: 0, jmp: 0 });
    },
  });
  // --- le chaudron de cuivre sur son feu ---
  flammes(AX, GY - 6, 300, 110, {});
  lueur(AX, GY - 40, 320, 160, "#ff9a3c", { a: 0.6 });
  const chaud = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI;
    chaud.push([AX + Math.cos(a) * 330, GY - 420 + Math.sin(a) * 330]);
  }
  // le lait dans le chaudron (on voit sa surface), puis le caillé
  const laitN = (t) => E(t, F0 + 0.5, tLait + 0.3);
  P({
    pts: oval(AX, GY - 420, 316, 40, 24),
    smooth: true,
    fill: "#fbf8f0",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      sx: 0.5 + 0.5 * laitN(t),
      y: 150 * (1 - laitN(t)),
      a: E(t, F0 + 0.5, F0 + 0.7),
    }),
  });
  for (let i = 0; i < 9; i++) {
    const t0 = tCailler - 0.25 + i * 0.07;
    P({
      pts: blob(AX - 240 + i * 60, GY - 424 + (i % 2) * 14, 40, 20, 9, i, 0.2),
      smooth: true,
      fill: "#f6ecc0",
      stock: "coton",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > t0,
      anim: (t) => ({
        s: E(t, t0, t0 + 0.2) + 0.2 * wob(t, t0 + 0.2, 5, 8),
        x: 16 * Math.sin(t * 2.4 + i),
        y: 5 * Math.sin(t * 3 + i * 2),
      }),
    });
  }
  // le brassoir qui tourne
  P({
    pts: [
      [AX + 40, GY - 760],
      [AX + 64, GY - 760],
      [AX + 60, GY - 470],
      [AX + 120, GY - 440],
      [AX + 120, GY - 400],
      [AX - 20, GY - 400],
      [AX - 20, GY - 440],
      [AX + 40, GY - 470],
    ],
    fill: "#b0763a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    pivot: [AX + 52, GY - 420],
    flow: true,
    anim: (t) => ({ x: 150 * Math.sin((t - F0) * 3.4), r: 12 * Math.cos((t - F0) * 3.4) }),
  });
  P({
    pts: chaud,
    smooth: false,
    fill: "#c9702e",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.12} ${h * 0.1}Q${w * 0.16} ${h * 0.6} ${w * 0.36} ${h * 0.9}" stroke="#f0a86a" stroke-width="22" fill="none" stroke-linecap="round" opacity=".8"/><rect x="0" y="0" width="${w}" height="20" fill="#e39a5a"/>`,
  });
  // le bidon de lait qui se vide
  {
    const verse = (t) => E(t, F0 + 0.25, F0 + 0.55) * (1 - E(t, tLait + 0.2, tLait + 0.5));
    P({
      pts: [
        [AX - 250, GY - 640],
        [AX - 214, GY - 640],
        [AX - 190, GY - 430],
        [AX - 250, GY - 430],
      ],
      fill: "#fbf8f0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > F0 + 0.5 && t < tLait + 0.25,
      anim: (t, st) => ({ sx: [1, 0.8][st % 2] }),
    });
    group(
      {
        pivot: [AX - 470, GY],
        anim: (t) => ({ r: 96 * verse(t), x: 40 * verse(t), y: -560 * verse(t) }),
      },
      () => {
        P({
          pts: [
            [AX - 560, GY],
            [AX - 566, GY - 190],
            [AX - 530, GY - 240],
            [AX - 530, GY - 280],
            [AX - 410, GY - 280],
            [AX - 410, GY - 240],
            [AX - 374, GY - 190],
            [AX - 380, GY],
          ],
          fill: "#b9c2cc",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          over: (w, h) =>
            `<rect x="${w * 0.2}" y="${h * 0.5}" width="${w * 0.6}" height="56" fill="#fbf8f0"/><text x="${w / 2}" y="${h * 0.5 + 42}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="${INK}">LAIT</text>`,
        });
      },
    );
    sfx(F0 + 0.5, "plouf", 0.3);
  }
  // le nounours fromager, derrière le chaudron
  nounours(AX + 560, GY + 20, {
    s: 2,
    bras: (t, d) => (d < 0 ? 96 + 10 * Math.sin((t - F0) * 3.4) : 14),
    anim: (t) => ({ r: 3 * Math.sin((t - F0) * 3.4) }),
  });
  toque(AX + 560, GY - 426, { s: 1.75, anim: (t) => ({ r: 3 * Math.sin((t - F0) * 3.4) }) });
  // --- la presse ---
  const serre = (t) =>
    E(t, tPresse - 0.3, tPresse + 0.15) * (1 - E(t, tObtient - 0.2, tObtient + 0.1));
  for (const d of [-1, 1])
    P({
      pts: rect(PX + d * 330 - 30, GY - 640, 60, 640, 3, 2),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
  P({
    pts: rect(PX - 400, GY - 680, 800, 70, 3, 2),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 7,
    jmp: 0,
  });
  // la vis et le plateau
  group({ pivot: [PX, GY - 640], anim: (t) => ({ y: 150 * serre(t) }) }, () => {
    P({
      pts: rect(PX - 26, GY - 820, 52, 420),
      fill: "#9aa0aa",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (w, h) =>
        Array.from(
          { length: 14 },
          (_, i) => `<rect x="0" y="${i * 30}" width="${w}" height="10" fill="#6f7680"/>`,
        ).join(""),
    });
    P({
      pts: rrect(PX - 160, GY - 850, 320, 36, 16, 3),
      fill: "#56616e",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      pivot: [PX, GY - 832],
      flow: true,
      anim: (t) => ({ sx: Math.cos(serre(t) * 9) }),
    });
    P({
      pts: rrect(PX - 250, GY - 410, 500, 50, 14, 3),
      fill: "#a8743f",
      stock: "kraft",
      lift: 6,
      jmp: 0,
    });
  });
  // le caillé dans son cercle : il s'écrase, le petit-lait coule
  P({
    pts: rrect(PX - 230, GY - 330, 460, 150, 40, 5),
    fill: "#f6ecc0",
    stock: "coton",
    lift: 2,
    jmp: 0,
    pivot: [PX, GY - 180],
    flow: true,
    show: (t) => t < tObtient + 0.1,
    anim: (t) => ({ sy: 1 - 0.36 * serre(t), sx: 1 + 0.04 * serre(t) }),
  });
  P({
    pts: rect(PX - 250, GY - 300, 500, 124, 3, 2),
    fill: "#c98f52",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    show: (t) => t < tObtient + 0.1,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) => `<rect x="${i * 58 + 26}" y="0" width="6" height="${h}" fill="#8a5a2b"/>`,
      ).join("") +
      `<rect x="0" y="${h * 0.2}" width="${w}" height="12" fill="#56616e"/><rect x="0" y="${h * 0.7}" width="${w}" height="12" fill="#56616e"/>`,
  });
  for (let i = 0; i < 7; i++) {
    const t0 = tPresse - 0.2 + i * 0.09;
    P({
      pts: gouttePts(PX - 200 + i * 66, GY - 170, 13),
      smooth: true,
      fill: "#e6f0c8",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.45,
      anim: (t) => ({ y: 150 * lin(t, t0, t0 + 0.45) ** 2 }),
    });
  }
  sfx(tPresse - 0.2, "craque", 0.3);
  sfx(tPresse, "goutte", 0.3);
  P({
    pts: rect(PX - 330, GY - 180, 660, 180, 3, 2),
    fill: "#a8743f",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  // --- la roue : elle roule de la presse à la balance, puis se couche ---
  const R = 230,
    tDep = tObtient + 0.1,
    tArr = tMeule - 0.15,
    roule = (t) => E(t, tDep + 0.15, tArr),
    xRoue = (t) => lerp(PX, BX - 330, roule(t));
  P({
    pts: oval(PX, GY - R - 180, R, R, 30),
    smooth: true,
    fill: CROUTE,
    stock: "roche",
    lift: 8,
    jmp: 0,
    flow: true,
    show: (t) => t > tDep && t < tArr + 0.05,
    anim: (t) => {
      const x = xRoue(t) - PX;
      return {
        x,
        y:
          180 * E(t, tDep + 0.15, tDep + 0.5) -
          40 * Math.abs(Math.sin(roule(t) * 9)) * (1 - roule(t)),
        r: (x / R) * 57.3,
        s: 0.3 + 0.7 * E(t, tDep, tDep + 0.15),
      };
    },
    extra: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${R - 26}" fill="none" stroke="#b9801c" stroke-width="8"/><circle cx="${w / 2}" cy="${h / 2}" r="${R * 0.46}" fill="#e8b84e"/><text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#b9801c">EMMENTAL</text><ellipse cx="${w * 0.3}" cy="${h * 0.22}" rx="${w * 0.14}" ry="${h * 0.08}" fill="#f0c65e" opacity=".7"/>`,
  });
  sfx(tDep + 0.2, "chute", 0.2);
  // --- la balance : une planche sur un rondin ---
  const penche = (t) =>
    kf(t, [
      [tArr, 0],
      [tArr + 0.2, -11],
      [tArr + 0.4, -9],
      [tLourd + 0.1, -9],
      [tLourd + 0.35, 2],
      [tLourd + 0.55, -1],
      [tLourd + 0.75, 0],
    ]);
  P({
    pts: [
      [BX - 90, GY],
      [BX, GY - 150],
      [BX + 90, GY],
    ],
    fill: "#7a4f24",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  group({ pivot: [BX, GY - 150], anim: (t) => ({ r: penche(t) }) }, () => {
    P({
      pts: rrect(BX - 620, GY - 176, 1240, 30, 10, 3),
      fill: "#c98f52",
      stock: "kraft",
      lift: 6,
      jmp: 0,
    });
    meule(BX - 330, GY - 176, {
      s: 0.9,
      show: (t) => t >= tArr + 0.05,
      anim: (t) => ({
        y: -60 * (1 - E(t, tArr + 0.05, tArr + 0.2)) ** 2,
        sy: 1 - 0.1 * wob(t, tArr + 0.2, 5, 8),
      }),
    });
    // l'adulte : il arrive de la droite et saute sur la planche
    savant(BX + 360, GY - 176, {
      s: 0.62,
      lunettes: false,
      tie: "#3f7fb0",
      show: (t) => t > tPese - 0.3,
      anim: (t) => {
        const u = E(t, tPese - 0.3, tLourd + 0.1);
        return { x: 700 * (1 - u), y: -260 * Math.sin(Math.PI * E(t, tLourd - 0.3, tLourd + 0.1)) };
      },
      pose: (t) => ({
        aL: t > tLourd + 0.1 ? 60 + 20 * Math.sin(t * 6) : 30,
        aR: t > tLourd + 0.1 ? 60 - 20 * Math.sin(t * 6) : 30,
        eyes: t > tLourd && t < tLourd + 0.8 ? 2 : 0,
        mouth: t > tLourd && t < tLourd + 0.8 ? 1 : 0,
      }),
    });
  });
  sfx(tArr + 0.2, "pop-gros", 0.36);
  sfx(tLourd + 0.1, "boing", 0.34);
  for (const [dx, t0] of [
    [-330, tAdulte - 0.1],
    [360, tAdulte + 0.1],
  ])
    pastilleTxt(BX + dx, GY - 690, 96, "75 kg", "#3f7fb0", { tin: t0, from: [0, -80, 14], fs: 54 });
  S.cam = camKeys([
    [F0 - 0.2, { x: AX + 60, y: 500, z: 1.1 }],
    [tLait, { x: AX + 40, y: 480, z: 1.2 }, "lin"],
    [tCailler, { x: AX, y: 430, z: 1.6 }, "io"],
    [tPresse - 0.65, { x: AX, y: 426, z: 1.66 }, "lin"],
    [tPresse - 0.3, { x: PX, y: 520, z: 1.2 }, "io"],
    [tDep + 0.15, { x: PX, y: 540, z: 1.3 }, "lin"],
    [tArr, { x: BX - 200, y: 520, z: 1.16 }, "io"],
    [tPese, { x: BX, y: 500, z: 1.1 }, "io"],
    [C.PLEINE1 + 0.3, { x: BX, y: 480, z: 1.16 }, "lin"],
  ]);
  S.ones = (t) => t > tDep && t < tArr + 0.5;
}
// ===== Décor C : la cave chaude (les planches, puis la table où l'on sonne la meule) =====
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
    C0 = C.CAVE1,
    tRange = cue("c-1", "range"),
    tChaude = cue("c-1", "chaude"),
    tSem = cue("c-1", "semaines"),
    T0 = C.TAPE1,
    tSavent = cue("e-1", "savent"),
    tSans = cue("e-1", "sans"),
    tTapent = cue("e-2", "tapent"),
    tMarteau = cue("e-2", "marteau"),
    tEcoutent = cue("e-2", "écoutent"),
    tSonne = cue("e-2", "sonne"),
    tCreux = cue("e-2", "creux"),
    tLa = lineEnd("e-2") - 0.3,
    tTrop = cue("z-1", "Trop"),
    GY = 900;
  const mur = (x0, w) => {
    P({
      pts: rect(x0, -500, w, 1500),
      fill: "#8f735a",
      stock: "roche",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.6,
      extra: (W, H) => `<rect width="${W}" height="${H}" fill="url(#p-briques)" opacity=".3"/>`,
    });
    P({
      pts: rect(x0, GY, w, 500),
      fill: "#6f5a48",
      stock: "roche",
      lift: 3,
      pad: 0,
      jmp: 0,
      res: 0.6,
    });
  };
  mur(-500, 2920);
  // la lampe
  P({ pts: rect(952, -500, 8, 540), fill: INK, lift: 0, jmp: 0 });
  P({
    pts: [
      [900, 40],
      [1012, 40],
      [1050, 110],
      [862, 110],
    ],
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  lueur(956, 300, 1100, 700, "#ffd58a", { a: 0.6 });
  // trois planches chargées de meules
  const rangee = [];
  for (let r = 0; r < 3; r++) {
    const y = 330 + r * 270;
    for (let c = 0; c < 3; c++) {
      if (r === 1 && c === 1) continue;
      meule(360 + c * 560, y, { s: 0.82, lift: 4 });
    }
    rangee.push(y);
  }
  // la meule qu'on range : elle glisse sur la planche du milieu, poussée par la patte
  const glisse = (t) => E(t, tRange - 0.3, tRange + 0.35);
  P({
    pts: oval(1500, 520, 60, 46, 14),
    smooth: true,
    fill: "#a8743f",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    flow: true,
    show: (t) => t < T0 - 0.5,
    anim: (t) => ({ x: 900 * (1 - glisse(t)) + 500 * E(t, tRange + 0.5, tRange + 0.9), y: 0 }),
  });
  // la meule du milieu : à plat, puis gonflée après des semaines
  const gonf = (t) => (t > T0 - 0.5 ? 1 : E(t, tSem - 0.1, tSem + 0.7));
  for (const k of [0, 1])
    meule(920, rangee[1], {
      s: 0.82,
      b: k,
      lift: 5,
      show: (t) => t < T0 - 0.5 && (gonf(t) > 0.5 ? 1 : 0) === k,
      anim: (t) => ({
        x: 900 * (1 - glisse(t)),
        sy: 1 + 0.07 * wob(t, tSem + 0.3, 4, 6) + 0.04 * gonf(t) * (k ? 0 : 1),
      }),
    });
  for (const y of rangee)
    P({ pts: rect(-100, y, 2120, 26, 3, 2), fill: "#7a4f24", stock: "kraft", lift: 6, jmp: 0 });
  for (const x of [40, 1880])
    P({
      pts: rect(x - 26, 90, 52, GY - 90, 3, 2),
      fill: "#5f3d1c",
      stock: "kraft",
      lift: 7,
      jmp: 0,
    });
  // le thermomètre, la pastille
  thermometre(1700, 470, {
    h: 300,
    fill: "#e4572e",
    zero: 0.12,
    niveau: (t) => 0.3 + 0.36 * E(t, C0, tChaude),
  });
  pastilleTxt(1560, 250, 90, "22 °C", "#e4572e", {
    tin: tChaude - 0.1,
    from: [0, -70, 14],
    fs: 52,
  });
  // le calendrier : les semaines s'envolent
  P({ pts: rect(196, 96, 250, 60, 3, 2), fill: "#d9482f", stock: "sugar", lift: 6, jmp: 0 });
  for (let k = 4; k >= 1; k--) {
    const t0 = tSem - 0.25 + (k - 1) * 0.3;
    P({
      pts: rect(200, 150, 242, 190, k, 2),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t < t0 + 0.6,
      anim: (t) => {
        const u = lin(t, t0, t0 + 0.6);
        return { x: -260 * u, y: 420 * u * u, r: -70 * u, a: 1 - E(u, 0.7, 1) };
      },
      over: (w, h) =>
        `<text x="${w / 2}" y="60" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">SEMAINE</text><text x="${w / 2}" y="${h - 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="#d9482f">${k}</text>`,
    });
    sfx(t0, "tic", 0.24);
  }
  P({
    pts: rect(200, 150, 242, 190, 9, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<text x="${w / 2}" y="60" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">SEMAINE</text><text x="${w / 2}" y="${h - 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="#d9482f">5</text>`,
  });
  // ===== plus loin : la table où l'on sonne la meule =====
  const ZX = 6000,
    MX = ZX + 820,
    TY = 760, // le dessus de la table
    NX = ZX + 1500;
  mur(ZX - 500, 2920);
  lueur(ZX + 900, 300, 1100, 700, "#ffd58a", { a: 0.6 });
  // des meules au fond
  for (let c = 0; c < 4; c++) meule(ZX + 160 + c * 560, 330, { s: 0.74, b: 1, lift: 3 });
  P({ pts: rect(ZX - 100, 330, 2120, 26, 3, 2), fill: "#7a4f24", stock: "kraft", lift: 5, jmp: 0 });
  // le nounours fromager et son petit marteau
  const tape = (t) => {
    let v = 0;
    for (const t0 of [tTapent, tTapent + 0.42, tMarteau + 0.1, tSonne - 0.1, tSonne + 0.32])
      v = Math.max(v, 1 - Math.abs(t - t0) / 0.13);
    return Math.max(0, v);
  };
  const brasN = (t, d) =>
    d < 0
      ? t < tTapent - 0.4
        ? kf(t, [
            [tSavent, 14],
            [tSavent + 0.3, 150],
            [tSans, 150],
            [tSans + 0.3, 20],
          ])
        : t < tLa + 0.2
          ? 108 -
            24 * tape(t) +
            30 * E(t, tEcoutent - 0.2, tEcoutent + 0.1) * (1 - E(t, tSonne - 0.5, tSonne - 0.3))
          : kf(t, [
              [tTrop - 0.1, 110],
              [tTrop + 0.2, 140],
            ])
      : kf(t, [
          [tTrop - 0.1, 14],
          [tTrop + 0.2, 138],
        ]);
  const ecoute = (t) =>
    E(t, tEcoutent - 0.2, tEcoutent + 0.1) * (1 - E(t, tSonne - 0.5, tSonne - 0.3));
  nounours(NX, TY + 100, {
    s: 2,
    bras: brasN,
    peur: (t) => t > tCreux && t < tLa + 0.3,
    anim: (t) => ({ r: -10 * ecoute(t), x: -40 * ecoute(t), y: -20 * wob(t, tTrop, 3.5, 5) }),
  });
  toque(NX, TY - 346, {
    s: 1.75,
    anim: (t) => ({
      r: -10 * ecoute(t),
      x: -110 * ecoute(t),
      y: 20 * ecoute(t) - 20 * wob(t, tTrop, 3.5, 5) - 30 * wob(t, tTrop + 0.05, 3, 4),
    }),
  });
  // la grosse meule sur la table : pleine à l'œil, puis on « voit » les trous quand ça sonne creux
  const VOIR = tCreux - 0.1;
  for (const k of [0, 1])
    P({
      pts: meulePts(MX, TY, 900, 300, 1),
      smooth: true,
      fill: k ? JAUNE : CROUTE,
      stock: k ? "coton" : "roche",
      lift: 6,
      jmp: 0,
      flow: true,
      pivot: [MX, TY],
      show: (t) => (t >= VOIR ? 1 : 0) === k,
      anim: (t) => ({ sy: 1 - 0.03 * tape(t), y: 0 }),
      extra: (w, h) =>
        k
          ? `<path d="${smoothD(meulePts(w / 2, h - 26, 900, 300, 1))}" fill="none" stroke="${CROUTE}" stroke-width="44"/>` +
            trousSvg(
              w,
              h,
              [
                [0.2, 0.56, 44],
                [0.34, 0.36, 34],
                [0.46, 0.62, 52],
                [0.6, 0.38, 40],
                [0.72, 0.64, 36],
                [0.82, 0.44, 28],
                [0.3, 0.76, 22],
                [0.58, 0.8, 24],
              ],
              1,
            )
          : `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.3}" ry="${h * 0.14}" fill="#f0c65e" opacity=".7"/><rect x="${w * 0.36}" y="${h * 0.5}" width="${w * 0.28}" height="${h * 0.28}" rx="10" fill="none" stroke="#b9801c" stroke-width="7"/><text x="${w / 2}" y="${h * 0.71}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="#b9801c">EMMENTAL</text>`,
    });
  sfx(VOIR, "chime", 0.34);
  // le couteau qu'on n'utilise pas
  group(
    {
      pivot: [MX - 100, TY - 520],
      show: (t) => t > tSans - 0.3 && t < tTapent - 0.3,
      anim: (t) => ({
        y: -200 * (1 - E(t, tSans - 0.3, tSans - 0.05)),
        r: 6 * wob(t, tSans, 4, 6),
      }),
    },
    () => {
      P({
        pts: [
          [MX - 330, TY - 540],
          [MX + 20, TY - 556],
          [MX + 50, TY - 530],
          [MX + 20, TY - 500],
          [MX - 330, TY - 500],
        ],
        fill: "#dfe2e8",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: rrect(MX + 20, TY - 560, 190, 60, 22, 4),
        fill: "#2b2b2b",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
    },
  );
  interdit(MX - 100, TY - 520, 150, { tin: tSans + 0.05, tout: tTapent - 0.3 });
  // le marteau : il suit la patte gauche du nounours
  group(
    {
      pivot: [NX - 112, TY + 100 - 236],
      show: (t) => t > tTapent - 0.4,
      anim: (t) => ({ r: brasN(t, -1) }),
    },
    () => {
      const hx = NX - 112 - 12,
        hy = TY + 100 - 236 + 180,
        pts = tourne(rect(hx - 9, hy - 10, 18, 150), hx, hy, 0),
        tete = rrect(hx - 44, hy + 130, 88, 46, 12, 3);
      P({ pts, fill: "#b0763a", stock: "kraft", lift: 5, jmp: 0 });
      P({ pts: tete, fill: "#56616e", stock: "sugar", lift: 6, jmp: 0 });
    },
  );
  for (const [t0, creux] of [
    [tTapent, 0],
    [tTapent + 0.42, 0],
    [tMarteau + 0.1, 0],
    [tSonne - 0.1, 1],
    [tSonne + 0.32, 1],
  ]) {
    sfx(t0, creux ? "toc-creux" : "tic", creux ? 0.6 : 0.4);
    ondes(MX + 330, TY - 330, {
      n: 2,
      dir: -110,
      half: 0.7,
      r0: 40,
      r1: creux ? 300 : 180,
      period: 0.5,
      w: 12,
      fill: "#fff6c8",
      show: (t) => t > t0 && t < t0 + 0.5,
    });
  }
  // la table
  P({
    pts: rect(ZX - 100, TY, 2120, 50, 3, 2),
    fill: "#a8743f",
    stock: "board",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(ZX - 100, TY + 46, 2120, 500),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  S.cam = (t) =>
    t < T0 - 0.5
      ? camKeys([
          [C0 - 0.2, { x: 1100, y: 560, z: 1.2 }],
          [tRange + 0.4, { x: 960, y: 560, z: 1.14 }, "lin"],
          [tChaude - 0.2, { x: 1000, y: 540, z: 1.16 }, "lin"],
          [tChaude + 0.3, { x: 1380, y: 430, z: 1.7 }, "io"],
          [tSem - 0.5, { x: 1380, y: 426, z: 1.74 }, "lin"],
          [tSem - 0.15, { x: 660, y: 470, z: 1.5 }, "io"],
          [C.REGAL1 + 0.3, { x: 720, y: 500, z: 1.4 }, "lin"],
        ])(t)
      : camKeys([
          [T0 - 0.2, { x: ZX + 1000, y: 520, z: 1.24 }],
          [tSans, { x: ZX + 940, y: 500, z: 1.34 }, "lin"],
          [tTapent - 0.3, { x: ZX + 960, y: 480, z: 1.3 }, "lin"],
          [tTapent, { x: ZX + 1060, y: 500, z: 1.6 }, "io"],
          [tEcoutent, { x: ZX + 1060, y: 500, z: 1.66 }, "lin"],
          [tSonne - 0.3, { x: ZX + 1000, y: 520, z: 1.5 }, "io"],
          [tCreux, { x: ZX + 900, y: 560, z: 1.7 }, "io"],
          [tLa + 0.2, { x: ZX + 880, y: 564, z: 1.78 }, "lin"],
          [tTrop + 0.3, { x: ZX + 1060, y: 480, z: 1.24 }, "io"],
          [C.SODA1 + 0.3, { x: ZX + 1070, y: 470, z: 1.3 }, "lin"],
        ])(t);
  S.ones = (t) => t > tTapent - 0.2 && t < tLa;
}
// ===== Décor E : l'étable, pendant la traite =====
{
  const S = set(
    "E",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    E0 = C.ETABLE1,
    tLait = cue("d-2", "lait"),
    tTraite = cue("d-2", "traite"),
    GY = 880,
    VX = 900; // la vache
  P({
    pts: rect(-500, -500, 2920, 1500),
    fill: "#b9814a",
    stock: "board",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  lueur(300, 200, 800, 600, "#fff3c4", { a: 0.5 });
  // la paille par terre
  P({
    pts: band(-500, 2420, GY - 30, GY + 600, 3, 24, 80),
    fill: "#e6c35a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 60 },
        (_, i) =>
          `<path d="M${f1(rnd(i) * w)} ${f1(30 + rnd(i * 3 + 1) * 200)}l${f1(40 + rnd(i * 5) * 50)} ${f1(-20 + rnd(i * 7) * 30)}" stroke="#c9a23a" stroke-width="5" stroke-linecap="round"/>`,
      ).join(""),
  });
  // le râtelier plein de foin, au-dessus
  P({
    pts: blob(1250, 250, 430, 130, 16, 4, 0.22),
    smooth: true,
    fill: "#e2bc4a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 50 },
        (_, i) =>
          `<path d="M${f1(rnd(i + 3) * w)} ${f1(rnd(i * 3 + 2) * h)}l${f1(30 + rnd(i * 5) * 60)} ${f1(-30 + rnd(i * 7) * 60)}" stroke="#b9902a" stroke-width="5" stroke-linecap="round"/>`,
      ).join(""),
  });
  P({
    pts: rect(820, 280, 860, 110),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    free:
      Array.from(
        { length: 9 },
        (_, i) =>
          `<path d="M${840 + i * 102} 270L${860 + i * 96} 400" stroke="#7a4f24" stroke-width="14" stroke-linecap="round"/>`,
      ).join("") +
      `<path d="M810 280H1700M830 400H1680" stroke="#7a4f24" stroke-width="18" stroke-linecap="round"/>`,
  });
  // --- la vache ---
  const tache = (cx, cy, rx, ry) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${INK}"/>`;
  // les pattes arrière-plan, la queue
  for (const dx of [-250, 210])
    P({
      pts: rect(VX + dx, GY - 250, 54, 250, dx, 2),
      fill: "#e9e4da",
      stock: "coton",
      lift: 3,
      jmp: 0,
    });
  P({
    pts: strip(
      [
        [VX - 330, GY - 520],
        [VX - 380, GY - 420],
        [VX - 390, GY - 300],
      ],
      16,
      10,
    ),
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 3,
    jmp: 0,
    pivot: [VX - 330, GY - 520],
    flow: true,
    anim: (t) => ({ r: 16 * Math.sin(t * 4) }),
  });
  // le pis
  P({
    pts: blob(VX - 130, GY - 250, 90, 66, 12, 2, 0.08),
    smooth: true,
    fill: "#f4b8c4",
    stock: "coton",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="${w * 0.24}" y="${h * 0.7}" width="18" height="50" rx="9" fill="#e89aaa"/><rect x="${w * 0.6}" y="${h * 0.7}" width="18" height="50" rx="9" fill="#e89aaa"/>`,
  });
  P({
    pts: rrect(VX - 340, GY - 560, 700, 330, 130, 6),
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      tache(w * 0.24, h * 0.3, 110, 80) +
      tache(w * 0.62, h * 0.66, 130, 76) +
      tache(w * 0.84, h * 0.2, 60, 54),
  });
  for (const dx of [-310, 270])
    P({
      pts: rect(VX + dx, GY - 270, 60, 270, dx, 2),
      fill: "#fbf8f0",
      stock: "coton",
      lift: 7,
      jmp: 0,
      extra: (w, h) => `<rect x="0" y="${h - 36}" width="${w}" height="36" fill="${INK}"/>`,
    });
  // la tête : elle mâche
  group(
    {
      pivot: [VX + 330, GY - 520],
      anim: (t) => ({ r: 4 * Math.sin(t * 3), y: 6 * Math.sin(t * 6) }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          pts: oval(VX + 400 + d * 100, GY - 640, 46, 26, 12),
          smooth: true,
          fill: INK,
          stock: "coton",
          lift: 4,
          jmp: 0,
          rot: d * 24,
        });
      P({
        pts: rrect(VX + 300, GY - 690, 200, 250, 80, 6),
        smooth: true,
        fill: "#fbf8f0",
        stock: "coton",
        lift: 8,
        jmp: 0,
        extra: (w, h) => tache(w * 0.2, h * 0.24, 50, 60),
        over: (w, h) =>
          `<circle cx="${w * 0.3}" cy="${h * 0.38}" r="10" fill="${INK}"/><circle cx="${w * 0.7}" cy="${h * 0.38}" r="10" fill="${INK}"/>`,
      });
      P({
        pts: oval(VX + 400, GY - 470, 96, 62, 16),
        smooth: true,
        fill: "#f4b8c4",
        stock: "coton",
        lift: 9,
        jmp: 0,
        flow: true,
        anim: (t) => ({ x: 8 * Math.sin(t * 9), sy: 1 + 0.06 * Math.sin(t * 9) }),
        over: (w, h) =>
          `<ellipse cx="${w * 0.34}" cy="${h * 0.4}" rx="9" ry="12" fill="#c9788a"/><ellipse cx="${w * 0.66}" cy="${h * 0.4}" rx="9" ry="12" fill="#c9788a"/>`,
      });
      // un brin de foin dans la bouche
      P({
        pts: rect(VX + 470, GY - 452, 110, 9),
        fill: "#c9a23a",
        stock: "kraft",
        lift: 5,
        jmp: 0,
        rot: 14,
        pivot: [VX + 470, GY - 448],
        flow: true,
        anim: (t) => ({ r: 10 * Math.sin(t * 9) }),
      });
    },
  );
  // --- le seau, le lait qui gicle ---
  const SX = VX - 130;
  for (let i = 0; i < 2; i++)
    P({
      pts: rect(SX - 34 + i * 54, GY - 196, 10, 110),
      fill: "#fbf8f0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => Math.floor(t * 5 + i) % 2 === 0,
    });
  P({
    pts: oval(SX, GY - 126, 120, 22, 18),
    smooth: true,
    fill: "#fbf8f0",
    stock: "none",
    lift: 0,
    jmp: 0,
  });
  P({
    pts: [
      [SX - 130, GY - 130],
      [SX + 130, GY - 130],
      [SX + 104, GY + 10],
      [SX - 104, GY + 10],
    ],
    fill: "#9aa6b2",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.24}" width="${w}" height="12" fill="#7c8794"/><rect x="0" y="${h * 0.7}" width="${w}" height="12" fill="#7c8794"/>`,
  });
  sfx(E0 + 0.2, "goutte", 0.3);
  // --- les poussières de foin qui tombent dans le lait ---
  for (let i = 0; i < 12; i++) {
    const x0 = 880 + rnd(i * 3 + 1) * 700,
      per = 1.8 + rnd(i) * 0.8,
      vedette = i === 0;
    P({
      pts: rect(x0, 380, vedette ? 30 : 18, vedette ? 9 : 6),
      fill: vedette ? "#8a6a1c" : "#b9902a",
      stock: "kraft",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => !vedette || t < tLait + 0.15,
      anim: (t) => {
        if (vedette) {
          const u = E(t, E0 + 0.1, tLait + 0.1);
          return {
            x: (SX - 10 - x0) * u + 30 * Math.sin(u * 9),
            y: (GY - 136 - 380) * u,
            r: 300 * u,
          };
        }
        const u = modulo((t - E0) / per + rnd(i * 7), 1);
        return {
          x: 40 * Math.sin(u * 7 + i) - 60 * u,
          y: 460 * u,
          r: 400 * u + i * 40,
          a: 1 - E(u, 0.8, 1),
        };
      },
    });
  }
  // un rond jaune qui suit la poussière vedette
  P({
    pts: bague(880 + rnd(1) * 700 + 15, 384, 44, 9, 40),
    fill: "#ffd84a",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t < tLait + 0.15,
    anim: (t) => {
      const x0 = 880 + rnd(1) * 700,
        u = E(t, E0 + 0.1, tLait + 0.1);
      return {
        x: (SX - 10 - x0) * u + 30 * Math.sin(u * 9),
        y: (GY - 136 - 380) * u,
        s: 1 + 0.2 * Math.sin(t * 14),
      };
    },
  });
  eclat(SX, GY - 130, tLait + 0.12, { n: 6, r: 60 });
  sfx(tLait + 0.12, "plouf", 0.3);
  S.cam = camKeys([
    [E0 - 0.2, { x: 1100, y: 520, z: 1.1 }],
    [tLait - 0.2, { x: 1000, y: 560, z: 1.26 }, "lin"],
    [tLait + 0.2, { x: 820, y: 660, z: 2.0 }, "io"],
    [C.FOIN1 + 0.3, { x: 810, y: 670, z: 2.14 }, "lin"],
  ]);
}
// ===== Décor L : le laboratoire des chercheurs suisses =====
{
  const S = set(
    "L",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    L0 = C.LABO1,
    tSuisses = cue("d-2", "suisses"),
    tTrouve = cue("d-2", "trouvé"),
    tAn = cue("d-2", "2015"),
    GY = 880;
  P({
    pts: rect(-500, -500, 2920, 1500),
    fill: "#dfe9f0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".1"/>`,
  });
  P({
    pts: rect(-500, GY, 2920, 500),
    fill: "#9fb4c4",
    stock: "sugar",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".18"/>`,
  });
  // la fenêtre : les Alpes
  fenetre(90, 150, 430, 360, {
    sky: "#a9dcf5",
    inside: (bx, x, y, w, h) => {
      P({
        into: bx,
        pts: [
          [x, y + h],
          [x + w * 0.16, y + h * 0.46],
          [x + w * 0.34, y + h * 0.7],
          [x + w * 0.58, y + h * 0.18],
          [x + w * 0.8, y + h * 0.62],
          [x + w, y + h * 0.4],
          [x + w, y + h],
        ],
        fill: "#7fa0b8",
        lift: 0,
        jmp: 0,
        extra: (W, H) =>
          `<path d="M${W * 0.5} ${H * 0.2}L${W * 0.58} 0L${W * 0.67} ${H * 0.22}L${W * 0.6} ${H * 0.16}Z" fill="#fff"/><path d="M${W * 0.1} ${H * 0.42}L${W * 0.16} ${H * 0.34}L${W * 0.22} ${H * 0.46}Z" fill="#fff"/>`,
      });
    },
  });
  // le drapeau suisse
  P({ pts: rect(620, 120, 14, 330), fill: "#8a8f98", lift: 3, jmp: 0 });
  P({
    pts: rect(634, 130, 200, 200, 3, 2),
    fill: "#d9382f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [634, 230],
    flow: true,
    anim: (t) => ({ sx: 1 + 0.05 * Math.sin(t * 5), s: 1 + 0.16 * wob(t, tSuisses, 4, 6) }),
    over: (w, h) =>
      `<rect x="${w * 0.4}" y="${h * 0.18}" width="${w * 0.2}" height="${h * 0.64}" fill="#fff"/><rect x="${w * 0.18}" y="${h * 0.4}" width="${w * 0.64}" height="${h * 0.2}" fill="#fff"/>`,
  });
  // le scanner : un grand anneau, une meule sur son chariot
  const SX = 1340;
  P({
    pts: bague(SX, GY - 330, 250, 130, 60),
    fill: "#eef2f6",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    extra: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="196" fill="none" stroke="#3f7fb0" stroke-width="10"/>`,
  });
  P({
    pts: rrect(SX - 330, GY - 70, 660, 70, 16, 3),
    fill: "#c9d4de",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  meule(SX, GY - 250, {
    s: 0.6,
    b: 1,
    lift: 4,
    anim: (t) => ({ x: -380 * (1 - E(t, L0 + 0.1, L0 + 0.7)) }),
  });
  P({
    pts: rect(SX - 660, GY - 252, 1000, 22),
    fill: "#8a8f98",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // le rayon qui balaie la meule
  P({
    pts: rect(SX - 8, GY - 470, 16, 260),
    fill: "#7fe0ff",
    alpha: 0.7,
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > L0 + 0.7,
    anim: (t) => ({ x: 130 * Math.sin((t - L0) * 5) }),
  });
  sfx(L0 + 0.7, "vibreur", 0.2);
  // l'écran : la meule vue de l'intérieur, avec ses trous
  P({
    pts: rrect(1640, 150, 420, 320, 20, 4),
    fill: "#1c2a3a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<rect x="16" y="16" width="${w - 32}" height="${h - 32}" rx="10" fill="#0f1c2a"/><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.36}" ry="${h * 0.26}" fill="#3fd0a0" opacity=".85"/>` +
      [
        [0.36, 0.44, 20],
        [0.5, 0.56, 26],
        [0.62, 0.42, 18],
        [0.44, 0.62, 12],
        [0.68, 0.58, 14],
      ]
        .map(([u, v, r]) => `<circle cx="${w * u}" cy="${h * v}" r="${r}" fill="#0f1c2a"/>`)
        .join(""),
  });
  // la chercheuse
  savant(960, GY, {
    s: 0.86,
    hair: "#7a4f24",
    lunettes: true,
    pose: (t) => ({
      aL: 20,
      aR: t > tTrouve - 0.1 ? 150 : 30,
      brows: t > tTrouve - 0.1 ? 1 : 0,
      eyes: t > tTrouve - 0.1 && t < tTrouve + 0.8 ? 2 : 0,
      mouth: t > tTrouve - 0.1 ? 1 : 0,
      look: t < tTrouve - 0.1 ? [8, 0] : [0, 0],
    }),
    anim: (t) => ({ y: -30 * wob(t, tTrouve - 0.05, 3.6, 5) }),
  });
  // l'ampoule de l'idée
  P({
    pts: oval(1090, 150, 60, 70, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tTrouve - 0.05,
    snd: "chime",
    from: [0, 60, -20],
    anim: (t) => ({ s: 1 + 0.08 * Math.sin(t * 10) }),
    over: (w, h) =>
      `<rect x="${w * 0.34}" y="${h * 0.84}" width="${w * 0.32}" height="${h * 0.16}" fill="#8a8f98"/>`,
  });
  lueur(1090, 150, 200, 200, "#fff3a8", { a: 0.7, show: (t) => t > tTrouve });
  // le calendrier « 2015 »
  P({
    pts: rect(180, 600, 300, 210, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    rot: -4,
    tin: tAn - 0.1,
    from: [0, -80, 12],
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="56" fill="#d9482f"/><text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="${INK}">2015</text>`,
  });
  S.cam = camKeys([
    [L0 - 0.2, { x: 1100, y: 520, z: 1.06 }],
    [tTrouve - 0.2, { x: 1080, y: 510, z: 1.14 }, "lin"],
    [tTrouve + 0.2, { x: 1010, y: 430, z: 1.44 }, "io"],
    [tAn - 0.2, { x: 1010, y: 426, z: 1.48 }, "lin"],
    [tAn + 0.2, { x: 860, y: 520, z: 1.12 }, "io"],
    [C.GRAIN1 + 0.3, { x: 850, y: 520, z: 1.16 }, "lin"],
  ]);
}

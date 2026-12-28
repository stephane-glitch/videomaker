/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor T : la chambre de Zoé, vue de côté. 1) le pli du tapis  2) l'escargot champion traverse la chambre =====
{
  const S = set(
    "T",
    [
      ["world", 1],
      ["front", 1.2, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const T0 = COUPE.TAPIS,
    SOL = 900,
    tComment = cue("b-7", "comment"),
    tPousser = cue("b-7", "pousser"),
    tEssaie = cue("b-8", "Essaie"),
    tTapis = cue("b-8", "tapis"),
    tFais = cue("b-8", "Fais"),
    tPli = cue("b-8", "pli"),
    tBout = cue("b-8", "bout"),
    tPousse = cue("b-8", "pousse"),
    tJusqu = cue("b-8", "jusqu"),
    tFinB8 = lineEnd("b-8"),
    tOh = cue("b-9", "Oh"),
    tAvance = cue("b-9", "avancé"),
    tPetit = cue("b-9", "petit"),
    tVoila = cue("b-10", "Voilà"),
    // le tapis : de A à B au début ; un pli « mange » D de longueur
    A = 430,
    B = 1560,
    D = 100,
    W = 190, // la largeur du pli au sol
    HP = 92, // sa hauteur
    // 1) le pli se forme au bout (la queue du tapis avance de D)  2) il traverse  3) il s'aplatit (l'avant avance de D)
    forme = (t) => E(t, tPli - 0.25, tBout + 0.1),
    arrive = tFinB8 + 0.45,
    voyage = (t) => E(t, tPousse - 0.05, arrive),
    aplati = (t) => E(t, arrive, arrive + 0.3),
    x0 = (t) => A + D * forme(t), // la queue du tapis
    x1 = (t) => B + D * aplati(t), // l'avant du tapis
    pliX = (t) => lerp(A + D + W / 2, B - W / 2 + D * 0.5, voyage(t)),
    pliH = (t) => forme(t) * (1 - aplati(t));
  // ----- la chambre : le mur, la plinthe, le plancher -----
  P({
    pts: rect(-900, -900, 5200, 2000),
    fill: "#f1d7a8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".5"/>`,
  });
  lueur(1300, 300, 1700, 800, "#fff6dc", { a: 0.5 });
  P({
    pts: rect(-900, SOL - 64, 5200, 70, 2, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-900, SOL, 5200, 900),
    fill: "#b98a52",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  // ----- les meubles : le lit à gauche, la table de nuit et sa lampe, l'étagère, le coffre à jouets, la porte à droite -----
  // le lit
  P({
    pts: rrect(-420, SOL - 470, 80, 480, 20, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rrect(-360, SOL - 250, 640, 190, 20, 3),
    fill: "#fbf8f0",
    stock: "coton",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: rrect(-200, SOL - 300, 500, 250, 40, 4),
    fill: "#3d7fb8",
    stock: "coton",
    lift: 6,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".35"/>`,
  });
  P({
    pts: rrect(-340, SOL - 350, 200, 100, 44, 4),
    fill: "#fffdf6",
    stock: "coton",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rrect(250, SOL - 330, 60, 340, 16, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  for (const x of [-350, 240])
    P({ pts: rect(x, SOL - 70, 50, 74, 2, 2), fill: "#6f4520", stock: "kraft", lift: 3, jmp: 0 });
  // un cadre au-dessus du lit : la photo d'une salade
  P({
    pts: rect(-250, 180, 300, 240, 3, 2),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    rot: 2,
  });
  P({
    pts: rect(-226, 204, 252, 192, 3, 2),
    fill: "#d6ecf5",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    rot: 2,
  });
  salade(-100, 370, { s: 0.9, seed: 4 });
  // l'étagère et ses livres
  P({ pts: rect(520, 330, 420, 26, 3, 2), fill: "#8a5a2c", stock: "kraft", lift: 8, jmp: 0 });
  [
    ["#c7503f", 44, 180],
    ["#e0a23a", 36, 150],
    ["#3d7fb8", 50, 200],
    ["#5f9a4c", 40, 164],
    ["#7a5aa0", 46, 186],
    ["#e86a8a", 34, 140],
  ].reduce((x, [c, w, h], i) => {
    P({
      pts: rect(x, 330 - h, w, h, i, 2),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (W, H) =>
        `<rect y="${H * 0.16}" width="${W}" height="${H * 0.08}" fill="#fff" opacity=".6"/>`,
    });
    return x + w + 6;
  }, 540);
  // le globe sur l'étagère
  P({
    pts: oval(880, 270, 50, 50, 20),
    smooth: true,
    fill: "#5aa3d0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.3}q${w * 0.2} ${-h * 0.1} ${w * 0.3} ${h * 0.1}t${w * 0.2} ${h * 0.3}q${-w * 0.3} ${h * 0.1} ${-w * 0.4} ${-h * 0.1}Z" fill="#7fbf62"/>`,
  });
  P({ pts: rect(864, 316, 32, 16, 2, 1), fill: "#6f4520", stock: "kraft", lift: 4, jmp: 0 });
  // la fenêtre et sa pluie, au milieu du mur
  const fb = fenetre(1150, 110, 520, 430, { sky: "#c3d6e2" });
  pluie(1174, 134, 472, 382, 12, { into: fb });
  // le coffre à jouets
  P({
    pts: rrect(2010, SOL - 230, 400, 240, 18, 3),
    fill: "#e0a23a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<rect y="${h * 0.3}" width="${w}" height="10" fill="#8a5a2c" opacity=".6"/><circle cx="${w / 2}" cy="${h * 0.5}" r="16" fill="#8a5a2c"/>`,
  });
  // un ballon et une toupie posés dessus
  P({
    pts: oval(2110, SOL - 290, 64, 64, 20),
    smooth: true,
    fill: "#d9503f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.5}Q${w / 2} ${h * 0.2} ${w} ${h * 0.5}" stroke="#fff" stroke-width="10" fill="none"/>`,
  });
  P({
    pts: [
      [2260, SOL - 330],
      [2330, SOL - 330],
      [2295, SOL - 232],
    ],
    smooth: true,
    fill: "#5f9a4c",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // la porte, tout à droite
  P({
    pts: rect(2620, SOL - 720, 380, 726, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: rect(2650, SOL - 690, 320, 694, 3, 2),
    fill: "#a8683a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<rect x="${w * 0.14}" y="${h * 0.08}" width="${w * 0.72}" height="${h * 0.34}" fill="none" stroke="#6f4520" stroke-width="8" opacity=".5"/><rect x="${w * 0.14}" y="${h * 0.5}" width="${w * 0.72}" height="${h * 0.4}" fill="none" stroke="#6f4520" stroke-width="8" opacity=".5"/><circle cx="${w * 0.14}" cy="${h * 0.48}" r="17" fill="#ffd84a"/>`,
  });
  // la pendule, au-dessus du coffre : pendant la traversée, sa grande aiguille fait un demi-tour (une demi-heure)
  const V5 = COUPE.CHAMBRE,
    tDemi = cue("v-5", "demi"),
    file = (t) => E(t, V5 + 0.5, tDemi + 0.9), // l'accéléré : 0 → 1 pendant que l'escargot traverse
    CKX = 2210,
    CKY = 400;
  P({
    pts: oval(CKX, CKY, 130, 130, 28),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 8}" fill="none" stroke="#d9503f" stroke-width="12"/>` +
      Array.from(
        { length: 12 },
        (_, k) =>
          `<circle cx="${w / 2 + Math.sin((k * Math.PI) / 6) * w * 0.36}" cy="${h / 2 - Math.cos((k * Math.PI) / 6) * h * 0.36}" r="${k % 3 ? 5 : 8}" fill="${INK}"/>`,
      ).join(""),
  });
  // le quart de cadran parcouru en une demi-heure se colore
  for (let k = 0; k < 15; k++)
    P({
      pts: [
        [CKX, CKY],
        [CKX + 96 * Math.sin((k * Math.PI) / 15), CKY - 96 * Math.cos((k * Math.PI) / 15)],
        [
          CKX + 96 * Math.sin(((k + 1.15) * Math.PI) / 15),
          CKY - 96 * Math.cos(((k + 1.15) * Math.PI) / 15),
        ],
      ],
      fill: "#f2b134",
      stock: "none",
      lift: 0,
      jmp: 0,
      alpha: 0.85,
      show: (t) => file(t) * 15 > k + 0.5,
    });
  P({
    pts: rrect(CKX - 6, CKY - 62, 12, 70, 6, 2),
    fill: INK,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [CKX, CKY],
    flow: true,
    anim: (t) => ({ r: 90 + 15 * file(t) }),
  });
  P({
    pts: rrect(CKX - 5, CKY - 100, 10, 108, 5, 2),
    fill: "#d9503f",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [CKX, CKY],
    flow: true,
    anim: (t) => ({ r: 180 * file(t) + (t < V5 ? 0 : 0) }),
  });
  // ----- le tapis -----
  const tapisCol = "#c7503f";
  // un trait de ruban adhésif sur le plancher : là où s'arrêtait le tapis au début
  P({
    pts: rect(B - 7, SOL + 8, 14, 120, 3, 2),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    tin: tTapis - 0.2,
    tout: V5 - 1,
    from: [0, 60, 0],
    snd: "tic",
  });
  // la partie à plat derrière le pli, la partie à plat devant
  P({
    pts: rect(0, SOL - 12, 1000, 26),
    fill: tapisCol,
    stock: "coton",
    lift: 3,
    jmp: 0,
    pivot: [0, SOL],
    flow: true,
    rim: false,
    anim: (t) => {
      const h = pliH(t),
        fin = h > 0.02 ? pliX(t) - W / 2 + 6 : x1(t);
      return { x: x0(t), sx: Math.max(0.001, (fin - x0(t)) / 1000) };
    },
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".7"/>`,
  });
  P({
    pts: rect(-1000, SOL - 12, 1000, 26),
    fill: tapisCol,
    stock: "coton",
    lift: 3,
    jmp: 0,
    pivot: [0, SOL],
    flow: true,
    rim: false,
    show: (t) => pliH(t) > 0.02,
    anim: (t) => ({ x: x1(t), sx: Math.max(0.001, (x1(t) - (pliX(t) + W / 2 - 6)) / 1000) }),
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".7"/>`,
  });
  // le pli : une bosse (trois hauteurs de rechange : il se forme, il voyage, il s'aplatit)
  const bosse = (h) =>
    strip(
      Array.from({ length: 21 }, (_, k) => {
        const u = k / 20;
        return [(u - 0.5) * W, SOL + 1 - h * Math.sin(Math.PI * u) ** 1.6];
      }),
      26,
    );
  [0.3, 0.65, 1].forEach((hh, k) =>
    P({
      pts: bosse(HP * hh),
      fill: tapisCol,
      stock: "coton",
      lift: 3,
      jmp: 0,
      pivot: [0, SOL],
      flow: true,
      rim: false,
      show: (t) => {
        const h = pliH(t);
        return h > 0.02 && (h < 0.45 ? 0 : h < 0.82 ? 1 : 2) === k;
      },
      anim: (t) => ({ x: pliX(t) }),
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".7"/>`,
    }),
  );
  // les franges, aux deux bouts
  for (const e of [0, 1])
    for (let k = 0; k < 4; k++)
      P({
        pts: rect(0, SOL - 8 + k * 6, 26, 4),
        fill: "#f2e2b8",
        stock: "none",
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ x: e ? x1(t) : x0(t) - 26 }),
      });
  // ----- les dominos, juste devant le tapis : quand le tapis avance, il pousse le premier -----
  const NDOM = 6,
    choc = arrive + 0.14;
  for (let k = 0; k < NDOM; k++) {
    const dx = B + 46 + k * 62,
      tk = choc + k * 0.11;
    P({
      pts: rrect(dx - 9, SOL - 104, 18, 104, 5, 2),
      fill: ["#fffdf6", "#f2b134", "#2c7fb8", "#5f9a4c", "#e86a8a", "#fffdf6"][k],
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [dx + 9, SOL],
      flow: true,
      tin: tTapis - 0.1 + k * 0.06,
      tout: V5 - 1,
      from: [0, -80, 0],
      snd: k % 2 ? false : "tic",
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h * 0.26}" r="4.5" fill="${INK}"/><circle cx="${w / 2}" cy="${h * 0.7}" r="4.5" fill="${INK}"/><path d="M2 ${h / 2}H${w - 2}" stroke="${INK}" stroke-width="2.5" opacity=".6"/>`,
      anim: (t) => ({
        x: k === 0 ? D * aplati(t) * 0.25 : 0,
        r:
          (k === NDOM - 1 ? 90 : 66) * EASES.in(lin(t, tk, tk + 0.24)) +
          3 * wob(t, tk + 0.24, 6, 9),
      }),
    });
    sfx(tk + 0.22, "tic", 0.34);
  }
  // ----- le nounours : assis au bout du tapis ; il fait le pli, puis il le pousse en avançant par petits bonds -----
  const NX0 = A - 75,
    nx = (t) => (t < arrive + 5 ? pliX(t) - (A + D + W / 2) : 0),
    bond = (t) =>
      voyage(t) > 0.01 && voyage(t) < 0.99 ? Math.abs(Math.sin((t - tPousse) * 7.5)) : 0;
  nounours(NX0, SOL + 4, {
    s: 2,
    show: (t) => t < V5 - 1,
    peur: (t) => t > arrive && t < tAvance + 0.6,
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [tComment, 14],
            [tComment + 0.3, 150, "back"],
            [tEssaie, 150],
            [tFais, 20],
            [tPli - 0.3, 58, "io"],
            [arrive, 50],
            [arrive + 0.25, 150, "back"],
            [tAvance + 0.8, 150],
            [tPetit, 30],
            [tVoila, 30],
            [tVoila + 0.2, 150, "back"],
          ])
        : kf(t, [
            [arrive, 14],
            [arrive + 0.25, 150, "back"],
            [tAvance + 0.8, 150],
            [tPetit, 14],
            [tVoila, 14],
            [tVoila + 0.2, 150, "back"],
          ]),
    anim: (t) => ({
      x: nx(t),
      y:
        -26 * bond(t) -
        40 * Math.abs(wob(t, arrive + 0.2, 2.6, 4)) -
        30 * Math.abs(wob(t, tVoila, 3, 5)),
      r:
        5 * Math.sin(t * 2) * E(t, tComment, tComment + 0.3) * (1 - E(t, tEssaie, tFais)) +
        6 * E(t, tPousse, tPousse + 0.3) * (1 - aplati(t)),
    }),
  });
  for (let k = 0; k < 7; k++) sfx(tPousse + 0.2 + k * 0.42, "tic", 0.2);
  // la souris essaie de pousser le nounours (« pousser quelqu'un ») : rien ne bouge
  souris(NX0 - 210, SOL + 4, {
    s: 0.85,
    show: (t) => t < V5 - 1,
    bras: (t, d) =>
      d > 0
        ? 96 * (1 - E(t, tEssaie, tEssaie + 0.4)) + 14
        : 14 + 120 * E(t, arrive + 0.2, arrive + 0.4) * (1 - E(t, tPetit, tPetit + 0.3)),
    peur: (t) => t > arrive,
    anim: (t) => ({
      x:
        60 * (1 - E(t, tEssaie, tEssaie + 0.5)) +
        6 * Math.sin(t * 26) * (1 - E(t, tEssaie - 0.2, tEssaie)) +
        (nx(t) > 1 ? nx(t) * 0.92 : 0),
      r: 16 * (1 - E(t, tEssaie, tEssaie + 0.4)),
      y:
        -20 * Math.abs(Math.sin(t * 7)) * (voyage(t) > 0.01 && voyage(t) < 0.99 ? 1 : 0) -
        34 * Math.abs(wob(t, arrive + 0.3, 3, 4)),
    }),
  });
  // « d'un tout petit peu » : la double flèche entre le ruban et le nouveau bord du tapis
  P({
    pts: [
      [B + 6, SOL + 60],
      [B + 30, SOL + 40],
      [B + 30, SOL + 52],
      [B + D - 30, SOL + 52],
      [B + D - 30, SOL + 40],
      [B + D - 6, SOL + 60],
      [B + D - 30, SOL + 80],
      [B + D - 30, SOL + 68],
      [B + 30, SOL + 68],
      [B + 30, SOL + 80],
    ],
    fill: "#e0473a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    tin: tAvance - 0.1,
    tout: V5 - 1,
    from: [0, 50, 0],
    snd: "pop",
    flow: true,
    anim: (t) => ({ s: 1 + 0.12 * Math.abs(Math.sin(t * 6)) * E(t, tPetit - 0.2, tPetit) }),
  });
  pointInt(NX0 + 250, SOL - 520, { tin: tComment - 0.1, tout: tEssaie });
  sfx(arrive, "pop", 0.3);
  // ----- 2) plus tard : Archie, le champion, traverse la chambre du lit à la porte -----
  const ax = (t) => 380 + 2200 * file(t);
  traceBave(330, 2640, SOL - 4, {
    h: 14,
    show: (t) => t > V5 - 1,
    grandit: (t) => (ax(t) - 330 - 150) / 2310,
  });
  escargot(0, SOL - 8, {
    s: 0.62,
    dossard: "1",
    show: (t) => t > V5 - 1,
    vagues: () => 1,
    anim: (t) => ({ x: ax(t) }),
  });
  // le nounours attend sur le coffre… et s'endort
  nounours(2210, SOL - 226, {
    s: 1.3,
    show: (t) => t > V5 - 1,
    bras: (t, d) => 14 + 8 * Math.sin(t * 2 + d),
    anim: (t) => ({ r: 14 * E(t, V5 + 1.2, V5 + 2.6), y: 4 * Math.sin(t * 2.2) }),
  });
  letters("Zzz", 2390, SOL - 560, {
    size: 70,
    tin: V5 + 2.4,
    dt: 0.3,
    snd: false,
    anim: (t, st, i) => ({ y: -10 * Math.sin(t * 2 + i), r: 6 * Math.sin(t * 1.7 + i) }),
  });
  S.cam = camKeys([
    [T0 - 0.2, { x: 620, y: 600, z: 1.3 }],
    [tEssaie - 0.2, { x: 640, y: 600, z: 1.36 }, "lin"],
    [tTapis, { x: 1000, y: 560, z: 0.98 }, "io"],
    [tFais, { x: 1010, y: 560, z: 1.0 }, "lin"],
    [tPli - 0.2, { x: 640, y: 680, z: 1.7 }, "io"],
    [tPousse - 0.1, { x: 660, y: 690, z: 1.76 }, "lin"],
    [tPousse + 0.5, { x: 800, y: 680, z: 1.5 }, "io"],
    [arrive - 0.2, { x: 1400, y: 690, z: 1.5 }, "lin"],
    [arrive + 0.5, { x: 1700, y: 760, z: 1.9 }, "io"],
    [tAvance + 0.9, { x: 1720, y: 770, z: 2.0 }, "lin"],
    [tPetit + 0.1, { x: 1630, y: 820, z: 2.6 }, "io"],
    [tVoila - 0.1, { x: 1640, y: 825, z: 2.7 }, "lin"],
    [tVoila + 0.3, { x: 1400, y: 640, z: 1.3 }, "io"],
    [COUPE.PLI + 0.3, { x: 1420, y: 640, z: 1.36 }, "lin"],
    // 2) la traversée
    [V5 - 0.3, { x: 560, y: 640, z: 1.3 }, "hold"],
    [V5 + 0.5, { x: 600, y: 640, z: 1.32 }, "lin"],
    [tDemi + 0.9, { x: 2300, y: 600, z: 1.18 }, "io"],
    [T("d") + 0.3, { x: 2330, y: 596, z: 1.22 }, "lin"],
  ]);
  S.ones = (t) => t > arrive - 0.1 && t < arrive + 1.1;
}

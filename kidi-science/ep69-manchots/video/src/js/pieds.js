/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// une petite boule de chaleur (ronde, orange) : un seul papier posé en (0, 0), c'est `anim` qui la place
const chaleurB = (r, o = {}) =>
  P({
    pts: oval(0, 0, r, r, 12),
    smooth: true,
    fill: "#ff6a3a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    ...o,
    over: (w, h) =>
      `<circle cx="${w * 0.38}" cy="${h * 0.36}" r="${r * 0.34}" fill="#ffd27a" opacity=".9"/>`,
  });
// le cadre de nuages : on est dans ce que Zoé imagine
function cadreNuages() {
  for (let i = 0; i < 26; i++) {
    const per = (i / 26) * 4,
      x = per < 1 ? per * 1920 : per < 2 ? 1920 : per < 3 ? (3 - per) * 1920 : 0,
      y = per < 1 ? 0 : per < 2 ? (per - 1) * 1080 : per < 3 ? 1080 : (4 - per) * 1080;
    P({
      layer: "hud",
      pts: blob(x, y, 150 + 40 * rnd(i), 120 + 30 * rnd(i * 3), 12, i + 1, 0.12),
      smooth: true,
      fill: "#fffdf6",
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 2 + i) }),
    });
  }
}
// ===== Décor F : la fausse piste. 1) des pieds bien chauds feraient fondre la glace  2) la main sur la vitre gelée =====
{
  const S = set(
    "F",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const F0 = COUPE.CHAUD,
    F1 = COUPE.VITRE,
    FIN = COUPE.EXPRES,
    GY = 600,
    HX = 960,
    X2 = 3200,
    tContraire = cue("f-1", "contraire"),
    tChauds = cue("f-1", "chauds"),
    tPoses = cue("f-1", "posés"),
    tFondre = cue("f-2", "fondre"),
    tFlaque = cue("f-2", "flaque"),
    tChaleur = cue("f-3", "chaleur"),
    tPartirait = cue("f-3", "partirait"),
    tMain = cue("f-3", "main"),
    tVitre = cue("f-3", "vitre"),
    tRefroidit = cue("f-3", "refroidit");
  // ---------- 1) la glace en coupe, et le manchot aux pieds chauds ----------
  P({
    pts: rect(-900, -900, 3200, 2900),
    fill: "#cfe3f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-900, 2300, GY - 300, GY - 40, 3, 110, 260),
    fill: "#eaf5fb",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  // la glace, vue en coupe : de plus en plus bleue en profondeur
  P({
    pts: rect(-900, GY, 3200, 1600),
    fill: "#eaf6fc",
    stock: "sugar",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      `<rect y="170" width="${w}" height="${h}" fill="#bfe0f2"/><rect y="390" width="${w}" height="${h}" fill="#9fcde8"/>` +
      Array.from({ length: 22 }, (_, i) => {
        const cx = rnd(i * 2 + 1) * w,
          cy = 40 + rnd(i * 5 + 3) * 560;
        return `<path d="M${f1(cx)} ${f1(cy)}l${40 + (i % 3) * 26} ${14 - (i % 4) * 9}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
      }).join(""),
  });
  lueur(1500, 130, 700, 460, "#fff6d8", { a: 0.6 });
  const fond = (t) => E(t, tFondre - 0.3, tFlaque - 0.1),
    froid = (t) => E(t, tPartirait - 0.2, tPartirait + 0.6);
  manchot(HX, GY + 14, {
    s: 1.0,
    ailes: (t, e) =>
      8 +
      5 * Math.sin(t * 2) +
      34 * wob(t, tChauds, 3, 4) +
      70 * E(t, tFlaque - 0.3, tFlaque) * (1 - froid(t)),
    tete: (t) => 4 * Math.sin(t * 1.4) + 22 * E(t, tChauds - 0.2, tChauds + 0.2),
    anim: (t) => ({
      y: 54 * fond(t) - 22 * wob(t, tContraire, 4, 6),
      x: 6 * Math.sin(t * 46) * froid(t),
      r: 3 * Math.sin(t * 3),
    }),
  });
  // ses pieds deviennent tout chauds : rouges, avec une lueur
  for (const e of [-1, 1])
    P({
      pts: oval(HX + e * 38 + 10, GY + 6, 44, 18, 10),
      smooth: true,
      fill: "#ff5a36",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      pivot: [HX + e * 38 + 10, GY + 6],
      show: (t) => t > tChauds - 0.3,
      anim: (t) => ({
        s: E(t, tChauds - 0.3, tChauds) + 0.25 * wob(t, tChauds, 5, 6),
        y: 54 * fond(t),
        x: 6 * Math.sin(t * 46) * froid(t),
        a: 1 - 0.75 * froid(t),
      }),
    });
  lueur(HX + 10, GY + 10, 260, 130, "#ff8a4a", {
    a: 0.75,
    flow: true,
    show: (t) => t > tChauds - 0.3,
    anim: (t) => ({
      a: E(t, tChauds - 0.3, tChauds + 0.2) * (1 - 0.8 * froid(t)),
      y: 54 * fond(t),
    }),
  });
  sfx(tChauds, "pop", 0.3);
  // la vapeur
  for (let i = 0; i < 5; i++)
    P({
      pts: blob(0, 0, 26, 18, 9, i + 2, 0.2),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      alpha: 0.8,
      show: (t) => t > tPoses - 0.2 && t < tPartirait + 0.6,
      anim: (t) => {
        const u = modulo((t - tPoses) * 0.7 + i / 5, 1);
        return {
          x: HX - 110 + i * 60 + 26 * Math.sin(u * 7 + i),
          y: GY - 10 - 240 * u + 54 * fond(t),
          s: 0.5 + u,
          a: 0.8 * Math.sin(Math.PI * u) * (1 - froid(t)),
        };
      },
    });
  // la glace fond sous ses pieds : une flaque, et il s'enfonce
  P({
    pts: blob(HX + 10, GY + 34, 250, 62, 14, 6, 0.1),
    smooth: true,
    fill: "#6fc0e6",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    alpha: 0.82,
    pivot: [HX + 10, GY + 6],
    show: (t) => t > tFondre - 0.3,
    anim: (t) => ({ sx: 0.2 + 0.8 * fond(t), sy: fond(t) }),
    extra: (w, h) =>
      `<ellipse cx="${w * 0.3}" cy="${h * 0.3}" rx="${w * 0.16}" ry="${h * 0.1}" fill="#fff" opacity=".7"/>`,
  });
  eclabousse(tFlaque - 0.25, HX - 120, GY + 20, 6, { fill: "#6fc0e6", r: 12, v: 420, seed: 3 });
  eclabousse(tFlaque - 0.2, HX + 150, GY + 20, 6, { fill: "#6fc0e6", r: 12, v: 420, seed: 8 });
  sfx(tFlaque - 0.25, "plouf", 0.4);
  // toute sa chaleur part dans la glace
  for (let i = 0; i < 16; i++)
    chaleurB(15 + (i % 3) * 4, {
      show: (t) => t > tChaleur - 0.4 && t < F1 + 0.3,
      anim: (t) => {
        const u = modulo((t - tChaleur) * 0.55 + i / 16, 1),
          x0 = HX + 10 + ((i % 4) - 1.5) * 34,
          x1 = HX + 10 + (i - 7.5) * 62;
        return {
          x: lerp(x0, x1, u * u),
          y: lerp(GY - 150, GY + 470, u),
          a: Math.min(1, u * 6) * (1 - E(u, 0.7, 1)),
          s: 1 - 0.4 * u,
        };
      },
    });
  // il grelotte : des glaçons lui pendent au bec et aux ailes
  [
    [150, -398, 16, 46],
    [-108, -196, 14, 40],
    [112, -190, 14, 44],
  ].forEach(([dx, dy, w, h], i) =>
    P({
      pts: [
        [HX + dx - w, GY + dy],
        [HX + dx + w, GY + dy],
        [HX + dx, GY + dy + h],
      ],
      fill: "#d8f0fb",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [HX + dx, GY + dy],
      show: (t) => t > tPartirait,
      anim: (t) => ({
        sy: E(t, tPartirait + i * 0.15, tPartirait + 0.5 + i * 0.15),
        y: 54,
        x: 6 * Math.sin(t * 46),
      }),
    }),
  );
  sfx(tPartirait + 0.2, "glacons", 0.3);
  // ---------- 2) la main sur la vitre gelée ----------
  P({
    pts: rect(X2 - 600, -700, 3200, 2500),
    fill: "#7a5236",
    stock: "board",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // la vitre couverte de givre
  P({
    pts: rect(X2 + 240, 60, 1440, 960, 4, 3),
    fill: "#a9d2ea",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    extra: (w, h) =>
      Array.from({ length: 34 }, (_, i) => {
        const side = i % 4,
          u = rnd(i * 3 + 1),
          cx = side === 0 ? u * w : side === 1 ? w : side === 2 ? u * w : 0,
          cy = side === 0 ? 0 : side === 1 ? u * h : side === 2 ? h : u * h,
          L = 170 + 220 * rnd(i * 7),
          a = Math.atan2(h / 2 - cy, w / 2 - cx) + (rnd(i * 5) - 0.5),
          ex = cx + L * Math.cos(a),
          ey = cy + L * Math.sin(a);
        let d = `M${f1(cx)} ${f1(cy)}L${f1(ex)} ${f1(ey)}`;
        for (let k = 1; k < 5; k++) {
          const px = cx + (L * k * Math.cos(a)) / 5,
            py = cy + (L * k * Math.sin(a)) / 5,
            bl = 54 - k * 6;
          d += `M${f1(px)} ${f1(py)}l${f1(bl * Math.cos(a + 0.9))} ${f1(bl * Math.sin(a + 0.9))}M${f1(px)} ${f1(py)}l${f1(bl * Math.cos(a - 0.9))} ${f1(bl * Math.sin(a - 0.9))}`;
        }
        return `<path d="${d}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      }).join("") + `<rect width="${w}" height="${h}" fill="#fff" opacity=".1"/>`,
  });
  // les montants de la fenêtre
  for (const [x, y, w, h] of [
    [200, 20, 1520, 56],
    [200, 1004, 1520, 56],
    [200, 20, 56, 1040],
    [1664, 20, 56, 1040],
    [932, 20, 56, 1040],
  ])
    P({ pts: rect(X2 + x, y, w, h, x + y, 2), fill: "#f6efe2", stock: "sugar", lift: 5, jmp: 0 });
  // le givre fond autour de la main : la vitre redevient claire
  const pose = (t) => E(t, tMain - 0.35, tMain + 0.1),
    gele = (t) => E(t, tRefroidit - 0.5, tRefroidit + 0.3);
  P({
    pts: blob(X2 + 600, 560, 250, 300, 14, 4, 0.1),
    smooth: true,
    fill: "#5f9fc8",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    alpha: 0.85,
    pivot: [X2 + 600, 600],
    show: (t) => t > tMain,
    anim: (t) => ({ s: 0.3 + 0.7 * E(t, tMain, tRefroidit) }),
  });
  for (const bleu of [false, true])
    mainOuverte(X2 + 600, 800, {
      s: 1.5,
      skin: bleu ? "#a9c4e6" : undefined,
      line: bleu ? "#7f9fc8" : undefined,
      sleeve: "#d9482f",
      arm: 420,
      wig: (t) => 0.5 * gele(t),
      show: (t) => (bleu ? gele(t) > 0.01 : true),
      anim: (t) => ({
        y: 900 * (1 - pose(t)),
        x: 7 * Math.sin(t * 46) * gele(t),
        a: bleu ? gele(t) : 1,
      }),
    });
  sfx(tMain - 0.1, "pop", 0.3);
  // la chaleur de la main part dans la vitre
  for (let i = 0; i < 12; i++)
    chaleurB(15, {
      show: (t) => t > tMain && t < FIN + 0.3,
      anim: (t) => {
        const u = modulo((t - tMain) * 0.6 + i / 12, 1),
          a = (i / 12) * Math.PI * 2 + 0.3;
        return {
          x: X2 + 600 + (90 + 330 * u) * Math.cos(a),
          y: 520 + (110 + 330 * u) * Math.sin(a),
          a: Math.min(1, u * 5) * (1 - E(u, 0.6, 1)),
          s: 1 - 0.4 * u,
        };
      },
    });
  cadreNuages();
  S.cam = camKeys([
    [F0 - 0.1, { x: 960, y: 420, z: 1.05 }],
    [tChauds - 0.3, { x: 960, y: 430, z: 1.1 }, "lin"],
    [tChauds + 0.3, { x: 970, y: 580, z: 2.0 }, "io"],
    [tFondre - 0.4, { x: 970, y: 584, z: 2.08 }, "lin"],
    [tFondre + 0.2, { x: 960, y: 470, z: 1.2 }, "io"],
    [tFlaque + 0.3, { x: 960, y: 480, z: 1.26 }, "lin"],
    [tChaleur, { x: 960, y: 700, z: 1.1 }, "io"],
    [F1 - 0.02, { x: 960, y: 720, z: 1.16 }, "lin"],
    [F1, { x: X2 + 880, y: 540, z: 1.1 }, "hold"],
    [tVitre, { x: X2 + 860, y: 540, z: 1.16 }, "lin"],
    [tRefroidit, { x: X2 + 700, y: 520, z: 1.45 }, "io"],
    [FIN + 0.3, { x: X2 + 690, y: 520, z: 1.5 }, "lin"],
  ]);
}
// ===== Décor E : l'escalier. Ceux qui descendent passent leur bouillotte à ceux qui remontent =====
{
  const S = set(
    "E",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const E0 = COUPE.ESCALIER,
    FIN = COUPE.PATTE2,
    tEsc = cue("c-5", "escalier"),
    tDesc = cue("c-5", "descendent"),
    tBouil = cue("c-5", "bouillotte"),
    tPass = cue("c-5", "passent"),
    tRemontent = cue("c-5", "remontent"),
    tJamais = cue("c-5", "jamais"),
    tBas = cue("c-5", "bas"),
    X = (k) => 240 + 140 * k,
    Y = (k) => 200 + 70 * Math.min(k, 11),
    V = 0.9;
  // le mur : chaud en haut à gauche (le corps), froid en bas à droite (les pieds)
  P({
    pts: rect(-900, -900, 3800, 3000),
    fill: "#f1dcc0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    defs: `<linearGradient id="escg" x1="0.2" y1="0.25" x2="0.75" y2="0.7"><stop offset="0" stop-color="#ffb37a"/><stop offset=".5" stop-color="#f3e3cc"/><stop offset="1" stop-color="#8fc0ea"/></linearGradient>`,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#escg)"/>`,
  });
  // en haut : le poêle. En bas : la porte ouverte sur la neige
  P({
    pts: rrect(40, -40, 190, 250, 30, 4),
    fill: "#4a4f5c",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<rect x="${w * 0.2}" y="${h * 0.42}" width="${w * 0.6}" height="${h * 0.36}" rx="12" fill="#ff8a3a"/><path d="M${w * 0.34} ${h * 0.76}q${w * 0.08} ${-h * 0.3} ${w * 0.16} ${-h * 0.1}q${w * 0.06} ${-h * 0.16} ${w * 0.16} ${h * 0.1}z" fill="#ffd84a"/>`,
  });
  P({
    pts: rect(2000, 590, 260, 400, 2, 2),
    fill: "#dff0fa",
    stock: "coton",
    lift: 1,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.7}q${w * 0.3} ${-h * 0.2} ${w} ${-h * 0.1}v${h}h${-w}z" fill="#fff"/><rect width="${w}" height="${h}" fill="none" stroke="#5a4a3a" stroke-width="22"/>`,
  });
  // l'escalier
  const marches = [];
  for (let k = -5; k <= 11; k++) marches.push([X(k) - 70, Y(k)], [X(k) + 70, Y(k)]);
  P({
    pts: [...marches, [3000, Y(11)], [3000, 2100], [-900, 2100], [-900, Y(-5)]],
    fill: "#b98a58",
    stock: "kraft",
    lift: 5,
    rim: false,
    jmp: 0,
    res: 0.7,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".18"/>`,
  });
  // les glaçons de la cave
  for (const [x, w] of [
    [1960, 90],
    [2080, 70],
    [1880, 60],
  ])
    glacon(x, Y(11) - w / 2 + 6, w, { lift: 5 });
  // les souris : quatre descendent (avec une bouillotte), quatre remontent
  const pos = (k) => {
    const k0 = Math.floor(k),
      u = k - k0,
      e = ease(u);
    return [lerp(X(k0), X(k0 + 1), e), lerp(Y(k0), Y(k0 + 1), e) - 26 * Math.sin(Math.PI * u)];
  };
  const tX = (j) => tPass - 0.15 + j * 0.3,
    kc = (j) => 1.7 + 2.25 * j,
    kD = (j, t) => kc(j) + V * (t - tX(j)),
    kM = (j, t) => kc(j) + 0.55 - V * (t - tX(j)),
    donne = (j, t) => E(t, tX(j) - 0.1, tX(j) + 0.3);
  for (let j = 0; j < 4; j++) {
    // celle qui descend
    souris(0, 0, {
      s: 0.62,
      bras: (t, d) => lerp(64, 14, donne(j, t)) + (donne(j, t) > 0.9 ? 6 * Math.sin(t * 30) : 0),
      peur: (t) => t > tX(j) + 0.6,
      anim: (t) => {
        const [x, y] = pos(kD(j, t));
        return { x: x - 26 + (t > tX(j) + 0.6 ? 3 * Math.sin(t * 44) : 0), y };
      },
    });
    // celle qui remonte
    souris(0, 0, {
      s: 0.66,
      bras: (t, d) => lerp(14, 64, donne(j, t)),
      peur: (t) => t < tX(j) - 0.2,
      anim: (t) => {
        const [x, y] = pos(kM(j, t));
        return { x: x + 30 + (t < tX(j) - 0.2 ? 3 * Math.sin(t * 44) : 0), y: y + 16 };
      },
    });
  }
  // les bouillottes : elles changent de pattes au croisement, et repartent vers le haut
  for (let j = 0; j < 4; j++) {
    P({
      pts: rrect(-24, -34, 48, 62, 16, 4),
      fill: "#e0473a",
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const a = pos(kD(j, t)),
          b = pos(kM(j, t)),
          u = donne(j, t);
        return {
          x: lerp(a[0] - 26, b[0] + 30, u),
          y: lerp(a[1] - 64, b[1] + 16 - 68, u) - 30 * Math.sin(Math.PI * u),
          r: 8 * Math.sin(t * 5 + j),
        };
      },
      extra: (w, h) =>
        `<rect x="${w / 2 - 9}" y="0" width="18" height="16" fill="#8a2f1c"/><path d="M${w * 0.3} ${h * 0.5}h${w * 0.4}M${w * 0.3} ${h * 0.66}h${w * 0.4}" stroke="#ffb0a0" stroke-width="5" stroke-linecap="round"/>`,
    });
    sfx(tX(j), "pop", 0.24);
  }
  // en bas, pas de bouillotte : rien n'arrive
  interdit(X(10.4), Y(11) - 330, 80, { tin: tJamais + 0.2, tout: FIN + 0.2 });
  P({
    pts: rrect(X(10.4) - 24, Y(11) - 364, 48, 62, 16, 4),
    fill: "#e0473a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    tin: tJamais + 0.1,
    tout: FIN + 0.2,
    from: [0, -40, 0],
    extra: (w, h) => `<rect x="${w / 2 - 9}" y="0" width="18" height="16" fill="#8a2f1c"/>`,
  });
  S.cam = camKeys([
    [E0 - 0.1, { x: 900, y: 500, z: 1.0 }],
    [tDesc - 0.2, { x: 890, y: 496, z: 1.04 }, "lin"],
    [tDesc + 0.4, { x: 600, y: 340, z: 1.5 }, "io"],
    [tPass - 0.5, { x: 640, y: 380, z: 1.56 }, "lin"],
    [tPass + 0.1, { x: 800, y: 470, z: 1.7 }, "io"],
    [tRemontent + 0.3, { x: 860, y: 480, z: 1.3 }, "lin"],
    [tJamais + 0.3, { x: 1560, y: 800, z: 1.3 }, "io"],
    [FIN + 0.3, { x: 1580, y: 810, z: 1.36 }, "lin"],
  ]);
}
// ===== Décor K : le manchot de profil. Il se balance en arrière, sur les talons et la queue ; plus tard, la neige reste sur son dos =====
{
  const S = set(
    "K",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const K0 = COUPE.TALONS,
    K1 = COUPE.MANTEAU1,
    N0 = COUPE.NEIGE,
    N1 = COUPE.TORTUE1,
    GY = 880,
    KX = 820,
    NX = 1500,
    tTriche = cue("t-1", "triche"),
    tBalance = cue("t-1", "balance"),
    tTalons = cue("t-1", "talons"),
    tQueue = cue("t-1", "queue"),
    tDoigts = cue("t-1", "doigts"),
    tPlus = cue("t-1", "plus"),
    tAssoit = cue("t-2", "assoit"),
    tTabouret = cue("t-2", "tabouret"),
    tNounours = cue("t-2", "Nounours"),
    tEssaie = cue("t-2", "essaie"),
    tRate = cue("t-2", "Raté"),
    tNeige = cue("m-5", "neige"),
    tFond = cue("m-5", "fond"),
    tDos = cue("m-5", "dos");
  fondBanquise(-900, 3700, GY);
  lueur(1500, 200, 800, 520, "#fff6d8", { a: 0.7 });
  cloud(300, 150, 200, { drift: 12, wrap: 2600 });
  for (let i = 0; i < 6; i++)
    mini(-100 + i * 110 + (i % 2) * 30, GY - 140 - (i % 3) * 26, {
      s: 0.44 + (i % 3) * 0.05,
      d: i % 2 ? 1 : -1,
      anim: (t) => ({ r: 5 * Math.sin(t * 4 + i * 1.3) }),
    });
  const enArriere = (t) => E(t, tBalance - 0.3, tBalance + 0.3) * (1 - E(t, K1 + 0.5, K1 + 1)),
    neige = (t) => E(t, N0 - 0.6, tDos + 0.4);
  // les doigts ne touchent plus la glace : on voit le jour dessous
  P({
    pts: [
      [KX + 6, GY + 3],
      [KX + 156, GY + 3],
      [KX + 156, GY - 30],
    ],
    fill: "#ffd84a",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tDoigts && t < tAssoit,
    anim: (t) => ({
      a:
        E(t, tDoigts, tDoigts + 0.3) *
        (0.65 + 0.35 * Math.sin(t * 9)) *
        (1 - E(t, tAssoit - 0.3, tAssoit)),
    }),
  });
  manchotProfil(KX, GY, {
    s: 1.5,
    penche: (t) =>
      -11.6 * enArriere(t) -
      3 * wob(t, tBalance + 0.3, 3, 4) +
      2.5 * Math.sin(t * 2.2) * (1 - enArriere(t)),
    aile: (t) =>
      6 + 5 * Math.sin(t * 2) + 30 * wob(t, tTriche, 3, 4) + 40 * wob(t, tRate + 0.3, 3, 4),
    tete: (t) =>
      3 * Math.sin(t * 1.4) + 10 * E(t, tNounours, tNounours + 0.3) * (1 - E(t, K1, K1 + 0.5)),
    more: (q, b) => {
      // la neige : sur la tête et sur le dos, elle ne fond pas
      [
        [20, -488, 70, 26, 3],
        [-66, -376, 44, 20, 5],
        [112, -436, 34, 9, 7],
        [-66, -52, 30, 11, 9],
      ].forEach(([dx, dy, rx, ry, seed]) =>
        P({
          ...b,
          pts: blob(...q(dx, dy), rx * 1.5, ry * 1.5, 11, seed, 0.14),
          smooth: true,
          fill: "#ffffff",
          stock: "coton",
          lift: 4,
          flow: true,
          pivot: q(dx, dy + ry),
          show: (t) => t > N0 - 0.6,
          anim: (t) => ({ s: neige(t) }),
        }),
      );
    },
  });
  // les deux appuis : le talon et le bout de la queue
  [
    [KX - 6, tTalons],
    [KX - 164, tQueue],
  ].forEach(([x, tc]) =>
    P({
      pts: arrowPts(x, GY + 120, 76, -90, 20),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      pivot: [x, GY + 44],
      show: (t) => t > tc - 0.15 && t < tAssoit,
      anim: (t) => ({
        s: E(t, tc - 0.15, tc + 0.1) - E(t, tAssoit - 0.3, tAssoit),
        y: 8 * Math.sin(t * 6),
      }),
    }),
  );
  sfx(tTalons, "pop", 0.3);
  sfx(tQueue, "pop", 0.3);
  // la souris passe la patte sous les doigts
  souris(KX + 330, GY + 36, {
    s: 0.8,
    bras: (t, d) => (d < 0 ? 14 + 70 * E(t, tPlus - 0.2, tPlus + 0.1) + 12 * Math.sin(t * 9) : 14),
    show: (t) => t < K1 + 1,
    anim: (t) => ({
      x:
        700 * (1 - E(t, tDoigts - 0.5, tDoigts + 0.1)) -
        90 * E(t, tNounours - 0.4, tNounours + 0.1),
      y: -16 * Math.abs(Math.sin(t * 7)) * (t > tRate ? 1 : 0),
    }),
  });
  // le tabouret, sur une carte
  carteTxt(1420, 70, 400, 320, "", {
    tin: tTabouret - 0.3,
    tout: tNounours - 0.1,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<rect x="${W * 0.22}" y="${H * 0.3}" width="${W * 0.56}" height="${H * 0.12}" rx="10" fill="#b98a58"/><path d="M${W * 0.3} ${H * 0.42}L${W * 0.2} ${H * 0.86}M${W * 0.5} ${H * 0.42}V${H * 0.86}M${W * 0.7} ${H * 0.42}L${W * 0.8} ${H * 0.86}" stroke="#8a5a2c" stroke-width="16" stroke-linecap="round"/>`,
  });
  // le nounours essaie… et tombe à la renverse
  const chute = (t) => E(t, tRate - 0.8, tRate - 0.15);
  nounours(NX, GY + 30, {
    s: 1.7,
    bras: (t, d) =>
      20 +
      60 * E(t, tEssaie - 0.1, tEssaie + 0.3) +
      50 * chute(t) +
      20 * Math.sin(t * 9) * chute(t),
    peur: (t) => t > tRate - 0.8,
    show: (t) => t > tNounours - 0.5 && t < K1 + 1,
    anim: (t) => ({
      x: 900 * (1 - E(t, tNounours - 0.5, tNounours + 0.1)),
      r:
        -13 * E(t, tEssaie - 0.1, tEssaie + 0.3) +
        4 * Math.sin(t * 8) * E(t, tEssaie, tEssaie + 0.3) * (1 - chute(t)) +
        103 * chute(t) +
        8 * wob(t, tRate - 0.1, 4, 5),
      y: -40 * Math.sin(Math.PI * chute(t)) - 60 * chute(t),
    }),
  });
  onomato("BOUM !", tRate - 0.15, 1000, 170, { size: 120 });
  sfx(tRate - 0.15, "boing", 0.45);
  label(120, 100, "SUR LES TALONS", { tin: tTalons - 0.1, tout: tDoigts - 0.2 });
  rafales(-200, 2400, 12, (t) => t < K1 + 1);
  // la neige tombe dru pour la fin (m-5)
  rafales(-200, 2400, 26, (t) => t > N0 - 1);
  S.cam = camKeys([
    [K0 - 0.1, { x: KX + 140, y: 520, z: 1.05 }],
    [tBalance - 0.3, { x: KX + 130, y: 520, z: 1.1 }, "lin"],
    [tTalons - 0.2, { x: KX - 30, y: 780, z: 2.3 }, "io"],
    [tDoigts - 0.3, { x: KX - 40, y: 784, z: 2.36 }, "lin"],
    [tDoigts + 0.3, { x: KX + 130, y: 800, z: 2.5 }, "io"],
    [tAssoit - 0.3, { x: KX + 140, y: 800, z: 2.56 }, "lin"],
    [tAssoit + 0.3, { x: KX + 60, y: 560, z: 1.2 }, "io"],
    [tNounours - 0.4, { x: KX + 70, y: 560, z: 1.24 }, "lin"],
    [tNounours + 0.2, { x: 1240, y: 560, z: 1.08 }, "io"],
    [tRate - 0.2, { x: 1250, y: 560, z: 1.12 }, "lin"],
    [tRate + 0.2, { x: NX + 20, y: 700, z: 1.22 }, "io"],
    [K1 + 0.3, { x: NX + 20, y: 696, z: 1.28 }, "lin"],
    [N0 - 0.1, { x: KX + 40, y: 420, z: 1.3 }, "hold"],
    [tNeige, { x: KX + 40, y: 416, z: 1.36 }, "lin"],
    [tFond + 0.2, { x: KX + 10, y: 250, z: 2.1 }, "io"],
    [tDos - 0.2, { x: KX + 10, y: 250, z: 2.16 }, "lin"],
    [tDos + 0.3, { x: KX - 60, y: 420, z: 1.6 }, "io"],
    [N1 + 0.3, { x: KX - 60, y: 416, z: 1.66 }, "lin"],
  ]);
}

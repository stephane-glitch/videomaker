/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor E : l'escalier de l'immeuble. 1. Le monsieur monte, s'arrête, souffle ; la souris le double.
//       Une loupe sur sa jambe : un muscle qui n'a reçu qu'une bille d'oxygène.
//       2. Plus tard (il a arrêté) : il monte d'un bon pas, son cœur bat tranquillement. =====
{
  const S = set(
    "E",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const ES = COUPE.ESCALIER,
    tEssouffles = cue("d-5", "essoufflés"),
    tEscaliers = cue("d-5", "escaliers"),
    tPartie = cue("d-6", "partie"),
    tMusc = cue("d-6", "muscles"),
    tMoins = cue("d-6", "moins"),
    CO = COUPE.CONTINUE,
    SO = COUPE.SOUFFLE,
    tSouffle = cue("f-4", "souffle"),
    tCoeur = cue("f-4", "cœur"),
    tAnnee = cue("f-4", "année"),
    FI = COUPE.FIN,
    EX0 = 200,
    EW = 170,
    EY0 = 930,
    EH = 95,
    NM = 9,
    MS = 0.6,
    marche = (k) => [EX0 + (k + 0.5) * EW, EY0 - k * EH],
    // une montée : sauts = [[t0, durée, marche d'arrivée], …] ; k0 = marche de départ
    grimpe = (t, sauts, k0, h = 56) => {
      let k = k0,
        sq = 0;
      for (const [t0, d, kk] of sauts) {
        if (t >= t0 + d) {
          k = kk;
          sq = Math.max(0, wob(t, t0 + d, 3, 7));
        } else if (t > t0) {
          const u = lin(t, t0, t0 + d),
            a = marche(k),
            b = marche(kk);
          return {
            x: lerp(a[0], b[0], ease(u)),
            y: lerp(a[1], b[1], u) - h * Math.sin(Math.PI * u),
            sq: 0,
            air: 1,
            k,
          };
        }
      }
      const p = marche(k);
      return { x: p[0], y: p[1], sq, air: 0, k };
    };
  // ---------- les deux montées du monsieur ----------
  const STOP = ES + 3.0, // il s'arrête, à bout de souffle
    lent = [
      [ES + 0.15, 0.4, 2],
      [ES + 0.95, 0.46, 3],
      [ES + 2.0, 0.55, 4],
    ],
    vif = Array.from({ length: 7 }, (_, i) => [SO + 0.1 + i * 0.5, 0.34, 2 + i]),
    M = (t) => (t < (CO + SO) / 2 ? grimpe(t, lent, 1, 40) : grimpe(t, vif, 1, 60)),
    essouffle = (t) => (t > STOP && t < CO + 1 ? 1 : 0),
    // la souris le double
    tSouris = STOP + 0.5,
    bonds = Array.from({ length: 9 }, (_, i) => [tSouris + i * 0.2, 0.17, 1 + i]),
    bonds2 = Array.from({ length: 8 }, (_, i) => [SO + 0.45 + i * 0.5, 0.3, 1 + i]),
    SO_ = (t) => (t < (CO + SO) / 2 ? grimpe(t, bonds, 0, 50) : grimpe(t, bonds2, 0, 50));
  // ---------- le mur ----------
  P({
    layer: "sky",
    pts: rect(-1500, -1400, 5200, 3400),
    fill: "#e8d9b8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
    extra: dots("p-raies", 0.16),
  });
  // une fenêtre sur le palier du haut, des cadres le long de la montée, une lampe
  fenetre(1900, -470, 300, 380, {});
  [
    [520, 330, "#7fb6c9"],
    [840, 150, "#e0a23a"],
    [1160, -30, "#9bc27a"],
  ].forEach(([x, y, col], k) => {
    P({
      pts: rect(x, y, 170, 130, k + 2, 2),
      fill: "#7a5a3c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
      rot: k % 2 ? 3 : -2,
    });
    P({
      pts: rect(x + 16, y + 16, 138, 98, k + 5, 2),
      fill: col,
      stock: "sugar",
      lift: 1,
      jmp: 0,
      rot: k % 2 ? 3 : -2,
      over: (w, h) =>
        k === 1
          ? `<circle cx="${w * 0.5}" cy="${h * 0.5}" r="${h * 0.26}" fill="#fff3c0"/>`
          : `<path d="M0 ${h}L${w * 0.35} ${h * 0.4}L${w * 0.6} ${h * 0.7}L${w * 0.8} ${h * 0.5}L${w} ${h}Z" fill="#fff" opacity=".55"/>`,
    });
  });
  // la plinthe du palier d'en bas, une plante
  P({
    pts: rect(-1500, EY0 - 60, 1900, 60, 2, 1),
    fill: "#c9b48c",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    pts: rrect(-40, EY0 - 150, 130, 150, 18, 3),
    fill: "#c0694a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  for (let k = 0; k < 5; k++)
    P({
      pts: blob(25 + (k - 2) * 34, EY0 - 250 - 40 * (k % 2), 44, 110, 10, k + 1, 0.1),
      smooth: true,
      fill: k % 2 ? "#5f9a52" : "#4a8446",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [25, EY0 - 150],
      rot: (k - 2) * 14,
      flow: true,
      anim: (t) => ({ r: 2 * Math.sin(t * 1.3 + k) }),
    });
  // ---------- la rampe (côté mur : elle passe derrière les personnages) ----------
  for (let k = 1; k <= NM; k++)
    P({
      pts: rect(EX0 + (k + 0.5) * EW - 7, EY0 - k * EH - 250, 14, 250, 2, 1),
      fill: "#fbf6e6",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
  P({
    pts: strip(
      [
        [EX0 + 1.5 * EW - 60, EY0 - EH - 250 + 34],
        [EX0 + (NM + 0.5) * EW + 60, EY0 - NM * EH - 250 - 34],
      ],
      30,
    ),
    fill: "#7a5236",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  // ---------- l'escalier ----------
  {
    const pts = [[-1500, EY0]];
    for (let k = 1; k <= NM; k++)
      pts.push([EX0 + k * EW, EY0 - (k - 1) * EH], [EX0 + k * EW, EY0 - k * EH]);
    pts.push([3600, EY0 - NM * EH], [3600, 2000], [-1500, 2000]);
    P({ pts, fill: "#a8703f", stock: "kraft", lift: 4, jmp: 0, res: 0.8 });
    // le nez de chaque marche, plus clair
    for (let k = 1; k <= NM; k++)
      P({
        pts: rrect(EX0 + k * EW - 12, EY0 - k * EH, EW + 12 + (k === NM ? 1900 : 0), 18, 7, 2),
        fill: "#d8a66a",
        stock: "kraft",
        lift: 2,
        jmp: 0,
      });
    P({
      pts: rect(-1500, EY0, 1700 + EW, 18, 3, 1),
      fill: "#d8a66a",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
  }
  // ---------- la souris ----------
  souris(0, 0, {
    s: 0.6,
    show: (t) => (t > tSouris - 0.3 && t < CO + 0.5) || t > SO - 0.5,
    bras: (t) => (SO_(t).air ? 120 : 20),
    anim: (t) => {
      const g = SO_(t);
      return { x: g.x - (t > SO - 1 ? 0 : 0), y: g.y, sy: 1 - 0.12 * g.sq };
    },
  });
  bonds.forEach(([t0, d]) => sfx(t0 + d, "tic", 0.16));
  // ---------- le monsieur ----------
  const pose1 = (t) => ({
      aR: essouffle(t) ? 34 + 6 * Math.sin(t * 6) : 16,
      aL: essouffle(t) ? 30 - 6 * Math.sin(t * 6) : 16,
      head: essouffle(t) ? 9 + 3 * Math.sin(t * 6) : 2,
      brows: essouffle(t) ? 0.9 : 0.3,
      eyes: essouffle(t) && Math.sin(t * 6) > 0.3 ? 1 : 0,
      mouth: t > ES + 1.2 ? 1 : 0,
      look: t > tSouris && t < tSouris + 2 ? [0.9, -0.6] : [0.3, 0.2],
    }),
    pose2 = (t) => ({
      aR: 24 + 22 * Math.sin((t - SO) * Math.PI * 4),
      aL: 24 - 22 * Math.sin((t - SO) * Math.PI * 4),
      head: -3,
      brows: 0.6,
      eyes: 0,
      mouth: 0,
      look: [0.6, -0.4],
    });
  monsieur(0, 0, {
    s: MS,
    pose: (t) => (t < (CO + SO) / 2 ? pose1(t) : pose2(t)),
    anim: (t) => {
      const g = M(t);
      return {
        x: g.x,
        y: g.y,
        sy: 1 - 0.07 * g.sq + 0.022 * essouffle(t) * Math.sin(t * 6),
        r: essouffle(t) ? 2 : 0,
      };
    },
    // son cœur, sur la veste : on le voit battre à la deuxième montée
    more: (q, base) => {
      const c = q(34, -372);
      P({
        ...base,
        pts: [
          [c[0], c[1] + 34 * MS],
          [c[0] - 36 * MS, c[1] - 4 * MS],
          [c[0] - 30 * MS, c[1] - 30 * MS],
          [c[0] - 10 * MS, c[1] - 34 * MS],
          [c[0], c[1] - 18 * MS],
          [c[0] + 10 * MS, c[1] - 34 * MS],
          [c[0] + 30 * MS, c[1] - 30 * MS],
          [c[0] + 36 * MS, c[1] - 4 * MS],
        ],
        smooth: true,
        fill: "#e0473a",
        stock: "sugar",
        lift: 2,
        pivot: c,
        flow: true,
        show: (t) => t > tCoeur - 0.3,
        anim: (t) => ({
          s:
            (1 + 0.6 * Math.max(0, wob(t, tCoeur - 0.3, 3, 6))) *
            (1 + 0.16 * Math.max(0, Math.sin((t - tCoeur) * Math.PI * 2.4)) ** 3),
        }),
      });
    },
  });
  lent.forEach(([t0, d]) => sfx(t0 + d, "poc", 0.22));
  vif.forEach(([t0, d]) => sfx(t0 + d, "poc", 0.16));
  sfx(tCoeur - 0.2, "coeur", 0.5);
  // son souffle court : de petits nuages qui sortent de sa bouche, et deux gouttes de sueur
  for (let k = 0; k < 4; k++)
    P({
      pts: blob(0, 0, 26, 20, 10, k + 2, 0.12),
      smooth: true,
      fill: "#fffdf6",
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.9,
      pivot: [0, 0],
      flow: true,
      show: (t) => !!essouffle(t),
      anim: (t) => {
        const g = M(t),
          u = ((((t - STOP) * 1.0 + k / 4) % 1) + 1) % 1;
        return {
          x: g.x + 40 * MS + 150 * u,
          y: g.y - 520 * MS - 40 * u + 10 * Math.sin(u * 6 + k),
          s: 0.4 + 1.1 * u,
          a: 1 - u,
        };
      },
    });
  for (const d of [-1, 1])
    P({
      pts: [
        [0, -16],
        [9, 4],
        [0, 13],
        [-9, 4],
      ],
      smooth: true,
      fill: "#8fd3ff",
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => !!essouffle(t),
      anim: (t) => {
        const g = M(t),
          u = ((((t - STOP) * 0.9 + (d > 0 ? 0.5 : 0)) % 1) + 1) % 1;
        return {
          x: g.x + d * (70 + 50 * u) * MS,
          y: g.y - (640 - 130 * u * u) * MS - 30 * Math.sin(Math.PI * u),
          a: 1 - u * u,
          r: d * 30,
        };
      },
    });
  sfx(STOP + 0.1, "essouffle", 0.4);
  // ---------- la loupe sur sa jambe : un muscle qui attend son oxygène ----------
  const LX = marche(4)[0] - 400,
    LY = marche(4)[1] - 330,
    tLoupe = tMusc - 0.35;
  group(
    {
      pivot: [LX, LY],
      flow: true,
      show: (t) => t > tLoupe && t < CO + 0.5,
      anim: (t) => ({
        s:
          0.2 + 0.8 * E(t, tLoupe, tLoupe + 0.25) + 0.08 * Math.max(0, wob(t, tLoupe + 0.25, 3, 6)),
      }),
    },
    () => {
      // le trait qui la relie à sa cuisse
      P({
        pts: strip(
          [
            [LX + 120, LY + 120],
            [marche(4)[0] - 30, marche(4)[1] - 96],
          ],
          9,
        ),
        fill: "#fffdf6",
        stock: "none",
        lift: 1,
        jmp: 0,
      });
      P({
        pts: oval(LX, LY, 200, 200, 28),
        smooth: true,
        fill: "#fffdf6",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(LX, LY, 178, 178, 28),
        smooth: true,
        fill: CORPS,
        stock: "coton",
        lift: 0,
        jmp: 0,
      });
      // le muscle
      const fus = (x) => 16 + 62 * Math.cos((Math.PI * x) / 330) ** 0.8,
        haut = [],
        bas = [];
      for (let i = 0; i <= 16; i++) {
        const x = -144 + 18 * i;
        haut.push([LX + x, LY - 10 - fus(x)]);
        bas.unshift([LX + x, LY - 10 + fus(x)]);
      }
      for (const d of [-1, 1])
        P({
          pts: rrect(LX + d * 150 - 22, LY - 20, 44, 20, 9, 2),
          fill: "#f4e6d2",
          stock: "none",
          lift: 1,
          jmp: 0,
        });
      P({
        pts: [...haut, ...bas],
        smooth: true,
        fill: "#c2493f",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        pivot: [LX, LY - 10],
        flow: true,
        anim: (t) => ({ sy: 1 - 0.05 * Math.abs(Math.sin(t * 3)) }),
        over: (w, h) =>
          `<path d="M${w * 0.04} ${h / 2}Q${w / 2} ${h * 0.1} ${w * 0.96} ${h / 2}M${w * 0.04} ${h / 2}Q${w / 2} ${h * 0.9} ${w * 0.96} ${h / 2}" stroke="#9e372f" stroke-width="4" fill="none" opacity=".5"/>` +
          `<circle cx="${w / 2 - 26}" cy="${h * 0.4}" r="12" fill="#fff"/><circle cx="${w / 2 + 26}" cy="${h * 0.4}" r="12" fill="#fff"/><circle cx="${w / 2 - 24}" cy="${h * 0.44}" r="5.5" fill="${INK}"/><circle cx="${w / 2 + 28}" cy="${h * 0.44}" r="5.5" fill="${INK}"/>` +
          `<path d="M${w / 2 - 20} ${h * 0.72}q20 -18 40 0" stroke="#fff6e0" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      });
      // une seule bille d'oxygène ; les trois autres places sont vides
      bille(LX - 96, LY + 106, 22, OXY, { lift: 3, anim: (t) => ({ y: 5 * Math.sin(t * 3) }) });
      for (let k = 1; k < 4; k++)
        P({
          pts: oval(LX - 96 + k * 64, LY + 106, 24, 24, 12),
          fill: "none",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          free: `<circle cx="${LX - 96 + k * 64}" cy="${LY + 106}" r="20" fill="none" stroke="${OXY}" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round" opacity=".8"/>`,
        });
    },
  );
  sfx(tLoupe, "pop", 0.26);
  // ---------- « d'année en année » : les pages du calendrier ----------
  ["1 an", "2 ans", "3 ans"].forEach((txt, k) => {
    const t0 = tAnnee - 0.25 + k * 0.5;
    pageCal(330, 200, txt, {
      tin: t0,
      tout: k < 2 ? t0 + 0.5 : FI,
      fs: 76,
      w: 300,
      h: 230,
      snd: k ? false : "pop",
      from: [0, -60, 6],
    });
  });
  // ---------- la caméra ----------
  const suit = (t, dx, dy) => {
      const g = M(t);
      return [g.x + dx, marche(g.k)[1] + dy];
    },
    cam1 = camKeys([
      [ES - 0.3, { x: marche(2)[0] + 60, y: marche(2)[1] - 250, z: 1.04 }],
      [STOP, { x: marche(4)[0] + 40, y: marche(4)[1] - 250, z: 1.2 }, "io"],
      // il souffle ; la souris passe
      [tSouris + 1.2, { x: marche(4)[0] + 80, y: marche(4)[1] - 270, z: 1.44 }, "io"],
      // la loupe sur son muscle
      [tLoupe - 0.1, { x: marche(4)[0] + 60, y: marche(4)[1] - 270, z: 1.46 }, "lin"],
      [tLoupe + 0.5, { x: marche(4)[0] - 170, y: marche(4)[1] - 260, z: 1.5 }, "io"],
      [CO + 0.3, { x: marche(4)[0] - 180, y: marche(4)[1] - 260, z: 1.58 }, "lin"],
    ]),
    cam2 = camKeys([
      [SO - 0.3, { x: marche(2)[0] + 40, y: marche(2)[1] - 240, z: 1.1 }],
      [SO + 3.6, { x: marche(7)[0] - 60, y: marche(7)[1] - 220, z: 1.14 }, "lin"],
      [FI + 0.3, { x: marche(8)[0] - 80, y: marche(8)[1] - 230, z: 1.2 }, "lin"],
    ]);
  S.cam = (t) => (t < (CO + SO) / 2 ? cam1(t) : cam2(t));
}

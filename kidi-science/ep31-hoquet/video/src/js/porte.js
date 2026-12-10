/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor P : la glotte en très gros plan. Un couloir (la gorge), une porte qui claque, l'air qui s'écrase dessus.
{
  const S = set("P", [
    ["board", 0.92],
    ["back", 0.96],
    ["world", 1],
    ["front", 1.1, 2.6],
  ]);
  const P0 = T("p"),
    tGlotte = cue("p-1", "glotte"),
    tFonce = cue("p-1", "fonce"),
    tClaque = cue("p-1", "claque"),
    tHicP = cue("p-1", "hic"),
    tQ = cue("p-2", "Mon"),
    tClaque2 = cue("p-2", "claque"),
    tOui = cue("p-3", "Oui"),
    tVite = cue("p-3", "vite"),
    tElle = cue("p-3", "Elle"),
    tTrente = cue("p-3", "trente"),
    tBien = cue("p-3", "Bien"),
    tClin = cue("p-3", "clin"),
    PEND = scn("p").end;
  // les claquements : [instant, durée fermée, durée de réouverture]
  const slams = [
    [tClaque, tHicP + 0.8 - tClaque, 0.6],
    [tClaque2, 0.85, 0.5],
    [tVite, 0.1, 0.12],
    [tVite + 0.36, 0.45, 0.4],
    [tTrente + 0.55, 0.5, 0.4],
    [tClin + 0.12, 0.05, 0.1],
    [tClin + 0.38, 0.05, 0.1],
    [tClin + 0.64, 0.6, 0.4],
  ];
  const OPEN = 76,
    SLAM = [56, 16, -7, 3, 0];
  const door = (t) => {
    let d = OPEN;
    for (const [a, hold, ro] of slams) {
      if (t >= a - 0.2 && t < a) d = OPEN + 12 * E(t, a - 0.2, a - 0.04); // anticipation : elle s'ouvre un peu plus
      if (t >= a) {
        const k = Math.floor((t - a) * 30 + 1e-4);
        d = k < SLAM.length ? SLAM[k] : OPEN * E(t, a + hold, a + hold + ro);
      }
    }
    return d;
  };
  const closed = (t) => door(t) < 14;
  S.jump = jumpAt([...slams.map(([a], i) => [a, i === 0 ? 0.55 : 0.3]), [tHicP, 0.8]]);
  S.ones = (t) =>
    slams.some(([a]) => t > a - 0.25 && t < a + 0.5) || (t > tFonce - 0.2 && t < tClaque);
  slams.forEach(([a], i) => sfx(a, "porte", i === 0 ? 0.5 : 0.36));
  sfx(tFonce - 0.15, "souffle", 0.4);
  sfx(tHicP - 0.05, "hic-zoe", 0.5);
  S.cam = camKeys([
    [P0, { x: 960, y: 470, z: 1.2 }],
    [tGlotte - 0.4, { x: 960, y: 500, z: 1.26 }, "lin"],
    [tGlotte + 0.5, { x: 940, y: 620, z: 1.5 }],
    [tFonce - 0.2, { x: 942, y: 615, z: 1.54 }, "lin"],
    [tFonce + 0.5, { x: 960, y: 430, z: 1.25 }],
    [tClaque - 0.3, { x: 960, y: 480, z: 1.3 }, "lin"],
    [tClaque + 0.1, { x: 960, y: 590, z: 1.48 }, "out"],
    [tHicP - 0.3, { x: 960, y: 585, z: 1.52 }, "lin"],
    [tHicP + 0.25, { x: 960, y: 540, z: 1.16 }, "out"],
    [tQ, { x: 960, y: 545, z: 1.2 }, "lin"],
    [tClaque2 - 0.5, { x: 1010, y: 600, z: 1.42 }],
    [tOui, { x: 1012, y: 600, z: 1.46 }, "lin"],
    [tVite - 0.1, { x: 960, y: 590, z: 1.3 }],
    [tElle, { x: 960, y: 590, z: 1.32 }, "lin"],
    [tElle + 0.9, { x: 1200, y: 520, z: 1.3 }],
    [tBien - 0.2, { x: 1205, y: 520, z: 1.34 }, "lin"],
    [tBien + 0.7, { x: 960, y: 540, z: 1.0 }],
    [PEND, { x: 960, y: 540, z: 1.04 }, "lin"],
  ]);
  // --- le fond : l'intérieur du cou ---
  board("board", "#6a2740", "sugar");
  // le conduit sombre où passe l'air
  P({
    layer: "back",
    pts: rect(560, -400, 800, 1900, 3, 6),
    fill: "#8c3550",
    stock: "sugar",
    lift: 3,
    res: 1,
    jmp: 0.1,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) =>
          `<rect x="0" y="${i * 210 + 30}" width="${w}" height="70" fill="#7a2c45" opacity=".7"/>`,
      ).join(""),
  });
  // les deux parois de la gorge, avec leurs anneaux
  const wall = (side) => {
    const x0 = side < 0 ? -500 : 1230,
      x1 = side < 0 ? 690 : 2420,
      inner = side < 0 ? x1 : x0;
    const pts = [];
    const edge = [];
    for (let i = 0; i <= 14; i++) edge.push([inner + side * (i % 2 ? 0 : 16), -420 + i * 138]);
    if (side < 0) pts.push([x0, -420], ...edge, [x0, 1512]);
    else pts.push(...edge, [x1, 1512], [x1, -420]);
    P({
      pts,
      smooth: false,
      fill: "#e98a9a",
      stock: "sugar",
      lift: 12,
      res: 1,
      jmp: 0.15,
      extra: dots("p-rings", 0.6),
    });
    // anneaux de cartilage
    for (let i = 0; i < 8; i++) {
      const y = -330 + i * 205;
      if (Math.abs(y + 45 - 600) < 120) continue; // pas d'anneau là où s'accroche la porte
      P({
        pts: rrect(side < 0 ? inner - 190 : inner - 20, y, 210, 90, 40),
        fill: "#f7c6cd",
        stock: "sugar",
        lift: 6,
        jmp: 0.3,
      });
    }
  };
  wall(-1);
  wall(1);
  // --- les flèches d'air qui descendent ---
  const Y_DOOR = 600,
    TOP = -260,
    SPAN = 1500,
    N = 9;
  const F = []; // distance parcourue par l'air, image par image
  {
    let f = 0;
    for (let k = 0; k <= Math.ceil((PEND - P0 + 2) * 30); k++) {
      const t = P0 - 1 + k / 30;
      const fast = t > tFonce - 0.15 && t < tClaque ? 4.2 : 1;
      F.push(f);
      f += (250 * fast * (closed(t) ? 0.5 : 1)) / 30;
    }
  }
  const flow = (t) => {
    const u = clamp((t - (P0 - 1)) * 30, 0, F.length - 1.001),
      i = Math.floor(u);
    return lerp(F[i], F[i + 1], u - i);
  };
  const lanes = [800, 1060, 900, 1130, 980, 830, 1100, 930, 1020];
  const free = (i, t) => TOP + ((((flow(t) + (i * SPAN) / N) % SPAN) + SPAN) % SPAN);
  // Quand la porte claque, l'air qui arrive s'écrase dessus et s'entasse ; quand elle se rouvre, le tas repart.
  const place = (i, t) => {
    const y = free(i, t);
    let hit = null;
    for (const s of slams) if (t >= s[0] + 0.05 && t < s[0] + s[1] + 0.35) hit = s;
    if (!hit) return { y };
    const [a, hold] = hit,
      b = a + hold,
      fa = free(i, a),
      d = flow(Math.min(t, b)) - flow(a);
    let above = 0,
      rank = 0;
    for (let j = 0; j < N; j++) {
      const fj = free(j, a);
      if (fj < Y_DOOR) above++;
      if (j !== i && (fa < Y_DOOR ? fj > fa && fj < Y_DOOR : fj > fa)) rank++;
    }
    let yu = fa + d;
    if (fa >= Y_DOOR) {
      if (yu < TOP + SPAN) return { y }; // déjà passée : elle continue vers les poumons
      yu -= SPAN;
      rank += above;
    }
    const lim = Y_DOOR - 112 - rank * 62,
      yb = Math.min(yu, lim),
      crushed = yu >= lim;
    if (t > b) return { y: lerp(yb, y, E(t, b, b + 0.35)), crushed: crushed && t < b + 0.08 };
    return { y: yb, crushed };
  };
  for (let i = 0; i < N; i++)
    P({
      pts: arrowPts(0, -80, 160, 90, 58),
      fill: i % 3 ? "#8fd3ff" : "#b5e2ff",
      stock: "sugar",
      lift: 9,
      pivot: [0, 80],
      flow: true,
      jmp: 0.4,
      anim: (t) => {
        const q = place(i, t),
          x = lanes[i];
        if (q.crushed)
          return {
            x: x + (x > 960 ? -1 : 1) * 14,
            y: q.y,
            sy: 0.52,
            sx: 1.3,
            r: (rnd(i) - 0.5) * 34 + 5 * Math.sin(t * 40 + i),
          };
        const fast = t > tFonce - 0.15 && t < tClaque;
        return { x, y: q.y, sy: fast ? 1.5 : 1, sx: fast ? 0.86 : 1 };
      },
    });
  // traits de vitesse quand l'air fonce
  for (let i = 0; i < 8; i++)
    P({
      pts: rect(0, 0, 9, 230, i, 1),
      fill: "#ffffff",
      alpha: 0.6,
      lift: 2,
      flow: true,
      jmp: 0,
      show: (t) => t > tFonce - 0.1 && t < tClaque,
      anim: (t) => ({
        x: 760 + ((i * 53) % 410),
        y: -200 + (((t - tFonce) * 2600 + i * 310) % 1300),
      }),
    });
  // --- la porte : la glotte ---
  group({ pivot: [704, Y_DOOR], anim: (t) => ({ r: door(t) + 3 * wob(t, tGlotte, 3, 3) }) }, () => {
    P({
      pts: rrect(690, Y_DOOR - 30, 536, 60, 14),
      fill: "#f2b134",
      stock: "kraft",
      lift: 14,
      over: (w, h) =>
        `<path d="M${w * 0.26} 6V${h - 6}M${w * 0.5} 6V${h - 6}M${w * 0.74} 6V${h - 6}" stroke="#c98a1c" stroke-width="5"/><circle cx="${w - 46}" cy="${h / 2}" r="13" fill="#8a5a1c"/><circle cx="${w - 50}" cy="${h / 2 - 4}" r="4" fill="#fff0b8"/>`,
    });
  });
  // la charnière et le butoir
  P({
    pts: rrect(640, Y_DOOR - 56, 76, 112, 18),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 16,
    jmp: 0.3,
  });
  brass(690, Y_DOOR, "world", 17);
  P({
    pts: rrect(1214, Y_DOOR - 40, 60, 80, 14),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 16,
    jmp: 0.3,
  });
  // l'éclat du choc, à chaque claquement
  slams.forEach(([a], i) =>
    P({
      pts: starPts(1200, Y_DOOR - 12, i === 0 ? 150 : 100, i === 0 ? 70 : 46, 9, 0.3 + i),
      fill: "#fff3a0",
      stock: "sugar",
      lift: 20,
      jmp: 0,
      flow: true,
      show: (t) => t >= a + 0.066 && t < a + 0.3,
      anim: (t) => ({ s: 0.7 + 2.4 * (t - a - 0.066), r: (t - a) * 90 }),
    }),
  );
  // --- la fiche du chronomètre (à droite) ---
  const CX = 1650,
    CY = 520,
    R = 150;
  const wedge = (a0, a1, r) => {
    const pts = [[CX, CY]];
    for (let i = 0; i <= 10; i++) {
      const a = ((a0 + ((a1 - a0) * i) / 10 - 90) * Math.PI) / 180;
      pts.push([CX + Math.cos(a) * r, CY + Math.sin(a) * r]);
    }
    return pts;
  };
  group(
    {
      pivot: [CX, 160],
      anim: (t) => ({ r: -3 + 5 * wob(t, tElle + 0.5, 2.2, 3) + 2 * wob(t, tClin, 3, 4) }),
    },
    () => {
      const g = { tin: tElle + 0.35, from: [0, -420, 12], jmp: 0.5 };
      P({ ...g, snd: "whoosh", pts: rect(1440, 250, 420, 560, 3, 4), fill: "#fdf6d8", lift: 22 });
      P({
        ...g,
        snd: false,
        pts: oval(CX, CY - R - 44, 34, 34, 14),
        smooth: true,
        fill: "#2f6f8f",
        lift: 22,
      });
      P({
        ...g,
        snd: false,
        pts: oval(CX, CY, R + 26, R + 26, 36),
        smooth: true,
        fill: "#2f6f8f",
        lift: 24,
      });
      P({
        ...g,
        snd: false,
        pts: oval(CX, CY, R, R, 36),
        smooth: true,
        fill: "#fbf8f0",
        lift: 25,
        over: (w, h) =>
          Array.from(
            { length: 20 },
            (_, i) =>
              `<rect x="${w / 2 - 3}" y="8" width="6" height="${i % 5 ? 12 : 24}" fill="${INK}" transform="rotate(${i * 18} ${w / 2} ${h / 2})"/>`,
          ).join(""),
      });
      // un clin d'œil : une part bleue ; la porte : une toute petite part orange
      P({
        ...g,
        tin: tClin - 0.05,
        from: [0, 0, -50],
        snd: "pop",
        pts: wedge(0, 50, R - 30),
        fill: "#5f86f0",
        lift: 26,
        pivot: [CX, CY],
      });
      P({
        ...g,
        tin: tTrente,
        from: [0, 0, -30],
        snd: "pop",
        pts: wedge(0, 12.6, R - 8),
        fill: "#ff8a1f",
        lift: 27,
        pivot: [CX, CY],
      });
      P({
        ...g,
        snd: false,
        pts: rect(CX - 5, CY - R + 16, 10, R - 4),
        fill: "#d9482f",
        lift: 28,
        pivot: [CX, CY],
        flow: true,
        anim: (t) => ({
          r: 12.6 * E(t, tTrente, tTrente + 0.12) + 37.4 * E(t, tClin, tClin + 0.4),
        }),
      });
      P({ ...g, snd: false, pts: oval(CX, CY, 14, 14, 12), smooth: true, fill: INK, lift: 29 });
      P({
        ...g,
        snd: false,
        pts: rect(1500, 716, 300, 64, 2, 2),
        fill: "#fdf6d8",
        lift: 0,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill="${INK}">1 tour = 1 seconde</text>`,
      });
      tapeG(1590, 232, 4, g);
    },
  );
  // --- la fiche de l'œil (à gauche) : un clin d'œil, au ralenti ---
  const EX = 290,
    EY = 520;
  const lid = (t) => {
    // 0 = ouvert … 4 = fermé
    const u = (t - tClin - 0.05) / 0.75;
    if (u < 0 || u > 1) return 0;
    return Math.round(4 * Math.sin(Math.PI * u) ** 0.8);
  };
  group({ pivot: [EX, 170], anim: (t) => ({ r: 3 + 5 * wob(t, tBien + 0.35, 2.2, 3) }) }, () => {
    const g = { tin: tBien + 0.2, from: [0, -420, -12], jmp: 0.5 };
    P({ ...g, snd: "whoosh", pts: rect(70, 270, 440, 500, 6, 4), fill: "#fdf6d8", lift: 22 });
    const almond = [];
    for (let i = 0; i <= 12; i++)
      almond.push([EX - 170 + (340 * i) / 12, EY - 112 * Math.sin((Math.PI * i) / 12)]);
    for (let i = 12; i >= 0; i--)
      almond.push([EX - 170 + (340 * i) / 12, EY + 88 * Math.sin((Math.PI * i) / 12)]);
    P({ ...g, snd: false, pts: almond, smooth: true, fill: "#ffffff", lift: 4 });
    P({
      ...g,
      snd: false,
      pts: oval(EX, EY - 8, 74, 74, 24),
      smooth: true,
      fill: "#2f8f8a",
      stock: "sugar",
      lift: 3,
    });
    P({ ...g, snd: false, pts: oval(EX, EY - 8, 34, 34, 18), smooth: true, fill: INK, lift: 2 });
    P({
      ...g,
      snd: false,
      pts: oval(EX - 22, EY - 32, 12, 12, 10),
      smooth: true,
      fill: "#ffffff",
      lift: 1,
    });
    // la paupière : cinq formes de rechange
    for (let k = 1; k <= 4; k++) {
      const drop = (k / 4) * 200;
      const pts = [];
      for (let i = 0; i <= 12; i++)
        pts.push([EX - 186 + (372 * i) / 12, EY - 126 * Math.sin((Math.PI * i) / 12) - 4]);
      for (let i = 12; i >= 0; i--)
        pts.push([
          EX - 186 + (372 * i) / 12,
          EY - 112 * Math.sin((Math.PI * i) / 12) + drop * Math.sin((Math.PI * i) / 12),
        ]);
      P({
        ...g,
        snd: false,
        pts,
        smooth: true,
        fill: "#f3c9a0",
        stock: "sugar",
        lift: 6,
        show: (t) => lid(t) === k,
      });
    }
    // les cils
    for (let i = 0; i < 5; i++)
      P({
        ...g,
        snd: false,
        pts: rect(EX - 120 + i * 60 - 5, EY - 180 + Math.abs(i - 2) * 24, 10, 54, i, 1),
        fill: INK,
        lift: 7,
        rot: (i - 2) * 16,
        pivot: [EX - 120 + i * 60, EY - 100],
        anim: (t) => ({ y: lid(t) * 46, r: lid(t) * (i - 2) * -3 }),
      });
    tapeG(230, 252, -5, g);
  });
  // devant, flou : deux bourrelets de la gorge
  P({
    layer: "front",
    pts: blob(-80, 1120, 420, 220, 12, 3, 0.1),
    smooth: true,
    fill: "#c4546a",
    lift: 14,
    jmp: 0.4,
  });
  P({
    layer: "front",
    pts: blob(2010, -60, 380, 200, 12, 8, 0.1),
    smooth: true,
    fill: "#c4546a",
    lift: 14,
    jmp: 0.4,
  });
  // --- étiquettes et onomatopées ---
  label(1190, 800, "la glotte", { tin: tGlotte - 0.1, tout: tFonce - 0.25, fs: 60 });
  hicWord(tHicP, 1180, 160, 2, 140);
  onomato("CLAC !", tClaque2 + 0.03, 190, 180, { size: 110, k: 3, dur: 0.8 });
  label(250, 860, "35 millièmes de seconde", {
    tin: tTrente + 0.1,
    tout: tBien + 0.15,
    fs: 54,
    rot: -2,
  });
  label(620, 880, "bien plus vite qu'un clin d'œil !", {
    tin: tClin + 0.05,
    fs: 50,
    tout: PEND - 0.05,
  });
}

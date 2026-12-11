/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le bol d'eau vu de dessus, sur la table de la cuisine. L'accroche (le poivre qui s'enfuit devant le doigt
// plein de savon), puis la fin (la vague dans le bol).
// Décor S : la surface de l'eau vue de côté, de tout près : les molécules d'eau se tiennent, comme une peau tendue ;
// le savon casse cette peau, elle recule vers les bords et emporte le poivre.
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tPoivre = cue("a-1", "poivre"),
    tTouche = cue("a-1", "touche"),
    tSavon = cue("a-1", "savon"),
    tWaouh = cue("a-1", "Waouh"),
    tTout = cue("a-1", "Tout"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    E0 = T("e"),
    tEnfui = cue("e-1", "enfui"),
    E2 = cue("e-2") - 0.25,
    Z0 = T("z"),
    tCasseur = cue("z-1", "casseur"),
    tAttrapeur = cue("z-1", "attrapeur"),
    tOh = cue("z-1", "Oh"),
    tVague = cue("z-1", "vague"),
    tDisZ = cue("z-1", "Dis"),
    tMer = cue("z-1", "mer"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const BX = 960,
    BY = 560,
    BR = 400; // le bol
  const tHit = tWaouh - 0.12; // le doigt touche l'eau
  const flee = (t) => EASES.out(lin(t, tHit, tHit + 0.45));
  const tWave = tVague - 0.2;
  const wave = (t) => lin(t, tWave, tWave + 1.6); // la vague traverse le bol
  S.ones = (t) => (t > tHit - 0.15 && t < tHit + 0.7) || (t > tWave && t < tWave + 0.5);
  S.jump = jumpAt([[tHit, 0.35]]);
  for (let i = 0; i < 5; i++) sfx(tPoivre + 0.1 + i * 0.22, "tic", 0.4);
  sfx(tHit, "goutte", 0.6);
  sfx(tHit + 0.05, "whoosh", 0.35);
  sfx(tWave, "plouf", 0.4);
  S.cam = camKeys([
    [0, { x: 960, y: 540, z: 1.05 }],
    [tPoivre, { x: 960, y: 548, z: 1.15 }, "lin"],
    [tTouche, { x: 960, y: 560, z: 1.3 }],
    [tHit - 0.1, { x: 960, y: 566, z: 1.42 }, "lin"],
    [tHit + 0.5, { x: 960, y: 556, z: 1.2 }, "out"],
    [tDis, { x: 962, y: 552, z: 1.26 }, "lin"],
    [tDis + 0.8, { x: 960, y: 540, z: 1.0 }],
    [G0, { x: 950, y: 540, z: 1.06 }, "lin"],
    // e-1 : « et mon poivre ? »
    [E0, { x: 960, y: 550, z: 1.15 }, "hold"],
    [tEnfui, { x: 1130, y: 420, z: 1.7 }],
    [E2, { x: 1136, y: 414, z: 1.8 }, "lin"],
    // z : le savon, puis la vague
    [Z0, { x: 1330, y: 600, z: 1.3 }, "hold"],
    [tAttrapeur, { x: 1500, y: 700, z: 1.7 }],
    [tOh, { x: 1505, y: 700, z: 1.76 }, "lin"],
    [tVague, { x: 960, y: 550, z: 1.25 }],
    [Z2, { x: 955, y: 548, z: 1.32 }, "lin"],
    [Z2 + 0.8, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 950, y: 544, z: 1.05 }, "lin"],
  ]);
  // --- la table de la cuisine, vue de dessus ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#d9a866",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) => `<rect x="0" y="${i * 220}" width="${w}" height="6" fill="#c08e52"/>`,
      ).join(""),
  });
  // le set de table, sous le bol
  P({
    pts: rrect(330, 90, 1260, 940, 60),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.3),
  });
  // la poivrière (elle secoue son poivre au début)
  group(
    {
      pivot: [330, 300],
      flow: true,
      anim: (t) => {
        const k =
          EASES.io(lin(t, tPoivre - 0.5, tPoivre)) * (1 - EASES.io(lin(t, tTouche - 0.4, tTouche)));
        return { x: 330 * k, y: -60 * k, r: 20 + 100 * k + 16 * Math.sin(t * 26) * k };
      },
    },
    () => {
      P({ pts: rrect(250, 200, 160, 250, 50), fill: "#2a2f3b", stock: "sugar", lift: 8, jmp: 0 });
      P({
        pts: rrect(262, 180, 136, 70, 30),
        fill: "#c5ccd8",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        over: (w, h) =>
          [0, 1, 2]
            .map((i) => `<circle cx="${40 + i * 28}" cy="26" r="6" fill="${INK}"/>`)
            .join(""),
      });
      P({
        pts: rrect(280, 300, 100, 80, 10),
        fill: "#fbf8f0",
        stock: "fine",
        lift: 9,
        jmp: 0,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 12}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK}">poivre</text>`,
      });
    },
  );
  // le savon, sur sa soucoupe (à droite)
  const SX = 1560,
    SY = 760;
  group(
    {
      pivot: [SX, SY],
      flow: true,
      anim: (t) => ({
        y:
          -50 * Math.max(0, wob(t, tCasseur - 0.2, 2.5, 4)) -
          40 * Math.max(0, wob(t, tAttrapeur - 0.1, 2.5, 4)),
        r: -10 + 6 * wob(t, tCasseur - 0.2, 2.5, 4),
      }),
    },
    () => {
      P({
        pts: oval(SX, SY, 180, 130, 26),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: rrect(SX - 130, SY - 80, 260, 160, 60),
        fill: "#f6a5c0",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        over: (w, h) =>
          `<rect x="${w * 0.2}" y="${h * 0.28}" width="${w * 0.6}" height="${h * 0.44}" rx="26" fill="none" stroke="#e77fa3" stroke-width="7"/><path d="M30 30q50 -16 100 -8" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>`,
      });
    },
  );
  bubbles(SX - 120, SY - 330, 240, 260, 5, {
    r: 14,
    speed: 30,
    fill: "#ffffff",
    alpha: 0.8,
    jmp: 0,
    show: (t) => t > Z0 - 0.5,
  });
  // --- le bol et son eau ---
  P({
    pts: oval(BX, BY, BR + 46, BR + 46, 48),
    smooth: true,
    fill: "#fbfcfe",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(BX, BY, BR, BR, 48),
    smooth: true,
    fill: "#5fb0e0",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(BX - 120, BY - 140, 150, 90, 20),
    smooth: true,
    fill: "#8fd0f5",
    alpha: 0.5,
    lift: 0,
    jmp: 0,
    rot: -30,
    flow: true,
    anim: (t) => ({ x: 12 * Math.sin(t * 0.8), y: 8 * Math.cos(t * 0.7) }),
  });
  // les ronds dans l'eau, quand le doigt touche
  for (let i = 0; i < 3; i++)
    P({
      pts: oval(BX, BY, 100, 100, 36),
      smooth: true,
      fill: "none",
      lift: 0,
      jmp: 0,
      pad: 10,
      flow: true,
      show: (t) => t > tHit + i * 0.18 && t < tHit + 1.4 + i * 0.18,
      anim: (t) => {
        const u = lin(t, tHit + i * 0.18, tHit + 1.4 + i * 0.18);
        return { s: 0.2 + 3.2 * u, a: 1 - u };
      },
      free: `<circle cx="${BX}" cy="${BY}" r="100" fill="none" stroke="#dff3ff" stroke-width="5"/>`,
    });
  // la vague de la fin : des arcs clairs qui traversent le bol
  const cbW = clipbox(BX - BR, BY - BR, 2 * BR, 2 * BR, "world", true);
  for (let i = 0; i < 3; i++)
    P({
      into: cbW,
      pts: curveStrip(
        [
          [BX - BR - 100, BY - BR],
          [BX - BR - 30, BY - BR / 2],
          [BX - BR - 10, BY],
          [BX - BR - 30, BY + BR / 2],
          [BX - BR - 100, BY + BR],
        ],
        26 - i * 6,
        10,
      ),
      fill: "#dff3ff",
      alpha: 0.85,
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tWave && t < tWave + 2,
      anim: (t) => ({ x: (2 * BR + 220) * lin(t, tWave + i * 0.14, tWave + 1.5 + i * 0.14) }),
    });
  // --- le poivre : il flotte, puis s'enfuit vers les bords ---
  const NPV = 70;
  for (let i = 0; i < NPV; i++) {
    const a = rnd(i * 3 + 1) * TAU,
      r0 = 30 + Math.sqrt(rnd(i * 5 + 2)) * (BR - 90),
      r1 = BR - 26 - rnd(i * 7 + 3) * 50,
      t0 = tPoivre + 0.05 + rnd(i * 11 + 4) * 1.3,
      sz = 6 + rnd(i * 13 + 5) * 6;
    P({
      pts: blob(0, 0, sz, sz * 0.8, 6, i, 0.3),
      fill: i % 4 ? "#2a2320" : "#5a3a26",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > t0,
      anim: (t) => {
        const f = flee(t),
          r = lerp(r0, r1, f),
          da =
            0.06 * Math.sin(t * 0.7 + i) +
            (wave(t) > 0 && wave(t) < 1 ? 0.05 * Math.sin(t * 12 + i) : 0),
          wv =
            26 *
            Math.max(
              0,
              Math.sin((wave(t) * 1.3 - ((Math.cos(a) * r + BR) / (2 * BR)) * 0.9) * Math.PI),
            );
        return {
          x:
            BX +
            r * Math.cos(a + da) +
            (t > tWave ? wv * Math.sin((wave(t) * 2 - 0.3) * Math.PI) : 0),
          y: BY + r * Math.sin(a + da),
          s: Math.min(1, (t - t0) * 6) * (1 + 0.5 * Math.max(0, 1 - (t - t0) * 3)),
          r: i * 40 + 200 * f,
        };
      },
    });
  }
  // --- le doigt de Zoé, le bout plein de savon ---
  group(
    {
      pivot: [BX, BY],
      flow: true,
      show: (t) => (t > tTouche - 0.6 && t < G0) || (t > E0 - 0.5 && t < E2 + 0.3),
      anim: (t) => {
        if (t > E0 - 0.5) return { y: 700 - 0 * t, x: 0 };
        const down = EASES.io(lin(t, tTouche - 0.5, tTouche + 0.5)),
          dip = EASES.in(lin(t, tHit - 0.25, tHit)),
          back = EASES.out(lin(t, tHit + 0.1, tHit + 0.5));
        return {
          y: 900 * (1 - down) + 150 * (1 - dip) + 190 * back - 150 * back,
          r: 2 * Math.sin(t * 2),
        };
      },
    },
    () => {
      P({
        pts: rrect(BX - 62, BY - 20, 124, 1300, 60),
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 12,
        jmp: 0,
        res: 1,
      });
      P({
        pts: blob(BX, BY + 16, 46, 36, 9, 3, 0.15),
        smooth: true,
        fill: "#f6a5c0",
        stock: "sugar",
        lift: 13,
        jmp: 0,
      });
    },
  );
  onomato("WAOUH !", tHit + 0.05, 1120, 100, { size: 120, dur: 1.2, k: 2, fill: "#8fd3ff" });
  letters("?", 1330, 150, {
    size: 150,
    tin: tEnfui - 0.1,
    tout: E2 + 0.2,
    shift: 1,
    jmp: 0,
    snd: "pop",
    layer: "fixed",
  });
  label(170, 60, "La prochaine fois : pourquoi il y a des vagues ?", {
    tin: tProch + 0.2,
    fs: 54,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
{
  const S = set("S", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const S0 = cue("e-2") - 0.25,
    tSurface = cue("e-2", "surface"),
    tPeau = cue("e-2", "peau"),
    tTendue = cue("e-2", "tendue"),
    tSavon = cue("e-2", "savon"),
    tCasse = cue("e-2", "casse"),
    tDechire = cue("e-2", "déchire"),
    tRecule = cue("e-2", "recule"),
    tBords = cue("e-2", "bords"),
    tEmporte = cue("e-2", "emporte"),
    Z0 = T("z");
  const SY = 560, // la surface
    NW = 26;
  const tDrop = tCasse - 0.25; // la goutte de savon touche la surface
  const back = (t) => EASES.io(lin(t, tDechire, tBords + 0.6)); // la « peau » recule vers les bords
  const xOf = (j, t) => {
    const x0 = 210 + j * 60,
      left = j < NW / 2,
      x1 = left ? 210 + j * 42 : 1710 - (NW - 1 - j) * 42;
    return lerp(x0, x1, back(t));
  };
  S.ones = (t) => t > tDrop - 0.1 && t < tDrop + 0.6;
  S.jump = jumpAt([[tDrop, 0.4]]);
  sfx(tTendue, "tic", 0.5);
  sfx(tDrop, "goutte", 0.6);
  sfx(tDechire, "craque", 0.4);
  sfx(tRecule, "whoosh", 0.3);
  S.cam = camKeys([
    [S0, { x: 960, y: 520, z: 1.05 }, "hold"],
    [tPeau, { x: 960, y: 530, z: 1.12 }, "lin"],
    [tTendue + 0.3, { x: 700, y: 550, z: 1.8 }],
    [tSavon, { x: 720, y: 548, z: 1.86 }, "lin"],
    [tCasse, { x: 960, y: 520, z: 1.5 }],
    [tDechire, { x: 960, y: 524, z: 1.56 }, "lin"],
    [tRecule + 0.4, { x: 960, y: 530, z: 1.08 }],
    [tEmporte, { x: 1300, y: 540, z: 1.5 }],
    [Z0, { x: 1320, y: 540, z: 1.58 }, "lin"],
  ]);
  // --- l'air de la cuisine, l'eau du bol, les parois ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3120, 2100),
    fill: "#f6e3c3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.2),
  });
  P({
    pts: rect(-600, SY, 3120, 1500),
    fill: "#3f8fcf",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="14" fill="#8fd0f5"/>`,
  });
  bubbles(200, SY + 60, 1500, 420, 7, { r: 10, speed: 40, fill: "#cfeaff", alpha: 0.7, jmp: 0 });
  // les molécules d'eau du dessous (elles bougent librement)
  for (let i = 0; i < 26; i++)
    P({
      pts: oval(0, 0, 17, 17, 14),
      smooth: true,
      fill: "#8fc6ee",
      alpha: 0.75,
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: 230 + rnd(i * 3 + 1) * 1460 + 22 * Math.sin(t * 1.3 + i),
        y: SY + 80 + rnd(i * 5 + 2) * 380 + 18 * Math.cos(t * 1.1 + i * 2),
      }),
    });
  // --- la « peau » de l'eau : les molécules de la surface se tiennent ---
  for (let j = 0; j < NW - 1; j++) {
    const gap = j === NW / 2 - 1; // le lien du milieu : c'est lui que le savon casse en premier
    const tb = tDrop + 0.05 + Math.abs(j - (NW / 2 - 1)) * 0.02;
    P({
      pts: rect(0, -5, 30, 10),
      fill: "#fbf8f0",
      lift: 1,
      pad: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > tPeau - 0.3 && !(gap && t > tb),
      anim: (t) => {
        const xa = xOf(j, t),
          xb = xOf(j + 1, t);
        return {
          x: xa + 15,
          y: SY,
          sx: Math.max(0.05, (xb - xa - 30) / 30),
          a: E(t, tPeau - 0.3, tPeau + 0.2),
          s: 1,
        };
      },
    });
  }
  for (let j = 0; j < NW; j++)
    P({
      pts: oval(0, 0, 21, 21, 16),
      smooth: true,
      fill: "#dff3ff",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: xOf(j, t),
        y: SY + 2 * Math.sin(t * 3 + j) - 6 * Math.max(0, wob(t, tTendue + j * 0.02, 3, 5)),
        s: 1 + 0.2 * Math.max(0, wob(t, tTendue + j * 0.02, 3, 6)),
      }),
      over: (w, h) => `<circle cx="${w * 0.36}" cy="${h * 0.36}" r="4" fill="#fff"/>`,
    });
  // les flèches « tendue »
  [-1, 1].forEach((k) =>
    force(700 + k * 210, SY - 90, 120, k < 0 ? 180 : 0, "#fbf8f0", {
      tin: tTendue,
      tout: tSavon,
      w: 34,
      snd: false,
      from: [-k * 50, 0, 0],
    }),
  );
  // --- le poivre, posé sur la peau de l'eau ---
  for (let i = 0; i < 20; i++) {
    const j = 2 + Math.floor(rnd(i * 3 + 9) * (NW - 4)),
      dx = (rnd(i * 5 + 4) - 0.5) * 40,
      sz = 12 + rnd(i * 7 + 6) * 10;
    P({
      pts: blob(0, 0, sz, sz * 0.7, 6, i + 4, 0.3),
      fill: i % 3 ? "#2a2320" : "#5a3a26",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: xOf(j, t) + dx * (1 - 0.5 * back(t)),
        y: SY - 24 - (i % 3) * 8 * back(t) + 2 * Math.sin(t * 3 + j),
        r: i * 50 + 120 * back(t),
      }),
    });
  }
  // --- le savon : une goutte rose tombe, et ses molécules s'installent à la surface (tête dans l'eau, queue en l'air) ---
  P({
    pts: [
      [960, -70],
      [996, -10],
      [986, 28],
      [960, 40],
      [934, 28],
      [924, -10],
    ],
    smooth: true,
    fill: "#f6a5c0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    flow: true,
    show: (t) => t > tSavon - 0.3 && t < tDrop + 0.1,
    anim: (t) => ({ y: lerp(-200, SY - 30, EASES.in(lin(t, tSavon - 0.2, tDrop))) }),
  });
  eclabousse(tDrop, 960, SY, 8, { seed: 7, fill: "#f6a5c0" });
  for (let i = 0; i < 13; i++) {
    const tx = 960 + (i - 6) * 52,
      t0 = tDrop + 0.05 + Math.abs(i - 6) * 0.12;
    savonMol({
      R: 17,
      lift: 4,
      show: (t) => t > t0 && Math.abs(i - 6) * 52 < 40 + 330 * back(t) + 30,
      anim: (t) => ({
        x: lerp(960, tx, EASES.out(lin(t, t0, t0 + 0.6))),
        y: SY + 2 + 2 * Math.sin(t * 3 + i),
        r: -90 + 8 * Math.sin(t * 4 + i),
        s: Math.min(1, (t - t0) * 5),
      }),
    });
  }
  // les parois du bol
  [150, 1770].forEach((x) =>
    P({
      pts: rrect(x - 40, SY - 150, 80, 1200, 36),
      fill: "#fbfcfe",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      res: 1,
    }),
  );
  label(110, 930, "à la surface, l'eau forme une peau tendue", {
    tin: tTendue - 0.2,
    tout: tSavon + 0.2,
    fs: 52,
  });
  label(110, 930, "le savon casse cette peau", { tin: tCasse + 0.2, tout: tRecule - 0.1, fs: 54 });
  label(110, 930, "elle recule… et emporte le poivre", { tin: tBords, tout: Z0 - 0.3, fs: 54 });
}

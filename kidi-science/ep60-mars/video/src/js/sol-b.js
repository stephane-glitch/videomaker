/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor S, suite : Mars aujourd'hui. Le nounours en scaphandre grelotte, le thermomètre tombe à −60 °C,
//                 l'air comparé à celui de la Terre, la goutte qui gèle, la glace des pôles et du sous-sol.
{
  const { GY, BX, BY, CY, bassin } = SOLK;
  const t0 = COUPE.SOL1,
    tGlace = cue("b-1", "glacé"),
    tMoins = cue("b-1", "moins"),
    tDegres = cue("b-1", "degrés"),
    tPlusAir = cue("b-1", "plus"),
    tCent = cue("b-1", "cent"),
    tAir = cue("b-1", "d'air"),
    tImp = cue("b-1", "impossible"),
    tResp = cue("b-1", "respirer"),
    tEau = cue("b-2", "l'eau"),
    tSeul = cue("b-3", "Seulement"),
    tAux = cue("b-3", "aux"),
    tSous = cue("b-3", "sous"),
    tSol = cue("b-3", "sol"),
    tLiq = cue("b-3", "liquide"),
    tPlus = cue("b-3", "plus"),
    tPlus2 = cue("b-4", "Plus"),
    tEu = cue("b-4", "eu", 1),
    FIN = COUPE.GAL1; // le nounours et ses accessoires restent jusqu'aux galets
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  // « il y en a eu ? » : un reflet bleu passe sur le fond du bassin, comme un souvenir
  P({
    pts: bassin(0.972),
    smooth: true,
    fill: "#4aa3d9",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    flow: true,
    show: (t) => t > tEu - 0.4 && t < tEu + 1,
    anim: (t) => ({ a: 0.62 * bump(t, tEu - 0.4, tEu + 1) }),
  });
  // --- la vie du désert : un tourbillon de poussière au loin, des bouffées de sable poussées par le vent ---
  group(
    {
      pivot: [2050, 700],
      flow: true,
      show: (t) => eauSol(t) < 0.05,
      anim: (t) => ({ x: 130 * Math.sin(t * 0.21) - 60, sx: 1 + 0.12 * Math.sin(t * 5) }),
    },
    () => {
      for (let k = 0; k < 7; k++)
        P({
          pts: oval(2050 + (k % 2 ? 6 : -6), 694 - k * 24, 9 + k * 7, 12, 12),
          smooth: true,
          fill: "#f1cfa8",
          stock: "none",
          alpha: 0.6,
          lift: 0,
          rim: false,
          jmp: 0,
          flow: true,
          anim: (t) => ({ x: (5 + k * 2) * Math.sin(t * 7 + k * 1.1) }),
        });
    },
  );
  for (let i = 0; i < 12; i++)
    P({
      pts: blob(0, 0, 60 + (i % 3) * 40, 9 + (i % 2) * 5, 8, i, 0.2),
      smooth: true,
      fill: "#f6d9b6",
      stock: "none",
      alpha: 0.5,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => eauSol(t) < 0.05,
      anim: (t) => ({
        x: modulo(i * 410 + t * (150 + i * 17), 4600) - 300,
        y: 700 + ((i * 97) % 330) + 8 * Math.sin(t * 1.3 + i),
        a: 1 - eauSol(t) * 20,
      }),
    });
  // --- le givre : de petites étoiles blanches qui poussent sur les rochers et le sable ---
  for (let i = 0; i < 18; i++) {
    const x = 80 + ((i * 263) % 1500),
      y = 720 + ((i * 131) % 330),
      r = 12 + (i % 4) * 5;
    P({
      pts: starPts(x, y, r, r * 0.3, 6, i),
      fill: "#eef8ff",
      stock: "none",
      lift: 2,
      jmp: 0,
      tin: tGlace - 0.15 + i * 0.07,
      tout: tPlusAir - 0.6 + (i % 5) * 0.04,
      from: [0, 0, 60],
      to: [0, 0, 0],
      snd: i % 6 === 0 ? "glacons" : false,
    });
  }
  // le froid : un voile bleu sur toute l'image
  P({
    layer: "hud",
    pts: rect(-20, -20, 1960, 1120),
    fill: "#5f9fe0",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.25,
    blend: "multiply",
    flow: true,
    show: (t) => t > tGlace - 0.4 && t < tPlusAir,
    anim: (t) => ({
      a: 0.42 * (E(t, tGlace - 0.4, tGlace + 0.5) - E(t, tPlusAir - 0.7, tPlusAir - 0.1)),
    }),
  });
  // --- le thermomètre : il descend jusqu'à −60 °C ---
  const niv = (c) => (c + 80) / 130,
    tChute = tMoins - 0.75,
    temp = (t) =>
      lerp(20, -60, EASES.io(lin(t, tChute, tDegres - 0.25))) - 4 * wob(t, tDegres - 0.25, 3, 7);
  const TG = { tin: tGlace + 0.25, tout: tPlusAir - 0.5, from: [260, 0, 10], to: [320, 0, 12] };
  P({
    layer: "hud",
    pts: rrect(1440, 150, 330, 760, 30),
    fill: "#f7f0dc",
    stock: "coton",
    lift: 8,
    jmp: 0,
    rot: 2,
    ...TG,
    snd: "whoosh",
    extra: dots("p-grid", 0.4),
  });
  const yz = thermometre(1570, 500, {
    layer: "hud",
    h: 560,
    zero: niv(0),
    niveau: (t) => niv(temp(t)),
    g: { ...TG, snd: false },
  });
  P({
    layer: "hud",
    pts: rect(1594, 500 + 260 - 510 * niv(-60) - 30, 150, 60, 5, 3),
    fill: "#2463b4",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    rot: -3,
    tin: tDegres - 0.3,
    tout: TG.tout,
    to: TG.to,
    from: [60, 0, 14],
    snd: "pop",
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="#fff6e0">−60°</text>`,
  });
  sfx(tChute, "compteur", 0.3);
  // --- l'air : deux ronds, autant d'air dans l'un que dans l'autre… ou presque ---
  const tRonds = tPlusAir - 0.25,
    tFinAir = tImp - 0.3;
  const rond = (cx, cy, nom, fond, n, dt) => {
    const R = 215,
      g = { layer: "hud", jmp: 0 },
      tin = tRonds + dt;
    group(
      {
        pivot: [cx, cy],
        flow: true,
        show: (t) => t >= tin && t < tFinAir + 0.25,
        anim: (t) => ({
          s: kf(t, [
            [tin, 0.3],
            [tin + 0.3, 1, "back"],
            [tFinAir, 1],
            [tFinAir + 0.25, 0.2, "in"],
          ]),
          y: -600 * E(t, tFinAir, tFinAir + 0.25),
        }),
      },
      () => {
        P({
          ...g,
          pts: oval(cx, cy, R + 22, R + 22, 40),
          smooth: true,
          fill: "#f7f0dc",
          stock: "coton",
          lift: 9,
        });
        P({
          ...g,
          pts: oval(cx, cy, R, R, 40),
          smooth: true,
          fill: fond,
          stock: "fine",
          lift: 0,
          rim: false,
        });
        // les grains d'air : trois couches qui tournent doucement, plus quelques grains qui rebondissent
        if (n > 20)
          for (let k = 0; k < 3; k++)
            P({
              ...g,
              pts: oval(cx, cy, R - 6, R - 6, 36),
              smooth: true,
              fill: "none",
              stock: "none",
              lift: 0,
              rim: false,
              flow: true,
              anim: (t) => ({
                r: (k % 2 ? -1 : 1) * (9 + k * 4) * (t - tin) + 10 * Math.sin(t * 2.1 + k),
              }),
              art: Array.from({ length: Math.round(n / 3) }, (_, i) => {
                const a = rnd(i * 7 + k * 31) * TAU,
                  rr = (R - 26) * Math.sqrt(rnd(i * 3 + k * 17 + 1));
                return `<circle cx="${f1(cx + rr * Math.cos(a))}" cy="${f1(cy + rr * Math.sin(a))}" r="${9 + (i % 3) * 2}" fill="#4aa3d9"/><circle cx="${f1(cx + rr * Math.cos(a) - 3)}" cy="${f1(cy + rr * Math.sin(a) - 3)}" r="3.5" fill="#dff1fb"/>`;
              }).join(""),
            });
        for (let i = 0; i < (n > 20 ? 9 : 1); i++) {
          const tri = (v) => Math.abs(modulo(v, 2) - 1) * 2 - 1, // va-et-vient entre −1 et 1
            a = R * 0.62;
          P({
            ...g,
            pts: oval(cx, cy, n > 20 ? 12 : 17, n > 20 ? 12 : 17, 14),
            smooth: true,
            fill: "#4aa3d9",
            stock: "none",
            lift: 3,
            flow: true,
            anim: (t) => ({
              x: a * tri((t - tin) * (0.83 + i * 0.13) + i * 0.37),
              y: a * tri((t - tin) * (0.61 + i * 0.09) + i * 0.71 + 0.3),
            }),
            over: (w, h) =>
              `<circle cx="${w * 0.38}" cy="${h * 0.36}" r="${w * 0.14}" fill="#dff1fb"/>`,
          });
        }
        // l'étiquette du rond
        P({
          ...g,
          pts: rect(cx - 130, cy + R - 6, 260, 78, cx, 4),
          fill: nom === "la Terre" ? "#2f6f8f" : "#c9642a",
          stock: "sugar",
          lift: 11,
          rot: nom === "la Terre" ? -3 : 3,
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="#fff6e0">${nom}</text>`,
        });
      },
    );
    sfx(tin, "pop", 0.35);
  };
  rond(560, 400, "la Terre", "#e6f4fb", 132, 0);
  rond(1360, 400, "Mars", "#f8e6cf", 1, 0.45);
  label(590, 790, "100 fois moins d'air", { tin: tCent - 0.1, tout: tFinAir, fs: 64 });
  // --- le nounours en scaphandre ---
  const NX = 430,
    NY = 1008,
    NS = 1.25;
  const tGourde = tEau - 0.25, // il lève sa gourde
    tPenche = tGourde + 0.55, // il la penche
    tGoutte = tPenche + 0.3, // la goutte tombe
    tGel = tGoutte + 0.3, // elle gèle en l'air
    tPose = tGel + 0.16; // le glaçon touche le sol
  const frisson = (t) => bump(t, tGlace - 0.1, tPlusAir - 0.5);
  const brasD = (t) =>
    10 +
    30 * frisson(t) +
    // il tapote son casque
    118 * bump(t, tImp - 0.15, tResp + 0.75) +
    10 * Math.sin((t - tImp) * 22) * bump(t, tImp + 0.1, tResp + 0.5) +
    // il lève la gourde, puis la baisse
    85 * (E(t, tGourde, tGourde + 0.35) - E(t, tSeul + 0.4, tSeul + 0.9));
  const brasG = (t) =>
    10 +
    30 * frisson(t) +
    110 * bump(t, tGel - 0.05, tSeul + 0.2) +
    120 * bump(t, tAvait - 0.6, tTraces + 0.4);
  group(
    {
      pivot: [NX, NY],
      flow: true,
      show: (t) => t < FIN + 0.3,
      anim: (t) => ({
        x: 3.2 * Math.sin(t * 52) * frisson(t),
        y:
          -26 * Math.abs(Math.sin((t - tGel) * 9)) * bump(t, tGel, tGel + 0.7) -
          30 * Math.abs(Math.sin((t - tAvait) * 7)) * bump(t, tAvait - 0.5, tAvait + 0.6),
        r: 2 * Math.sin(t * 1.3),
      }),
    },
    () => {
      ombreSol(NX + 14, NY + 4, 130, 22, { a: 0.5 });
      // le sac à dos et ses bouteilles d'air
      P({
        pts: rrect(NX - 78, NY - 260, 156, 150, 26),
        fill: "#e9e4d6",
        stock: "fine",
        lift: 3,
        jmp: 0,
      });
      for (const d of [-1, 1])
        P({
          pts: rrect(NX + d * 88 - 16, NY - 250, 32, 120, 14),
          fill: "#aebac0",
          stock: "fine",
          lift: 2,
          jmp: 0,
        });
      nounours(NX, NY, {
        s: NS,
        bras: (t, d) => (d > 0 ? brasD(t) : brasG(t)),
        peur: (t) =>
          (t > tGel - 0.1 && t < tSeul + 0.3) ||
          (t > tAvait - 0.4 && t < tTraces + 0.3) ||
          frisson(t) > 0.5,
      });
      // le boîtier sur le ventre, le col, puis le casque : une bulle de verre
      P({
        pts: rrect(NX - 34, NY - 128, 68, 46, 8),
        fill: "#f4f0e4",
        stock: "fine",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.26}" cy="${h / 2}" r="7" fill="#d9342b"/><circle cx="${w * 0.52}" cy="${h / 2}" r="7" fill="#f2b134"/><circle cx="${w * 0.78}" cy="${h / 2}" r="7" fill="#3a9d6e"/>`,
      });
      P({
        pts: rrect(NX - 76, NY - 170, 152, 30, 14),
        fill: "#d9342b",
        stock: "sugar",
        lift: 9,
        jmp: 0,
      });
      P({
        pts: oval(NX, NY - 262, 124, 118, 36),
        smooth: true,
        fill: "#dff1fb",
        stock: "none",
        alpha: 0.3,
        lift: 10,
        jmp: 0,
      });
      P({
        pts: anneau(NX, NY - 262, 121, 7),
        fill: "#f4f8fa",
        stock: "none",
        alpha: 0.85,
        lift: 0,
        rim: false,
        jmp: 0,
      });
      P({
        pts: strip(
          curve(
            [
              [NX - 92, NY - 300],
              [NX - 70, NY - 340],
              [NX - 30, NY - 362],
            ],
            5,
          ),
          12,
          5,
        ),
        fill: "#ffffff",
        stock: "none",
        alpha: 0.8,
        lift: 0,
        rim: false,
        jmp: 0,
      });
    },
  );
  // la gourde, dans sa main droite
  const PV = [NX + 56 * NS, NY - 118 * NS],
    main = (t) => {
      const a = (-brasD(t) * Math.PI) / 180,
        vx = 8 * NS,
        vy = 92 * NS;
      return [
        PV[0] + vx * Math.cos(a) - vy * Math.sin(a),
        PV[1] + vx * Math.sin(a) + vy * Math.cos(a),
      ];
    },
    H0 = [PV[0] + 8 * NS, PV[1] + 92 * NS];
  group(
    {
      pivot: H0,
      flow: true,
      show: (t) => t > tGourde - 0.05 && t < tSeul + 0.9,
      anim: (t) => {
        const m = main(t);
        return {
          x: m[0] - H0[0],
          y: m[1] - H0[1],
          r:
            112 * (E(t, tPenche, tPenche + 0.25) - E(t, tSeul + 0.2, tSeul + 0.6)) +
            8 * wob(t, tPenche + 0.25, 4, 6),
        };
      },
    },
    () => {
      P({
        pts: rrect(H0[0] - 22, H0[1] - 52, 44, 84, 12),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 12,
        jmp: 0,
        res: 3,
        over: (w, h) =>
          `<rect x="0" y="${h * 0.38}" width="${w}" height="${h * 0.2}" fill="#f4f0e4"/>`,
      });
      P({
        pts: rrect(H0[0] - 10, H0[1] - 70, 20, 22, 4),
        fill: "#aebac0",
        stock: "fine",
        lift: 11,
        jmp: 0,
        res: 3,
      });
    },
  );
  // la goutte tombe… et gèle avant de toucher le sol
  const DX = main(tPenche + 0.3)[0] + 58,
    DY0 = main(tPenche + 0.3)[1] + 4,
    chute = (t) => 900 * Math.max(0, t - tGoutte) ** 2,
    SOLY = NY - 22;
  P({
    pts: gouttePts(DX, DY0, 13),
    smooth: true,
    fill: "#4aa3d9",
    stock: "none",
    lift: 6,
    jmp: 0,
    res: 3,
    flow: true,
    show: (t) => t >= tGoutte && t < tGel,
    anim: (t) => ({ y: chute(t), sy: 1 + 0.5 * lin(t, tGoutte, tGel) }),
    over: (w, h) => `<circle cx="${w * 0.4}" cy="${h * 0.62}" r="4" fill="#dff1fb"/>`,
  });
  const yGel = DY0 + chute(tGel);
  group(
    {
      pivot: [DX, yGel],
      flow: true,
      show: (t) => t >= tGel && t < FIN + 0.3,
      anim: (t) => ({
        y: kf(t, [
          [tGel, 0],
          [tPose, SOLY - yGel, "in"],
          [tPose + 0.13, SOLY - yGel - 40, "out"],
          [tPose + 0.26, SOLY - yGel, "in"],
          [tPose + 0.34, SOLY - yGel - 12, "out"],
          [tPose + 0.42, SOLY - yGel, "in"],
        ]),
        x: 46 * E(t, tPose, tPose + 0.42),
        r: kf(t, [
          [tGel, 0],
          [tPose, 30, "lin"],
          [tPose + 0.42, 98, "out"],
        ]),
      }),
    },
    () => {
      P({
        pts: rrect(DX - 24, yGel - 24, 48, 48, 9),
        fill: "#cfe9f6",
        stock: "fine",
        lift: 5,
        jmp: 0,
        res: 4,
        over: (w, h) =>
          `<path d="M6 ${h * 0.34}L${w * 0.4} 6M${w * 0.3} ${h - 6}L${w - 6} ${h * 0.4}" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".9"/><rect x="${w * 0.52}" y="${h * 0.56}" width="${w * 0.3}" height="${h * 0.26}" rx="4" fill="#9fd0ea" opacity=".7"/>`,
      });
    },
  );
  ombreSol(DX + 46, SOLY + 26, 44, 9, { a: 0.5, show: (t) => t >= tPose && t < FIN + 0.3 });
  // l'éclat du gel, puis le scintillement du glaçon posé
  P({
    pts: starPts(DX, yGel, 60, 14, 8),
    fill: "#ffffff",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    flow: true,
    show: (t) => t >= tGel - 0.03 && t < tGel + 0.3,
    anim: (t) => ({
      s: 0.4 + 2.4 * lin(t, tGel, tGel + 0.3),
      r: 90 * (t - tGel),
      a: 1 - lin(t, tGel + 0.1, tGel + 0.3),
    }),
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: starPts(DX + 46 + [-30, 26, 4][i], SOLY + [-28, -20, -44][i], 16, 4, 4),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 3,
      flow: true,
      show: (t) => t > tPose + 0.5 && t < FIN + 0.3,
      anim: (t) => ({ s: Math.max(0, Math.sin(t * 5 + i * 2.1)), r: t * 50 }),
    });
  sfx(tGoutte, "goutte", 0.4);
  sfx(tGel, "chime", 0.4);
  sfx(tPose, "glacons", 0.5);
  // --- « aux pôles » : une carte postale de la planète, épinglée sur l'image ---
  {
    const cx = 1420,
      cy = 400,
      tin = tAux - 0.15,
      tout = tSous - 0.1;
    group(
      {
        pivot: [cx, cy],
        flow: true,
        show: (t) => t >= tin && t < tout + 0.2,
        anim: (t) => ({
          s: kf(t, [
            [tin, 0.3],
            [tin + 0.27, 1, "back"],
            [tout, 1],
            [tout + 0.2, 0.3, "in"],
          ]),
          x: 700 * E(t, tout, tout + 0.2),
          r: 3 + 6 * wob(t, tin + 0.2, 3, 5),
        }),
      },
      () => {
        P({
          layer: "hud",
          pts: rect(cx - 250, cy - 250, 500, 520, 3, 4),
          fill: "#f7f0dc",
          stock: "coton",
          lift: 12,
          jmp: 0,
        });
        P({
          layer: "hud",
          pts: rect(cx - 216, cy - 216, 432, 432),
          fill: "#141b3d",
          stock: "sugar",
          lift: 0,
          rim: false,
          jmp: 0,
        });
        planeteMars(cx, cy + 16, 170, { layer: "hud", spin: 20, t0: tin });
        for (let i = 0; i < 4; i++)
          P({
            layer: "hud",
            pts: starPts(cx + [-70, 20, 76, -14][i], cy - 150 + [10, -14, 12, 30][i], 26, 6, 4),
            fill: "#ffffff",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            flow: true,
            anim: (t) => ({ s: Math.max(0, Math.sin(t * 9 + i * 1.6)), r: t * 60 }),
          });
        tape(cx - 65, cy - 270, -4, "hud");
      },
    );
    sfx(tin, "whoosh", 0.3);
  }
  label(110, 70, "de la glace, sous le sol", { tin: tSol - 0.2, tout: tLiq - 0.2 });
  // --- « de l'eau liquide… il n'y en a plus » : la goutte, puis le panneau interdit ---
  {
    const cx = 960,
      cy = 300,
      tin = tLiq - 0.25,
      tout = tPlus2 - 0.1;
    P({
      layer: "hud",
      pts: oval(cx, cy + 6, 150, 150, 36),
      smooth: true,
      fill: "#f7f0dc",
      stock: "coton",
      lift: 9,
      jmp: 0,
      tin,
      tout,
      from: [0, -120, -12],
      to: [0, -160, 8],
      snd: "pop",
    });
    P({
      layer: "hud",
      pts: gouttePts(cx, cy + 26, 66),
      smooth: true,
      fill: "#3f8fc4",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      tin: tin + 0.07,
      tout,
      from: [0, -120, -12],
      to: [0, -160, 8],
      snd: false,
      flow: true,
      anim: (t) => ({ sy: 1 + 0.05 * Math.sin(t * 6), sx: 1 - 0.04 * Math.sin(t * 6) }),
      over: (w, h) =>
        `<path d="M${w * 0.3} ${h * 0.66}q${-w * 0.04} ${h * 0.14} ${w * 0.12} ${h * 0.2}" stroke="#dff1fb" stroke-width="10" fill="none" stroke-linecap="round"/>`,
    });
    interdit(cx, cy + 6, 150, { layer: "hud", tin: tPlus - 0.12, tout, to: [0, -160, 8] });
  }
  SOLK.S.cam = camKeys([
    [t0, { x: 1150, y: 530, z: 1.0 }],
    [tGlace + 0.5, { x: 1210, y: 540, z: 1.05 }, "lin"],
    [tPlusAir - 0.8, { x: 900, y: 600, z: 1.2 }, "io"],
    [tPlusAir - 0.05, { x: 1250, y: 70, z: 1.0 }, "io"],
    [tImp - 0.45, { x: 1270, y: 60, z: 1.02 }, "lin"],
    [tImp + 0.3, { x: NX + 150, y: 730, z: 1.35 }, "io"],
    [tGourde, { x: NX + 160, y: 736, z: 1.38 }, "lin"],
    [tPenche + 0.2, { x: NX + 180, y: 790, z: 1.6 }, "io"],
    [tSeul - 0.4, { x: NX + 190, y: 800, z: 1.64 }, "lin"],
    [tSeul + 0.4, { x: DX + 30, y: SOLY - 70, z: 2.2 }, "io"],
    [tAux - 0.1, { x: DX + 36, y: SOLY - 66, z: 2.26 }, "lin"],
    [tSous - 0.2, { x: DX + 50, y: SOLY - 60, z: 2.2 }, "lin"],
    [tSol - 0.05, { x: DX, y: CY + 150, z: 1.25 }, "io"],
    [tLiq - 0.4, { x: DX + 8, y: CY + 172, z: 1.28 }, "lin"],
    [tLiq + 0.6, { x: 1300, y: 590, z: 1.0 }, "io"],
    [tPlus2 - 0.5, { x: 1300, y: 600, z: 1.04 }, "lin"],
    [tEu - 0.3, { x: 1080, y: 770, z: 1.5 }, "io"],
    [T("c"), { x: 1100, y: 776, z: 1.56 }, "lin"],
  ]);
  SOLK.S.ones = (t) =>
    (t > tGlace - 0.2 && t < tPlusAir && frisson(t) > 0.05) ||
    (t > tGourde && t < tPose + 0.6) ||
    (t > tImp - 0.2 && t < tResp + 0.8);
}

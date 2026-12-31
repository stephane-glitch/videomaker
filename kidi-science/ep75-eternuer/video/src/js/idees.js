/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor I : les idées de Zoé, dans un cadre de nuages. Quatre vignettes côte à côte :
//       1. la brique sous le pied (épisode 72) ; 2. la bouteille de soda qu'on secoue ;
//       3. les yeux qui s'envolent, montés sur ressorts ; 4. l'éternuement plus rapide qu'une voiture de course. =====
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  cadreNuages("hud");
  const BR = COUPE.BRIQUE,
    tMarche = cue("b-8", "marché"),
    RF = COUPE.REFLEXE,
    SD = COUPE.SODA,
    tSecoue = cue("c-5", "secoue"),
    UN = COUPE.UN,
    tPop = lineStart("c-6") + 0.1,
    OV = COUPE.OUVERTS,
    tEnvolent = cue("c-7", "s'envolent") - 0.15,
    LE = COUPE.LEGENDE,
    CO = COUPE.COURSE,
    tVite = cue("d-1", "vite"),
    tCourse = cue("d-1", "course"),
    tRepete = lineStart("d-2") + 0.3,
    CH = COUPE.CHERCHEURS;
  // =====================================================================================
  // 1. LA BRIQUE SOUS LE PIED
  // =====================================================================================
  P({
    pts: rect(-700, -500, 3000, 2100),
    fill: "#f6e3c4",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    pts: rect(-700, 780, 3000, 900, 3, 2),
    fill: "#c98f5a",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 0.5,
    extra: dots("p-planches", 0.4),
  });
  brique(960, 790, 230, ROUGE, { n: 3, lift: 4 });
  // le pied du nounours, qui descend dessus
  group(
    {
      pivot: [960, 660],
      flow: true,
      anim: (t) => ({
        y: kf(t, [
          [BR - 0.2, -520],
          [tMarche - 0.05, -14, "in"],
          [tMarche + 0.14, -170, "out"],
          [tMarche + 0.5, -120, "io"],
        ]),
        r: 5 * Math.max(0, wob(t, tMarche, 4, 4)),
      }),
    },
    () => {
      P({ pts: rrect(880, -200, 170, 800, 80, 6), fill: BRUN, stock: "kraft", lift: 5, jmp: 0 });
      P({
        pts: oval(1010, 630, 190, 78, 20),
        smooth: true,
        fill: "#a8743f",
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      // les orteils, le coussinet
      for (let k = 0; k < 3; k++)
        P({
          pts: oval(1150 + 26 * Math.cos(k * 0.8 - 0.8), 590 + k * 36, 30, 24, 10),
          smooth: true,
          fill: "#a8743f",
          stock: "kraft",
          lift: 4,
          jmp: 0,
        });
      P({
        pts: oval(1000, 660, 110, 30, 14),
        smooth: true,
        fill: "#e9c9a0",
        stock: "kraft",
        lift: 1,
        jmp: 0,
      });
    },
  );
  aie(960, 660, tMarche, { n: 7, R: 220 });
  onomato("AÏE !", tMarche + 0.02, 1150, 210, { size: 130, k: 1, dur: 0.9, halo: 1.3 });
  sfx(tMarche, "poc", 0.4);
  // =====================================================================================
  // 2. LA BOUTEILLE DE SODA QU'ON SECOUE
  // =====================================================================================
  const X2 = 3000,
    secoue = (t) => (t > SD + 0.2 && t < tPop ? Math.min(1, (t - SD - 0.2) * 3) : 0);
  P({
    pts: rect(X2 - 700, -500, 3000, 2100),
    fill: "#d9efe6",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    pts: rect(X2 - 700, 860, 3000, 900, 3, 2),
    fill: "#7fb6a6",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 0.5,
  });
  group(
    {
      pivot: [X2 + 960, 860],
      flow: true,
      anim: (t) => ({
        x: 46 * secoue(t) * Math.sin(t * 34),
        y: -60 * secoue(t) + 22 * secoue(t) * Math.sin(t * 29 + 1),
        r: 14 * secoue(t) * Math.sin(t * 34 + 0.6),
      }),
    },
    () => {
      const bx = X2 + 960;
      // le corps, le goulot
      P({
        pts: rrect(bx - 110, 360, 220, 500, 60, 6),
        fill: "#5a2e1a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: rrect(bx - 46, 220, 92, 190, 30, 4),
        fill: "#5a2e1a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      // l'étiquette
      P({
        pts: rect(bx - 112, 520, 224, 150, 2, 1),
        fill: ROUGE,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${h * 0.3}" fill="#fff6e0"/>`,
      });
      // les bulles
      for (let k = 0; k < 9; k++)
        P({
          pts: oval(bx - 70 + 18 * k, 800, 9 + 5 * (k % 3), 9 + 5 * (k % 3), 8),
          smooth: true,
          fill: "#f5d9a8",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          alpha: 0.8,
          flow: true,
          anim: (t) => {
            const u = (((t * (0.7 + 0.9 * secoue(t)) + k / 9) % 1) + 1) % 1;
            return { y: -380 * u, x: 10 * Math.sin(u * 9 + k), a: Math.sin(Math.PI * u) };
          },
        });
      // le bouchon : il gonfle, puis il saute
      P({
        pts: rrect(bx - 54, 180, 108, 56, 16, 3),
        fill: "#e9e1cf",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        pivot: [bx, 236],
        flow: true,
        anim: (t) => {
          const v = lin(t, tPop, tPop + 0.5);
          return {
            s: 1 + 0.25 * secoue(t) * Math.abs(Math.sin(t * 17)),
            y: -1300 * v,
            x: 260 * v,
            r: 700 * v,
          };
        },
      });
    },
  );
  eclabousse(tPop, X2 + 960, 150, 18, { fill: "#f5d9a8", spread: 1.4, v: 900, r: 14, seed: 2 });
  sfx(tPop, "pop-gros", 0.4);
  sfx(SD + 0.3, "bulles", 0.36);
  for (let k = 0; k < 4; k++)
    signe(X2 + 620 + (k % 2) * 680, 300 + 130 * k, "!", {
      tin: tSecoue - 0.5 + k * 0.12,
      tout: tPop - 0.25,
      r: 40,
    });
  // =====================================================================================
  // 3. LES YEUX QUI S'ENVOLENT (une légende !)
  // =====================================================================================
  const X3 = 6000,
    sort = (t) =>
      t > tEnvolent
        ? Math.min(1, 1 + 0.5 * wob(t, tEnvolent, 2.6, 2.6) - Math.exp(-(t - tEnvolent) * 9))
        : 0;
  P({
    pts: rect(X3 - 700, -500, 3000, 2100),
    fill: "#efe3f3",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  // la tête du nounours, en gros : elle part en arrière (« aah… aah… »), puis elle plonge
  const elan3 = (t) =>
    t < tEnvolent
      ? 0.5 * E(t, tEnvolent - 1.15, tEnvolent - 0.8) + 0.5 * E(t, tEnvolent - 0.6, tEnvolent - 0.2)
      : 0;
  group(
    {
      pivot: [X3 + 960, 900],
      flow: true,
      anim: (t) => ({
        r: -7 * elan3(t) + 9 * Math.max(0, wob(t, tEnvolent, 3, 5)) + 1.5 * Math.sin(t * 2.2),
        y: -26 * elan3(t) + 40 * Math.max(0, wob(t, tEnvolent, 3, 5)),
      }),
    },
    () => {
      const cx = X3 + 960,
        cy = 600;
      for (const d of [-1, 1])
        P({
          pts: oval(cx + d * 250, cy - 250, 110, 110, 20),
          smooth: true,
          fill: BRUN,
          stock: "kraft",
          lift: 4,
          jmp: 0,
        });
      P({
        pts: oval(cx, cy, 330, 300, 28),
        smooth: true,
        fill: BRUN,
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(cx, cy + 120, 150, 110, 20),
        smooth: true,
        fill: "#e9c9a0",
        stock: "kraft",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: oval(cx, cy + 70, 40, 30, 12),
        smooth: true,
        fill: "#3a2a22",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: oval(cx, cy + 170, 30, 36, 12),
        smooth: true,
        fill: "#7a1f2a",
        stock: "none",
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ s: 1 + 0.6 * elan3(t) + 0.5 * Math.max(0, wob(t, tEnvolent, 3, 5)) }),
      });
      for (const d of [-1, 1]) {
        const ex = cx + d * 120,
          ey = cy - 70;
        // l'orbite vide
        P({
          pts: oval(ex, ey, 56, 56, 16),
          smooth: true,
          fill: "#6a4526",
          stock: "none",
          lift: 0,
          jmp: 0,
        });
        // le ressort, puis l'œil au bout
        group(
          {
            pivot: [ex, ey],
            flow: true,
            anim: (t) => ({ r: d * (34 + 6 * Math.sin(t * 5)) * sort(t) }),
          },
          () => {
            P({
              pts: rect(ex - 30, ey - 300, 60, 300),
              fill: "none",
              stock: "none",
              lift: 0,
              jmp: 0,
              rim: false,
              shade: 0,
              pivot: [ex, ey],
              flow: true,
              anim: (t) => ({ sy: Math.max(0.02, sort(t)) }),
              free: `<path d="M${ex} ${ey}${Array.from({ length: 10 }, (_, i) => `L${ex + (i % 2 ? 28 : -28)} ${ey - 15 - i * 30}`).join("")}L${ex} ${ey - 300}" stroke="#9aa3a8" stroke-width="10" fill="none" stroke-linejoin="round"/>`,
            });
            group(
              {
                pivot: [ex, ey],
                flow: true,
                anim: (t) => ({
                  y: -300 * sort(t),
                  s: 1 + 0.22 * elan3(t),
                  x: 5 * Math.sin(t * 44) * elan3(t),
                }),
              },
              () => {
                P({
                  pts: oval(ex, ey, 60, 60, 18),
                  smooth: true,
                  fill: "#fff",
                  stock: "sugar",
                  lift: 4,
                  jmp: 0,
                });
                P({
                  pts: oval(ex + d * 8, ey + 6, 26, 26, 12),
                  smooth: true,
                  fill: INK,
                  stock: "none",
                  lift: 1,
                  jmp: 0,
                  flow: true,
                  anim: (t) => ({
                    x: t < tEnvolent - 1.15 ? 14 * Math.sin((t - OV) * 5) : 0,
                    y: -8 * elan3(t),
                  }),
                });
              },
            );
          },
        );
      }
    },
  );
  sfx(tEnvolent, "ressort", 0.5);
  // =====================================================================================
  // 4. PLUS VITE QU'UNE VOITURE DE COURSE ?
  // =====================================================================================
  const X4 = 9000,
    RY = 800,
    // la voiture et le nuage : positions à l'écran (le décor défile derrière)
    autoX = (t) => X4 + 1050 + 60 * Math.sin(t * 1.3),
    nuageX = (t) => X4 + lerp(-260, 1620, E(t, tVite - 0.9, tCourse + 0.5));
  P({
    pts: rect(X4 - 700, -500, 3400, 2100),
    fill: "#cfe8f7",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  // les tribunes qui défilent, la piste
  for (let k = 0; k < 8; k++)
    P({
      pts: rect(0, 470, 300, 230, k + 2, 2),
      fill: k % 2 ? "#d9486e" : "#2f6f8f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: X4 - 700 + ((((k * 440 - t * 900) % 3520) + 3520) % 3520) }),
      over: (w, h) =>
        Array.from(
          { length: 12 },
          (_, i) =>
            `<circle cx="${20 + (i % 6) * 48}" cy="${50 + Math.floor(i / 6) * 70}" r="15" fill="#f4d9b0"/>`,
        ).join(""),
    });
  P({ pts: rect(X4 - 700, 690, 3400, 30, 2, 1), fill: "#fffdf6", stock: "sugar", lift: 2, jmp: 0 });
  P({
    pts: rect(X4 - 700, 715, 3400, 900, 3, 2),
    fill: "#5a5f6a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 0.5,
  });
  for (let k = 0; k < 9; k++)
    P({
      pts: rrect(0, RY + 70, 220, 22, 8, 2),
      fill: "#fffdf6",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      anim: (t) => ({ x: X4 - 700 + ((((k * 400 - t * 1500) % 3600) + 3600) % 3600) }),
    });
  // la voiture de course
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({ x: autoX(t), y: RY + 60 - 4 * Math.abs(Math.sin(t * 30)) }),
    },
    () => {
      P({
        pts: [
          [-250, -40],
          [-230, -100],
          [-90, -112],
          [-30, -160],
          [70, -160],
          [130, -110],
          [250, -90],
          [270, -40],
        ],
        smooth: true,
        fill: ROUGE,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.42}" cy="${h * 0.62}" r="30" fill="#fffdf6"/><text x="${w * 0.42}" y="${h * 0.62 + 16}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${INK}">7</text>`,
      });
      // l'aileron, le casque du pilote
      P({ pts: rect(-270, -150, 70, 16, 2, 1), fill: "#2b2b2b", stock: "sugar", lift: 3, jmp: 0 });
      P({ pts: rect(-246, -140, 14, 60, 2, 1), fill: "#2b2b2b", stock: "sugar", lift: 2, jmp: 0 });
      P({
        pts: oval(20, -170, 36, 34, 14),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      for (const dx of [-160, 170])
        P({
          pts: oval(dx, -40, 46, 46, 16),
          smooth: true,
          fill: "#2b2b2b",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          pivot: [dx, -40],
          flow: true,
          anim: (t) => ({ r: t * 900 }),
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="18" fill="#c9ccd0"/><rect x="${w / 2 - 3}" y="${h / 2 - 18}" width="6" height="18" fill="#5a5f6a"/>`,
        });
    },
  );
  // l'éternuement : un petit nuage qui fonce, et qui double tout le monde
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({ x: nuageX(t), y: RY - 330 + 14 * Math.sin(t * 9) }),
    },
    () => {
      for (let k = 0; k < 5; k++)
        P({
          pts: blob(-60 * k, 10 * Math.sin(k * 2), 70 - 9 * k, 56 - 7 * k, 10, k + 2, 0.14),
          smooth: true,
          fill: k % 2 ? "#e4f1fb" : "#ffffff",
          stock: "coton",
          lift: 3,
          jmp: 0,
          pivot: [-60 * k, 0],
          flow: true,
          anim: (t) => ({ s: 1 + 0.08 * Math.sin(t * 11 + k) }),
          over:
            k === 0
              ? (w, h) =>
                  `<circle cx="${w * 0.52}" cy="${h * 0.42}" r="9" fill="${INK}"/><circle cx="${w * 0.78}" cy="${h * 0.42}" r="9" fill="${INK}"/><path d="M${w * 0.5} ${h * 0.64}q${w * 0.15} ${h * 0.16} ${w * 0.3} 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`
              : undefined,
        });
    },
  );
  // les traits de vitesse
  for (let k = 0; k < 10; k++) {
    const y = 260 + 44 * k,
      len = 260 + 260 * rnd(k);
    P({
      pts: [
        [0, y - 5],
        [len, y],
        [0, y + 5],
      ],
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.8,
      flow: true,
      anim: (t) => {
        const u = (((t * (1.4 + rnd(k * 3)) + rnd(k * 7)) % 1) + 1) % 1;
        return { x: X4 + 2300 - 3200 * u, a: Math.sin(Math.PI * u) };
      },
    });
  }
  sfx(CO + 0.1, "bolide", 0.3);
  sfx(tVite - 0.5, "whoosh", 0.34);
  signe(X4 + 1500, 250, "?", { tin: tRepete, tout: CH, r: 60 });
  // ---------- la caméra ----------
  const cam1 = camKeys([
      [BR, { x: 960, y: 560, z: 1.0 }],
      [RF + 0.3, { x: 960, y: 590, z: 1.12 }, "lin"],
    ]),
    cam2 = camKeys([
      [SD, { x: X2 + 960, y: 440, z: 0.9 }],
      [UN + 0.3, { x: X2 + 960, y: 400, z: 0.98 }, "lin"],
    ]),
    cam3 = camKeys([
      [OV, { x: X3 + 960, y: 560, z: 1.0 }],
      [tEnvolent - 0.1, { x: X3 + 960, y: 540, z: 1.1 }, "lin"],
      [tEnvolent + 0.2, { x: X3 + 960, y: 480, z: 0.94 }, "out"],
      [LE + 0.3, { x: X3 + 960, y: 470, z: 0.98 }, "lin"],
    ]),
    cam4 = camKeys([
      [CO, { x: X4 + 900, y: 540, z: 1.0 }],
      [tCourse, { x: X4 + 1060, y: 540, z: 1.1 }, "lin"],
      [CH + 0.3, { x: X4 + 1160, y: 520, z: 1.16 }, "lin"],
    ]);
  S.cam = (t) =>
    t < (RF + SD) / 2
      ? cam1(t)
      : t < (UN + OV) / 2
        ? cam2(t)
        : t < (LE + CO) / 2
          ? cam3(t)
          : cam4(t);
  S.jump = jumpAt([
    [tMarche, 0.6],
    [tPop, 0.5],
  ]);
  S.ones = (t) => secoue(t) > 0 || (t > tEnvolent && t < tEnvolent + 0.8);
}

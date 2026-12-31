/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor K : la chambre, la nuit. Le nounours dort ; une poussière vient lui chatouiller le nez.
//       Il ne peut pas éternuer en dormant : il se réveille d'abord, il éternue ensuite. =====
{
  const S = set(
    "K",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const NU = COUPE.NUIT,
    tNuit = cue("e-3", "nuit"),
    tDormant = cue("e-3", "dormant"),
    RP = COUPE.REPOS,
    RV = COUPE.REVEIL,
    tChatouille = cue("e-4", "chatouille"),
    tReveilles = cue("e-4", "réveilles"),
    tEternues = cue("e-4", "éternues"),
    AT = tEternues + 0.15,
    AN = COUPE.ANIMAUX,
    LIT = 720, // le dessus du matelas
    BX = 1060, // le nounours couché : (BX, BY) = le bas de son corps, sa tête est à gauche
    BY = LIT - 110,
    NEZX = BX - 228, // son museau
    NEZY = BY,
    reveille = (t) => t > tReveilles - 0.1,
    elanK = (t) =>
      t < AT ? 0.5 * E(t, AT - 1.15, AT - 0.85) + 0.5 * E(t, AT - 0.6, AT - 0.25) : 0;
  // ---------- le mur, la fenêtre, la lune ----------
  P({
    layer: "sky",
    pts: rect(-1200, -1200, 5000, 3400),
    fill: "#2d3566",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
    extra: dots("p-pois", 0.06),
  });
  P({ pts: rect(1280, 110, 430, 400, 3, 2), fill: "#fbf8f0", stock: "sugar", lift: 5, jmp: 0 });
  P({ pts: rect(1304, 134, 382, 352, 3, 2), fill: "#141a40", stock: "none", lift: 0, jmp: 0 });
  P({
    pts: lunePts(1560, 250, 70, 30, -16, 62),
    fill: "#fbf3cf",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [1560, 250],
    flow: true,
    anim: (t) => ({ r: 14 * Math.max(0, wob(t, AT, 4, 4)) }),
  });
  for (let k = 0; k < 6; k++)
    P({
      pts: starPts(1340 + ((k * 57) % 300), 170 + ((k * 91) % 280), 9, 4, 4, 0),
      fill: "#fff6c0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [1340 + ((k * 57) % 300), 170 + ((k * 91) % 280)],
      flow: true,
      anim: (t) => ({ s: 0.6 + 0.5 * Math.abs(Math.sin(t * 2 + k)) }),
    });
  P({ pts: rect(1486, 134, 18, 352, 2, 1), fill: "#fbf8f0", stock: "sugar", lift: 1, jmp: 0 });
  P({ pts: rect(1304, 300, 382, 18, 2, 1), fill: "#fbf8f0", stock: "sugar", lift: 1, jmp: 0 });
  // une étagère, des jouets ; un cadre
  P({ pts: rect(280, 250, 420, 22, 3, 2), fill: "#8a5a34", stock: "kraft", lift: 4, jmp: 0 });
  P({ pts: rrect(310, 160, 90, 90, 14, 3), fill: "#d9486e", stock: "sugar", lift: 3, jmp: 0 });
  P({
    pts: oval(480, 206, 44, 44, 16),
    smooth: true,
    fill: "#f2c230",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: [
      [560, 250],
      [610, 150],
      [660, 250],
    ],
    fill: "#5fa39a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // le sol, le tapis, les chaussons
  P({
    pts: rect(-1200, 900, 5000, 900, 3, 2),
    fill: "#4a3f66",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: oval(900, 960, 620, 60, 24),
    smooth: true,
    fill: "#8a5f9a",
    stock: "coton",
    lift: 2,
    jmp: 0,
  });
  for (const d of [0, 1])
    P({
      pts: oval(420 + d * 90, 930, 44, 22, 12),
      smooth: true,
      fill: "#d9486e",
      stock: "coton",
      lift: 2,
      jmp: 0,
    });
  // ---------- le lit : la tête de lit, le matelas, l'oreiller ----------
  P({
    pts: rrect(520, LIT - 260, 60, 440, 20, 3),
    fill: "#8a5a34",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rrect(1500, LIT - 80, 50, 260, 16, 3),
    fill: "#8a5a34",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({ pts: rrect(560, LIT, 960, 120, 30, 4), fill: "#f1e6d6", stock: "coton", lift: 4, jmp: 0 });
  P({ pts: rect(560, LIT + 100, 960, 80, 3, 2), fill: "#7a5236", stock: "kraft", lift: 3, jmp: 0 });
  P({
    pts: blob(770, LIT - 16, 170, 54, 14, 3, 0.08),
    smooth: true,
    fill: "#ffffff",
    stock: "coton",
    lift: 3,
    jmp: 0,
  });
  // ---------- le nounours, couché sur le dos (la tête sur l'oreiller) ----------
  group(
    {
      pivot: [BX, BY],
      flow: true,
      anim: (t) => ({
        r:
          -90 +
          3 * Math.max(0, wob(t, tChatouille + 0.3, 5, 3)) +
          12 * Math.max(0, wob(t, tReveilles - 0.1, 3, 4)) +
          30 * Math.max(0, wob(t, AT, 2.4, 3)) -
          // l'élan (« aah… aah… ») : la tête part en arrière, en deux temps, et il se soulève
          11 * elanK(t) +
          2.5 * Math.sin(t * 9) * (reveille(t) && t < AT ? 1 : 0),
        y:
          -34 * elanK(t) +
          -3 * Math.sin(t * 1.6) * (reveille(t) ? 0 : 1) -
          40 * Math.max(0, wob(t, tReveilles - 0.1, 2.6, 4)) -
          130 * Math.max(0, wob(t, AT, 2.2, 3)),
      }),
    },
    () =>
      nounours(BX, BY, {
        s: 1.5,
        visage: (t) => (t >= AT && t < AT + 0.45 ? 2 : t > tReveilles - 0.1 ? 1 : 3),
        bras: (t, d) =>
          14 +
          120 * E(t, tReveilles - 0.1, tReveilles + 0.1) +
          (reveille(t) && t < AT ? 14 * Math.sin(t * 8 + d) : 0),
      }),
  );
  // la couverture (elle s'envole au « tchoum »)
  group(
    {
      pivot: [BX - 60, LIT - 100],
      flow: true,
      anim: (t) => {
        const v = lin(t, AT, AT + 0.9);
        return {
          y: -3 * Math.sin(t * 1.6) - 420 * Math.sin(Math.PI * Math.min(1, v)) * (v > 0 ? 1 : 0),
          r: 24 * Math.sin(Math.PI * Math.min(1, v)),
          x: 160 * v,
        };
      },
    },
    () => {
      P({
        pts: [
          [BX - 140, LIT - 216],
          [BX - 20, LIT - 232],
          [BX + 200, LIT - 200],
          [BX + 400, LIT - 60],
          [BX + 410, LIT + 60],
          [BX - 150, LIT + 60],
        ],
        smooth: true,
        fill: "#5f86c0",
        stock: "coton",
        lift: 5,
        jmp: 0,
        extra: dots("p-pois", 0.3),
      });
      P({
        pts: rrect(BX - 176, LIT - 226, 70, 286, 24, 3),
        fill: "#fbf8f0",
        stock: "coton",
        lift: 2,
        jmp: 0,
      });
    },
  );
  // ses « z »
  for (let k = 0; k < 3; k++)
    P({
      pts: rect(NEZX - 30, NEZY - 200, 60, 60),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [NEZX, NEZY - 170],
      flow: true,
      show: (t) => t < tReveilles - 0.2,
      free: `<text x="${NEZX}" y="${NEZY - 156}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="#fff6e0">z</text>`,
      anim: (t) => {
        const u = (((t * 0.45 + k / 3) % 1) + 1) % 1;
        return { x: -90 * u, y: -230 * u, a: Math.sin(Math.PI * u), s: 0.5 + 0.9 * u };
      },
    });
  // ---------- la poussière : elle descend de la fenêtre et vient chatouiller le museau ----------
  poussiere(0, 0, 26, {
    lift: 6,
    fill: "#cfc6da",
    show: (t) => t < AT + 0.8,
    anim: (t) => {
      const u = E(t, NU, tDormant + 0.6),
        // elle tourne au-dessus du nez, puis s'y pose
        pose = E(t, tChatouille - 0.5, tChatouille),
        x0 = lerp(1400, NEZX + 40, u) + 60 * Math.sin(t * 1.3) * (1 - pose),
        y0 = lerp(300, NEZY - 170, u) + 34 * Math.sin(t * 2.1) * (1 - pose),
        v = lin(t, AT, AT + 0.7);
      return {
        x: lerp(x0, NEZX - 6, pose) + 8 * Math.sin(t * 22) * pose * (t < AT ? 1 : 0) - 1300 * v,
        y: lerp(y0, NEZY - 34, pose) - 500 * v + 300 * v * v,
        r: t * 60,
      };
    },
  });
  // le réveil, puis l'éternuement
  signe(NEZX + 150, NEZY - 330, "!", { tin: tReveilles - 0.1, tout: AT - 0.3, r: 54 });
  souffle(AT, NEZX, NEZY - 70, -120, { n: 7, portee: 520, dur: 0.9, gouttes: 10 });
  onomato("ATCHOUM !", AT, 200, 60, { size: 150, k: 1, dur: 0.6, halo: 1.3 });
  sfx(AT - 0.02, "tchoum", 0.42);
  sfx(tReveilles - 0.1, "pop", 0.3);
  // des plumes d'oreiller
  for (let k = 0; k < 8; k++)
    P({
      pts: oval(0, 0, 16, 7, 8),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > AT && t < AN + 0.5,
      anim: (t) => {
        const v = lin(t, AT, AT + 1.6),
          a = -2.6 + 0.3 * k;
        return {
          x: 700 + 380 * Math.cos(a) * EASES.out(v) + 30 * Math.sin(t * 3 + k),
          y: LIT - 60 + 380 * Math.sin(a) * EASES.out(v) + 420 * v * v,
          r: t * 200 + k * 40,
          a: 1 - v * v,
        };
      },
    });
  // la pénombre de la nuit
  lueur(960, 540, 2800, 1700, "#141a40", { layer: "hud", a: 0.34, blend: "multiply" });
  // ---------- la caméra ----------
  const cam1 = camKeys([
      [NU, { x: 1040, y: 520, z: 1.0 }],
      [RP + 0.3, { x: 900, y: 560, z: 1.26 }, "lin"],
    ]),
    cam2 = camKeys([
      [RV, { x: NEZX + 120, y: NEZY - 60, z: 1.9 }],
      [tReveilles - 0.3, { x: NEZX + 130, y: NEZY - 70, z: 2.06 }, "lin"],
      [tReveilles, { x: NEZX + 220, y: NEZY - 60, z: 1.5 }, "out"],
      [AT - 0.04, { x: NEZX + 230, y: NEZY - 60, z: 1.56 }, "lin"],
      [AT - 0.02, { x: 1000, y: 500, z: 0.96 }, "hold"],
      [AN + 0.3, { x: 1000, y: 500, z: 1.02 }, "lin"],
    ]);
  S.cam = (t) => (t < (RP + RV) / 2 ? cam1(t) : cam2(t));
  S.jump = jumpAt([[AT, 0.9]]);
  S.ones = (t) => t > AT - 0.1 && t < AT + 1;
}

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor I : l'intérieur du nuage d'orage, sur deux hauteurs d'écran. Les petits glaçons et les gros grêlons se cognent,
// se chargent d'électricité, puis se séparent : les « plus » en haut, les « moins » en bas. Le nuage devient une pile.
{
  const S = set("I", [
    ["board", 0.9],
    ["back", 0.95],
    ["world", 1],
    ["front", 1.12, 3],
  ]);
  const D0 = T("d"),
    tSecoue = cue("d-1", "secoue"),
    tGlacons = cue("d-1", "glaçons"),
    tGrelons = cue("d-1", "grêlons"),
    tCognent = cue("d-1", "cognent"),
    tFrottent = cue("d-1", "frottent"),
    tBallon = cue("d-2", "ballon"),
    tCheveux = cue("d-2", "cheveux"),
    tPareil = cue("d-3", "Pareil"),
    tElec = cue("d-3", "l'électricité"),
    tMontent = cue("d-3", "montent"),
    tPlus = cue("d-3", "plus"),
    tBas = cue("d-3", "bas"),
    tMoins = cue("d-3", "moins"),
    D4 = cue("d-4", "Le"),
    tPile = cue("d-4", "pile"),
    DEND = scn("d").end;
  const TOPY = -520,
    BOTY = 640; // le haut (les « plus ») et le bas (les « moins ») du nuage
  S.ones = (t) =>
    (t > tCognent - 0.3 && t < tCognent + 0.5) || (t > tFrottent - 0.1 && t < tFrottent + 1);
  S.jump = jumpAt([[tCognent, 0.35]]);
  sfx(D0, "vent", 0.3);
  sfx(tMontent, "vent", 0.25);
  sfx(tCognent, "pop", 0.45);
  sfx(tCognent + 0.03, "zap", 0.3);
  sfx(tFrottent + 0.2, "zap", 0.22);
  sfx(tFrottent + 0.6, "zap", 0.22);
  sfx(tElec, "zap", 0.35);
  S.cam = camKeys([
    [D0, { x: 960, y: 540, z: 1.0 }],
    [tGlacons, { x: 960, y: 530, z: 1.06 }, "lin"],
    [tCognent - 0.6, { x: 960, y: 535, z: 1.2 }],
    [tCognent - 0.05, { x: 965, y: 545, z: 1.75 }, "in"],
    [tFrottent + 1.2, { x: 990, y: 550, z: 1.85 }, "lin"],
    [tBallon - 0.5, { x: 560, y: 540, z: 1.3 }],
    [tPareil, { x: 555, y: 540, z: 1.36 }, "lin"],
    [tElec, { x: 960, y: 520, z: 1.05 }],
    [tMontent, { x: 960, y: 500, z: 1.0 }, "lin"],
    [tMontent + 1.5, { x: 960, y: TOPY + 60, z: 1.0 }],
    [tBas - 0.6, { x: 960, y: TOPY + 40, z: 1.05 }, "lin"],
    [tBas + 0.8, { x: 960, y: BOTY - 80, z: 1.0 }],
    [D4, { x: 960, y: BOTY - 90, z: 1.05 }, "lin"],
    [tPile - 0.1, { x: 1120, y: 60, z: 0.56 }],
    [DEND, { x: 1130, y: 60, z: 0.6 }, "lin"],
  ]);
  // --- le fond : on est dans le nuage ---
  P({
    layer: "board",
    pts: rect(-1300, -1900, 4520, 3900),
    fill: "#3d4a66",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<defs><linearGradient id="clg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4c2da"/><stop offset="0.5" stop-color="#8496b6"/><stop offset="1" stop-color="#4d5b7c"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#clg)"/>`,
  });
  // les parois cotonneuses du nuage
  [
    [-520, -700, 620, 420, "#8fa0bf", 3],
    [-560, 100, 600, 460, "#7488aa", 8],
    [-480, 900, 640, 420, "#5a6c8e", 13],
    [2440, -760, 620, 420, "#8fa0bf", 18],
    [2500, 60, 600, 460, "#7488aa", 23],
    [2420, 900, 640, 420, "#5a6c8e", 28],
    [960, -1500, 1500, 420, "#a9b8d2", 33],
    [960, 1560, 1500, 400, "#4a5876", 38],
  ].forEach(([x, y, rx, ry, fill, seed], i) =>
    P({
      layer: "back",
      pts: blob(x, y, rx, ry, 16, seed, 0.14),
      smooth: true,
      fill,
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 8,
      res: 1,
      jmp: 0.2,
      flow: true,
      anim: (t) => ({ x: 14 * Math.sin(t * 0.4 + i), y: 10 * Math.sin(t * 0.3 + i * 2) }),
    }),
  );
  // de grandes nappes de brume qui dérivent
  [
    [500, -600, 520, 200, 2],
    [1400, -200, 560, 220, 7],
    [600, 300, 600, 220, 11],
    [1350, 800, 560, 210, 17],
    [300, 1000, 480, 180, 21],
  ].forEach(([x, y, rx, ry, seed], i) =>
    P({
      layer: "back",
      pts: blob(x, y, rx, ry, 14, seed, 0.16),
      smooth: true,
      fill: "#e3ebf7",
      alpha: 0.26,
      lift: 0,
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 60 * Math.sin(t * 0.25 + i * 2), y: 20 * Math.sin(t * 0.2 + i) }),
    }),
  );
  // le courant d'air qui monte, au milieu
  for (let i = 0; i < 6; i++)
    P({
      layer: "back",
      pts: arrowPts(0, 130, 260, -90, 90),
      fill: "#ffffff",
      alpha: 0.3,
      lift: 0,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = ((((t - D0) * 0.16 + i / 6) % 1) + 1) % 1;
        return { x: 760 + (i % 3) * 200, y: 1300 - u * 2700 };
      },
    });
  // --- les petits glaçons (ils montent) et les gros grêlons (ils retombent) ---
  const sepUp = (t) => E(t, tMontent - 0.2, tMontent + 1.6),
    sepDn = (t) => E(t, tMontent + 0.4, tBas + 0.6);
  const badgeT = (i) => tElec - 0.1 + (i % 9) * 0.07;
  // un petit glaçon : un cube de glace
  const flake = (r) => rrect(-r, -r, 2 * r, 2 * r, r * 0.28, 3);
  const ice = (r) => (w, h) =>
    `<path d="M${w * 0.14} ${h * 0.14}L${w * 0.86} ${h * 0.14}L${w * 0.14} ${h * 0.86}Z" fill="#ffffff" opacity=".75"/><rect x="${w * 0.2}" y="${h * 0.2}" width="${w * 0.6}" height="${h * 0.6}" rx="${r * 0.2}" fill="none" stroke="#8fc4e6" stroke-width="${Math.max(3, r * 0.14)}"/>`;
  for (let i = 0; i < 24; i++) {
    const x0 = 180 + ((i * 197) % 1560),
      r = 22 + (i % 4) * 4,
      sp = 150 + (i % 5) * 34,
      top = [TOPY - 330 + ((i * 137) % 560), 300 + ((i * 211) % 1320)];
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => {
          const y = 1050 - (((((t - D0) * sp + i * 173) % 2100) + 2100) % 2100),
            x = x0 + 60 * Math.sin(t * 1.1 + i),
            u = sepUp(t);
          return {
            x: lerp(x, top[1], u) + 10 * Math.sin(t * 2 + i),
            y: lerp(y, top[0], u) + 8 * Math.cos(t * 1.7 + i),
            r: 25 * Math.sin(t * 1.3 + i * 2),
          };
        },
      },
      () => {
        P({
          pts: flake(r),
          fill: "#c9ecff",
          over: ice(r),
          lift: 4,
          pivot: [0, 0],
          jmp: 0,
        });
      },
    );
    // sa charge « plus » (elle ne tourne pas avec lui)
    charge(0, 0, "+", {
      r: 15,
      lift: 2,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      show: (t) => t > badgeT(i),
      anim: (t) => {
        const y = 1050 - (((((t - D0) * sp + i * 173) % 2100) + 2100) % 2100),
          x = x0 + 60 * Math.sin(t * 1.1 + i),
          u = sepUp(t);
        return {
          x: lerp(x, top[1], u) + 10 * Math.sin(t * 2 + i) + r * 0.7,
          y: lerp(y, top[0], u) + 8 * Math.cos(t * 1.7 + i) - r * 0.7,
          s: 1 + 0.5 * Math.max(0, wob(t, badgeT(i), 4, 7)),
        };
      },
    });
  }
  for (let i = 0; i < 12; i++) {
    const x0 = 240 + ((i * 331) % 1440),
      r = 40 + (i % 3) * 9,
      bot = [BOTY - 200 + ((i * 157) % 520), 280 + ((i * 289) % 1360)];
    const pos = (t) => {
      const y = -1000 + (((((t - D0) * 70 + i * 260) % 2100) + 2100) % 2100),
        x = x0 + 40 * Math.sin(t * 0.8 + i * 2),
        u = sepDn(t);
      return [
        lerp(x, bot[1], u) + 8 * Math.sin(t * 1.3 + i),
        lerp(y, bot[0], u) + 10 * Math.sin(t * 1.1 + i * 3),
      ];
    };
    P({
      pts: blob(0, 0, r, r * 0.9, 10, i * 3 + 5, 0.14),
      smooth: true,
      fill: i % 2 ? "#c9d6ea" : "#b4c4de",
      stock: "sugar",
      lift: 6,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      over: (w, h) =>
        `<circle cx="${w * 0.36}" cy="${h * 0.38}" r="${r * 0.2}" fill="#fff" opacity=".7"/><circle cx="${w * 0.62}" cy="${h * 0.62}" r="${r * 0.14}" fill="#8fa0bf" opacity=".7"/>`,
      anim: (t) => {
        const [x, y] = pos(t);
        return { x, y, r: 20 * Math.sin(t * 0.7 + i) };
      },
    });
    charge(0, 0, "-", {
      r: 17,
      lift: 2,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      show: (t) => t > badgeT(i + 4),
      anim: (t) => {
        const [x, y] = pos(t);
        return {
          x: x + r * 0.5,
          y: y - r * 0.55,
          s: 1 + 0.5 * Math.max(0, wob(t, badgeT(i + 4), 4, 7)),
        };
      },
    });
  }
  // --- le choc vu de près : un glaçon et un grêlon se cognent, puis se frottent ---
  const HIT = [960, 545];
  const hero = (t) => {
    // renvoie [glaçon, grêlon] : { x, y, sx, sy, r }
    const a = tCognent,
      f = tFrottent;
    let c, g;
    if (t < a) {
      const u = EASES.in(lin(t, a - 1.3, a));
      c = { x: lerp(430, HIT[0] - 62, u), y: lerp(980, HIT[1] + 34, u), r: 300 * u };
      g = { x: lerp(1340, HIT[0] + 46, u), y: lerp(60, HIT[1] - 26, u), r: -60 * u };
    } else if (t < f) {
      const k = (t - a) * 30,
        u = EASES.out(lin(t, a, a + 0.45));
      c = {
        x: HIT[0] - 62 - 150 * u,
        y: HIT[1] + 34 + 20 * u,
        r: 300 - 200 * u,
        sx: k < 2 ? 0.75 : 1,
        sy: k < 2 ? 1.2 : 1,
      };
      g = {
        x: HIT[0] + 46 + 60 * u,
        y: HIT[1] - 26 + 16 * u,
        r: -60 + 30 * u,
        sx: k < 2 ? 0.86 : 1,
        sy: k < 2 ? 1.12 : 1,
      };
      const back = E(t, a + 0.6, f);
      c.x = lerp(c.x, HIT[0] - 96, back);
      c.y = lerp(c.y, HIT[1] + 40, back);
      g.x = lerp(g.x, HIT[0] + 46, back);
    } else {
      // le glaçon frotte le grêlon en tournant autour, puis s'envole vers le haut
      const u = lin(t, f, f + 0.9),
        ang = (200 + 150 * ease(u)) * (Math.PI / 180),
        away = EASES.in(lin(t, f + 1.3, f + 2.6));
      c = {
        x: HIT[0] + 46 + Math.cos(ang) * 150 - 120 * away,
        y: HIT[1] - 26 - Math.sin(ang) * -124 - 900 * away,
        r: 100 + 500 * u,
      };
      g = {
        x: HIT[0] + 46 + 30 * away,
        y: HIT[1] - 26 + 5 * Math.sin(t * 40) * (u < 1 ? 1 : 0) + 700 * away,
        r: -30 + 40 * away,
      };
    }
    return [c, g];
  };
  const heroOn = (t) => t > tCognent - 1.3 && t < tFrottent + 2.6;
  P({
    pts: blob(0, 0, 84, 76, 12, 4, 0.12),
    smooth: true,
    fill: "#c9d6ea",
    stock: "sugar",
    lift: 9,
    pivot: [0, 0],
    jmp: 0,
    flow: true,
    show: heroOn,
    over: (w, h) =>
      `<circle cx="${w * 0.36}" cy="${h * 0.36}" r="17" fill="#fff" opacity=".7"/><circle cx="${w * 0.64}" cy="${h * 0.62}" r="12" fill="#8fa0bf" opacity=".7"/><circle cx="${w * 0.4}" cy="${h * 0.7}" r="8" fill="#8fa0bf" opacity=".5"/>`,
    anim: (t) => hero(t)[1],
  });
  P({
    pts: flake(46),
    fill: "#c9ecff",
    over: ice(46),
    lift: 10,
    pivot: [0, 0],
    jmp: 0,
    flow: true,
    show: heroOn,
    anim: (t) => hero(t)[0],
  });
  charge(0, 0, "+", {
    r: 22,
    lift: 3,
    pivot: [0, 0],
    jmp: 0,
    flow: true,
    show: (t) => heroOn(t) && t > tCognent + 0.06,
    anim: (t) => {
      const c = hero(t)[0];
      return { x: c.x + 30, y: c.y - 34, s: 1 + 0.6 * Math.max(0, wob(t, tCognent + 0.06, 4, 7)) };
    },
  });
  charge(0, 0, "-", {
    r: 26,
    lift: 3,
    pivot: [0, 0],
    jmp: 0,
    flow: true,
    show: (t) => heroOn(t) && t > tCognent + 0.06,
    anim: (t) => {
      const g = hero(t)[1];
      return { x: g.x + 44, y: g.y - 50, s: 1 + 0.6 * Math.max(0, wob(t, tCognent + 0.06, 4, 7)) };
    },
  });
  // les étincelles du choc et du frottement
  [tCognent, tFrottent + 0.2, tFrottent + 0.45, tFrottent + 0.7].forEach((a, i) =>
    P({
      pts: starPts(0, 0, i ? 40 : 76, i ? 16 : 30, 7, i),
      fill: "#fff3a0",
      stock: "sugar",
      lift: 12,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      show: (t) => t >= a && t < a + 0.2,
      anim: (t) => {
        const [c, g] = hero(t);
        return { x: (c.x + g.x) / 2, y: (c.y + g.y) / 2, s: 0.6 + 3 * (t - a), r: (t - a) * 300 };
      },
    }),
  );
  // --- la fiche du ballon frotté sur les cheveux ---
  {
    const g = {
      tin: tBallon - 0.6,
      tout: tPareil + 0.5,
      from: [0, -620, -10],
      to: [-640, 0, -30],
      jmp: 0.3,
    };
    const X = 300,
      Yc = 280;
    const bx = (t) => X + 260 + 70 * Math.sin((t - tBallon) * 7) * (t < tPareil ? 1 : 0);
    group(
      { pivot: [X + 260, Yc], anim: (t) => ({ r: -3 + 5 * wob(t, tBallon - 0.3, 2.4, 3) }) },
      () => {
        P({ ...g, snd: "whoosh", pts: rect(X, Yc, 520, 540, 3, 4), fill: "#fdf6d8", lift: 20 });
        // le haut de la tête et les cheveux, qui se dressent vers le ballon
        const cx = X + 260,
          cy = Yc + 534;
        const half = (rx, ry) => {
          const pts = [];
          for (let i = 0; i <= 16; i++)
            pts.push([
              cx - Math.cos((Math.PI * i) / 16) * rx,
              cy - Math.sin((Math.PI * i) / 16) * ry,
            ]);
          return pts;
        };
        P({ ...g, snd: false, pts: half(192, 150), fill: "#5a3a26", stock: "sugar", lift: 3 });
        P({ ...g, snd: false, pts: half(150, 86), fill: "#f3c9a0", stock: "sugar", lift: 1 });
        for (let i = 0; i < 11; i++) {
          const hx = cx - 150 + i * 30,
            hy = cy - 140 * Math.sin(Math.acos((hx - cx) / 192)) + 14;
          P({
            ...g,
            snd: false,
            pts: [
              [hx - 8, hy],
              [hx + 8, hy],
              [hx + 2, hy - 110 - (i % 3) * 14],
              [hx - 2, hy - 110 - (i % 3) * 14],
            ],
            fill: "#5a3a26",
            lift: 2,
            pivot: [hx, hy],
            flow: true,
            anim: (t) => {
              const on = E(t, tBallon - 0.1, tBallon + 0.5);
              return {
                r: on * clamp((bx(t) - hx) * 0.16, -38, 38) + (1 - on) * (i - 5) * 9,
                sy: 0.7 + 0.35 * on,
              };
            },
          });
        }
        // le ballon
        group(
          {
            pivot: [X + 260, Yc + 200],
            flow: true,
            anim: (t) => ({
              x: bx(t) - (X + 260),
              y: 6 * Math.sin(t * 9),
              r: 6 * Math.sin((t - tBallon) * 7),
            }),
          },
          () => {
            P({
              ...g,
              snd: false,
              pts: oval(X + 260, Yc + 150, 104, 118, 30),
              smooth: true,
              fill: "#e4572e",
              stock: "sugar",
              lift: 8,
            });
            P({
              ...g,
              snd: false,
              pts: oval(X + 224, Yc + 106, 22, 32, 12),
              smooth: true,
              fill: "#ffffff",
              alpha: 0.5,
              lift: 0,
              rot: 24,
            });
            P({
              ...g,
              snd: false,
              pts: [
                [X + 260, Yc + 262],
                [X + 276, Yc + 288],
                [X + 244, Yc + 288],
              ],
              fill: "#c9401f",
              lift: 2,
            });
          },
        );
        tapeG(X + 190, Yc - 18, 3, g);
      },
    );
  }
  // --- la pile géante, pour comparer ---
  group(
    {
      pivot: [2060, 60],
      anim: (t) => {
        if (t < tPile - 0.35) return { o: 0 };
        const u = EASES.out(lin(t, tPile - 0.35, tPile + 0.1));
        return { x: 900 * (1 - u), r: 4 * wob(t, tPile + 0.1, 2.6, 3.5) };
      },
    },
    () => {
      P({ pts: rrect(1960, -700, 200, 90, 30), fill: "#d4a640", stock: "sugar", lift: 10, jmp: 0 });
      P({
        pts: rrect(1830, -640, 460, 720, 60),
        fill: "#ffe14d",
        stock: "sugar",
        lift: 16,
        jmp: 0,
      });
      P({ pts: rrect(1830, 40, 460, 760, 60), fill: "#2f5bd3", stock: "sugar", lift: 16, jmp: 0 });
      P({ pts: rect(1830, 0, 460, 100, 2, 2), fill: "#2b2b2b", lift: 3, jmp: 0 });
      charge(2060, -300, "+", { r: 130, lift: 6, jmp: 0 });
      charge(2060, 440, "-", { r: 130, lift: 6, jmp: 0 });
    },
  );
  sfx(tPile - 0.35, "whoosh", 0.35);
  // devant, flou : des flocons tout près
  for (let i = 0; i < 5; i++)
    P({
      layer: "front",
      pts: flake(60 + i * 10),
      fill: "#d6f3ff",
      lift: 10,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: 100 + i * 460 + 60 * Math.sin(t * 0.6 + i),
        y: 1300 - (((((t - D0) * (120 + i * 30) + i * 500) % 2900) + 2900) % 2900),
        r: t * 30 * (i % 2 ? 1 : -1),
      }),
    });
  // --- étiquettes ---
  label(1080, 800, "des glaçons et des grêlons", { tin: tGlacons, tout: tCognent - 0.5, fs: 52 });
  label(1130, 810, "de l'électricité !", {
    tin: tElec,
    tout: tMontent - 0.1,
    fs: 60,
    fill: "#fff3a0",
  });
  label(1090, 830, "en haut : les « plus »", {
    tin: tPlus - 0.2,
    tout: tBas - 0.4,
    fs: 56,
    rot: 2,
    fill: "#fff3a0",
  });
  label(1090, 160, "en bas : les « moins »", {
    tin: tMoins - 0.2,
    tout: D4 - 0.1,
    fs: 56,
    rot: -3,
    fill: "#d8e4ff",
  });
  label(200, 860, "une pile géante !", { tin: tPile + 0.25, tout: DEND - 0.05, fs: 64, rot: -2 });
}

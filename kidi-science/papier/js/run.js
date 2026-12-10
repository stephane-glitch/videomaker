// Dessin image par image : on place chaque papier et son ombre selon le temps du film.
// L'épisode fournit SHOTS = [{ set: "A", at: début, tr: "cut" | "whip" | "whipL" | "up" | "down" }, …] (dans l'ordre du temps).
{
  const WHIP = 0.17; // demi-durée d'un passage filé
  const sets = document.getElementById("sets");
  const POP = [1, 0.42, -0.08, 0];
  const OUT = [0.1, 0.45, 1];
  const DIRS = { whip: [1, 0], whipL: [-1, 0], up: [0, -1], down: [0, 1] };
  let frameJump = 0;
  const gval = (g, t, st) => {
    if (g._t !== t) {
      g._t = t;
      g._v = (g.anim && g.anim(t, st)) || null;
      g._s = g.show ? g.show(t, st) : true;
    }
    return g._v;
  };
  const placePiece = (p, S, tf, t2, ones) => {
    const t = ones || p.flow ? tf : t2,
      st = Math.floor(t * 15 + 1e-4);
    let x = 0,
      y = 0,
      r = p.rot,
      sx = 1,
      sy = 1,
      o = true,
      l = p.lift,
      op = 1;
    if (p.tin != null) {
      const k = Math.floor((t - p.tin) * 15 + 1e-4);
      if (k < 0) o = false;
      else {
        const f = POP[k] ?? 0;
        x += p.from[0] * f;
        y += p.from[1] * f;
        r += p.from[2] * f;
        l += 36 * Math.max(0, f);
      }
    }
    if (o && p.tout != null && t >= p.tout) {
      const k = Math.floor((t - p.tout) * 15 + 1e-4);
      if (!p.to || k >= OUT.length) o = false;
      else {
        const f = OUT[k];
        x += p.to[0] * f;
        y += p.to[1] * f;
        r += p.to[2] * f;
        l += 40 * f;
      }
    }
    if (o && p.show && !p.show(t, st)) o = false;
    if (o && p.anim) {
      const a = p.anim(t, st);
      if (a) {
        x += a.x || 0;
        y += a.y || 0;
        r += a.r || 0;
        sx *= (a.s ?? 1) * (a.sx ?? 1);
        sy *= (a.s ?? 1) * (a.sy ?? 1);
        l += a.lift || 0;
        if (a.a != null) op *= a.a;
        if (a.o === 0) o = false;
      }
    }
    // les groupes : le papier suit le mouvement de l'objet auquel il appartient
    let chain = "";
    if (o && p.groups.length) {
      let px = p.pw[0] + x,
        py = p.pw[1] + y;
      for (const g of p.groups) {
        const a = gval(g, t, st);
        if (!g._s || (a && a.o === 0)) {
          o = false;
          break;
        }
        if (!a) continue;
        const gsx = (a.s ?? 1) * (a.sx ?? 1),
          gsy = (a.s ?? 1) * (a.sy ?? 1),
          rad = ((a.r || 0) * Math.PI) / 180,
          c = Math.cos(rad),
          s = Math.sin(rad),
          dx = (px - g.pivot[0]) * gsx,
          dy = (py - g.pivot[1]) * gsy;
        px = g.pivot[0] + dx * c - dy * s + (a.x || 0);
        py = g.pivot[1] + dx * s + dy * c + (a.y || 0);
        l += a.lift || 0;
        if (a.a != null) op *= a.a;
        if (a.r || gsx !== 1 || gsy !== 1)
          chain =
            `rotate(${(a.r || 0).toFixed(2)}deg) scale(${gsx.toFixed(3)},${gsy.toFixed(3)}) ` +
            chain;
      }
      x = px - p.pw[0];
      y = py - p.pw[1];
    }
    if (!o) {
      if (p.last !== "h") p.el.style.visibility = "hidden";
      p.last = "h";
      return;
    }
    if (frameJump && p.jmp) {
      const j = frameJump * p.jmp;
      y -= j * 24 * (0.6 + 0.8 * rnd(p.seed));
      l += Math.max(0, j) * 26;
      r += j * 5 * (rnd(p.seed + 3) - 0.5) * 2;
    }
    if (p.boil) {
      // frémissement, seulement sur les rares petits papiers qui le demandent (jamais par défaut)
      const b = Math.floor(st / 3);
      x += (rnd(p.seed + b * 3.1) - 0.5) * 2 * p.boil;
      y += (rnd(p.seed + b * 5.3 + 1) - 0.5) * 2 * p.boil;
    }
    const up = 1 + (l - p.lift) * 0.0016;
    const tr = `translate(${f1(x)}px,${f1(y)}px) ${chain}rotate(${r.toFixed(2)}deg) scale(${(sx * up).toFixed(3)},${(sy * up).toFixed(3)})`;
    if (p.last === "h" || p.last === "") p.el.style.visibility = "inherit";
    // transparence animée (anim → { a: 0…1 }) : pour un fondu entre deux papiers
    const ops = op >= 0.995 ? "" : op.toFixed(2);
    if (p.opS !== ops) p.el.style.opacity = p.opS = ops;
    if (p.last !== tr) p.el.style.transform = tr;
    p.last = tr;
    if (p.sh) {
      const ll = Math.max(0, l);
      const st2 = `translate(${f1(LIGHT[0] * ll * 0.8)}px,${f1(LIGHT[1] * ll * 0.8)}px)`,
        op = clamp(0.6 - (ll - 6) * 0.011, 0.2, 0.6).toFixed(2),
        bl = ll > 14 ? `blur(${((ll - 14) * 0.09).toFixed(1)}px)` : "none";
      if (p.shT !== st2) p.sh.style.transform = p.shT = st2;
      if (p.shO !== op) p.sh.style.opacity = p.shO = op;
      if (p.shB !== bl) p.sh.style.filter = p.shB = bl;
    }
  };
  const placeSet = (S, tf, t2, ones, dx, dy) => {
    S.root.style.visibility = "visible";
    S.root.style.transform = dx || dy ? `translate(${f1(dx)}px,${f1(dy)}px)` : "none";
    const c = S.cam(tf);
    frameJump = S.jump ? S.jump(tf) : 0;
    // la secousse de caméra reste courte et douce : quelques pixels vers le haut, sans à-coups de côté
    const ky = -7 * frameJump;
    for (const n in S.layers) {
      const { el, k } = S.layers[n],
        z = 1 + (c.z - 1) * k,
        fx = 960 + (c.x - 960) * k,
        fy = 540 + (c.y - 540) * k;
      el.style.transform = `translate(${(960 - z * fx).toFixed(2)}px,${(540 - z * fy + ky * k).toFixed(2)}px) scale(${z.toFixed(4)})`;
    }
    const on = ones || frameJump !== 0 || (S.ones ? !!S.ones(tf) : false);
    for (const p of S.pieces) placePiece(p, S, tf, t2, on);
    frameJump = 0;
    return on;
  };
  let lastVisible = [];
  const draw = (time) => {
    const fr = Math.floor(time * 30 + 1e-4),
      tf = fr / 30,
      t2 = Math.floor(fr / 2) / 15;
    let i = 0;
    while (i + 1 < SHOTS.length && tf >= SHOTS[i + 1].at) i++;
    const S = SETS[SHOTS[i].set];
    const visible = [S];
    let blur = 0,
      on = false;
    const nxt = SHOTS[i + 1],
      dn = nxt && DIRS[nxt.tr],
      dc = DIRS[SHOTS[i].tr];
    if (dn && tf > nxt.at - WHIP) {
      // passage filé vers le décor suivant
      const u = E(tf, nxt.at - WHIP, nxt.at + WHIP),
        S2 = SETS[nxt.set];
      for (const q of lastVisible) if (q !== S && q !== S2) q.root.style.visibility = "hidden";
      placeSet(S, tf, t2, true, -1920 * u * dn[0], -1080 * u * dn[1]);
      if (S2 !== S) {
        placeSet(S2, tf, t2, true, 1920 * (1 - u) * dn[0], 1080 * (1 - u) * dn[1]);
        visible.push(S2);
      }
      blur = 9 * Math.sin(Math.PI * u);
      on = true;
    } else if (dc && i > 0 && tf < SHOTS[i].at + WHIP) {
      const u = E(tf, SHOTS[i].at - WHIP, SHOTS[i].at + WHIP),
        S0 = SETS[SHOTS[i - 1].set];
      for (const q of lastVisible) if (q !== S && q !== S0) q.root.style.visibility = "hidden";
      if (S0 !== S) {
        placeSet(S0, tf, t2, true, -1920 * u * dc[0], -1080 * u * dc[1]);
        visible.push(S0);
      }
      placeSet(S, tf, t2, true, 1920 * (1 - u) * dc[0], 1080 * (1 - u) * dc[1]);
      blur = 9 * Math.sin(Math.PI * u);
      on = true;
    } else {
      for (const q of lastVisible) if (q !== S) q.root.style.visibility = "hidden";
      on = placeSet(S, tf, t2, false, 0, 0);
    }
    lastVisible = visible;
    sets.style.filter = blur > 0.5 ? `blur(${blur.toFixed(1)}px)` : "none";
    for (const p of FIXED.pieces) placePiece(p, FIXED, tf, t2, on);
  };
  for (const n in SETS) SETS[n].root.style.visibility = "hidden";
  const tl = gsap.timeline({ paused: true });
  const tick = { v: 0 };
  tl.fromTo(
    tick,
    { v: 0 },
    { v: 1, duration: SCHED.total, ease: "none", onUpdate: () => draw(tl.time()) },
    0,
  );
  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
  window.__draw = draw;
  tl.seek(0);
  draw(0);
}

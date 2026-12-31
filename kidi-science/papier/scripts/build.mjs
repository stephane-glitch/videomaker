// Assemble index.html d'un épisode en papier découpé. À lancer depuis le dossier video/ de l'épisode :
//   node ../../papier/scripts/build.mjs
// Calcule le calendrier du film d'après la durée réelle de chaque réplique, copie les fichiers communs
// (polices, bruitages) dans assets/commun/, puis injecte pistes audio et scripts dans le gabarit commun.
import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(p, "utf8");
const lines = JSON.parse(read("src/dialogue.json"));

// src/config.json : { title, scenes: [{ id, lead, tail }], pre: { "réplique": silence avant }, gap, js: ["@paper", "@pieces", "decor1", …, "@run"] }
// `lead` = temps avant la première réplique d'une scène, `tail` = temps après la dernière.
// Dans `js`, « @nom » vient de papier/js/, « nom » de src/js/ de l'épisode.
const CFG = JSON.parse(read("src/config.json"));
const SCENES = CFG.scenes.map((s) => ({ parts: [s.id], ...s }));
const PRE = CFG.pre ?? {};
const GAP = CFG.gap ?? 0.22;

mkdirSync("assets/commun", { recursive: true });
cpSync(join(HERE, "assets/fonts"), "assets/commun/fonts", { recursive: true });
cpSync(join(HERE, "assets/sfx"), "assets/commun/sfx", { recursive: true });
const sfxPath = (f) =>
  existsSync(`assets/sfx/${f}.mp3`) ? `assets/sfx/${f}.mp3` : `assets/commun/sfx/${f}.mp3`;

const dur = (f) =>
  Number(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "csv=p=0",
      f,
    ]).toString(),
  );
const r2 = (n) => Math.round(n * 100) / 100;

// Mots horodatés d'une réplique (on saute les balises de ton entre crochets).
function words(id) {
  const a = JSON.parse(read(`assets/vo/${id}.json`));
  const ch = a.characters,
    st = a.character_start_times_seconds,
    en = a.character_end_times_seconds;
  const out = [];
  let cur = "",
    t0 = null,
    t1 = 0,
    depth = 0;
  for (let i = 0; i < ch.length; i++) {
    if (ch[i] === "[") depth++;
    if (depth > 0) {
      if (ch[i] === "]") depth--;
      continue;
    }
    if (/\s/.test(ch[i])) {
      if (cur) out.push([cur, r2(t0), r2(t1)]);
      cur = "";
      t0 = null;
    } else {
      if (t0 === null) t0 = st[i];
      cur += ch[i];
      t1 = en[i];
    }
  }
  if (cur) out.push([cur, r2(t0), r2(t1)]);
  return out;
}

const sched = { total: 0, scenes: {}, parts: {}, lines: {} };
let t = 0;
for (const sc of SCENES) {
  const start = t;
  t += sc.lead;
  let first = true;
  for (const part of sc.parts) {
    sched.parts[part] = { start: r2(first ? start : t) };
    for (const l of lines.filter((x) => x.scene === part)) {
      if (!first) t += PRE[l.id] ?? GAP;
      first = false;
      const d = dur(`assets/vo/${l.id}.mp3`);
      sched.lines[l.id] = {
        start: r2(t),
        end: r2(t + d),
        who: l.who,
        words: words(l.id).map(([w, a, b]) => [w, r2(t + a), r2(t + b)]),
      };
      t += d;
    }
    sched.parts[part].end = r2(t);
  }
  t += sc.tail;
  t = Math.round(t * 30) / 30;
  sched.scenes[sc.id] = { start: r2(start), end: r2(t) };
}
sched.total = r2(t);

// --- Pistes audio : chaque son reçoit une piste libre (pas de chevauchement dans une même piste) ---
const lanes = [];
const lane = (a, b, first) => {
  for (let i = first; ; i++) {
    lanes[i] = lanes[i] ?? [];
    if (lanes[i].every(([c, d]) => b <= c || a >= d)) {
      lanes[i].push([a, b]);
      return i;
    }
  }
};
const voTags = lines
  .map((l) => {
    const s = sched.lines[l.id];
    return `      <audio id="vo-${l.id}" src="assets/vo/${l.id}.mp3" data-start="${s.start}" data-duration="${r2(s.end - s.start - 0.02)}" data-track-index="${lane(s.start, s.end, 3)}" data-volume="${l.volume ?? 1}"></audio>`;
  })
  .join("\n");

// Bruitages : src/sfx.json = [{ file, at: nombre | ["réplique", "mot", n] | ["@scène", "start"|"end"], offset, volume, dur, loop }]
const norm = (w) =>
  w
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
function cue(id, frag, nth = 0) {
  const l = sched.lines[id];
  if (!l) throw new Error(`réplique inconnue : ${id}`);
  if (!frag) return l.start;
  const hits = l.words.filter(([w]) => norm(w).includes(norm(frag)));
  if (!hits[nth]) throw new Error(`mot « ${frag} » introuvable dans ${id}`);
  return hits[nth][1];
}
let sfxTags = "";
if (existsSync("src/sfx.json")) {
  // src/sfx.auto.json : les bruitages relevés par autosfx.cjs (apparitions et appels sfx() des décors)
  const manual = JSON.parse(read("src/sfx.json"));
  const auto = existsSync("src/sfx.auto.json") ? JSON.parse(read("src/sfx.auto.json")) : [];
  // « loop » : la piste est reposée toutes les `loop` secondes jusqu'à la fin (fond sonore)
  const looped = manual.flatMap((s) =>
    s.loop
      ? Array.from({ length: Math.ceil(sched.total / s.loop) }, (_, k) => ({
          ...s,
          at: (s.at ?? 0) + k * s.loop,
        })).filter((x) => x.at < sched.total - 2)
      : [s],
  );
  sfxTags = [...looped, ...auto]
    .map((s, i) => {
      let at =
        typeof s.at === "number"
          ? s.at
          : s.at[0].startsWith("@")
            ? sched.scenes[s.at[0].slice(1)][s.at[1] ?? "start"]
            : cue(s.at[0], s.at[1], s.at[2] ?? 0);
      at = Math.max(0, r2(at + (s.offset ?? 0)));
      const f = sfxPath(s.file);
      const d = r2(Math.min(dur(f), s.dur ?? 99, sched.total - at) - 0.02);
      if (d <= 0.05) return "";
      return `      <audio id="fx-${i}-${s.file}" src="${f}" data-start="${at}" data-duration="${d}" data-track-index="${lane(at, at + d, 10)}" data-volume="${s.volume ?? 0.4}"></audio>`;
    })
    .filter(Boolean)
    .join("\n");
}

// La bibliothèque de pièces grossit à chaque épisode : on n'embarque que les pièces dont l'épisode se sert
// (et celles dont elles dépendent), pour que index.html reste sous 500 Ko.
// pieces.js n'a que des déclarations au premier niveau (function, const…) : un morceau par déclaration.
function elaguer(lib, autres) {
  const morceaux = [{ noms: [], lignes: [] }];
  for (const ligne of lib.split("\n")) {
    const m = ligne.match(/^(?:function\*?|const|let|var)\s+([A-Za-z_$][\w$]*)/);
    if (m) morceaux.push({ noms: [m[1]], lignes: [] });
    else {
      // suite d'une déclaration multiple au premier niveau : « const a = 1,\n  b = 2; »
      const s2 = ligne.match(/^ {2}([A-Za-z_$][\w$]*) = /);
      if (s2) morceaux[morceaux.length - 1].noms.push(s2[1]);
    }
    morceaux[morceaux.length - 1].lignes.push(ligne);
  }
  const parNom = new Map();
  for (const mc of morceaux) for (const n of mc.noms) parNom.set(n, mc);
  const mots = (txt) => new Set(txt.match(/[A-Za-z_$][\w$]*/g) ?? []);
  const garde = new Set([morceaux[0]]);
  const pile = [...mots(autres)];
  while (pile.length) {
    const mc = parNom.get(pile.pop());
    if (!mc || garde.has(mc)) continue;
    garde.add(mc);
    pile.push(...mots(mc.lignes.join("\n")));
  }
  return morceaux
    .filter((mc) => garde.has(mc))
    .map((mc) => mc.lignes.join("\n"))
    .join("\n");
}
const sources = CFG.js.map((n) => [
  n,
  read(n.startsWith("@") ? join(HERE, "js", n.slice(1) + ".js") : `src/js/${n}.js`).trimEnd(),
]);
const horsPieces = sources
  .filter(([n]) => n !== "@pieces")
  .map(([, c]) => c)
  .join("\n");
const js = sources
  .map(
    ([n, c]) =>
      `      // ===== ${n}.js =====\n` + (n === "@pieces" ? elaguer(c, horsPieces).trimEnd() : c),
  )
  .join("\n\n");

// Garde-fou : chaque repère cue("réplique", "mot"[, n]) utilisé par les décors doit exister.
for (const m of js.matchAll(/cue\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*(?:,\s*(\d+)\s*)?\)/g))
  cue(m[1], m[2], Number(m[3] ?? 0));

let html = read(join(HERE, "tpl/index.tpl.html"));
const put = (k, v) => {
  if (!html.includes(k)) throw new Error(`jeton absent : ${k}`);
  html = html.split(k).join(v);
};
put("{{TITLE}}", CFG.title ?? "");
put("{{DEFS}}", existsSync("src/defs.html") ? read("src/defs.html") : "");
put("{{TOTAL}}", String(sched.total));
put("{{AUDIO}}", voTags + "\n" + sfxTags);
put("{{SCHED}}", JSON.stringify(sched));
put("{{JS}}", js);
writeFileSync("index.html", html);
writeFileSync("src/schedule.json", JSON.stringify(sched, null, 1));
const mm = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
console.log(
  "durée totale",
  mm(sched.total),
  "—",
  Object.entries(sched.scenes)
    .map(([k, v]) => `${k} ${mm(v.start)}`)
    .join(" · "),
);

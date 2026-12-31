// Contrôle rapide de l'image, sans passer par le rendu complet : ouvre index.html, se place à un instant, photographie.
// Usage (depuis video/) :
//   node ../../papier/scripts/vues.cjs at 1.5,8,14            → une image pleine taille par instant (.hyperframes/vues/at-*.jpg)
//   node ../../papier/scripts/vues.cjs mur 1.5,8,14,20           → grandes vignettes (960 × 540), deux par rangée, six par fichier
//   node ../../papier/scripts/vues.cjs planche 6 [début fin]   → planche-contact, une image toutes les 6 s
//   node ../../papier/scripts/vues.cjs liste 12.03,12.07,30.5  → petites vignettes (5 par rangée) à des instants quelconques
//   node ../../papier/scripts/vues.cjs bande 12.4 14.4 [10]    → bande d'images à 10/s entre deux instants (contrôle du mouvement)
// Les planches sont découpées en fichiers de 20 vignettes (5 × 4) horodatées.
const { chromium } = require("playwright");
const { mkdirSync, rmSync, readFileSync } = require("node:fs");
const { execFileSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
(async () => {
  const [mode, ...a] = process.argv.slice(2);
  const out = ".hyperframes/vues";
  mkdirSync(out, { recursive: true });
  const total = JSON.parse(readFileSync("src/schedule.json", "utf8")).total;
  let times = [],
    name = mode,
    full = false,
    cols = 5;
  if (mode === "at") {
    times = a[0].split(",").map(Number);
    full = true;
  } else if (mode === "mur") {
    // grandes vignettes (960 × 540), deux par rangée : pour critiquer des images clés d'un coup d'œil
    times = a[0].split(",").map(Number);
    cols = 2;
    name = `mur-${times[0]}`;
  } else if (mode === "liste") {
    // des instants quelconques, en petites vignettes (5 par rangée) : pour passer en revue toutes les coupes
    times = a[0].split(",").map(Number);
    name = `liste-${times[0]}`;
  } else if (mode === "planche") {
    const step = Number(a[0] ?? 6),
      t0 = Number(a[1] ?? 0.5),
      t1 = Number(a[2] ?? total - 0.1);
    for (let t = t0; t <= t1; t += step) times.push(Math.round(t * 100) / 100);
    name = `planche-${a[1] ?? "tout"}`;
  } else if (mode === "bande") {
    const t0 = Number(a[0]),
      t1 = Number(a[1]),
      fps = Number(a[2] ?? 10);
    for (let t = t0; t <= t1 + 1e-6; t += 1 / fps) times.push(Math.round(t * 1000) / 1000);
    name = `bande-${a[0]}`;
  } else throw new Error("mode inconnu : at | mur | liste | planche | bande");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto(pathToFileURL("index.html").href);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  if (errs.length) console.log("ERREURS :", errs.join(" | "));
  const tmp = `${out}/_tmp`;
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(tmp, { recursive: true });
  const files = [];
  for (let i = 0; i < times.length; i++) {
    await page.evaluate((t) => {
      window.__timelines.main.seek(t);
      window.__draw(t);
    }, times[i]);
    const f = full ? `${out}/at-${times[i]}.jpg` : `${tmp}/${String(i).padStart(4, "0")}.jpg`;
    await page.screenshot({ path: f, type: "jpeg", quality: full ? 88 : 80 });
    files.push(f);
  }
  await browser.close();
  if (full) {
    console.log(files.join("\n"));
    return;
  }
  // vignettes horodatées, 20 par planche
  const tw = cols === 2 ? 960 : 480,
    th = cols === 2 ? 540 : 270;
  const per = cols === 2 ? 6 : cols * 4;
  for (let k = 0; k * per < files.length; k++) {
    const part = files.slice(k * per, (k + 1) * per);
    const inputs = part.flatMap((f) => ["-i", f]);
    const lab = part
      .map(
        (f, i) =>
          `[${i}:v]scale=${tw}:${th},drawtext=text='${times[k * per + i].toFixed(2).replace(".", "\\.")}':x=6:y=6:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`,
      )
      .join(";");
    const rows = Math.ceil(part.length / cols);
    const lay = part.map((_, i) => `${(i % cols) * tw}_${Math.floor(i / cols) * th}`).join("|");
    const o = `${out}/${name}-${k}.jpg`;
    execFileSync("ffmpeg", [
      "-loglevel",
      "error",
      "-y",
      ...inputs,
      "-filter_complex",
      part.length === 1
        ? lab.replace("[v0]", "[o]")
        : `${lab};${part.map((_, i) => `[v${i}]`).join("")}xstack=inputs=${part.length}:layout=${lay}:fill=black[o]`,
      "-map",
      "[o]",
      "-frames:v",
      "1",
      "-q:v",
      "3",
      o,
    ]);
    console.log(o, `(${rows} rangées)`);
  }
  rmSync(tmp, { recursive: true, force: true });
})();

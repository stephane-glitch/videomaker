// Rendu rapide d'un épisode en papier découpé : MP4 1080p, 30 images/s, son mixé à −14 LUFS.
// Le rendu officiel (`npx hyperframes render`) reste possible, mais il met environ une heure pour un épisode
// de 1 500 papiers ; celui-ci photographie les images dans plusieurs navigateurs à la fois (une dizaine de minutes).
// Usage (depuis video/) : node ../../papier/scripts/rendu.cjs renders/episode.mp4 [début fin] [--crf 20] [--workers 4]
// Avec --son : on garde les images du fichier déjà rendu et on ne refait que le son (quelques secondes).
const { chromium } = require("playwright");
const {
  mkdirSync,
  rmSync,
  readFileSync,
  writeFileSync,
  existsSync,
  renameSync,
} = require("node:fs");
const { execFileSync, spawnSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

(async () => {
  const argv = process.argv.slice(2);
  const opt = (name, def) => {
    const i = argv.indexOf("--" + name);
    if (i < 0) return def;
    const v = argv[i + 1];
    argv.splice(i, 2);
    return v;
  };
  const sonSeul = argv.includes("--son");
  if (sonSeul) argv.splice(argv.indexOf("--son"), 1);
  const crf = opt("crf", "20"),
    workers = Number(opt("workers", "4"));
  const out = argv[0] || "renders/episode.mp4";
  const total = JSON.parse(readFileSync("src/schedule.json", "utf8")).total;
  const t0 = Number(argv[1] ?? 0),
    t1 = Number(argv[2] ?? total);
  const f0 = Math.round(t0 * 30),
    f1 = Math.round(t1 * 30);
  mkdirSync(path.dirname(out), { recursive: true });
  const tmp = ".hyperframes/rendu";
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(tmp + "/f", { recursive: true });

  // --- les images ---
  const started = Date.now();
  let next = f0,
    done = 0;
  const work = async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.goto(pathToFileURL("index.html").href, { timeout: 600000 }); // machine lente : chargement long
    await page.waitForLoadState("networkidle", { timeout: 600000 });
    await page.evaluate(() => document.fonts.ready);
    if (errs.length) throw new Error("erreur dans la page : " + errs.join(" | "));
    for (;;) {
      const f = next++;
      if (f >= f1) break;
      // On laisse passer deux images du navigateur avant la photo : un papier qui entre dans le cadre pour la
      // première fois depuis longtemps (après une coupe) n'est pas toujours peint à la première image
      // (épisode 75 : la tête du chat manquait deux images). `clignote.py` vérifie ensuite la vidéo finie.
      await page.evaluate(
        (t) => {
          window.__timelines.main.seek(t);
          window.__draw(t);
          return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        },
        f / 30 + 1e-4,
      );
      await page.screenshot({
        path: `${tmp}/f/${String(f - f0).padStart(6, "0")}.jpg`,
        type: "jpeg",
        quality: 96,
      });
      done++;
      if (done % 300 === 0)
        console.log(
          `${done}/${f1 - f0} images — ${(done / ((Date.now() - started) / 1000)).toFixed(1)} images/s`,
        );
    }
    await browser.close();
  };
  if (!sonSeul) await Promise.all(Array.from({ length: workers }, work));
  if (!sonSeul) console.log(`images faites en ${((Date.now() - started) / 60000).toFixed(1)} min`);

  // --- le son : chaque balise <audio> de index.html, placée à son instant, à son volume ---
  const html = readFileSync("index.html", "utf8");
  const clips = [...html.matchAll(/<audio\b[^>]*>/g)]
    .map((m) => {
      const a = (k) => (m[0].match(new RegExp(`${k}="([^"]*)"`)) || [])[1];
      return {
        src: a("src"),
        start: Number(a("data-start")),
        dur: Number(a("data-duration")),
        vol: Number(a("data-volume") ?? 1),
      };
    })
    .filter((c) => c.start < t1 && c.start + c.dur > t0 && existsSync(c.src));
  const inputs = [],
    parts = [];
  clips.forEach((c, i) => {
    const skip = Math.max(0, t0 - c.start), // début coupé si le rendu commence après le son
      at = Math.max(0, c.start - t0),
      d = Math.min(c.dur - skip, t1 - t0 - at);
    inputs.push("-i", c.src);
    parts.push(
      `[${i}:a]atrim=${skip.toFixed(3)}:${(skip + d).toFixed(3)},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=${c.vol},adelay=${Math.round(at * 1000)}:all=1[a${i}]`,
    );
  });
  const graph =
    parts.join(";\n") +
    ";\n" +
    clips.map((_, i) => `[a${i}]`).join("") +
    `amix=inputs=${clips.length}:normalize=0:dropout_transition=0,apad=whole_dur=${(t1 - t0).toFixed(3)},atrim=0:${(t1 - t0).toFixed(3)}[mix]`;
  writeFileSync(`${tmp}/mix.txt`, graph);
  execFileSync("ffmpeg", [
    "-loglevel",
    "error",
    "-y",
    ...inputs,
    "-filter_complex_script",
    `${tmp}/mix.txt`,
    "-map",
    "[mix]",
    "-ar",
    "48000",
    `${tmp}/mix.wav`,
  ]);
  // niveau : on mesure, puis on applique un gain fixe pour viser −14 LUFS, avec un limiteur à −1,5 dB
  const meas = spawnSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-i",
      `${tmp}/mix.wav`,
      "-af",
      "loudnorm=print_format=json",
      "-f",
      "null",
      "-",
    ],
    { encoding: "utf8" },
  ).stderr;
  const I = Number((meas.match(/"input_i"\s*:\s*"([-\d.]+)"/) || [])[1] ?? -14);
  const gain = Math.max(-12, Math.min(12, -14 - I));
  console.log(`son : ${clips.length} pistes, niveau mesuré ${I} LUFS, gain ${gain.toFixed(1)} dB`);

  // --- le son seul : on recopie les images du fichier existant, on remplace sa piste son ---
  if (sonSeul) {
    const neuf = `${tmp}/son.mp4`;
    execFileSync(
      "ffmpeg",
      [
        "-loglevel",
        "error",
        "-y",
        "-i",
        out,
        "-i",
        `${tmp}/mix.wav`,
        "-map",
        "0:v",
        "-map",
        "1:a",
        "-c:v",
        "copy",
        "-af",
        `volume=${gain.toFixed(2)}dB,alimiter=limit=0.79:level=false`,
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-movflags",
        "+faststart",
        "-shortest",
        neuf,
      ],
      { stdio: "inherit" },
    );
    renameSync(neuf, out);
    rmSync(tmp, { recursive: true, force: true });
    console.log(`${out} — son refait`);
    return;
  }
  // --- l'assemblage ---
  execFileSync(
    "ffmpeg",
    [
      "-loglevel",
      "error",
      "-y",
      "-framerate",
      "30",
      "-i",
      `${tmp}/f/%06d.jpg`,
      "-i",
      `${tmp}/mix.wav`,
      // on repasse par le rouge-vert-bleu avant de convertir vers la norme vidéo HD (BT.709) : couleurs identiques au rendu officiel
      "-vf",
      "format=gbrp,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
      "-af",
      `volume=${gain.toFixed(2)}dB,alimiter=limit=0.79:level=false`,
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      String(crf),
      "-pix_fmt",
      "yuv420p",
      "-color_range",
      "tv",
      "-colorspace",
      "bt709",
      "-color_primaries",
      "bt709",
      "-color_trc",
      "bt709",
      "-r",
      "30",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-movflags",
      "+faststart",
      "-shortest",
      out,
    ],
    { stdio: "inherit" },
  );
  rmSync(tmp, { recursive: true, force: true });
  console.log(`${out} — ${((Date.now() - started) / 60000).toFixed(1)} min au total`);
})();

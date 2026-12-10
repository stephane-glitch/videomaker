// Relève les bruitages demandés par les décors (apparitions de papiers, appels sfx()) et les écrit dans src/sfx.auto.json.
// Usage (depuis video/) : node ../../papier/scripts/build.mjs && node ../../papier/scripts/autosfx.cjs && node ../../papier/scripts/build.mjs
const { chromium } = require("playwright");
const { writeFileSync } = require("node:fs");
const { pathToFileURL } = require("node:url");
const VOL = { pop: 0.26, tic: 0.18, whoosh: 0.3, chime: 0.3 };
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.route("**/assets/pieces/**", (r) => r.abort());
  await page.goto(pathToFileURL("index.html").href);
  await page.waitForTimeout(1500);
  for (const e of errs) throw new Error("erreur dans un décor : " + e);
  const ev = (await page.evaluate(() => window.__SFX))
    .filter(([t]) => t > 0)
    .sort((a, b) => a[0] - b[0]);
  await browser.close();
  // les petits bruits d'apparition (tic, pop) ne se suivent pas à moins de 0,35 s ; les autres sont toujours gardés
  const out = [];
  let lastSmall = -9;
  for (const [t, kind, vol] of ev) {
    const small = kind === "tic" || kind === "pop";
    if (small && t - lastSmall < 0.35) continue;
    if (small) lastSmall = t;
    out.push({ file: kind, at: Math.round(t * 100) / 100, volume: vol ?? VOL[kind] ?? 0.3 });
  }
  writeFileSync("src/sfx.auto.json", JSON.stringify(out));
  console.log(out.length, "bruitages relevés");
})();

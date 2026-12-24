// Fabrique une image PNG par morceau de papier (grain, déchirure, ombre) dans assets/pieces/.
// Les images déjà faites sont gardées : seuls les papiers nouveaux ou modifiés sont refaits.
// Usage (depuis le dossier video/ de l'épisode) : node ../../papier/scripts/build.mjs && node ../../papier/scripts/bake.cjs
const { chromium } = require("playwright");
const { existsSync, mkdirSync, readdirSync, unlinkSync, readFileSync } = require("node:fs");
const { pathToFileURL } = require("node:url");
const WORKERS = 4;
(async () => {
  mkdirSync("assets/pieces", { recursive: true });
  const browser = await chromium.launch();
  const first = await browser.newPage();
  await first.addInitScript(() => (window.__BAKE = {}));
  await first.route("**/assets/pieces/**", (r) => r.abort());
  const errs = [];
  first.on("pageerror", (e) => errs.push(e.message));
  await first.goto(pathToFileURL("index.html").href);
  await first.waitForTimeout(1500);
  for (const e of errs) if (!e.includes("'main'")) throw new Error("erreur dans un décor : " + e);
  const all = await first.evaluate(() => window.__BAKE);
  await first.close();
  const html = readFileSync("index.html", "utf8");
  const defs = html.match(/<defs>[\s\S]*?<\/defs>/)[0];
  const font = pathToFileURL("assets/commun/fonts/fredoka-700.woff2").href;
  const font6 = pathToFileURL("assets/commun/fonts/fredoka-600.woff2").href;
  const shell = `<html><head><style>@font-face{font-family:"Fredoka";font-weight:700;src:url("${font}") format("woff2")}@font-face{font-family:"Fredoka";font-weight:600;src:url("${font6}") format("woff2")}html,body{margin:0;background:transparent}#st{position:absolute;left:0;top:0}svg{display:block;overflow:visible}</style></head><body><svg width="0" height="0" style="position:absolute">${defs}</svg><div id="st"></div><span style="position:absolute;left:-200px;top:-200px;font-family:Fredoka;font-weight:700">.</span><span style="position:absolute;left:-200px;top:-200px;font-family:Fredoka;font-weight:600">.</span></body></html>`;
  const keys = Object.keys(all);
  // garde-fou : au-delà de la grande page de fabrication, l'image serait coupée puis étirée (bords décalés)
  const BIG = { width: 8200, height: 4400 },
    STD = { width: 4300, height: 3200 };
  for (const key of keys)
    if (all[key].w > BIG.width || all[key].h > BIG.height)
      throw new Error(
        `papier trop grand (${all[key].w} × ${all[key].h} px, maximum ${BIG.width} × ${BIG.height}) : baisser « res » ou le couper en deux — ${all[key].html.slice(0, 160)}`,
      );
  const want = new Set(["grain.png", ...keys.map((k) => k + ".png")]);
  const missing = keys.filter((k) => !existsSync(`assets/pieces/${k}.png`));
  // les très grands papiers (plus larges que la page ordinaire) sont faits à part, dans une grande page
  const isBig = (k) => all[k].w > STD.width || all[k].h > STD.height;
  const todo = missing.filter((k) => !isBig(k)),
    todoBig = missing.filter(isBig);
  // une page de travail par cœur ; il faut une page par fichier (file://) pour que les polices se chargent
  const tmp = "assets/pieces/_bake.html";
  require("node:fs").writeFileSync(tmp, shell);
  const work = async (list = todo, viewport = STD) => {
    const page = await browser.newPage({ viewport });
    await page.goto(pathToFileURL(tmp).href);
    await page.evaluate(() => document.fonts.ready);
    for (;;) {
      const key = list.pop();
      if (!key) break;
      const it = all[key];
      await page.evaluate((h) => (document.getElementById("st").innerHTML = h), it.html);
      await page.screenshot({
        path: `assets/pieces/${key}.png`,
        omitBackground: true,
        clip: { x: 0, y: 0, width: it.w, height: it.h },
      });
    }
    return page;
  };
  const n = missing.length;
  const pages = await Promise.all(Array.from({ length: WORKERS }, () => work()));
  if (todoBig.length) await (await work(todoBig, BIG)).close();
  if (!existsSync("assets/pieces/grain.png")) {
    await pages[0].evaluate(() => {
      document.getElementById("st").innerHTML =
        `<svg width="2040" height="1200"><rect width="2040" height="1200" filter="url(#grainF)"/></svg>`;
    });
    await pages[0].screenshot({
      path: "assets/pieces/grain.png",
      omitBackground: true,
      clip: { x: 0, y: 0, width: 2040, height: 1200 },
    });
  }
  unlinkSync(tmp);
  for (const f of readdirSync("assets/pieces")) if (!want.has(f)) unlinkSync("assets/pieces/" + f);
  await browser.close();
  console.log(keys.length, "images de papier,", n, "fabriquées");
})();

/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: COUPE.BANC2, tr: "whip" },
  { set: "B", at: COUPE.POUMONS, tr: "down" },
  { set: "I", at: COUPE.ROUTE, tr: "up" },
  { set: "B", at: COUPE.DEPOSE, tr: "down" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);

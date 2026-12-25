/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "K", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "K", at: T("b"), tr: "whip" },
  { set: "U", at: COUPE.USINE1, tr: "cut" },
  { set: "I", at: COUPE.PRESS1, tr: "whip" },
  { set: "T", at: COUPE.TRIO1, tr: "whip" },
  { set: "I", at: COUPE.SERRE1, tr: "whip" },
  { set: "V", at: COUPE.VERRE1, tr: "whip" },
  { set: "K", at: COUPE.SECOUE1, tr: "whip" },
  { set: "L", at: COUPE.LANGUE1, tr: "cut" },
  { set: "P", at: COUPE.IDEE1, tr: "whip" },
  { set: "K", at: COUPE.RAISIN1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);

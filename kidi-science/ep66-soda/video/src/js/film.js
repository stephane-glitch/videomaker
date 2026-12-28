/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "K", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "K", at: T("b"), tr: "whip" },
  { set: "U", at: COUPE.USINE1, tr: "cut" },
  { set: "I", at: COUPE.PRESS1, tr: "whip" },
  { set: "N", at: COUPE.PNEU1, tr: "whip" },
  { set: "T", at: COUPE.TRIO1, tr: "whip" },
  { set: "I", at: COUPE.SERRE1, tr: "whip" },
  { set: "V", at: COUPE.VERRE1, tr: "whip" },
  { set: "K", at: COUPE.SECOUE1, tr: "whip" },
  { set: "D", at: COUPE.LABO1, tr: "whip" },
  { set: "K", at: COUPE.QUOI1, tr: "whip" },
  { set: "A", at: COUPE.ATTEND1, tr: "whip" },
  { set: "M", at: COUPE.BONBON1, tr: "whip" },
  { set: "K", at: COUPE.PIQUE1, tr: "whip" },
  { set: "L", at: COUPE.LANGUE1, tr: "cut" },
  { set: "F", at: COUPE.CHAUD1, tr: "whip" },
  { set: "P", at: COUPE.IDEE1, tr: "whip" },
  { set: "K", at: COUPE.RAISIN1, tr: "whip" },
  { set: "R", at: COUPE.RIDES1, tr: "cut" },
  { set: "K", at: COUPE.BAL1, tr: "cut" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);

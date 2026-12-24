/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "N", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "I", at: COUPE.FICHE1, tr: "whip" },
  { set: "F", at: COUPE.FLEUR1, tr: "whip" },
  { set: "N", at: COUPE.EPIC1, tr: "whip" },
  { set: "P", at: COUPE.PISTE1, tr: "whip" },
  { set: "T", at: COUPE.TROMPE1, tr: "cut" },
  { set: "N", at: COUPE.GRAT1, tr: "whip" },
  { set: "A", at: COUPE.AILES1, tr: "whip" },
  { set: "N", at: COUPE.PART1, tr: "whip" },
  { set: "E", at: COUPE.EAU1, tr: "whip" },
  { set: "C", at: COUPE.CIEL1, tr: "up" },
  { set: "N", at: COUPE.MATIN1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
